import React, { useMemo, useState } from "react";
import {
  Bookmark,
  Bot,
  Check,
  Copy,
  ExternalLink,
  Globe2,
  Link2,
  Loader2,
  Plus,
  Smartphone,
  UserCheck,
  X,
} from "lucide-react";
import { usePWAInstall } from "../hooks/usePWAInstall";
import { buildSonoraBookmarkletHref } from "../lib/bookmarklet";
import { SonoraLogo } from "./SonoraLogo";
import type { AnalysisLanguage, Song, SongAnalysis } from "../types/music";

interface ExtensionModalProps {
  isOpen: boolean;
  currentSong?: Song | null;
  onClose: () => void;
  onSongAdded?: (song: Song) => void;
  onPreviewCard?: () => void;
  onOpenInTrack?: (song?: Song) => void;
}

const LANGUAGES: { id: AnalysisLanguage; label: string }[] = [
  { id: "English", label: "English" },
  { id: "Hindi", label: "हिन्दी" },
  { id: "Punjabi", label: "ਪੰਜਾਬੀ" },
  { id: "Marathi", label: "मराठी" },
];

const LOCAL_LABELS: Record<
  AnalysisLanguage,
  {
    s1: string;
    s2: string;
    s3: string;
    meaning: string;
    human: string;
    ai: string;
    song: string;
    podcast: string;
  }
> = {
  English: {
    s1: "01. Human or AI Created",
    s2: "02. Artist & Brief",
    s3: "03. Lyrics & Meaning",
    meaning: "Meaning",
    human: "Human Created",
    ai: "AI Created",
    song: "Song",
    podcast: "Podcast",
  },
  Hindi: {
    s1: "01. इंसान द्वारा बनाया गया या AI?",
    s2: "02. कलाकार का नाम और परिचय",
    s3: "03. बोल (Lyrics) और सरल मतलब",
    meaning: "मतलब",
    human: "इंसान द्वारा निर्मित",
    ai: "AI द्वारा निर्मित",
    song: "गाना",
    podcast: "पॉडकास्ट",
  },
  Punjabi: {
    s1: "01. ਇਨਸਾਨ ਵੱਲੋਂ ਬਣਾਇਆ ਜਾਂ AI?",
    s2: "02. ਕਲਾਕਾਰ ਦਾ ਨਾਮ ਅਤੇ ਜਾਣ-ਪਛਾਣ",
    s3: "03. ਬੋਲ (Lyrics) ਅਤੇ ਆਸਾਨ ਮਤਲਬ",
    meaning: "ਮਤਲਬ",
    human: "ਇਨਸਾਨ ਵੱਲੋਂ ਬਣਾਇਆ",
    ai: "AI ਵੱਲੋਂ ਤਿਆਰ",
    song: "ਗੀਤ",
    podcast: "ਪੋਡਕਾस्ट",
  },
  Marathi: {
    s1: "01. मानवी निर्मिती की AI?",
    s2: "02. कलाकाराचे नाव आणि थोडक्यात माहिती",
    s3: "03. बोल (Lyrics) आणि सोपा अर्थ",
    meaning: "अर्थ",
    human: "मानवी निर्मिती",
    ai: "AI निर्मित",
    song: "गाणे",
    podcast: "पॉडकास्ट",
  },
};

