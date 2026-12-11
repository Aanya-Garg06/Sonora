import fs from "fs";
import path from "path";
import mongoose, { Schema, type Model } from "mongoose";
import type {
  Playlist,
  Song,
  SongAnalysis,
  ThemePreferences,
  UserPublic,
} from "../src/types/music.js";
import {
  DEFAULT_PREFERENCES,
  SEED_ANALYSES,
  SEED_PLAYLISTS,
  SEED_SONGS,
} from "./seed.js";

export interface StoredUser extends UserPublic {
  passwordHash: string;
  salt: string;
}

export interface StoredPasswordReset {
  email: string;
  tokenHash: string;
  expiresAt: string;
  used: boolean;
}

export interface QueueState {
  id: string;
  songIds: string[];
  currentSongId: string;
}

interface LocalDbFile {
  songs: Song[];
  playlists: Playlist[];
  queue: QueueState;
  analyses: SongAnalysis[];
  users: StoredUser[];
  passwordResets: StoredPasswordReset[];
  preferences: ThemePreferences;
}

const DATA_DIR = path.resolve(process.cwd(), "data");
const LOCAL_DB_PATH = path.join(DATA_DIR, "sonora-db.json");

// Mongoose Schemas (used whenever MONGODB_URI is configured and reachable)
const SongSchema = new Schema<Song>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    artist: { type: String, required: true },
    album: { type: String, default: "Single" },
    durationSec: { type: Number, default: 210 },
    durationLabel: { type: String, default: "3:30" },
    genre: { type: String, default: "Pop" },
    mood: { type: String, default: "Warm" },
    year: { type: Number, default: 2025 },
    coverUrl: { type: String, default: "/src/assets/images/cover_chill_vibes_1795421069329.jpg" },
    audioUrl: { type: String },
    youtubeId: { type: String },
    sourceUrl: { type: String },
    mediaType: { type: String },
    category: { type: String },
    industry: { type: String },
    originalLanguage: { type: String },
    isAiCreated: { type: Boolean, default: false },
    sampleLyrics: { type: [Schema.Types.Mixed] },
    isLiked: { type: Boolean, default: false },
    likesCount: { type: Number, default: 0 },
    section: { type: String, default: "catalog" },
    audioProfile: { type: Schema.Types.Mixed, required: true },
    credits: { type: Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);
SongSchema.index({ title: "text", artist: "text", genre: "text" });
SongSchema.index({ genre: 1, category: 1 });

const PlaylistSchema = new Schema<Playlist>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: { type: String, default: "" },
    tags: { type: [String], default: [] },
    displayCountLabel: { type: String },
    songIds: { type: [String], default: [] },
    coverUrl: { type: String, default: "/src/assets/images/cover_chill_vibes_1795421069329.jpg" },
    category: { type: String, default: "sidebar" },
    isLiked: { type: Boolean, default: false },
    ownerEmail: { type: String },
  },
  { timestamps: true }
);
PlaylistSchema.index({ ownerEmail: 1, createdAt: -1 });

const QueueSchema = new Schema<QueueState>({
  id: { type: String, required: true, unique: true },
  songIds: { type: [String], default: [] },
  currentSongId: { type: String, required: true },
});

const AnalysisSchema = new Schema<SongAnalysis>(
  {
    songId: { type: String, required: true, unique: true },
    baseSongId: { type: String },
    language: { type: String, default: "English" },
    songTitle: { type: String, required: true },
    artist: { type: String, required: true },
    source: { type: String, default: "gemini" },
    creationType: { type: String, default: "Human Created" },
    creationSummary: { type: String, default: "" },
    artistName: { type: String, default: "" },
    artistBrief: { type: String, default: "" },
    lyricsOverview: { type: String, default: "" },
    keyLines: { type: Schema.Types.Mixed, default: [] },
    alternateVersion: { type: Schema.Types.Mixed },
    createdAt: { type: String, required: true },
  },
  { strict: false }
);
AnalysisSchema.index({ songId: 1 }, { unique: true });

const UserSchema = new Schema<StoredUser>({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  passwordHash: { type: String, required: true },
  salt: { type: String, required: true },
  avatarUrl: { type: String, default: "/src/assets/images/cover_espresso_glam_1795421095099.jpg" },
  createdAt: { type: String, required: true },
});

