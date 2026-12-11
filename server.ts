import "dotenv/config";
import "express-async-errors";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { Readable } from "node:stream";
import { initCache, getCache, setCache, clearCache } from "./server/cache.js";
import { eventBus } from "./server/events.js";
import { rateLimit } from "./server/rateLimit.js";
import { mediaUpload, persistUploadedMedia } from "./server/mediaUpload.js";
import { resolveServiceUrl } from "./server/serviceDiscovery.js";
import fs from "fs";
import path from "path";
import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";
import { db, initDatabase, sanitizePlainObject, type StoredUser } from "./server/db.js";
import {
  analyzeTrackWithGemini,
  extractReadableGeminiError,
  normalizeSongAnalysis,
  translateAnalysisWithGemini,
} from "./server/geminiAnalyzer.js";
import {
  buildSonoraExtensionZip,
  buildPostmanCollection,
} from "./server/extensionBuilder.js";
import type {
  AnalysisLanguage,
  Playlist,
  Song,
  SongAnalysis,
  ThemePreferences,
  UserPublic,
} from "./src/types/music.js";
import { buildSonoraBookmarkletHref } from "./src/lib/bookmarklet.js";

const PORT = Number(process.env.PORT) || 3000;
const TOKEN_SECRET = (process.env.JWT_SECRET || "").trim() || crypto.randomBytes(32).toString("hex");
if (!process.env.JWT_SECRET?.trim()) {
  console.warn("[Sonora Security] JWT_SECRET is not set. Sessions will expire when the server restarts. Set JWT_SECRET in .env.");
}

interface AuthenticatedRequest extends Request {
  user?: UserPublic;
}

async function hashPassword(password: string): Promise<{ hash: string; salt: string }> {
  const salt = await bcrypt.genSalt(12);
  const hash = await bcrypt.hash(password, salt);
  return { hash, salt };
}

async function verifyPassword(password: string, hash: string, salt: string): Promise<boolean> {
  try {
    if (hash.startsWith("$2")) {
      return await bcrypt.compare(password, hash);
    }
    // Backward compatibility: the original team project stored scrypt hashes.
    // Successful legacy logins are upgraded to bcrypt immediately below.
    const legacyHash = crypto.scryptSync(password, salt, 64).toString("hex");
    const expected = Buffer.from(hash, "hex");
    const actual = Buffer.from(legacyHash, "hex");
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

function signToken(payload: { userId: string; email: string }): string {
  return jwt.sign(payload, TOKEN_SECRET, { expiresIn: "7d", issuer: "sonora-api" });
}

function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    const decoded = jwt.verify(token, TOKEN_SECRET, { issuer: "sonora-api" }) as JwtPayload;
    if (typeof decoded.userId !== "string" || typeof decoded.email !== "string") return null;
    return { userId: decoded.userId, email: decoded.email };
  } catch {
    return null;
  }
}

function toPublicUser(u: StoredUser): UserPublic {
  return {
    id: u.id,
    role: u.role || ((process.env.ADMIN_EMAILS || "").split(",").map((value) => value.trim().toLowerCase()).includes(u.email.toLowerCase()) ? "admin" : "user"),
    name: u.name,
    email: u.email,
    avatarUrl: u.avatarUrl,
    createdAt: u.createdAt,
  };
}

function getBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL.trim().startsWith("http")) {
    return process.env.APP_URL.trim().replace(/\/$/, "");
  }
  const protoHeader = req.headers["x-forwarded-proto"];
  const proto =
    typeof protoHeader === "string" ? protoHeader.split(",")[0].trim() : req.protocol || "http";
  const host = req.headers["x-forwarded-host"] || req.headers.host || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