export const ExtensionModal: React.FC<ExtensionModalProps> = ({
  isOpen,
  currentSong,
  onClose,
  onSongAdded,
  onPreviewCard,
  onOpenInTrack,
}) => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<"symbol" | "live">("symbol");
  const [copiedBookmark, setCopiedBookmark] = useState(false);
  const [installSuccess, setInstallSuccess] = useState(false);

  const originUrl =
    typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
  const bookmarkletHref = useMemo(() => buildSonoraBookmarkletHref(originUrl), [originUrl]);

  // Song / Podcast Link Analyzer state
  const [songQuery, setSongQuery] = useState("");
  const [artistHint, setArtistHint] = useState("");
  const [language, setLanguage] = useState<AnalysisLanguage>("English");
  const [resolvedMeta, setResolvedMeta] = useState<{
    title: string;
    artist: string;
    coverUrl?: string;
    genre?: string;
    mediaType?: "Song" | "Podcast";
    audioUrl?: string;
    youtubeId?: string;
    sourceUrl?: string;
  } | null>(null);
  const [analysis, setAnalysis] = useState<SongAnalysis | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [addingSong, setAddingSong] = useState(false);
  const [openingTrack, setOpeningTrack] = useState(false);
  const [addedSongTitle, setAddedSongTitle] = useState("");
  const [liveError, setLiveError] = useState("");

  if (!isOpen) return null;

  const handleCopyBookmarklet = async () => {
    try {
      await navigator.clipboard.writeText(bookmarkletHref);
      setCopiedBookmark(true);
      window.setTimeout(() => setCopiedBookmark(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleOpenTrackCard = () => {
    onClose();
    if (onPreviewCard) {
      onPreviewCard();
    } else if (onOpenInTrack) {
      onOpenInTrack(currentSong || undefined);
    } else {
      setActiveTab("live");
    }
  };

  const handleInstallApp = async () => {
    const ok = await install();
    if (ok) setInstallSuccess(true);
  };

  const handleRunLiveAnalysis = async (targetLang?: AnalysisLanguage) => {
    const query = songQuery.trim();
    if (!query) {
      setLiveError("Enter any song name, podcast name, or music/podcast link.");
      return;
    }
    const lang = targetLang || language;
    setLanguage(lang);
    setLiveError("");
    setAnalyzing(true);
    setAddedSongTitle("");

    try {
      let title = resolvedMeta?.title || query;
      let artist = artistHint.trim() || resolvedMeta?.artist || "";
      let genre = resolvedMeta?.genre || "";
      let mediaType: "Song" | "Podcast" = resolvedMeta?.mediaType || "Song";
      let coverUrl = resolvedMeta?.coverUrl || "";
      let audioUrl = resolvedMeta?.audioUrl;
      let youtubeId = resolvedMeta?.youtubeId;
      let sourceUrl = resolvedMeta?.sourceUrl || (/^https?:\/\//i.test(query) ? query : undefined);

      if (!targetLang || !resolvedMeta) {
        const resResolve = await fetch("/api/extension/resolve-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ input: query, artistHint: artistHint.trim() }),
        });
        const resolvePayload = await resResolve.json();
        if (!resResolve.ok) {
          setResolvedMeta(null);
          setAnalysis(null);
          throw new Error(resolvePayload.error || "This is not a song or podcast.");
        }
        const meta = resolvePayload as {
          title: string;
          artist: string;
          coverUrl?: string;
          genre?: string;
          mediaType?: "Song" | "Podcast";
          audioUrl?: string;
          youtubeId?: string;
          sourceUrl?: string;
        };
        title = meta.title || title;
        artist = meta.artist || artist;
        coverUrl = meta.coverUrl || coverUrl;
        genre = meta.genre || genre;
        mediaType = meta.mediaType || mediaType;
        audioUrl = meta.audioUrl || audioUrl;
        youtubeId = meta.youtubeId || youtubeId;
        sourceUrl = meta.sourceUrl || sourceUrl;
        setResolvedMeta({
          title,
          artist,
          coverUrl,
          genre,
          mediaType,
          audioUrl,
          youtubeId,
          sourceUrl,
        });
      }

      const cleanId = `${mediaType === "Podcast" ? "pod" : "ext"}-${title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}`;
      const resAnalyze = await fetch("/api/analyses/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          songId: cleanId,
          title,
          artist: artist || "Unknown Artist",
          genre: genre || undefined,
          sourceUrl: sourceUrl || undefined,
          language: lang,
        }),
      });
      const data = await resAnalyze.json();
      if (!resAnalyze.ok) {
        setAnalysis(null);
        throw new Error(data.error || "Could not analyze this track.");
      }
      setAnalysis(data);
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : "Could not analyze track.");
    } finally {
      setAnalyzing(false);
    }
  };

  const importResolvedTrack = async (): Promise<Song> => {
    const title = resolvedMeta?.title || songQuery.trim();
    const artist = artistHint.trim() || resolvedMeta?.artist || "Unknown Artist";
    const res = await fetch("/api/songs/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        artist,
        sourceUrl:
          resolvedMeta?.sourceUrl ||
          (/^https?:\/\//i.test(songQuery.trim()) ? songQuery.trim() : undefined),
        youtubeId: resolvedMeta?.youtubeId,
        coverUrl: resolvedMeta?.coverUrl,
        audioUrl: resolvedMeta?.audioUrl,
        genre: resolvedMeta?.genre,
        mediaType: resolvedMeta?.mediaType,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "This is not a song or podcast.");
    return data as Song;
  };

  const handleAddResolvedToSonora = async () => {
    const title = resolvedMeta?.title || songQuery.trim();
    if (!title || addingSong) return;

    setAddingSong(true);
    setLiveError("");
    try {
      const saved = await importResolvedTrack();
      setAddedSongTitle(saved.title || title);
      onSongAdded?.(saved);
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : "Could not add track to Sonora.");
    } finally {
      setAddingSong(false);
    }
  };

  const handleOpenResolvedInTrack = async () => {
    if (openingTrack) return;
    setOpeningTrack(true);
    setLiveError("");
    try {
      const saved = await importResolvedTrack();
      setAddedSongTitle(saved.title);
      onSongAdded?.(saved);
      onClose();
      onOpenInTrack?.(saved);
    } catch (err) {
      setLiveError(err instanceof Error ? err.message : "Could not open track.");
    } finally {
      setOpeningTrack(false);
    }
  };

  const isAi = analysis?.creationType === "AI Created";
  const uiLabels = LOCAL_LABELS[language] || LOCAL_LABELS.English;
  const topTrackTitle =
    activeTab === "live" && (analysis?.songTitle || resolvedMeta?.title)
      ? analysis?.songTitle || resolvedMeta?.title
      : currentSong?.title;
  const topTrackIsPodcast =
    activeTab === "live" && resolvedMeta?.mediaType === "Podcast"
      ? true
      : currentSong?.mediaType === "Podcast" ||
        currentSong?.category === "Podcasts" ||
        currentSong?.industry === "Podcasts" ||
        (currentSong?.genre || "").toLowerCase().includes("podcast");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="extension-modal-title"
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--harmony-card)",
          borderColor: "var(--harmony-border)",
          color: "var(--harmony-text)",
        }}
      >
        {/* Header: Larger Sonora Symbol + Song Title / Podcast Name at the top */}
        <div
          className="flex items-center justify-between border-b px-6 py-4"
          style={{
            borderColor: "var(--harmony-border)",
            backgroundColor: "var(--harmony-sidebar)",
          }}
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              <SonoraLogo className="h-7 w-8 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 id="extension-modal-title" className="font-display text-xl font-bold">
                  Bookmark
                </h2>
                {topTrackTitle && (
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white"
                    style={{ backgroundColor: "var(--harmony-accent)" }}
                  >
                    {topTrackIsPodcast ? "Podcast" : "Song"}: {topTrackTitle}
                  </span>
                )}
              </div>
              <p className="text-sm" style={{ color: "var(--harmony-muted)" }}>
                Instant song &amp; podcast breakdown, quick bookmark setup, and library save.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 opacity-70 hover:opacity-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div
          className="flex gap-2 border-b px-6 py-3"
          style={{ borderColor: "var(--harmony-border)", backgroundColor: "var(--harmony-canvas)" }}
        >
          <button
            type="button"
            onClick={() => setActiveTab("symbol")}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
            style={
              activeTab === "symbol"
                ? { backgroundColor: "var(--harmony-accent)", color: "#fff" }
                : { color: "var(--harmony-text)", backgroundColor: "transparent" }
            }
          >
            <SonoraLogo className="h-4 w-5" />
            <span>Sonora</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("live")}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors"
            style={
              activeTab === "live"
                ? { backgroundColor: "var(--harmony-accent)", color: "#fff" }
                : { color: "var(--harmony-text)", backgroundColor: "transparent" }
            }
          >
            <Link2 className="h-4 w-4" />
            <span>Analyze Song / Podcast</span>
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {activeTab === "symbol" ? (
            <div
              className="space-y-5 rounded-2xl border p-6"
              style={{
                backgroundColor: "var(--harmony-canvas)",
                borderColor: "var(--harmony-border)",
              }}
            >
              <div
                className="flex flex-col items-center gap-4 rounded-xl border border-dashed p-7 text-center"
                style={{ borderColor: "var(--harmony-border)", backgroundColor: "var(--harmony-card)" }}
              >
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: "var(--harmony-muted)" }}
                >
                  Open live track breakdown or add songs &amp; podcasts to Sonora
                </span>

                {/* Centered Open in Track button */}
                <button
                  type="button"
                  onClick={handleOpenTrackCard}
                  className="inline-flex items-center gap-3 rounded-2xl px-8 py-4 text-lg font-bold text-white shadow-md transition-transform hover:scale-[1.03] active:scale-[0.99]"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  <SonoraLogo className="h-7 w-8 shrink-0 text-white" />
                  <span>Open in Track</span>
                </button>

                {currentSong && (
                  <div className="max-w-md space-y-1">
                    <div className="text-base font-semibold">{currentSong.title}</div>
                    <div className="text-sm" style={{ color: "var(--harmony-muted)" }}>
                      {currentSong.artist}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/bookmark"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  <Bookmark className="h-4 w-4" />
                  <span>Open Bookmark Page</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyBookmarklet}
                  className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium"
                  style={{
                    backgroundColor: "var(--harmony-card)",
                    borderColor: "var(--harmony-border)",
                  }}
                >
                  {copiedBookmark ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Copied Bookmark URL!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Bookmark URL</span>
                    </>
                  )}
                </button>

                {isInstallable && !isInstalled && !installSuccess && (
                  <button
                    type="button"
                    onClick={handleInstallApp}
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold"
                    style={{
                      backgroundColor: "var(--harmony-card)",
                      borderColor: "var(--harmony-border)",
                      color: "var(--harmony-accent)",
                    }}
                  >
                    <Smartphone className="h-4 w-4" />
                    <span>Install App</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Song / Podcast Link Analyzer Tab */
            <div className="space-y-5">
              <div
                className="space-y-4 rounded-2xl border p-5"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-semibold" style={{ color: "var(--harmony-muted)" }}>
                      Song / Podcast Name or Music Link
                    </label>
                    <input
                      type="text"
                      value={songQuery}
                      onChange={(e) => {
                        setSongQuery(e.target.value);
                        setResolvedMeta(null);
                      }}
                      placeholder="e.g. Apna Bana Le, Spotify track, or podcast name"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-[15px] outline-none"
                      style={{
                        backgroundColor: "var(--harmony-card)",
                        borderColor: "var(--harmony-border)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold" style={{ color: "var(--harmony-muted)" }}>
                      Artist / Host (optional)
                    </label>
                    <input
                      type="text"
                      value={artistHint}
                      onChange={(e) => setArtistHint(e.target.value)}
                      placeholder="Auto-detected if blank"
                      className="w-full rounded-xl border px-3.5 py-2.5 text-[15px] outline-none"
                      style={{
                        backgroundColor: "var(--harmony-card)",
                        borderColor: "var(--harmony-border)",
                      }}
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--harmony-muted)" }}>
                      <Globe2 className="h-4 w-4" style={{ color: "var(--harmony-accent)" }} />
                      <span>Language</span>
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {LANGUAGES.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          disabled={analyzing}
                          onClick={() => {
                            setLanguage(item.id);
                            if (songQuery.trim()) void handleRunLiveAnalysis(item.id);
                          }}
                          className="rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors"
                          style={
                            language === item.id
                              ? {
                                  backgroundColor: "var(--harmony-accent)",
                                  borderColor: "var(--harmony-accent)",
                                  color: "#fff",
                                }
                              : {
                                  backgroundColor: "var(--harmony-card)",
                                  borderColor: "var(--harmony-border)",
                                }
                          }
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={analyzing}
                  onClick={() => void handleRunLiveAnalysis()}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  <span>{analyzing ? "Analyzing Track..." : "Analyze Song or Podcast"}</span>
                </button>
              </div>

              {liveError && (
                <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm font-medium text-red-700 dark:text-red-300">
                  {liveError}
                </div>
              )}

              {analysis && (
                <div className="space-y-4">
                  {/* Top Title Banner */}
                  <div
                    className="flex items-center gap-3.5 rounded-2xl border p-4"
                    style={{
                      backgroundColor: "var(--harmony-canvas)",
                      borderColor: "var(--harmony-border)",
                    }}
                  >
                    {resolvedMeta?.coverUrl && (
                      <img
                        src={resolvedMeta.coverUrl}
                        alt={analysis.songTitle}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                    )}
                    <div className="min-w-0">
                      <span
                        className="inline-block text-[11px] font-bold uppercase tracking-wider"
                        style={{ color: "var(--harmony-accent)" }}
                      >
                        {resolvedMeta?.mediaType === "Podcast" ? uiLabels.podcast : uiLabels.song}
                      </span>
                      <div className="truncate text-lg font-bold">{analysis.songTitle}</div>
                      <div className="truncate text-sm" style={{ color: "var(--harmony-muted)" }}>
                        {analysis.artistName || analysis.artist}
                      </div>
                    </div>
                  </div>

                  {/* 3-Section Cards with Larger Text */}
                  <section
                    className="space-y-2 rounded-2xl border p-5"
                    style={{
                      backgroundColor: "var(--harmony-canvas)",
                      borderColor: "var(--harmony-border)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                        {uiLabels.s1}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-white"
                        style={{ backgroundColor: "var(--harmony-accent)" }}
                      >
                        {isAi ? <Bot className="h-3.5 w-3.5" /> : <UserCheck className="h-3.5 w-3.5" />}
                        <span>{isAi ? uiLabels.ai : uiLabels.human}</span>
                      </span>
                    </div>
                    <p className="text-[15px] leading-relaxed">{analysis.creationSummary}</p>
                  </section>

                  <section
                    className="space-y-2 rounded-2xl border p-5"
                    style={{ borderColor: "var(--harmony-border)" }}
                  >
                    <div className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                      {uiLabels.s2}
                    </div>
                    <div className="text-lg font-bold">{analysis.artistName || analysis.artist}</div>
                    <p className="text-[15px] leading-relaxed" style={{ color: "var(--harmony-muted)" }}>
                      {analysis.artistBrief}
                    </p>
                  </section>

                  <section
                    className="space-y-2.5 rounded-2xl border p-5"
                    style={{ borderColor: "var(--harmony-border)" }}
                  >
                    <div className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                      {uiLabels.s3}
                    </div>
                    <p className="text-[15px] leading-relaxed">{analysis.lyricsOverview}</p>
                    {analysis.keyLines.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {analysis.keyLines.slice(0, 3).map((item, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border p-3.5"
                            style={{
                              backgroundColor: "var(--harmony-canvas)",
                              borderColor: "var(--harmony-border)",
                            }}
                          >
                            <div className="text-[15px] font-semibold">&ldquo;{item.line}&rdquo;</div>
                            <div className="mt-1 text-sm leading-relaxed" style={{ color: "var(--harmony-muted)" }}>
                              <strong style={{ color: "var(--harmony-accent)" }}>{uiLabels.meaning}: </strong>
                              {item.meaning}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      disabled={addingSong || Boolean(addedSongTitle)}
                      onClick={handleAddResolvedToSonora}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:opacity-80"
                      style={{
                        backgroundColor: addedSongTitle ? "#16a34a" : "var(--harmony-accent)",
                      }}
                    >
                      {addedSongTitle ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Added &ldquo;{addedSongTitle}&rdquo; to Sonora!</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>{addingSong ? "Adding to Sonora..." : "+ Add to Sonora"}</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={openingTrack}
                      onClick={handleOpenResolvedInTrack}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-85 disabled:opacity-60"
                      style={{
                        backgroundColor: "var(--harmony-canvas)",
                        borderColor: "var(--harmony-border)",
                        color: "var(--harmony-accent)",
                      }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>{openingTrack ? "Opening..." : "Open in Track"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