const PasswordResetSchema = new Schema<StoredPasswordReset>({
  email: { type: String, required: true },
  tokenHash: { type: String, required: true, unique: true },
  expiresAt: { type: String, required: true },
  used: { type: Boolean, default: false },
});

const PreferenceSchema = new Schema<ThemePreferences>({
  id: { type: String, required: true, unique: true },
  themeMode: { type: String, default: "light" },
  presetId: { type: String, default: "rose-scrapbook" },
  accentColor: { type: String, default: "#B86B77" },
  surfaceTint: { type: String, default: "#FAF3EE" },
});

let SongModel: Model<Song>;
let PlaylistModel: Model<Playlist>;
let QueueModel: Model<QueueState>;
let AnalysisModel: Model<SongAnalysis>;
let UserModel: Model<StoredUser>;
let PasswordResetModel: Model<StoredPasswordReset>;
let PreferenceModel: Model<ThemePreferences>;

let usingMongo = false;
let mongoDbName = "sonora";

function getInitialLocalDb(): LocalDbFile {
  return {
    songs: structuredClone(SEED_SONGS),
    playlists: structuredClone(SEED_PLAYLISTS),
    queue: {
      id: "default-queue",
      songIds: [
        "song-apna-bana-le",
        "song-espresso",
        "song-butta-bomma",
        "song-arabic-kuthu",
        "song-295",
      ],
      currentSongId: "song-apna-bana-le",
    },
    analyses: structuredClone(SEED_ANALYSES),
    users: [],
    passwordResets: [],
    preferences: structuredClone(DEFAULT_PREFERENCES),
  };
}

function readLocalDb(): LocalDbFile {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LOCAL_DB_PATH)) {
    const initial = getInitialLocalDb();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
  try {
    const raw = fs.readFileSync(LOCAL_DB_PATH, "utf-8");
    return JSON.parse(raw) as LocalDbFile;
  } catch {
    const initial = getInitialLocalDb();
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

function writeLocalDb(data: LocalDbFile): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

export function sanitizePlainObject<T extends Record<string, unknown>>(obj: unknown): Partial<T> {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    return {};
  }
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith("$") || k.includes(".")) continue;
    clean[k] = v;
  }
  return clean as Partial<T>;
}