function formatDuration(sec: number): string {
  const safe = Math.max(10, Math.round(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function extractYouTubeVideoId(rawUrl: string): string | undefined {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase();
    if (host.includes("youtu.be")) {
      const id = u.pathname.replace(/^\/+/, "").split("/")[0];
      return id && id.length >= 6 ? id : undefined;
    }
    if (host.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v && v.length >= 6) return v;
      const m = u.pathname.match(/\/(?:shorts|embed|live)\/([^/?#]+)/);
      if (m?.[1]) return m[1];
    }
  } catch {
    // Ignore invalid URL
  }
  return undefined;
}

function cleanTrackDisplayTitle(raw: string): string {
  let text = String(raw || "").replace(/^\(\d+\)\s*/, "").trim();
  // Clean Spotify, JioSaavn, Gaana, Wynk, TuneIn, Radio & platform page titles
  text = text
    .replace(
      /\s*\|\s*(Spotify|Podcast on Spotify|YouTube Music|YouTube|SoundCloud|JioSaavn|Gaana|Wynk Music|TuneIn|Radio Garden|Apple Music|Amazon Music|Live Online Radio|Online Radio Box).*$/i,
      ""
    )
    .replace(
      /\s*[-–—]\s*(YouTube|Spotify|Web Player|SoundCloud|YouTube Music|JioSaavn|Gaana|Wynk|TuneIn|Listen Live|Live Online Radio).*$/i,
      ""
    )
    .replace(/\s*[-–—]\s*song(?:\s+and\s+lyrics)?\s+by\s+.*$/i, "")
    .replace(/\s*[-–—]\s*Single\s+by\s+.*$/i, "");
  return text
    .replace(/\s*\((Official\s*(Music\s*)?Video|Audio|Lyrics?|Full\s*(Video\s*)?Song|Lyrical|4K|HD).*?\)/gi, "")
    .replace(/\s*\[(Official\s*(Music\s*)?Video|Audio|Lyrics?|Full\s*(Video\s*)?Song|4K|HD).*?\]/gi, "")
    .replace(/\s*#[a-z0-9_]+/gi, "")
    .replace(/\s*\|\s*.*$/, "")
    .trim();
}

function isGenericPlatformTitle(raw: string): boolean {
  const cleaned = cleanTrackDisplayTitle(raw).toLowerCase();
  if (!cleaned || cleaned.length < 2) return true;
  return /^(youtube|youtube shorts|youtube music|spotify|spotify\s*[-–—]\s*web player.*|web player.*|soundcloud|apple music|jiosaavn|gaana|wynk|wynk music|tunein|radio garden|amazon music|home|search|explore|shorts|track|current track|new tab)$/i.test(
    cleaned
  );
}

function isTrustedAudioOrRadioPlatform(urlStr: string): boolean {
  if (!urlStr) return false;
  if (
    /(open\.spotify\.com|music\.youtube\.com|soundcloud\.com|music\.apple\.com|podcasts\.apple\.com|jiosaavn\.com|saavn\.com|gaana\.com|wynk\.in|hungama\.com|music\.amazon\.|deezer\.com|tidal\.com|bandcamp\.com|mixcloud\.com|pandora\.com|audiomack\.com|shazam\.com|radio\.garden|tunein\.com|onlineradiobox\.com|liveonlineradio\.|myonlineradio\.|radiomirchi\.|radiocity\.|redfmindia\.|iheart\.com|streema\.com|radio\.net|internet-radio\.com|shoutcast\.com|somafm\.com|bbc\.co\.uk\/sounds|allindiaradio|newsonair\.|air\.org\.in|npr\.org|pocketcasts\.com|overcast\.fm|castbox\.fm|podbean\.com|audible\.|anchor\.fm|buzzsprout\.com|spreaker\.com|player\.fm|localhost|127\.0\.0\.1|\.run\.app)/i.test(
      urlStr
    )
  ) {
    return true;
  }
  try {
    const parsed = new URL(urlStr);
    const host = parsed.hostname.toLowerCase();
    const pathLower = parsed.pathname.toLowerCase();
    if (
      !host.includes("youtube.com") &&
      !host.includes("youtu.be") &&
      (/\b(radio|fm|podcasts?|audio|music)\b/.test(host) ||
        host.endsWith(".fm") ||
        /^\/(radio|fm|station|podcast|track|song|album|listen)\b/.test(pathLower))
    ) {
      return true;
    }
  } catch {
    // Ignore invalid URL
  }
  return false;
}

function isStaleLocalizedAnalysis(
  cached: Partial<SongAnalysis>,
  language: AnalysisLanguage
): boolean {
  if (language === "English") return false;
  if (cached.language !== language) return true;
  const asciiProse = /[a-zA-Z]{4,}\s+[a-zA-Z]{4,}\s+[a-zA-Z]{4,}/;
  if (cached.artistBrief && asciiProse.test(cached.artistBrief)) return true;
  if (cached.lyricsOverview && asciiProse.test(cached.lyricsOverview)) return true;
  if (
    Array.isArray(cached.keyLines) &&
    cached.keyLines.some((k) => k?.meaning && asciiProse.test(k.meaning))
  ) {
    return true;
  }
  return false;
}

function stripChannelNoise(artist: string): string {
  const lower = artist.toLowerCase();
  const noiseChannels = [
    "t-series",
    "sony music",
    "zee music",
    "speed records",
    "yrf",
    "saregama",
    "tips official",
    "desimusicfactory",
    "youtube",
    "spotify",
    "unknown artist",
    "sonora listener",
  ];
  if (noiseChannels.some((n) => lower.includes(n))) {
    return "";
  }
  return artist.replace(/\s*-\s*Topic$/i, "").replace(/VEVO$/i, "").trim();
}

const NOT_SONG_OR_PODCAST_ERROR = "This is not a song or podcast.";

function isVideoPlatformOrExtension(rawInput: string): boolean {
  const s = rawInput.trim().toLowerCase();
  if (!s) return false;
  if (/\.(mp4|mov|avi|mkv|webm|flv|wmv|m4v)(\?.*)?$/i.test(s)) {
    return true;
  }
  if (/^https?:\/\//i.test(s)) {
    try {
      const u = new URL(s);
      const host = u.hostname.toLowerCase();
      if (
        host.includes("vimeo.com") ||
        host.includes("dailymotion.com") ||
        host.includes("twitch.tv") ||
        host.includes("netflix.com") ||
        host.includes("primevideo.com") ||
        host.includes("hotstar.com")
      ) {
        return true;
      }
    } catch {
      // Ignore invalid URL parse
    }
  }
  return false;
}

function stripMusicVideoTags(raw: string): string {
  return raw
    .replace(
      /\b(official\s*(music\s*)?video|music\s*video|lyrical\s*video|lyric\s*video|full\s*(video\s*)?song|video\s*song|audio\s*video|hd\s*video|4k\s*video|song\s*shorts?|music\s*shorts?|podcast\s*shorts?|video\s*podcast|podcast\s*video|full\s*podcast\s*episode)\b/gi,
      " "
    )
    .replace(/#[a-z0-9_]+/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasNonMusicVideoSignals(raw: string): boolean {
  const cleaned = stripMusicVideoTags(raw);
  if (!cleaned) return false;
  return /\b(vlog|unboxing|tutorial|gameplay|walkthrough|trailer|teaser|reaction|reacts\s+to|roast|prank|full\s+movie|short\s+film|web\s+series|standup|stand-up|highlights|cricket\s+match|football\s+match|gaming|stream\s+vod|diy|how\s+to|recipe|makeup\s+tutorial|haul|lecture|course|coding|news\s+bulletin|funny\s+video|cat\s+video|dog\s+video|comedy\s+video|viral\s+video|bloopers|movie\s+scene|behind\s+the\s+scenes|grwm|get\s+ready\s+with\s+me|day\s+in\s+my\s+life|room\s+tour|campus\s+tour|studio\s+tour|challenge\s+video|podcast\s+clips?|clips?\s+channel|shorts?\s+clip|episode\s+highlights?|interview\s+clips?|best\s+moments|podcast\s+moments|sneak\s+peek|promo|announcement)\b/i.test(
    cleaned
  );
}

function hasGenericVideoWord(raw: string): boolean {
  const cleaned = stripMusicVideoTags(raw);
  return /\b(video|videos|clip|clips|movie|film|reels?)\b/i.test(cleaned);
}

function hasMusicOrPodcastCues(titleText: string): boolean {
  return /\b(song|songs|music|lyrics?|lyrical|audio|ost|soundtrack|bhajan|chalisa|aarti|mantra|kirtan|rap|remix|lofi|acoustic|cover|album|single|podcast|podcasts|ep(?:isode)?\s*#?\d+|episode|radio|fm|mhz|station|vividhbharati|mirchi|tunein|unplugged|mashup|qawwali|ghazal)\b/i.test(
    titleText
  );
}

function titlesRoughlyMatch(query: string, candidateTitle?: string, candidateArtist?: string): boolean {
  if (!candidateTitle) return false;
  const qClean = cleanTrackDisplayTitle(query)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);
  if (!qClean.length) return false;
  if (qClean.length === 1) {
    return candidateTitle.toLowerCase().includes(qClean[0]);
  }
  const target = `${candidateTitle} ${candidateArtist || ""}`.toLowerCase();
  const hits = qClean.filter((w) => target.includes(w));
  return hits.length >= Math.max(2, Math.ceil(qClean.length * 0.6));
}

async function fetchSpotifyPageMetadata(
  spotifyUrl: string
): Promise<{ title?: string; artist?: string; coverUrl?: string; isPodcast?: boolean }> {
  try {
    const parsed = new URL(spotifyUrl);
    if (parsed.protocol !== "https:" || parsed.hostname.toLowerCase() !== "open.spotify.com") {
      return {};
    }
    const pageRes = await fetch(parsed.toString(), {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(2500),
    });
    if (!pageRes.ok) return {};
    const html = await pageRes.text();
    const titleTagMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const ogTitleMatch = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
    const ogDescMatch = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i);
    const ogImgMatch = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    const rawPageTitle = titleTagMatch?.[1] || ogTitleMatch?.[1] || "";
    const byMatch =
      rawPageTitle.match(/song(?:\s+and\s+lyrics)?\s+by\s+([^|\-–]+?)(?:\s*\|\s*Spotify|$)/i) ||
      ogDescMatch?.[1]?.match(/Listen to .+ on Spotify\.\s*([^·|]+?)\s*·/i);
    const cleanTitle = cleanTrackDisplayTitle(ogTitleMatch?.[1] || rawPageTitle);
    return {
      title: cleanTitle && !isGenericPlatformTitle(cleanTitle) ? cleanTitle : undefined,
      artist: byMatch?.[1]?.trim() || undefined,
      coverUrl: ogImgMatch?.[1] || undefined,
      isPodcast: /open\.spotify\.com\/(episode|show)/i.test(spotifyUrl) || /podcast/i.test(rawPageTitle),
    };
  } catch {
    return {};
  }
}

async function checkLrclibSongMatch(title: string, artist?: string): Promise<boolean> {
  const q = cleanTrackDisplayTitle(title);
  if (!q || q.length < 3) return false;
  try {
    const url = artist
      ? `https://lrclib.net/api/search?track_name=${encodeURIComponent(q)}&artist_name=${encodeURIComponent(artist)}`
      : `https://lrclib.net/api/search?q=${encodeURIComponent(q)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(2000) });
    if (!res.ok) return false;
    const rows = (await res.json()) as Array<{ trackName?: string; artistName?: string }>;
    if (!Array.isArray(rows) || !rows.length) return false;
    return rows.some((r) => titlesRoughlyMatch(q, r.trackName, r.artistName));
  } catch {
    return false;
  }
}

async function findAudioForImportedTrack(
  title: string,
  artist: string
): Promise<{
  matchedTitle?: string;
  audioUrl?: string;
  coverUrl?: string;
  artistName?: string;
  genre?: string;
  durationSec?: number;
  mediaType?: "Song" | "Podcast";
  strictMatch?: boolean;
}> {
  const cleanTitle = cleanTrackDisplayTitle(title) || title.trim();
  const cleanArtist = stripChannelNoise(artist);
  const firstSegment = cleanTitle.includes(" - ") ? cleanTitle.split(" - ")[0].trim() : "";

  // 1. Check local catalog first for an instant verified audio stream
  try {
    const catalog = await db.listSongs();
    const normTitle = cleanTitle.toLowerCase();
    const normFirst = firstSegment.toLowerCase();
    const match = catalog.find(
      (s) =>
        s.audioUrl &&
        (s.title.toLowerCase() === normTitle ||
          (normFirst && s.title.toLowerCase() === normFirst) ||
          (normTitle.length >= 4 && s.title.toLowerCase().includes(normTitle)) ||
          (s.title.length >= 4 && normTitle.includes(s.title.toLowerCase())))
    );
    if (match) {
      const isPod =
        match.mediaType === "Podcast" ||
        match.category === "Podcasts" ||
        match.industry === "Podcasts" ||
        match.genre.toLowerCase().includes("podcast");
      return {
        matchedTitle: match.title,
        audioUrl: match.audioUrl,
        coverUrl: match.coverUrl,
        artistName: match.artist,
        genre: match.genre,
        durationSec: match.durationSec,
        mediaType: isPod ? "Podcast" : "Song",
        strictMatch: true,
      };
    }
  } catch {
    // Ignore local catalog lookup errors
  }

  // 2. Smart multi-query iTunes Search (Songs + Podcasts)
  const shortWords = cleanTitle.split(/\s+/).slice(0, 3).join(" ");
  const queries = Array.from(
    new Set(
      [
        cleanArtist ? `${cleanTitle} ${cleanArtist}` : "",
        cleanTitle.replace(/\s+-\s+/g, " "),
        firstSegment,
        cleanTitle,
        shortWords !== cleanTitle ? shortWords : "",
      ].filter(Boolean)
    )
  );

  for (const q of queries) {
    try {
      const [songRes, podRes] = await Promise.all([
        fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=3`,
          { signal: AbortSignal.timeout(2500) }
        )
          .then((r) => (r.ok ? (r.json() as Promise<{ results?: Record<string, unknown>[] }>) : { results: [] }))
          .catch(() => ({ results: [] })),
        fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=podcast&entity=podcastEpisode&limit=2`,
          { signal: AbortSignal.timeout(2500) }
        )
          .then((r) => (r.ok ? (r.json() as Promise<{ results?: Record<string, unknown>[] }>) : { results: [] }))
          .catch(() => ({ results: [] })),
      ]);

      const preferPodcast = /\b(podcast|episode|ep\s*\d+|show)\b/i.test(`${title} ${artist}`);
      const songHit =
        songRes.results?.find((r) => typeof r.previewUrl === "string" && r.previewUrl.length > 0) ||
        songRes.results?.[0];
      const podHit =
        podRes.results?.find((r) => typeof r.previewUrl === "string" && r.previewUrl.length > 0) ||
        podRes.results?.[0];

      const chosen = preferPodcast ? podHit || songHit : songHit || podHit;
      if (chosen) {
        const isPod = chosen.wrapperType === "podcastEpisode" || chosen.kind === "podcast-episode";
        const matchedTitle = typeof chosen.trackName === "string" ? chosen.trackName : undefined;
        const artistName =
          typeof chosen.artistName === "string"
            ? chosen.artistName
            : typeof chosen.collectionName === "string"
            ? chosen.collectionName
            : undefined;
        const artUrl =
          typeof chosen.artworkUrl600 === "string"
            ? chosen.artworkUrl600
            : typeof chosen.artworkUrl100 === "string"
            ? chosen.artworkUrl100.replace("100x100bb", "600x600bb")
            : undefined;
        const audioUrl =
          typeof chosen.previewUrl === "string"
            ? chosen.previewUrl
            : typeof chosen.episodeUrl === "string"
            ? chosen.episodeUrl
            : undefined;

        return {
          matchedTitle,
          audioUrl,
          coverUrl: artUrl,
          artistName,
          genre: isPod
            ? "Podcast"
            : typeof chosen.primaryGenreName === "string"
            ? chosen.primaryGenreName
            : undefined,
          durationSec:
            typeof chosen.trackTimeMillis === "number"
              ? Math.max(30, Math.round(chosen.trackTimeMillis / 1000))
              : undefined,
          mediaType: isPod ? "Podcast" : "Song",
          strictMatch: titlesRoughlyMatch(cleanTitle, matchedTitle, artistName),
        };
      }
    } catch {
      // Try next query
    }
  }

  return {};
}

async function attachOptionalUser(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): Promise<void> {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith("Bearer ")) {
    const token = auth.slice(7).trim();
    const verified = verifyToken(token);
    if (verified) {
      const user = await db.findUserById(verified.userId);
      if (user) {
        req.user = toPublicUser(user);
      }
    }
  }
  next();
}

function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: "Authentication required. Please sign in." });
    return;
  }
  next();
}

function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: "Authentication required. Please sign in." });
    return;
  }
  if (req.user.role !== "admin") {
    res.status(403).json({ error: "Administrator access is required." });
    return;
  }
  next();
}

function requirePlaylistOwner(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  void db.getPlaylistById(req.params.id).then((playlist) => {
    if (!playlist) {
      res.status(404).json({ error: "Playlist not found." });
      return;
    }
    if (!req.user || playlist.ownerEmail !== req.user.email) {
      res.status(403).json({ error: "You can only manage your own playlists." });
      return;
    }
    next();
  }).catch(next);
}

function reqUserCanOwnPlaylist(req: AuthenticatedRequest, playlist: Playlist | null): boolean {
  return Boolean(req.user && playlist && playlist.ownerEmail === req.user.email);
}

async function startServer() {
  await initDatabase();
  await initCache();

  const app = express();
  app.set("trust proxy", true);
  const allowedCorsOrigins = (process.env.CORS_ORIGINS || "http://localhost:3000,http://localhost:5173")
    .split(",").map((origin) => origin.trim()).filter(Boolean);
  app.use("/api", cors({
    origin: (origin, callback) => {
      if (!origin || origin.startsWith("chrome-extension://") || allowedCorsOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-filename"],
    maxAge: 600,
  }));
  app.use((req, res, next) => {
    const startedAt = Date.now();
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.on("finish", () => {
      console.info(`[HTTP] ${req.method} ${req.path} ${res.statusCode} ${Date.now() - startedAt}ms`);
    });
    next();
  });
  app.use("/api", rateLimit({ windowMs: 60_000, max: 180, keyPrefix: "api" }));

  const uploadsDir = path.resolve(process.cwd(), "data", "uploads");
  fs.mkdirSync(uploadsDir, { recursive: true });
  app.use("/uploads", express.static(uploadsDir));

  app.post(
    "/api/media/upload",
    attachOptionalUser,
    requireAuth,
    mediaUpload.single("file"),
    async (req, res) => {
      if (!req.file) {
        res.status(400).json({ error: "Choose an audio or image file to upload." });
        return;
      }
      const saved = await persistUploadedMedia(req.file);
      res.status(201).json({
        ok: true,
        fileName: req.file.originalname,
        size: req.file.size,
        audioUrl: saved.url,
        storageProvider: saved.storageProvider,
        publicId: saved.publicId,
      });
    }
  );

  app.post(
    "/api/audio/upload",
    attachOptionalUser,
    requireAuth,
    express.raw({
      type: ["audio/*", "application/octet-stream"],
      limit: "40mb",
    }),
    (req, res) => {
      try {
        const bodyBuf = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
        if (!bodyBuf.length) {
          res.status(400).json({ error: "No audio file data received." });
          return;
        }
        const rawHeaderName = req.headers["x-filename"];
        const originalName =
          typeof rawHeaderName === "string" && rawHeaderName.trim()
            ? rawHeaderName.trim()
            : "track.mp3";
        const extRaw = path.extname(originalName).toLowerCase();
        const allowedExts = new Set([".mp3", ".wav", ".ogg", ".m4a", ".aac", ".flac", ".webm"]);
        const safeExt = allowedExts.has(extRaw) ? extRaw : ".mp3";
        const baseClean = path
          .basename(originalName, extRaw)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
          .slice(0, 40) || "audio";
        const storedName = `${baseClean}-${crypto.randomUUID().slice(0, 8)}${safeExt}`;
        const destPath = path.join(uploadsDir, storedName);
        fs.writeFileSync(destPath, bodyBuf);
        res.status(201).json({
          ok: true,
          filename: storedName,
          size: bodyBuf.length,
          audioUrl: `/uploads/${storedName}`,
        });
      } catch (err) {
        res.status(500).json({
          error: err instanceof Error ? err.message : "Failed to save uploaded audio file.",
        });
      }
    }
  );

  app.use(express.json({ limit: "10mb" }));
  app.use(attachOptionalUser);

  // Health & DB Connection Info (for Postman & MongoDB setup)
  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "sonora-music-studio",
      port: PORT,
      persistent: true,
      databaseMode: db.isMongoConnected() ? "mongodb" : "local-persistent-json",
      timestamp: new Date().toISOString(),
    });
  });

  app.get("/api/db/status", async (req, res) => {
    const counts = await db.getCounts();
    const baseUrl = getBaseUrl(req);
    res.json({
      mode: db.isMongoConnected() ? "mongodb" : "local-persistent-json",
      persistent: true,
      connected: db.isMongoConnected(),
      databaseName: db.getDbName(),
      port: PORT,
      baseUrl,
      connectionGuides: {
        compassLocal: "mongodb://127.0.0.1:27017/sonora",
        atlasCloud:
          "mongodb+srv://<username>:<password>@<cluster>.mongodb.net/sonora?retryWrites=true&w=majority",
        envVarName: "MONGODB_URI",
      },
      collections: counts,
    });
  });

  // Public user directory (sanitized—never exposes hashes) for Postman/DB inspection
  app.get("/api/users", requireAdmin, async (_req, res) => {
    const all = await db.listUsers();
    const users = all.map(toPublicUser);
    res.json({ count: users.length, users });
  });

  app.get("/api/admin/stats", requireAdmin, async (_req, res) => {
    res.json({
      ok: true,
      databaseMode: db.isMongoConnected() ? "mongodb" : "local-persistent-json",
      ...(await db.getAdminStats()),
    });
  });

  // API Gateway: forward authenticated recommendation requests to the separately deployed service.
  app.get("/api/recommendations", requireAuth, async (req: AuthenticatedRequest, res) => {
    const songs = await db.listSongs();
    const serviceUrl = resolveServiceUrl("recommendation");
    const upstream = await fetch(`${serviceUrl}/recommendations`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Sonora-User": req.user?.id || "" },
      body: JSON.stringify({
        songs,
        preferredGenre: typeof req.query.genre === "string" ? req.query.genre : "",
      }),
      signal: AbortSignal.timeout(6000),
    });
    if (!upstream.ok) {
      res.status(502).json({ error: "Recommendation service returned an error." });
      return;
    }
    const payload = await upstream.json();
    res.json({ ...payload, gateway: "sonora-api-gateway" });
  });

  // Authentication Routes
  app.post("/api/auth/signup", rateLimit({ windowMs: 15 * 60_000, max: 12, keyPrefix: "signup" }), async (req, res) => {
    const body = sanitizePlainObject<{ name: string; email: string; password: string }>(req.body);
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!name || name.length < 2) {
      res.status(400).json({ error: "Please enter your full name (at least 2 characters)." });
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }
    if (!password || password.length < 6) {
      res.status(400).json({ error: "Password must be at least 6 characters long." });
      return;
    }

    const existing = await db.findUserByEmail(email);
    if (existing) {
      res.status(409).json({ error: "An account with this email already exists." });
      return;
    }

    const { hash, salt } = await hashPassword(password);
    const newUser: StoredUser = {
      id: `user-${crypto.randomUUID().slice(0, 8)}`,
      name,
      email,
      role: (process.env.ADMIN_EMAILS || "").split(",").map((value) => value.trim().toLowerCase()).includes(email) ? "admin" : "user",
      passwordHash: hash,
      salt,
      avatarUrl: "/src/assets/images/cover_espresso_glam_1795421095099.jpg",
      createdAt: new Date().toISOString(),
    };

    await db.createUser(newUser);
    const token = signToken({ userId: newUser.id, email: newUser.email });
    eventBus.emitUserRegistered(newUser.id, newUser.email);
    res.status(201).json({ token, user: toPublicUser(newUser) });
  });

  app.post("/api/auth/login", rateLimit({ windowMs: 15 * 60_000, max: 20, keyPrefix: "login" }), async (req, res) => {
    const body = sanitizePlainObject<{ email: string; password: string }>(req.body);
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required." });
      return;
    }

    const user = await db.findUserByEmail(email);
    if (!user || !(await verifyPassword(password, user.passwordHash, user.salt))) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    // Upgrade accounts created by the previous scrypt-based version without forcing a password reset.
    if (!user.passwordHash.startsWith("$2")) {
      const upgraded = await hashPassword(password);
      await db.updateUserPassword(user.email, upgraded.hash, upgraded.salt);
    }
    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token, user: toPublicUser(user) });
  });

  app.get("/api/auth/me", requireAuth, (req: AuthenticatedRequest, res) => {
    res.json({ user: req.user });
  });

  app.post("/api/auth/logout", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/auth/forgot-password", rateLimit({ windowMs: 15 * 60_000, max: 5, keyPrefix: "password-reset" }), async (req, res) => {
    const body = sanitizePlainObject<{ email: string }>(req.body);
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Please enter a valid email address." });
      return;
    }

    const user = await db.findUserByEmail(email);
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    if (user) {
      await db.createPasswordReset({
        email,
        tokenHash,
        expiresAt,
        used: false,
      });
    }

    const baseUrl = getBaseUrl(req);
    const resetLink = `${baseUrl}/?resetToken=${rawToken}&email=${encodeURIComponent(email)}`;

    const smtpHost = (process.env.SMTP_HOST || "").trim();
    const smtpUser = (process.env.SMTP_USER || "").trim();
    const smtpPass = (process.env.SMTP_PASS || "").trim();
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpFrom = (process.env.SMTP_FROM || smtpUser || "noreply@sonora.studio").trim();

    if (smtpHost && smtpUser && smtpPass && user) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: { user: smtpUser, pass: smtpPass },
        });
        await transporter.sendMail({
          from: smtpFrom,
          to: email,
          subject: "Sonora — Reset Your Password",
          html: `
            <div style="font-family: sans-serif; padding: 24px; background: #FAF3EE; color: #38282B;">
              <h2 style="color: #9F5562;">Reset your Sonora password</h2>
              <p>Click the button below to set a new password. This link expires in 15 minutes.</p>
              <a href="${resetLink}" style="display:inline-block;padding:12px 20px;background:#B86B77;color:#fff;text-decoration:none;border-radius:8px;font-weight:600;">Reset Password</a>
              <p style="margin-top:16px;font-size:12px;color:#75595F;">Or paste this link: ${resetLink}</p>
            </div>
          `,
        });
        res.json({
          ok: true,
          deliveryMode: "smtp",
          message: `Password reset email sent to ${email}. Check your inbox!`,
        });
        return;
      } catch (err) {
        console.error("SMTP error:", err);
        res.status(500).json({
          error: "Could not send email right now. Please try again later.",
        });
        return;
      }
    }

    if (process.env.NODE_ENV === "production") {
      res.status(503).json({ error: "Password reset email is not configured. Please contact the administrator." });
      return;
    }

    res.json({
      ok: true,
      deliveryMode: "preview-inbox",
      accountExists: Boolean(user),
      message: user
        ? `Reset link ready for ${email}. Click below to set a new password.`
        : `No account found for ${email}. Please sign up first.`,
      emailPreview: user
        ? {
            to: email,
            from: "Sonora <noreply@sonora.studio>",
            subject: "Sonora — Reset Your Password",
            expiresIn: "15 minutes",
            resetLink,
          }
        : null,
    });
  });

  app.post("/api/auth/reset-password", async (req, res) => {
    const body = sanitizePlainObject<{
      email: string;
      token: string;
      newPassword: string;
    }>(req.body);
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const token = typeof body.token === "string" ? body.token.trim() : "";
    const newPassword = typeof body.newPassword === "string" ? body.newPassword : "";

    if (!email || !token || newPassword.length < 6) {
      res.status(400).json({
        error: "Valid email, reset token, and a new password (6+ chars) are required.",
      });
      return;
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const resetRecord = await db.findPasswordReset(email, tokenHash);
    if (
      !resetRecord ||
      resetRecord.used ||
      new Date(resetRecord.expiresAt).getTime() < Date.now()
    ) {
      res.status(400).json({ error: "Reset link is invalid or has expired." });
      return;
    }

    const { hash, salt } = await hashPassword(newPassword);
    const updated = await db.updateUserPassword(email, hash, salt);
    if (!updated) {
      res.status(404).json({ error: "User account not found." });
      return;
    }

    await db.markPasswordResetUsed(tokenHash);
    res.json({ ok: true, message: "Password updated! You can now sign in with your new password." });
  });

  // Songs CRUD (Postman ready)
  app.get("/api/songs", async (req, res) => {
    const cacheKey = `songs:${String(req.query.q || "")}:${String(req.query.genre || "")}:${String(req.query.liked || "")}`;
    const cached = await getCache(cacheKey);
    if (cached) {
      res.setHeader("X-Cache", "HIT");
      res.type("application/json").send(cached);
      return;
    }
    let songs = await db.listSongs();
    const q = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
    const genre = typeof req.query.genre === "string" ? req.query.genre.trim().toLowerCase() : "";
    const liked = req.query.liked === "true";

    if (q) {
      songs = songs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q) ||
          s.genre.toLowerCase().includes(q)
      );
    }
    if (genre) {
      songs = songs.filter((s) => s.genre.toLowerCase().includes(genre));
    }
    if (liked) {
      songs = songs.filter((s) => s.isLiked);
    }
    const payload = JSON.stringify({ count: songs.length, songs });
    await setCache(cacheKey, payload, 45);
    res.setHeader("X-Cache", "MISS");
    res.type("application/json").send(payload);
  });

  // Live Real Song & Podcast Discovery via iTunes Catalog
  app.get("/api/songs/discover", async (req, res) => {
    const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
    if (!q) {
      res.status(400).json({ error: "Search query 'q' is required." });
      return;
    }

    if (
      isVideoPlatformOrExtension(q) ||
      hasNonMusicVideoSignals(q) ||
      (hasGenericVideoWord(q) && !hasMusicOrPodcastCues(q))
    ) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR, songs: [] });
      return;
    }

    try {
      const [inRes, usRes, podRes] = await Promise.all([
        fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&country=IN&limit=8`
        ).then((r) => (r.ok ? r.json() : { results: [] })),
        fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&country=US&limit=6`
        ).then((r) => (r.ok ? r.json() : { results: [] })),
        fetch(
          `https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=podcast&entity=podcastEpisode&country=IN&limit=4`
        ).then((r) => (r.ok ? r.json() : { results: [] })),
      ]);

      const combined = [
        ...((inRes?.results as Record<string, unknown>[]) || []),
        ...((usRes?.results as Record<string, unknown>[]) || []),
        ...((podRes?.results as Record<string, unknown>[]) || []),
      ];

      const seen = new Set<string>();
      const results: Song[] = [];

      for (const item of combined) {
        const trackId = String(item.trackId || "");
        const previewUrl =
          typeof item.previewUrl === "string" && item.previewUrl
            ? item.previewUrl
            : typeof item.episodeUrl === "string"
            ? item.episodeUrl
            : "";
        const title = typeof item.trackName === "string" ? item.trackName.trim() : "";
        const artist =
          typeof item.artistName === "string" && item.artistName.trim()
            ? item.artistName.trim()
            : typeof item.collectionName === "string"
            ? item.collectionName.trim()
            : "";
        if (!trackId || !previewUrl || !title || !artist || seen.has(trackId)) continue;
        seen.add(trackId);

        const isPodcast = item.wrapperType === "podcastEpisode" || item.kind === "podcast-episode";
        const rawGenre = typeof item.primaryGenreName === "string" ? item.primaryGenreName : "Music";
        const gLower = rawGenre.toLowerCase();
        const tLower = `${title} ${artist}`.toLowerCase();

        let category: Song["category"] = "Global";
        let industry: Song["industry"] = "Hollywood";
        let originalLanguage: Song["originalLanguage"] = "English";

        if (isPodcast) {
          category = "Podcasts";
          industry = "Podcasts";
        } else if (
          gLower.includes("devotional") ||
          tLower.includes("bhajan") ||
          tLower.includes("chalisa") ||
          tLower.includes("aarti") ||
          tLower.includes("kirtan")
        ) {
          category = "Devotional";
          industry = "Devotional";
          originalLanguage = "Hindi";
        } else if (gLower.includes("k-pop")) {
          category = "K-Pop";
          industry = "K-Pop";
          originalLanguage = "Korean";
        } else if (
          gLower.includes("bollywood") ||
          gLower.includes("hindi") ||
          gLower.includes("telugu") ||
          gLower.includes("tamil") ||
          gLower.includes("punjabi") ||
          gLower.includes("indian")
        ) {
          category = "Indian";
          industry = gLower.includes("telugu")
            ? "Tollywood"
            : gLower.includes("tamil")
            ? "Kollywood"
            : gLower.includes("punjabi")
            ? "Punjabi"
            : "Bollywood";
          originalLanguage = gLower.includes("telugu")
            ? "Telugu"
            : gLower.includes("tamil")
            ? "Tamil"
            : gLower.includes("punjabi")
            ? "Punjabi"
            : "Hindi";
        }

        const durationMs = typeof item.trackTimeMillis === "number" ? item.trackTimeMillis : 210000;
        const durationSec = Math.max(30, Math.round(durationMs / 1000));
        const art100 =
          typeof item.artworkUrl600 === "string"
            ? item.artworkUrl600
            : typeof item.artworkUrl100 === "string"
            ? item.artworkUrl100
            : "";
        const coverUrl = art100
          ? art100.replace("100x100bb", "600x600bb")
          : "/src/assets/images/cover_chill_vibes_1795421069329.jpg";
        const year =
          typeof item.releaseDate === "string" && item.releaseDate.length >= 4
            ? Number(item.releaseDate.slice(0, 4)) || new Date().getFullYear()
            : new Date().getFullYear();

        results.push({
          id: `${isPodcast ? "pod" : "song"}-it-${trackId}`,
          title,
          artist,
          album: typeof item.collectionName === "string" ? item.collectionName : "Single",
          durationSec,
          durationLabel: formatDuration(durationSec),
          genre: isPodcast ? "Podcast" : rawGenre,
          mood: "Authentic Track",
          year,
          category,
          industry,
          originalLanguage,
          isAiCreated: tLower.includes("hatsune miku") || tLower.includes("k/da"),
          coverUrl,
          audioUrl: previewUrl,
          isLiked: false,
          likesCount: 1,
          section: "catalog",
          audioProfile: {
            bpm: 104,
            musicalKey: "C Major",
            chordProgression: ["C", "G", "Am", "F"],
            style: "pop",
            rootMidi: 48,
            energy: 0.75,
          },
          credits: {
            performers: [artist],
            producers: [artist],
            songwriters: [artist],
            engineers: ["Official Release"],
            workSummary: `Official release by ${artist}.`,
          },
        });
        if (results.length >= 12) break;
      }

      res.json({ count: results.length, songs: results });
    } catch (err) {
      res.status(502).json({
        error: err instanceof Error ? err.message : "Could not search real song catalog.",
      });
    }
  });

  // Import a discovered or bookmark-detected real song into the database (CORS enabled)
  app.use("/api/songs/import", (_req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Private-Network", "true");
    if (_req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });

  app.post("/api/songs/import", async (req, res) => {
    const raw = sanitizePlainObject<{
      song?: Partial<Song>;
      title?: string;
      artist?: string;
      playlistId?: string;
      sourceUrl?: string;
      youtubeId?: string;
      coverUrl?: string;
      audioUrl?: string;
      genre?: string;
      mediaType?: "Song" | "Podcast";
    }>(req.body);
    let incoming = raw.song;
    let requestedPlaylist: Playlist | null = null;
    if (typeof raw.playlistId === "string" && raw.playlistId.trim()) {
      requestedPlaylist = await db.getPlaylistById(raw.playlistId.trim());
      if (!reqUserCanOwnPlaylist(req as AuthenticatedRequest, requestedPlaylist)) {
        res.status(403).json({ error: "Sign in and choose one of your own playlists." });
        return;
      }
    }
    const rawSourceUrl = typeof raw.sourceUrl === "string" ? raw.sourceUrl.trim() : "";

    if (
      (rawSourceUrl && isVideoPlatformOrExtension(rawSourceUrl)) ||
      (typeof raw.audioUrl === "string" && isVideoPlatformOrExtension(raw.audioUrl))
    ) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    const resolvedYoutubeId =
      (typeof raw.youtubeId === "string" && raw.youtubeId.trim()) ||
      (rawSourceUrl ? extractYouTubeVideoId(rawSourceUrl) : undefined);

    if (!incoming && typeof raw.title === "string" && raw.title.trim()) {
      const rawTitleStr = raw.title.trim();
      const cleanTitle = cleanTrackDisplayTitle(rawTitleStr) || rawTitleStr;
      const rawArtist =
        typeof raw.artist === "string" && raw.artist.trim() ? raw.artist.trim() : "Sonora Listener";

      const isTrustedAudioSource = isTrustedAudioOrRadioPlatform(rawSourceUrl);

      if (isGenericPlatformTitle(rawTitleStr) || hasNonMusicVideoSignals(`${rawTitleStr} ${rawArtist}`)) {
        res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
        return;
      }

      const [matched, lrclibOk] = await Promise.all([
        findAudioForImportedTrack(cleanTitle, rawArtist),
        isTrustedAudioSource
          ? Promise.resolve(true)
          : checkLrclibSongMatch(cleanTitle, rawArtist === "Sonora Listener" ? undefined : rawArtist),
      ]);
      const titleCue = hasMusicOrPodcastCues(rawTitleStr);
      const verified =
        isTrustedAudioSource || Boolean(matched.strictMatch) || lrclibOk || titleCue;

      if (
        !verified ||
        (hasGenericVideoWord(rawTitleStr) && !titleCue && !matched.strictMatch && !lrclibOk)
      ) {
        res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
        return;
      }

      const isPod =
        raw.mediaType === "Podcast" ||
        matched.mediaType === "Podcast" ||
        /\b(podcast|episode|radio|fm|station)\b/i.test(`${rawTitleStr} ${raw.genre || ""} ${rawSourceUrl}`);
      const slug = `${isPod ? "pod" : "ext"}-${cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 48)}`;

      const coverUrl =
        matched.coverUrl ||
        (typeof raw.coverUrl === "string" && raw.coverUrl.trim()) ||
        (resolvedYoutubeId
          ? `https://i.ytimg.com/vi/${resolvedYoutubeId}/hqdefault.jpg`
          : "/src/assets/images/cover_chill_vibes_1795421069329.jpg");
      const audioUrl =
        (typeof raw.audioUrl === "string" && raw.audioUrl.trim()) || matched.audioUrl;
      const finalArtist =
        stripChannelNoise(rawArtist) || matched.artistName || rawArtist || "Featured Artist";
      const durationSec = matched.durationSec || 210;
      const genre = (typeof raw.genre === "string" && raw.genre.trim()) || matched.genre || (isPod ? "Podcast" : "Pop");

      incoming = {
        id: slug,
        title: cleanTitle,
        artist: finalArtist,
        album: isPod ? "Sonora Podcasts" : resolvedYoutubeId ? "YouTube Track" : "Sonora Singles",
        durationSec,
        durationLabel: formatDuration(durationSec),
        genre,
        mood: isPod ? "Podcast Episode" : "Saved Track",
        year: new Date().getFullYear(),
        category: isPod ? "Podcasts" : "Global",
        industry: isPod ? "Podcasts" : "Indie",
        mediaType: isPod ? "Podcast" : "Song",
        sourceUrl: rawSourceUrl || undefined,
        coverUrl,
        audioUrl,
        youtubeId: resolvedYoutubeId,
        isLiked: false,
        likesCount: 1,
        section: "catalog",
        audioProfile: {
          bpm: 100,
          musicalKey: "C Major",
          chordProgression: ["C", "G", "Am", "F"],
          style: "pop",
          rootMidi: 60,
          energy: 0.7,
        },
        credits: {
          performers: [finalArtist],
          producers: [finalArtist],
          songwriters: [finalArtist],
          engineers: ["Sonora Studio"],
          workSummary: `Saved to Sonora library.`,
        },
      };
    }

    if (!incoming || !incoming.id || !incoming.title || !incoming.artist) {
      res.status(400).json({ error: "Valid song payload is required." });
      return;
    }

    let saved = await db.getSongById(incoming.id);
    if (!saved) {
      saved = await db.createSong({
        ...(incoming as Song),
        createdAt: new Date().toISOString(),
      });
    } else if (
      (!saved.audioUrl && incoming.audioUrl) ||
      (!saved.youtubeId && incoming.youtubeId)
    ) {
      saved =
        (await db.updateSong(saved.id, {
          audioUrl: saved.audioUrl || incoming.audioUrl,
          youtubeId: saved.youtubeId || incoming.youtubeId,
          coverUrl: incoming.coverUrl || saved.coverUrl,
        })) || saved;
    }

    if (requestedPlaylist) {
      const songIds = Array.from(new Set([...requestedPlaylist.songIds, saved.id]));
      await db.updatePlaylist(requestedPlaylist.id, { songIds });
    }
    await clearCache("songs:");

    res.status(201).json(saved);
  });

  // Audio download proxy (supports iTunes audio & verified HTTPS podcast audio streams)
  app.get("/api/audio/proxy", async (req, res) => {
    const urlStr = typeof req.query.url === "string" ? req.query.url : "";
    const filename =
      typeof req.query.filename === "string" && req.query.filename.trim()
        ? req.query.filename.replace(/[\\/:*?"<>|]/g, "").trim()
        : "sonora-track.m4a";
    try {
      const parsed = new URL(urlStr);
      if (parsed.protocol !== "https:") {
        res.status(400).json({ error: "HTTPS audio URL required." });
        return;
      }
      const upstream = await fetch(parsed.toString(), { redirect: "follow" });
      if (!upstream.ok) {
        res.status(502).json({ error: "Could not fetch audio stream." });
        return;
      }
      const ct = upstream.headers.get("content-type") || "audio/mp4";
      if (!ct.includes("audio") && !ct.includes("mpeg") && !ct.includes("mp4") && !ct.includes("octet-stream")) {
        res.status(400).json({ error: "URL is not an audio file." });
        return;
      }
      if (!upstream.body) {
        res.status(502).json({ error: "Audio stream is empty." });
        return;
      }
      res.setHeader("Content-Type", ct);
      res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
      Readable.fromWeb(upstream.body as any).pipe(res);
    } catch {
      res.status(400).json({ error: "Invalid audio download URL." });
    }
  });

  app.get("/api/songs/:id", async (req, res) => {
    const song = await db.getSongById(req.params.id);
    if (!song) {
      res.status(404).json({ error: "Song not found." });
      return;
    }
    res.json(song);
  });

  app.post("/api/songs", requireAuth, async (req, res) => {
    const raw = sanitizePlainObject<Record<string, unknown>>(req.body);
    const title = typeof raw.title === "string" ? raw.title.trim() : "";
    const artist = typeof raw.artist === "string" ? raw.artist.trim() : "";
    const audioUrlInput = typeof raw.audioUrl === "string" ? raw.audioUrl.trim() : "";
    if (!title || !artist) {
      res.status(400).json({ error: "Song 'title' and 'artist' are required." });
      return;
    }
    if (
      isVideoPlatformOrExtension(title) ||
      (audioUrlInput && isVideoPlatformOrExtension(audioUrlInput)) ||
      hasNonMusicVideoSignals(`${title} ${artist}`)
    ) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    const durationSec =
      typeof raw.durationSec === "number" && raw.durationSec >= 15 ? raw.durationSec : 210;
    const bpm = typeof raw.bpm === "number" ? raw.bpm : 104;
    const musicalKey = typeof raw.musicalKey === "string" ? raw.musicalKey : "C Major";
    const id =
      typeof raw.id === "string" && raw.id.trim()
        ? raw.id.trim()
        : `song-${crypto.randomUUID().slice(0, 8)}`;

    const newSong: Song = {
      id,
      title,
      artist,
      album: typeof raw.album === "string" ? raw.album.trim() : "Sonora Singles",
      durationSec,
      durationLabel: formatDuration(durationSec),
      genre: typeof raw.genre === "string" ? raw.genre.trim() : "Indie Pop",
      mood: typeof raw.mood === "string" ? raw.mood.trim() : "Warm · Melodic",
      year: typeof raw.year === "number" ? raw.year : new Date().getFullYear(),
      category:
        raw.category === "Indian" ||
        raw.category === "Global" ||
        raw.category === "K-Pop" ||
        raw.category === "Devotional" ||
        raw.category === "Podcasts"
          ? raw.category
          : raw.industry === "Devotional"
          ? "Devotional"
          : raw.industry === "K-Pop"
          ? "K-Pop"
          : raw.industry === "Podcasts"
          ? "Podcasts"
          : raw.industry === "Hollywood" || raw.industry === "Indie"
          ? "Global"
          : "Indian",
      industry:
        raw.industry === "Bollywood" ||
        raw.industry === "Hollywood" ||
        raw.industry === "Tollywood" ||
        raw.industry === "Kollywood" ||
        raw.industry === "Punjabi" ||
        raw.industry === "Devotional" ||
        raw.industry === "K-Pop" ||
        raw.industry === "Podcasts" ||
        raw.industry === "AI & Virtual" ||
        raw.industry === "Indie"
          ? raw.industry
          : undefined,
      isAiCreated: Boolean(raw.isAiCreated),
      originalLanguage:
        raw.originalLanguage === "Hindi" ||
        raw.originalLanguage === "English" ||
        raw.originalLanguage === "Tamil" ||
        raw.originalLanguage === "Telugu" ||
        raw.originalLanguage === "Punjabi" ||
        raw.originalLanguage === "Korean"
          ? raw.originalLanguage
          : undefined,
      coverUrl:
        typeof raw.coverUrl === "string" && raw.coverUrl.trim()
          ? raw.coverUrl.trim()
          : "/src/assets/images/cover_chill_vibes_1795421069329.jpg",
      audioUrl: typeof raw.audioUrl === "string" ? raw.audioUrl : undefined,
      isLiked: Boolean(raw.isLiked),
      likesCount: typeof raw.likesCount === "number" ? raw.likesCount : 1,
      section:
        raw.section === "trending" || raw.section === "queue" ? raw.section : "catalog",
      audioProfile: {
        bpm,
        musicalKey,
        chordProgression: Array.isArray(raw.chordProgression)
          ? (raw.chordProgression as string[])
          : ["Cmaj7", "Am7", "Fmaj7", "G6"],
        style: "pop",
        rootMidi: 57,
        energy: 0.72,
      },
      credits: {
        performers: [`${artist} (Lead Vocals)`],
        producers: ["Independent Studio"],
        songwriters: [artist],
        engineers: ["Sonora Mastering"],
        workSummary: `Added via Sonora Studio API by ${artist}.`,
      },
      createdAt: new Date().toISOString(),
    };

    const created = await db.createSong(newSong);
    await clearCache("songs:");
    eventBus.emitSongCreated(created.id, created.title);
    res.status(201).json(created);
  });

  const handleSongUpdate = async (req: Request, res: Response) => {
    const patch = sanitizePlainObject<Partial<Song>>(req.body);
    if (typeof patch.durationSec === "number") {
      patch.durationLabel = formatDuration(patch.durationSec);
    }
    const updated = await db.updateSong(req.params.id, patch);
    await clearCache("songs:");
    if (!updated) {
      res.status(404).json({ error: "Song not found." });
      return;
    }

    // Keep "Liked Songs" playlist synchronized
    if (typeof patch.isLiked === "boolean") {
      const likedPl = await db.getPlaylistById("pl-liked");
      if (likedPl) {
        const set = new Set(likedPl.songIds);
        if (patch.isLiked) set.add(updated.id);
        else set.delete(updated.id);
        await db.updatePlaylist("pl-liked", { songIds: Array.from(set) });
      }
    }

    res.json(updated);
  };

  app.put("/api/songs/:id", requireAuth, handleSongUpdate);
  app.patch("/api/songs/:id", requireAuth, handleSongUpdate);

  app.delete("/api/songs/:id", requireAdmin, async (req, res) => {
    const deleted = await db.deleteSong(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Song not found." });
      return;
    }
    await clearCache("songs:");
    res.json({ ok: true, deletedId: req.params.id });
  });

  // Playlists CRUD
  app.get("/api/playlists", requireAuth, async (req: AuthenticatedRequest, res) => {
    const all = await db.listPlaylists();
    const playlists = all.filter((playlist) => playlist.ownerEmail === req.user?.email);
    res.json({ count: playlists.length, playlists });
  });

  app.get("/api/playlists/:id", requireAuth, requirePlaylistOwner, async (req, res) => {
    const pl = await db.getPlaylistById(req.params.id);
    if (!pl) {
      res.status(404).json({ error: "Playlist not found." });
      return;
    }
    res.json(pl);
  });

  app.post("/api/playlists", requireAuth, async (req: AuthenticatedRequest, res) => {
    const raw = sanitizePlainObject<Record<string, unknown>>(req.body);
    const name = typeof raw.name === "string" ? raw.name.trim() : "";
    if (!name) {
      res.status(400).json({ error: "Playlist 'name' is required." });
      return;
    }
    const pl: Playlist = {
      id: `pl-${crypto.randomUUID().slice(0, 8)}`,
      name,
      subtitle: typeof raw.subtitle === "string" ? raw.subtitle.trim() : "Custom Sonora Mix",
      tags: Array.isArray(raw.tags)
        ? raw.tags.filter((t): t is string => typeof t === "string")
        : ["Custom"],
      songIds: Array.isArray(raw.songIds)
        ? raw.songIds.filter((s): s is string => typeof s === "string")
        : [],
      coverUrl:
        typeof raw.coverUrl === "string" && raw.coverUrl.trim()
          ? raw.coverUrl.trim()
          : "/src/assets/images/cover_indie_dreams_1795421068063.jpg",
      category: raw.category === "madeForYou" ? "madeForYou" : "sidebar",
      isLiked: Boolean(raw.isLiked),
      ownerEmail: req.user?.email,
      createdAt: new Date().toISOString(),
    };
    const created = await db.createPlaylist(pl);
    res.status(201).json(created);
  });

  app.put("/api/playlists/:id", requireAuth, requirePlaylistOwner, async (req, res) => {
    const patch = sanitizePlainObject<Partial<Playlist>>(req.body);
    const updated = await db.updatePlaylist(req.params.id, patch);
    if (!updated) {
      res.status(404).json({ error: "Playlist not found." });
      return;
    }
    res.json(updated);
  });

  app.post("/api/playlists/:id/songs", requireAuth, requirePlaylistOwner, async (req, res) => {
    const body = sanitizePlainObject<{ songId: string }>(req.body);
    const songId = typeof body.songId === "string" ? body.songId : "";
    if (!songId) {
      res.status(400).json({ error: "songId is required." });
      return;
    }
    const pl = await db.getPlaylistById(req.params.id);
    if (!pl) {
      res.status(404).json({ error: "Playlist not found." });
      return;
    }
    const songIds = Array.from(new Set([...pl.songIds, songId]));
    const updated = await db.updatePlaylist(pl.id, { songIds });
    res.json(updated);
  });

  app.delete("/api/playlists/:id/songs/:songId", requireAuth, requirePlaylistOwner, async (req, res) => {
    const pl = await db.getPlaylistById(req.params.id);
    if (!pl) {
      res.status(404).json({ error: "Playlist not found." });
      return;
    }
    const songIds = pl.songIds.filter((id) => id !== req.params.songId);
    const updated = await db.updatePlaylist(pl.id, { songIds });
    res.json(updated);
  });

  app.delete("/api/playlists/:id", requireAuth, requirePlaylistOwner, async (req, res) => {
    const deleted = await db.deletePlaylist(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Playlist not found." });
      return;
    }
    res.json({ ok: true, deletedId: req.params.id });
  });

  // Queue Endpoints
  app.get("/api/queue", async (_req, res) => {
    const queue = await db.getQueue();
    res.json(queue);
  });

  app.put("/api/queue", async (req, res) => {
    const body = sanitizePlainObject<{ songIds?: string[]; currentSongId?: string }>(req.body);
    const patch: { songIds?: string[]; currentSongId?: string } = {};
    if (Array.isArray(body.songIds)) {
      patch.songIds = body.songIds.filter((s): s is string => typeof s === "string");
    }
    if (typeof body.currentSongId === "string") {
      patch.currentSongId = body.currentSongId;
    }
    const updated = await db.updateQueue(patch);
    res.json(updated);
  });

  // Theme Preferences (Light/Dark + Color Picker)
  app.get("/api/preferences", async (_req, res) => {
    const prefs = await db.getPreferences();
    res.json(prefs);
  });

  app.put("/api/preferences", async (req, res) => {
    const body = sanitizePlainObject<Partial<ThemePreferences>>(req.body);
    const patch: Partial<ThemePreferences> = {};
    if (body.themeMode === "light" || body.themeMode === "dark") {
      patch.themeMode = body.themeMode;
    }
    if (typeof body.presetId === "string") patch.presetId = body.presetId;
    if (typeof body.accentColor === "string" && /^#[0-9a-fA-F]{6}$/.test(body.accentColor)) {
      patch.accentColor = body.accentColor;
    }
    if (typeof body.surfaceTint === "string" && /^#[0-9a-fA-F]{6}$/.test(body.surfaceTint)) {
      patch.surfaceTint = body.surfaceTint;
    }
    const updated = await db.updatePreferences(patch);
    res.json(updated);
  });

  // Song Analysis (Cached + CORS for Bookmark Symbol)
  app.use("/api/analyses", (_req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Private-Network", "true");
    if (_req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get("/api/analyses", async (_req, res) => {
    const rawList = await db.listAnalyses();
    const analyses = rawList.map((a) => normalizeSongAnalysis(a));
    res.json({ count: analyses.length, analyses });
  });

  app.get("/api/analyses/:songId", async (req, res) => {
    const existing = await db.getAnalysisBySongId(req.params.songId);
    if (!existing) {
      res.status(404).json({ error: "No saved analysis for this song yet." });
      return;
    }
    res.json(normalizeSongAnalysis(existing));
  });

  app.post("/api/analyses/analyze", rateLimit({ windowMs: 60_000, max: 12, keyPrefix: "ai-analysis" }), async (req, res) => {
    const body = sanitizePlainObject<{
      songId?: string;
      title?: string;
      artist?: string;
      genre?: string;
      sourceUrl?: string;
      hasAudio?: boolean;
      language?: AnalysisLanguage;
      lyricsSnippet?: string;
      audioContextNotes?: string;
      forceRefresh?: boolean;
    }>(req.body);

    const validLangs: AnalysisLanguage[] = ["English", "Hindi", "Punjabi", "Marathi"];
    const language: AnalysisLanguage = validLangs.includes(body.language as AnalysisLanguage)
      ? (body.language as AnalysisLanguage)
      : "English";

    const songId = typeof body.songId === "string" ? body.songId.trim() : "";
    let songRecord = songId ? await db.getSongById(songId) : null;
    const rawTitleInput = typeof body.title === "string" ? body.title.trim() : "";
    const rawSourceUrl = typeof body.sourceUrl === "string" ? body.sourceUrl.trim() : "";

    if (
      (rawSourceUrl && isVideoPlatformOrExtension(rawSourceUrl)) ||
      (rawTitleInput && isVideoPlatformOrExtension(rawTitleInput))
    ) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    if (!songRecord && rawTitleInput) {
      const norm = cleanTrackDisplayTitle(rawTitleInput).toLowerCase();
      if (norm && norm.length >= 3) {
        const all = await db.listSongs();
        songRecord =
          all.find(
            (s) =>
              s.title.toLowerCase() === norm ||
              (norm.length >= 4 && s.title.toLowerCase().includes(norm))
          ) || null;
      }
    }

    const title = rawTitleInput || songRecord?.title || "";
    const artist =
      (typeof body.artist === "string" && body.artist.trim()) ||
      songRecord?.artist ||
      "Unknown Artist";

    if (!title || isGenericPlatformTitle(title)) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    const combinedText = `${title} ${artist} ${body.genre || ""}`;
    const isYouTubeSource =
      /(youtube\.com|youtu\.be)/i.test(rawSourceUrl) && !/music\.youtube\.com/i.test(rawSourceUrl);
    const isTrustedAudioSource =
      Boolean(songRecord) ||
      isTrustedAudioOrRadioPlatform(rawSourceUrl) ||
      (Boolean(body.hasAudio) && !isYouTubeSource && !isVideoPlatformOrExtension(rawSourceUrl));

    if (!songRecord && hasNonMusicVideoSignals(combinedText)) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    // For unverified YouTube videos/shorts or unknown titles (not in Sonora catalog & not trusted audio/radio),
    // require verified Song/Podcast/Radio match
    if (!isTrustedAudioSource && !body.lyricsSnippet) {
      const [enriched, lrclibOk] = await Promise.all([
        findAudioForImportedTrack(title, artist),
        checkLrclibSongMatch(title, artist === "Unknown Artist" ? undefined : artist),
      ]);
      const titleCue = hasMusicOrPodcastCues(title);
      const verified = Boolean(enriched.strictMatch) || lrclibOk || titleCue;

      if (
        !verified ||
        (hasGenericVideoWord(title) && !titleCue && !enriched.strictMatch && !lrclibOk) ||
        (isYouTubeSource && !verified)
      ) {
        res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
        return;
      }
    }

    const baseSongId =
      songId || `custom-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const storageId = language === "English" ? baseSongId : `${baseSongId}::${language}`;

    if (!body.forceRefresh && !body.lyricsSnippet && !body.audioContextNotes) {
      const cached = await db.getAnalysisBySongId(storageId);
      if (
        cached &&
        cached.creationType &&
        cached.artistBrief &&
        cached.lyricsOverview &&
        !isStaleLocalizedAnalysis(cached, language)
      ) {
        res.json(normalizeSongAnalysis(cached));
        return;
      }

      // If requesting Hindi/Punjabi/Marathi and English base already exists, generate cleanly in target language
      if (language !== "English") {
        const baseCached = await db.getAnalysisBySongId(baseSongId);
        if (baseCached && baseCached.creationType && baseCached.artistBrief && baseCached.lyricsOverview) {
          try {
            const translated = await translateAnalysisWithGemini({
              sourceAnalysis: normalizeSongAnalysis(baseCached),
              targetLanguage: language,
              targetStorageId: storageId,
              songRecord,
            });
            const saved = await db.upsertAnalysis(translated);
            res.json(saved);
            return;
          } catch (err) {
            res.status(502).json({ error: extractReadableGeminiError(err) });
            return;
          }
        }
      }
    }

    try {
      const analysis = await analyzeTrackWithGemini({
        songId: storageId,
        baseSongId,
        language,
        title,
        artist,
        genre:
          typeof body.genre === "string" && body.genre.trim()
            ? body.genre.trim()
            : songRecord
            ? `${songRecord.category || songRecord.genre}`
            : undefined,
        lyricsSnippet: typeof body.lyricsSnippet === "string" ? body.lyricsSnippet : undefined,
        audioContextNotes:
          typeof body.audioContextNotes === "string" ? body.audioContextNotes : undefined,
        songRecord,
      });

      const saved = await db.upsertAnalysis(analysis);
      res.json(saved);
    } catch (err) {
      res.status(502).json({ error: extractReadableGeminiError(err) });
    }
  });

  // Postman Collection Download
  app.get("/api/postman-collection", (req, res) => {
    const baseUrl = getBaseUrl(req);
    const collection = buildPostmanCollection(baseUrl);
    res.setHeader("Content-Type", "application/json");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="Sonora_API.postman_collection.json"'
    );
    res.send(JSON.stringify(collection, null, 2));
  });

  // Resolve YouTube / Spotify / SoundCloud URLs or search queries
  app.use("/api/extension/resolve-url", (_req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Access-Control-Allow-Private-Network", "true");
    if (_req.method === "OPTIONS") {
      res.status(204).end();
      return;
    }
    next();
  });

  app.post("/api/extension/resolve-url", rateLimit({ windowMs: 60_000, max: 20, keyPrefix: "extension-resolve" }), async (req, res) => {
    const body = sanitizePlainObject<{ input?: string; artistHint?: string }>(req.body);
    const rawInput = typeof body.input === "string" ? body.input.trim() : "";
    const artistHint = typeof body.artistHint === "string" ? body.artistHint.trim() : "";
    if (!rawInput) {
      res.status(400).json({ error: "Please enter a song name, podcast name, or music/podcast link." });
      return;
    }

    if (isVideoPlatformOrExtension(rawInput)) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    let title = rawInput;
    let artist = artistHint || "";
    let coverUrl = "";
    let genre = "";
    let youtubeId: string | undefined;
    let rawOembedTitle = "";
    let rawOembedAuthor = "";

    const isUrl = /^https?:\/\//i.test(rawInput);
    const isSpotifyOrAudioPlatform = isUrl && isTrustedAudioOrRadioPlatform(rawInput);

    if (isUrl) {
      youtubeId = extractYouTubeVideoId(rawInput);
      if (!youtubeId && !isSpotifyOrAudioPlatform) {
        res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
        return;
      }
      try {
        const parsed = new URL(rawInput);
        const host = parsed.hostname.toLowerCase();
        let oembedEndpoint = "";
        if (youtubeId && (host.includes("youtube.com") || host.includes("youtu.be"))) {
          const watchUrl = `https://www.youtube.com/watch?v=${youtubeId}`;
          oembedEndpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`;
        } else if (host.includes("spotify.com")) {
          oembedEndpoint = `https://open.spotify.com/oembed?url=${encodeURIComponent(rawInput)}`;
        } else if (host.includes("soundcloud.com")) {
          oembedEndpoint = `https://soundcloud.com/oembed?format=json&url=${encodeURIComponent(rawInput)}`;
        }
        if (oembedEndpoint) {
          const oeRes = await fetch(oembedEndpoint, { signal: AbortSignal.timeout(3000) });
          if (oeRes.ok) {
            const oe = (await oeRes.json()) as {
              title?: string;
              author_name?: string;
              thumbnail_url?: string;
            };
            if (oe.title) {
              rawOembedTitle = oe.title;
              title = cleanTrackDisplayTitle(oe.title);
            }
            if (oe.author_name) {
              rawOembedAuthor = oe.author_name;
              if (!artist) {
                artist = oe.author_name.replace(/\s*-\s*Topic$/i, "").trim();
              }
            }
            if (oe.thumbnail_url) coverUrl = oe.thumbnail_url;
          }
        }
        if (host.includes("spotify.com") && (!rawOembedTitle || !artist)) {
          const spMeta = await fetchSpotifyPageMetadata(rawInput);
          if (!rawOembedTitle && spMeta.title) {
            rawOembedTitle = spMeta.title;
            title = spMeta.title;
          }
          if (!artist && spMeta.artist) {
            rawOembedAuthor = spMeta.artist;
            artist = spMeta.artist;
          }
          if (!coverUrl && spMeta.coverUrl) coverUrl = spMeta.coverUrl;
        }
      } catch {
        // Fallback to query parsing below
      }
    }

    const combinedText = `${rawOembedTitle || rawInput} ${rawOembedAuthor || artist}`;
    if (
      (!rawOembedTitle && isUrl && isSpotifyOrAudioPlatform && /^https?:\/\//i.test(title)) ||
      isGenericPlatformTitle(rawOembedTitle || title) ||
      hasNonMusicVideoSignals(combinedText)
    ) {
      if (isUrl && isSpotifyOrAudioPlatform && /^https?:\/\//i.test(title)) {
        try {
          const slugSegs = new URL(rawInput).pathname
            .split("/")
            .filter((s) => s && !/^(track|song|album|playlist|radio|station|listen|episode|show|podcast|in)$/i.test(s) && !/^[a-z0-9]{16,}$/i.test(s));
          const candidateSlug = slugSegs[0]
            ? decodeURIComponent(slugSegs[0]).replace(/[-_]+/g, " ").trim()
            : "";
          if (candidateSlug && candidateSlug.length >= 2) {
            title = candidateSlug;
          } else if (/open\.spotify\.com\/(episode|show)/i.test(rawInput) || /podcast/i.test(rawInput)) {
            title = "Podcast Episode";
          } else if (/radio|fm|tunein|mirchi/i.test(rawInput)) {
            title = "Live Radio Station";
          } else {
            title = "Audio Track";
          }
        } catch {
          title = "Audio Track";
        }
      } else {
        res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
        return;
      }
    }

    const [enriched, lrclibOk] = await Promise.all([
      findAudioForImportedTrack(title, artist),
      checkLrclibSongMatch(title, artist),
    ]);
    const titleCue = hasMusicOrPodcastCues(rawOembedTitle || title);
    const verified =
      Boolean(enriched.strictMatch) ||
      lrclibOk ||
      isSpotifyOrAudioPlatform ||
      titleCue;

    // Reject videos that are neither a recognized song nor a podcast
    if (
      (hasGenericVideoWord(rawOembedTitle || title) &&
        !titleCue &&
        !enriched.strictMatch &&
        !lrclibOk) ||
      (youtubeId && !isSpotifyOrAudioPlatform && !verified) ||
      (!isUrl && !verified)
    ) {
      res.status(400).json({ error: NOT_SONG_OR_PODCAST_ERROR });
      return;
    }

    if (enriched.matchedTitle && (enriched.strictMatch || !isSpotifyOrAudioPlatform)) {
      title = enriched.matchedTitle;
    } else if (title.includes(" - ")) {
      const parts = title.split(" - ");
      if (parts.length >= 2 && parts[0].length < 40) {
        if (!stripChannelNoise(artist)) {
          artist = parts[0].trim();
        }
        title = parts.slice(1).join(" - ").trim();
      }
    }

    if (enriched.artistName && enriched.strictMatch && (!artist || !stripChannelNoise(artist))) {
      artist = enriched.artistName;
    }
    if (!coverUrl && enriched.coverUrl) coverUrl = enriched.coverUrl;
    if (!coverUrl && youtubeId) coverUrl = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
    if (enriched.genre) genre = enriched.genre;

    const mediaType: "Song" | "Podcast" =
      enriched.mediaType === "Podcast" ||
      /podcast|episode/i.test(`${rawInput} ${rawOembedTitle} ${genre}`) ||
      /open\.spotify\.com\/(episode|show)/i.test(rawInput)
        ? "Podcast"
        : "Song";

    res.json({
      title: cleanTrackDisplayTitle(title) || title || rawInput,
      artist: artist || "Featured Artist",
      coverUrl,
      genre: genre || (mediaType === "Podcast" ? "Podcast" : undefined),
      mediaType,
      youtubeId,
      audioUrl: enriched.audioUrl,
      sourceUrl: isUrl ? rawInput : undefined,
    });
  });

  // Standalone Bookmark Bar Drag Page (bypasses iframe drag restrictions in browser)
  app.get("/bookmark", (req, res) => {
    const baseUrl = getBaseUrl(req);
    const href = buildSonoraBookmarkletHref(baseUrl);
    const safeHrefAttr = href.replace(/"/g, "&quot;");
    const safeHrefJson = JSON.stringify(href);
    const sonoraSvg = `<svg viewBox="0 0 36 28" width="24" height="20" fill="none" aria-hidden="true"><path d="M18 14C13 8 5 4 3 9C1 14 7 19 18 14Z" fill="#fff" fill-opacity="0.45" stroke="#fff" stroke-width="2"/><path d="M18 14C23 8 31 4 33 9C35 14 29 19 18 14Z" fill="#fff" fill-opacity="0.45" stroke="#fff" stroke-width="2"/><path d="M16 15L11 26M20 15L25 26" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/><circle cx="18" cy="14" r="3.4" fill="#fff"/></svg>`;
    const accentSvg = `<svg viewBox="0 0 36 28" width="28" height="22" fill="none" aria-hidden="true"><path d="M18 14C13 8 5 4 3 9C1 14 7 19 18 14Z" fill="#B86B77" fill-opacity="0.45" stroke="#B86B77" stroke-width="2"/><path d="M18 14C23 8 31 4 33 9C35 14 29 19 18 14Z" fill="#B86B77" fill-opacity="0.45" stroke="#B86B77" stroke-width="2"/><path d="M16 15L11 26M20 15L25 26" stroke="#B86B77" stroke-width="2.1" stroke-linecap="round"/><circle cx="18" cy="14" r="3.4" fill="#B86B77"/></svg>`;
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Bookmark — Sonora</title>
  <style>
    body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:#FAF3EE;color:#38282B;font-family:system-ui,-apple-system,sans-serif}
    .card{max-width:520px;width:100%;background:#FFFBF8;border:1px solid rgba(184,107,119,0.3);border-radius:24px;padding:32px;text-align:center;box-shadow:0 20px 45px rgba(56,40,43,0.12)}
    h1{margin:0 0 10px;font-size:24px;color:#38282B;display:inline-flex;align-items:center;gap:10px;justify-content:center}
    p{margin:0 0 20px;font-size:15px;color:#75595F;line-height:1.55}
    .drag-box{border:1.5px dashed rgba(184,107,119,0.45);border-radius:18px;padding:24px;background:#FAF3EE;margin-bottom:20px}
    .pill{display:inline-flex;align-items:center;gap:10px;padding:14px 28px;border-radius:16px;background:#B86B77;color:#fff;font-weight:700;font-size:16px;text-decoration:none;cursor:grab;box-shadow:0 8px 20px rgba(184,107,119,0.35)}
    .pill:active{cursor:grabbing}
    .steps{text-align:left;font-size:14.5px;color:#38282B;line-height:1.75;margin:16px 0 0;padding-left:20px}
    .btn{border:1px solid rgba(184,107,119,0.35);background:#FFFBF8;color:#38282B;border-radius:999px;padding:10px 20px;font-size:14px;font-weight:600;cursor:pointer}
    .note{margin-top:12px;font-size:13px;color:#16a34a;font-weight:600;min-height:18px}
  </style>
</head>
<body>
  <div class="card">
    <h1>${accentSvg}<span>Bookmark</span></h1>
    <p>Drag the Bookmark button below straight up to your Bookmarks Bar.</p>
    <div class="drag-box">
      <a id="sonora-drag" class="pill" draggable="true" href="${safeHrefAttr}">${sonoraSvg}<span>Bookmark</span></a>
      <ol class="steps">
        <li>Press <strong>Ctrl + Shift + B</strong> (Windows) or <strong>Cmd + Shift + B</strong> (Mac) so your Bookmarks Bar is visible.</li>
        <li>Drag <strong>Bookmark</strong> up onto your Bookmarks Bar.</li>
        <li>Play any song or podcast on YouTube &amp; click <strong>Bookmark</strong> for track info and quick add to Sonora.</li>
      </ol>
    </div>
    <button class="btn" id="copy-btn" type="button">Copy Bookmark URL</button>
    <div class="note" id="note"></div>
  </div>
  <script>
    var href=${safeHrefJson};
    var dragEl=document.getElementById("sonora-drag");
    dragEl.addEventListener("dragstart",function(e){
      if(e.dataTransfer){
        e.dataTransfer.effectAllowed="copyLink";
        e.dataTransfer.setData("text/uri-list",href);
        e.dataTransfer.setData("text/plain",href);
      }
    });
    dragEl.addEventListener("click",function(e){
      e.preventDefault();
      document.getElementById("note").textContent="Drag Bookmark up to your Bookmarks Bar (or copy the URL below).";
    });
    document.getElementById("copy-btn").addEventListener("click",function(){
      navigator.clipboard.writeText(href).then(function(){
        document.getElementById("note").textContent="Copied! Press Ctrl+D, click More/Edit, and paste into URL.";
      });
    });
  </script>
</body>
</html>`);
  });

  // Browser Extension (.zip) Direct Download
  app.get("/api/extension/download", async (req, res) => {
    try {
      const baseUrl = getBaseUrl(req);
      const zipBuffer = await buildSonoraExtensionZip(baseUrl);
      res.setHeader("Content-Type", "application/zip");
      res.setHeader(
        "Content-Disposition",
        'attachment; filename="sonora-extension.zip"'
      );
      res.send(zipBuffer);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : "Failed to package browser extension.",
      });
    }
  });

  // Centralized API error handler (async route rejections are forwarded by express-async-errors).
  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      next(err);
      return;
    }
    const statusCode =
      typeof err === "object" && err !== null && "status" in err && typeof (err as { status?: unknown }).status === "number"
        ? (err as { status: number }).status
        : 500;
    console.error(`[Sonora Error] ${req.method} ${req.path}:`, err);
    res.status(statusCode).json({
      error: statusCode >= 500 ? "An unexpected server error occurred." : (err instanceof Error ? err.message : "Request failed."),
    });
  });

  // Vite Dev Middleware or Static Production Build
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });
    app.get("/@vite/client", async (_req, res, next) => {
      try {
        const result = await vite.transformRequest("/@vite/client");
        if (!result?.code) {
          next();
          return;
        }
        const safeCode = result.code
          .replace(/await wsTransport\.connect\(handlers\);/g, "return;")
          .replace(/await wsTransport\.disconnect\(\);/g, "return;")
          .replace(/wsTransport\.send\(data\);/g, "return;");
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        res.send(safeCode);
      } catch {
        next();
      }
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  const listenOnPort = (port: number) => {
    const srv = app.listen(port, "0.0.0.0", () => {
      console.log(`[Sonora] Server running on http://localhost:${port}`);
    });
    srv.on("error", (err: NodeJS.ErrnoException) => {
      if (err.code === "EADDRINUSE" && port < PORT + 20) {
        console.warn(`[Sonora] Port ${port} is busy, trying http://localhost:${port + 1}...`);
        listenOnPort(port + 1);
        return;
      }
      throw err;
    });
  };
  listenOnPort(PORT);
}

startServer().catch((err) => {
  console.error("Failed to start Sonora server:", err);
  process.exit(1);
});
