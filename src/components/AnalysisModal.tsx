import React, { useState } from "react";
import { Bot, FileMusic, Globe2, RefreshCw, UserCheck, X } from "lucide-react";
import type { AnalysisLanguage, Song, SongAnalysis } from "../types/music";

const ANALYSIS_LANGUAGES: { id: AnalysisLanguage; native: string }[] = [
  { id: "English", native: "English" },
  { id: "Hindi", native: "हिन्दी" },
  { id: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { id: "Marathi", native: "मराठी" },
];

const SECTION_LABELS: Record<
  AnalysisLanguage,
  {
    subtitle: string;
    step1: string;
    step2: string;
    step3: string;
    meaningLabel: string;
    humanLabel: string;
    aiLabel: string;
    songLabel: string;
    podcastLabel: string;
  }
> = {
  English: {
    subtitle: "Simple Track Overview",
    step1: "01. Human or AI Created",
    step2: "02. Artist & Brief",
    step3: "03. Lyrics & Meaning",
    meaningLabel: "Meaning",
    humanLabel: "Human Created",
    aiLabel: "AI Created",
    songLabel: "Song",
    podcastLabel: "Podcast",
  },
  Hindi: {
    subtitle: "गाने और कलाकार की सरल जानकारी",
    step1: "01. इंसान द्वारा बनाया गया या AI?",
    step2: "02. कलाकार का नाम और परिचय",
    step3: "03. बोल (Lyrics) और सरल मतलब",
    meaningLabel: "मतलब",
    humanLabel: "इंसान द्वारा निर्मित",
    aiLabel: "AI द्वारा निर्मित",
    songLabel: "गाना",
    podcastLabel: "पॉडकास्ट",
  },
  Punjabi: {
    subtitle: "ਗੀਤ ਅਤੇ ਕਲਾਕਾਰ ਦੀ ਆਸਾਨ ਜਾਣਕਾਰੀ",
    step1: "01. ਇਨਸਾਨ ਵੱਲੋਂ ਬਣਾਇਆ ਜਾਂ AI?",
    step2: "02. ਕਲਾਕਾਰ ਦਾ ਨਾਮ ਅਤੇ ਜਾਣ-ਪਛਾਣ",
    step3: "03. ਬੋਲ (Lyrics) ਅਤੇ ਆਸਾਨ ਮਤਲਬ",
    meaningLabel: "ਮਤਲਬ",
    humanLabel: "ਇਨਸਾਨ ਵੱਲੋਂ ਬਣਾਇਆ",
    aiLabel: "AI ਵੱਲੋਂ ਤਿਆਰ",
    songLabel: "ਗੀਤ",
    podcastLabel: "ਪੋਡਕਾਸਟ",
  },
  Marathi: {
    subtitle: "गाणे आणि कलाकाराची सोपी माहिती",
    step1: "01. मानवी निर्मिती की AI?",
    step2: "02. कलाकाराचे नाव आणि थोडक्यात माहिती",
    step3: "03. बोल (Lyrics) आणि सोपा अर्थ",
    meaningLabel: "अर्थ",
    humanLabel: "मानवी निर्मिती",
    aiLabel: "AI निर्मित",
    songLabel: "गाणे",
    podcastLabel: "पॉडकास्ट",
  },
};

interface AnalysisModalProps {
  isOpen: boolean;
  song: Song | null;
  analysis: SongAnalysis | null;
  language: AnalysisLanguage;
  loading: boolean;
  error: string;
  onClose: () => void;
  onSelectLanguage: (lang: AnalysisLanguage) => void;
  onRunAnalysis: (params: {
    songId: string;
    title: string;
    artist: string;
    language?: AnalysisLanguage;
    lyricsSnippet?: string;
    audioContextNotes?: string;
    forceRefresh?: boolean;
  }) => void;
}

export const AnalysisModal: React.FC<AnalysisModalProps> = ({
  isOpen,
  song,
  analysis,
  language,
  loading,
  error,
  onClose,
  onSelectLanguage,
  onRunAnalysis,
}) => {
  const [customTitle, setCustomTitle] = useState("");
  const [customArtist, setCustomArtist] = useState("");
  const [lyricsSnippet, setLyricsSnippet] = useState("");
  const [showCustomForm, setShowCustomForm] = useState(false);

  if (!isOpen) return null;

  const labels = SECTION_LABELS[language] || SECTION_LABELS.English;
  const activeTitle = analysis?.songTitle || song?.title || "Current Track";
  const isAi = analysis?.creationType === "AI Created";
  const isPodcast =
    song?.mediaType === "Podcast" ||
    song?.category === "Podcasts" ||
    song?.industry === "Podcasts" ||
    (song?.genre || "").toLowerCase().includes("podcast") ||
    /\b(podcast|episode)\b/i.test(activeTitle);

  const handleAnalyzeCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;
    onRunAnalysis({
      songId: `custom-${customTitle.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      title: customTitle.trim(),
      artist: customArtist.trim() || "Unknown Artist",
      language,
      lyricsSnippet: lyricsSnippet.trim() || undefined,
      forceRefresh: true,
    });
    setShowCustomForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="analysis-modal-title"
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
        style={{
          backgroundColor: "var(--harmony-card)",
          borderColor: "var(--harmony-border)",
          color: "var(--harmony-text)",
        }}
      >
        {/* Header: Song Title or Podcast Name at the top */}
        <div
          className="space-y-3 border-b px-6 py-5 sm:px-7"
          style={{ borderColor: "var(--harmony-border)", backgroundColor: "var(--harmony-sidebar)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              {song?.coverUrl && (
                <img
                  src={song.coverUrl}
                  alt={activeTitle}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
              )}
              <div className="min-w-0">
                <span
                  className="inline-block text-[11px] font-bold uppercase tracking-wider"
                  style={{ color: "var(--harmony-accent)" }}
                >
                  {isPodcast ? labels.podcastLabel : labels.songLabel}
                </span>
                <h2 id="analysis-modal-title" className="font-display truncate text-2xl font-bold">
                  {activeTitle}
                </h2>
                <p className="text-sm" style={{ color: "var(--harmony-muted)" }}>
                  {labels.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowCustomForm((prev) => !prev)}
                className="rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{ borderColor: "var(--harmony-border)" }}
              >
                {showCustomForm ? "Close" : "Check Another Song"}
              </button>
              {song && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={() =>
                    onRunAnalysis({
                      songId: song.id,
                      title: song.title,
                      artist: song.artist,
                      language,
                      lyricsSnippet: lyricsSnippet.trim() || undefined,
                      forceRefresh: true,
                    })
                  }
                  className="flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                  <span>{loading ? "Loading..." : "Refresh"}</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close analysis modal"
                className="rounded-lg p-2 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Reading Language Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: "var(--harmony-muted)" }}>
              <Globe2 className="h-4 w-4" style={{ color: "var(--harmony-accent)" }} />
              <span>Language:</span>
            </div>
            <div
              className="flex flex-wrap gap-1.5 rounded-xl p-1"
              style={{ backgroundColor: "var(--harmony-canvas)" }}
            >
              {ANALYSIS_LANGUAGES.map((item) => {
                const active = language === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={loading}
                    onClick={() => onSelectLanguage(item.id)}
                    className="rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors disabled:opacity-60"
                    style={
                      active
                        ? { backgroundColor: "var(--harmony-accent)", color: "#fff" }
                        : { color: "var(--harmony-text)" }
                    }
                  >
                    {item.native}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Simple Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6 sm:p-7">
          {showCustomForm && (
            <form
              onSubmit={handleAnalyzeCustom}
              className="space-y-3 rounded-xl border p-4"
              style={{
                backgroundColor: "var(--harmony-canvas)",
                borderColor: "var(--harmony-border)",
              }}
            >
              <div className="text-sm font-semibold">Check Any Song</div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Song name"
                  className="rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--harmony-card)",
                    borderColor: "var(--harmony-border)",
                  }}
                />
                <input
                  type="text"
                  value={customArtist}
                  onChange={(e) => setCustomArtist(e.target.value)}
                  placeholder="Artist name (optional)"
                  className="rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--harmony-card)",
                    borderColor: "var(--harmony-border)",
                  }}
                />
              </div>
              <textarea
                rows={2}
                value={lyricsSnippet}
                onChange={(e) => setLyricsSnippet(e.target.value)}
                placeholder="Optional: paste a few lyric lines to explain..."
                className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                style={{
                  backgroundColor: "var(--harmony-card)",
                  borderColor: "var(--harmony-border)",
                }}
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-white"
                style={{ backgroundColor: "var(--harmony-accent)" }}
              >
                Analyze
              </button>
            </form>
          )}

          {error && (
            <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
              {error}
            </div>
          )}

          {loading && (
            <div className="space-y-3">
              <div className="h-20 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
              <div className="h-24 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
              <div className="h-32 animate-pulse rounded-xl bg-black/5 dark:bg-white/5" />
            </div>
          )}

          {!loading && analysis && (
            <div className="space-y-4">
              {/* 1. Human or AI Created */}
              <section
                className="space-y-2 rounded-2xl border p-5"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                    {labels.step1}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-white"
                    style={{ backgroundColor: "var(--harmony-accent)" }}
                  >
                    {isAi ? <Bot className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                    <span>{isAi ? labels.aiLabel : labels.humanLabel}</span>
                  </span>
                </div>
                <p className="text-base leading-relaxed">{analysis.creationSummary}</p>
              </section>

              {/* 2. Artist Name & Brief */}
              <section
                className="space-y-2 rounded-2xl border p-5"
                style={{ borderColor: "var(--harmony-border)" }}
              >
                <div className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                  {labels.step2}
                </div>
                <div className="text-xl font-bold">{analysis.artistName || analysis.artist}</div>
                <p className="text-base leading-relaxed" style={{ color: "var(--harmony-muted)" }}>
                  {analysis.artistBrief}
                </p>
              </section>

              {/* 3. Simple Lyrics & Meaning */}
              <section
                className="space-y-3 rounded-2xl border p-5"
                style={{ borderColor: "var(--harmony-border)" }}
              >
                <div className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                  {labels.step3}
                </div>
                <p className="text-base leading-relaxed">{analysis.lyricsOverview}</p>

                {analysis.keyLines.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    {analysis.keyLines.map((item, idx) => (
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
                          <strong style={{ color: "var(--harmony-accent)" }}>
                            {labels.meaningLabel}:{" "}
                          </strong>
                          {item.meaning}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {!loading && !analysis && !error && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileMusic className="mb-3 h-10 w-10 opacity-40" />
              <p className="text-sm font-medium">Ready to explore this track</p>
              <p className="mt-1 text-xs" style={{ color: "var(--harmony-muted)" }}>
                Click Refresh above to see Artist Brief, Lyrics &amp; Human/AI overview.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