export async function initDatabase(): Promise<void> {
  const configuredUri = (process.env.MONGODB_URI || "").trim();
  const candidateUris = configuredUri
    ? [configuredUri]
    : ["mongodb://127.0.0.1:27017/sonora", "mongodb://localhost:27017/sonora"];

  mongoose.set("strictQuery", true);
  for (const uri of candidateUris) {
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: configuredUri ? 5000 : 1200,
      });
      usingMongo = true;
      mongoDbName = mongoose.connection.name || "sonora";

      SongModel = mongoose.models.Song || mongoose.model<Song>("Song", SongSchema);
      PlaylistModel = mongoose.models.Playlist || mongoose.model<Playlist>("Playlist", PlaylistSchema);
      QueueModel = mongoose.models.QueueState || mongoose.model<QueueState>("QueueState", QueueSchema);
      AnalysisModel = mongoose.models.Analysis || mongoose.model<SongAnalysis>("Analysis", AnalysisSchema);
      UserModel = mongoose.models.User || mongoose.model<StoredUser>("User", UserSchema);
      PasswordResetModel =
        mongoose.models.PasswordReset ||
        mongoose.model<StoredPasswordReset>("PasswordReset", PasswordResetSchema);
      PreferenceModel =
        mongoose.models.Preference ||
        mongoose.model<ThemePreferences>("Preference", PreferenceSchema);

      // Migrate any existing local JSON store records into MongoDB so nothing is lost or empty
      if (fs.existsSync(LOCAL_DB_PATH)) {
        try {
          const localData = readLocalDb();
          for (const s of localData.songs || []) {
            await SongModel.updateOne({ id: s.id }, { $setOnInsert: s }, { upsert: true });
          }
          for (const a of localData.analyses || []) {
            await AnalysisModel.updateOne({ songId: a.songId }, { $setOnInsert: a }, { upsert: true });
          }
          for (const p of localData.playlists || []) {
            if (p.ownerEmail || !p.id.startsWith("pl-")) {
              await PlaylistModel.updateOne({ id: p.id }, { $setOnInsert: p }, { upsert: true });
            }
          }
          for (const u of localData.users || []) {
            await UserModel.updateOne({ email: u.email.toLowerCase() }, { $setOnInsert: u }, { upsert: true });
          }
        } catch {
          // Ignore partial migration error and continue seeding
        }
      }

      for (const seedSong of SEED_SONGS) {
        const exists = await SongModel.findOne({ id: seedSong.id }).lean();
        if (!exists) {
          await SongModel.create(seedSong);
        } else if (!exists.audioUrl || !exists.category || !exists.industry) {
          await SongModel.updateOne(
            { id: seedSong.id },
            {
              $set: {
                title: seedSong.title,
                artist: seedSong.artist,
                album: seedSong.album,
                coverUrl: seedSong.coverUrl,
                audioUrl: seedSong.audioUrl,
                category: seedSong.category,
                industry: seedSong.industry,
                originalLanguage: seedSong.originalLanguage,
                isAiCreated: seedSong.isAiCreated,
                sampleLyrics: seedSong.sampleLyrics,
              },
            }
          );
        }
      }

      // Remove old synthetic-only seed songs that lack audioUrl
      await SongModel.deleteMany({
        id: { $in: ["song-golden-hour-drive", "song-kiss-me"] },
      });

      // Remove system-seeded default playlists so users build their own playlists
      await PlaylistModel.deleteMany({
        id: { $regex: /^pl-/ },
        ownerEmail: { $exists: false },
      });
      await PlaylistModel.deleteMany({
        id: { $regex: /^pl-/ },
        ownerEmail: null,
      });

      const qCount = await QueueModel.countDocuments();
      if (qCount === 0) {
        await QueueModel.create({
          id: "default-queue",
          songIds: [
            "song-apna-bana-le",
            "song-espresso",
            "song-butta-bomma",
            "song-arabic-kuthu",
            "song-295",
          ],
          currentSongId: "song-apna-bana-le",
        });
      }

      for (const seedAn of SEED_ANALYSES) {
        const exists = await AnalysisModel.findOne({ songId: seedAn.songId }).lean();
        if (!exists || !exists.creationType || !exists.artistBrief || !exists.lyricsOverview) {
          await AnalysisModel.findOneAndUpdate(
            { songId: seedAn.songId },
            { $set: seedAn },
            { upsert: true }
          );
        }
      }

      const prefCount = await PreferenceModel.countDocuments();
      if (prefCount === 0) {
        await PreferenceModel.create(DEFAULT_PREFERENCES);
      }

      console.log(`[Sonora DB] Connected to MongoDB (${mongoDbName})`);
      return;
    } catch (err) {
      usingMongo = false;
      if (configuredUri) {
        console.warn(
          "[Sonora DB] Could not reach MONGODB_URI; using persistent local store (./data/harmony-db.json):",
          err instanceof Error ? err.message : err
        );
      }
    }
  }

  console.log("[Sonora DB] Persistent local JSON store active (./data/harmony-db.json)");

  // Sync real songs, remove synthetic-only placeholders, and remove unowned system playlists
  const store = readLocalDb();
  let changed = false;

  const removedIds = new Set(["song-golden-hour-drive", "song-kiss-me"]);
  const filteredSongs = store.songs.filter((s) => !removedIds.has(s.id));
  if (filteredSongs.length !== store.songs.length) {
    store.songs = filteredSongs;
    changed = true;
  }

  const songMap = new Map(store.songs.map((s) => [s.id, s]));
  for (const seedSong of SEED_SONGS) {
    const existing = songMap.get(seedSong.id);
    if (!existing) {
      store.songs.push(seedSong);
      changed = true;
    } else if (
      !existing.audioUrl ||
      !existing.category ||
      !existing.industry ||
      !existing.originalLanguage ||
      (!existing.sampleLyrics && seedSong.sampleLyrics)
    ) {
      existing.title = seedSong.title;
      existing.artist = seedSong.artist;
      existing.album = seedSong.album;
      existing.coverUrl = seedSong.coverUrl;
      existing.audioUrl = seedSong.audioUrl;
      existing.category = seedSong.category;
      existing.industry = seedSong.industry;
      existing.originalLanguage = seedSong.originalLanguage;
      existing.isAiCreated = seedSong.isAiCreated;
      if (seedSong.sampleLyrics) {
        existing.sampleLyrics = seedSong.sampleLyrics;
      }
      changed = true;
    }
  }

  // Remove system-seeded pl-* playlists without an owner so user builds their own playlists
  const userPlaylists = store.playlists.filter(
    (p) => !(p.id.startsWith("pl-") && !p.ownerEmail)
  );
  if (userPlaylists.length !== store.playlists.length) {
    store.playlists = userPlaylists;
    changed = true;
  }

  // Keep queue valid against current real songs
  const validSongIds = new Set(store.songs.map((s) => s.id));
  const cleanQueueIds = (store.queue?.songIds || []).filter((id) => validSongIds.has(id));
  if (cleanQueueIds.length !== (store.queue?.songIds || []).length || cleanQueueIds.length === 0) {
    store.queue = {
      id: "default-queue",
      songIds: cleanQueueIds.length
        ? cleanQueueIds
        : [
            "song-apna-bana-le",
            "song-espresso",
            "song-butta-bomma",
            "song-arabic-kuthu",
            "song-295",
          ],
      currentSongId: validSongIds.has(store.queue?.currentSongId)
        ? store.queue.currentSongId
        : "song-apna-bana-le",
    };
    changed = true;
  }

  for (const seedAn of SEED_ANALYSES) {
    const idx = store.analyses.findIndex((a) => a.songId === seedAn.songId);
    if (idx === -1) {
      store.analyses.push(seedAn);
      changed = true;
    } else if (
      !store.analyses[idx].creationType ||
      !store.analyses[idx].artistBrief ||
      !store.analyses[idx].lyricsOverview
    ) {
      store.analyses[idx] = seedAn;
      changed = true;
    }
  }

  if (changed) {
    writeLocalDb(store);
  }
}

export const db = {
  isMongoConnected(): boolean {
    return usingMongo;
  },
  getDbName(): string {
    return mongoDbName;
  },

  async listSongs(): Promise<Song[]> {
    if (usingMongo) {
      return SongModel.find({}).lean();
    }
    return readLocalDb().songs;
  },

  async getSongById(id: string): Promise<Song | null> {
    if (usingMongo) {
      return SongModel.findOne({ id }).lean();
    }
    return readLocalDb().songs.find((s) => s.id === id) || null;
  },

  async createSong(song: Song): Promise<Song> {
    const store = readLocalDb();
    if (!store.songs.some((s) => s.id === song.id)) {
      store.songs.unshift(song);
      writeLocalDb(store);
    }
    if (usingMongo) {
      const { _id: _omit, ...cleanSong } = song as Song & { _id?: unknown };
      const saved = await SongModel.findOneAndUpdate(
        { id: song.id },
        { $set: cleanSong },
        { new: true, upsert: true }
      ).lean();
      return saved!;
    }
    return song;
  },

  async updateSong(id: string, patch: Partial<Song>): Promise<Song | null> {
    const { _id: _omit, ...cleanPatch } = patch as Partial<Song> & { _id?: unknown };
    const store = readLocalDb();
    const idx = store.songs.findIndex((s) => s.id === id);
    if (idx !== -1) {
      store.songs[idx] = { ...store.songs[idx], ...cleanPatch, id };
      writeLocalDb(store);
    }
    if (usingMongo) {
      return SongModel.findOneAndUpdate({ id }, { $set: cleanPatch }, { new: true }).lean();
    }
    return idx !== -1 ? store.songs[idx] : null;
  },

  async deleteSong(id: string): Promise<boolean> {
    const store = readLocalDb();
    const prev = store.songs.length;
    store.songs = store.songs.filter((s) => s.id !== id);
    if (store.songs.length !== prev) {
      writeLocalDb(store);
    }
    if (usingMongo) {
      const res = await SongModel.deleteOne({ id });
      return res.deletedCount > 0;
    }
    return store.songs.length !== prev;
  },

  async listPlaylists(): Promise<Playlist[]> {
    if (usingMongo) {
      return PlaylistModel.find({}).lean();
    }
    return readLocalDb().playlists;
  },

  async getPlaylistById(id: string): Promise<Playlist | null> {
    if (usingMongo) {
      return PlaylistModel.findOne({ id }).lean();
    }
    return readLocalDb().playlists.find((p) => p.id === id) || null;
  },

  async createPlaylist(playlist: Playlist): Promise<Playlist> {
    if (usingMongo) {
      const created = await PlaylistModel.create(playlist);
      return created.toObject();
    }
    const store = readLocalDb();
    store.playlists.push(playlist);
    writeLocalDb(store);
    return playlist;
  },

  async updatePlaylist(id: string, patch: Partial<Playlist>): Promise<Playlist | null> {
    if (usingMongo) {
      return PlaylistModel.findOneAndUpdate({ id }, { $set: patch }, { new: true }).lean();
    }
    const store = readLocalDb();
    const idx = store.playlists.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    store.playlists[idx] = { ...store.playlists[idx], ...patch, id };
    writeLocalDb(store);
    return store.playlists[idx];
  },

  async deletePlaylist(id: string): Promise<boolean> {
    if (usingMongo) {
      const res = await PlaylistModel.deleteOne({ id });
      return res.deletedCount > 0;
    }
    const store = readLocalDb();
    const prev = store.playlists.length;
    store.playlists = store.playlists.filter((p) => p.id !== id);
    if (store.playlists.length === prev) return false;
    writeLocalDb(store);
    return true;
  },

  async getQueue(): Promise<QueueState> {
    if (usingMongo) {
      const q = await QueueModel.findOne({ id: "default-queue" }).lean();
      if (q) return q;
    }
    return readLocalDb().queue;
  },

  async updateQueue(patch: Partial<QueueState>): Promise<QueueState> {
    if (usingMongo) {
      const updated = await QueueModel.findOneAndUpdate(
        { id: "default-queue" },
        { $set: patch },
        { new: true, upsert: true }
      ).lean();
      return updated!;
    }
    const store = readLocalDb();
    store.queue = { ...store.queue, ...patch, id: "default-queue" };
    writeLocalDb(store);
    return store.queue;
  },

  async listAnalyses(): Promise<SongAnalysis[]> {
    if (usingMongo) {
      return AnalysisModel.find({}).lean();
    }
    return readLocalDb().analyses;
  },

  async getAnalysisBySongId(songId: string): Promise<SongAnalysis | null> {
    if (usingMongo) {
      return AnalysisModel.findOne({ songId }).lean();
    }
    return readLocalDb().analyses.find((a) => a.songId === songId) || null;
  },

  async upsertAnalysis(analysis: SongAnalysis): Promise<SongAnalysis> {
    const store = readLocalDb();
    const idx = store.analyses.findIndex((a) => a.songId === analysis.songId);
    if (idx === -1) {
      store.analyses.unshift(analysis);
    } else {
      store.analyses[idx] = analysis;
    }
    writeLocalDb(store);

    if (usingMongo) {
      const { _id: _omit, ...cleanAnalysis } = analysis as SongAnalysis & { _id?: unknown };
      const saved = await AnalysisModel.findOneAndUpdate(
        { songId: analysis.songId },
        { $set: cleanAnalysis },
        { new: true, upsert: true }
      ).lean();
      return saved!;
    }
    return analysis;
  },

  async getPreferences(): Promise<ThemePreferences> {
    if (usingMongo) {
      const pref = await PreferenceModel.findOne({ id: "default-theme" }).lean();
      if (pref) return pref;
    }
    return readLocalDb().preferences;
  },

  async updatePreferences(patch: Partial<ThemePreferences>): Promise<ThemePreferences> {
    if (usingMongo) {
      const saved = await PreferenceModel.findOneAndUpdate(
        { id: "default-theme" },
        { $set: { ...patch, id: "default-theme" } },
        { new: true, upsert: true }
      ).lean();
      return saved!;
    }
    const store = readLocalDb();
    store.preferences = { ...store.preferences, ...patch, id: "default-theme" };
    writeLocalDb(store);
    return store.preferences;
  },

  async listUsers(): Promise<StoredUser[]> {
    if (usingMongo) {
      return UserModel.find({}).lean();
    }
    return readLocalDb().users;
  },

  async findUserByEmail(email: string): Promise<StoredUser | null> {
    const normalized = email.trim().toLowerCase();
    if (usingMongo) {
      return UserModel.findOne({ email: normalized }).lean();
    }
    return readLocalDb().users.find((u) => u.email.toLowerCase() === normalized) || null;
  },

  async findUserById(id: string): Promise<StoredUser | null> {
    if (usingMongo) {
      return UserModel.findOne({ id }).lean();
    }
    return readLocalDb().users.find((u) => u.id === id) || null;
  },

  async createUser(user: StoredUser): Promise<StoredUser> {
    if (usingMongo) {
      const created = await UserModel.create(user);
      return created.toObject();
    }
    const store = readLocalDb();
    store.users.push(user);
    writeLocalDb(store);
    return user;
  },

  async updateUserPassword(email: string, passwordHash: string, salt: string): Promise<boolean> {
    const normalized = email.trim().toLowerCase();
    if (usingMongo) {
      const res = await UserModel.updateOne(
        { email: normalized },
        { $set: { passwordHash, salt } }
      );
      return res.modifiedCount > 0;
    }
    const store = readLocalDb();
    const user = store.users.find((u) => u.email.toLowerCase() === normalized);
    if (!user) return false;
    user.passwordHash = passwordHash;
    user.salt = salt;
    writeLocalDb(store);
    return true;
  },

  async createPasswordReset(record: StoredPasswordReset): Promise<void> {
    if (usingMongo) {
      await PasswordResetModel.create(record);
      return;
    }
    const store = readLocalDb();
    store.passwordResets.push(record);
    writeLocalDb(store);
  },

  async findPasswordReset(email: string, tokenHash: string): Promise<StoredPasswordReset | null> {
    const normalized = email.trim().toLowerCase();
    if (usingMongo) {
      return PasswordResetModel.findOne({ email: normalized, tokenHash }).lean();
    }
    return (
      readLocalDb().passwordResets.find(
        (r) => r.email.toLowerCase() === normalized && r.tokenHash === tokenHash
      ) || null
    );
  },

  async markPasswordResetUsed(tokenHash: string): Promise<void> {
    if (usingMongo) {
      await PasswordResetModel.updateOne({ tokenHash }, { $set: { used: true } });
      return;
    }
    const store = readLocalDb();
    const rec = store.passwordResets.find((r) => r.tokenHash === tokenHash);
    if (rec) {
      rec.used = true;
      writeLocalDb(store);
    }
  },

  async getAdminStats(): Promise<{
    counts: { songs: number; playlists: number; users: number; analyses: number; passwordResets: number };
    songsByGenre: Array<{ genre: string; count: number }>;
    songsByCategory: Array<{ category: string; count: number }>;
    topLikedSongs: Array<{ id: string; title: string; artist: string; likesCount: number }>;
  }> {
    if (usingMongo) {
      const [counts, genreRows, categoryRows, topRows] = await Promise.all([
        db.getCounts(),
        SongModel.aggregate([{ $group: { _id: "$genre", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 8 }]),
        SongModel.aggregate([{ $group: { _id: "$category", count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
        SongModel.aggregate([{ $sort: { likesCount: -1 } }, { $limit: 5 }, { $project: { _id: 0, id: 1, title: 1, artist: 1, likesCount: 1 } }]),
      ]);
      return {
        counts,
        songsByGenre: genreRows.map((row) => ({ genre: String(row._id || "Uncategorised"), count: row.count })),
        songsByCategory: categoryRows.map((row) => ({ category: String(row._id || "Uncategorised"), count: row.count })),
        topLikedSongs: topRows,
      };
    }
    const store = readLocalDb();
    const groupCounts = (key: "genre" | "category") => {
      const grouped = new Map<string, number>();
      for (const song of store.songs) {
        const label = String(song[key] || "Uncategorised");
        grouped.set(label, (grouped.get(label) || 0) + 1);
      }
      return Array.from(grouped, ([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count);
    };
    return {
      counts: await db.getCounts(),
      songsByGenre: groupCounts("genre").map(({ label, count }) => ({ genre: label, count })),
      songsByCategory: groupCounts("category").map(({ label, count }) => ({ category: label, count })),
      topLikedSongs: [...store.songs]
        .sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0))
        .slice(0, 5)
        .map((song) => ({ id: song.id, title: song.title, artist: song.artist, likesCount: song.likesCount || 0 })),
    };
  },

  async getCounts(): Promise<{
    songs: number;
    playlists: number;
    users: number;
    analyses: number;
    passwordResets: number;
  }> {
    if (usingMongo) {
      const [songs, playlists, users, analyses, passwordResets] = await Promise.all([
        SongModel.countDocuments(),
        PlaylistModel.countDocuments(),
        UserModel.countDocuments(),
        AnalysisModel.countDocuments(),
        PasswordResetModel.countDocuments(),
      ]);
      return { songs, playlists, users, analyses, passwordResets };
    }
    const store = readLocalDb();
    return {
      songs: store.songs.length,
      playlists: store.playlists.length,
      users: store.users.length,
      analyses: store.analyses.length,
      passwordResets: store.passwordResets.length,
    };
  },
};
