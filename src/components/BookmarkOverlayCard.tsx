import React, { useCallback, useEffect, useState } from "react";
import { Check, Loader2, Plus, X } from "lucide-react";
import { SonoraLogo } from "./SonoraLogo";
import type { AnalysisLanguage, Song, SongAnalysis } from "../types/music";

interface BookmarkOverlayCardProps {
  isOpen: boolean;
  song: Song | null;
  onClose: () => void;
  onSongAdded?: (song: Song) => void;
}

const LANGUAGES: { id: AnalysisLanguage; label: string }[] = [
  { id: "English", label: "English" },
  { id: "Hindi", label: "हिन्दी" },
  { id: "Punjabi", label: "ਪੰਜਾਬੀ" },
  { id: "Marathi", label: "मराठी" },
];

const CARD_LABELS: Record<
  AnalysisLanguage,
  { s1: string; s2: string; s3: string; meaning: string; human: string; ai: string; song: string; podcast: string }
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
    podcast: "ਪੋਡਕਾਸਟ",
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

export const BookmarkOverlayCard: React.FC<BookmarkOverlayCardProps> = ({
  isOpen,
  song,
  onClose,
  onSongAdded,
}) => {
  const [language, setLanguage] = useState<AnalysisLanguage>("English");
  const [analysis, setAnalysis] = useState<SongAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const loadBreakdown = useCallback(
    async (targetLang: AnalysisLanguage) => {
      if (!song) return;
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/analyses/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            songId: song.id,
            title: song.title,
            artist: song.artist,
            genre: song.genre,
            sourceUrl: song.sourceUrl,
            language: targetLang,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Could not load track details.");
        setAnalysis(data as SongAnalysis);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load track breakdown.");
      } finally {
        setLoading(false);
      }
    },
    [song]
  );

  useEffect(() => {
    if (!isOpen || !song) return;
    setAdded(false);
    setLanguage("English");
    void loadBreakdown("English");
  }, [isOpen, song, loadBreakdown]);

  if (!isOpen || !song) return null;

  const labels = CARD_LABELS[language] || CARD_LABELS.English;
  const isPodcast =
    song.mediaType === "Podcast" ||
    song.category === "Podcasts" ||
    song.industry === "Podcasts" ||
    song.genre.toLowerCase().includes("podcast");

  const handleAdd = async () => {
    if (adding || added) return;
    setAdding(true);
    setError("");
    try {
      const res = await fetch("/api/songs/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: song.title,
          artist: song.artist,
          coverUrl: song.coverUrl,
          audioUrl: song.audioUrl,
          genre: song.genre,
          sourceUrl: song.sourceUrl,
          mediaType: isPodcast ? "Podcast" : "Song",
          youtubeId: song.youtubeId,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not add to Sonora.");
      }
      setAdded(true);
      onSongAdded?.(data as Song);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add to Sonora.");
    } finally {
      setAdding(false);
    }
  };

  return (
    <div
      id="sonora-mini-card"
      role="dialog"
      aria-label="Sonora Track Card"
      className="fixed top-5 right-5 z-[9999] flex max-h-[90vh] w-[540px] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-2xl border shadow-2xl"
      style={{
        backgroundColor: "var(--harmony-card)",
        borderColor: "var(--harmony-border)",
        color: "var(--harmony-text)",
      }}
    >
      {/* Header: Song Title or Podcast Name at the top + Larger Sonora Symbol */}
      <div
        className="border-b px-5 py-4"
        style={{
          backgroundColor: "var(--harmony-sidebar)",
          borderColor: "var(--harmony-border)",
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              <SonoraLogo className="h-7 w-8 text-white" />
            </span>
            <div className="min-w-0">
              <div
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: "var(--harmony-accent)" }}
              >
                {isPodcast ? labels.podcast : labels.song}
              </div>
              <div className="truncate text-lg font-bold leading-snug">{song.title}</div>
              <div className="truncate text-sm" style={{ color: "var(--harmony-muted)" }}>
                {analysis?.artistName || song.artist}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Sonora card"
            className="rounded-lg p-2 opacity-70 hover:opacity-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Language Switcher */}
        <div
          className="mt-3 flex gap-1.5 rounded-xl p-1"
          style={{ backgroundColor: "var(--harmony-canvas)" }}
        >
          {LANGUAGES.map((lang) => {
            const active = language === lang.id;
            return (
              <button
                key={lang.id}
                type="button"
                disabled={loading}
                onClick={() => {
                  setLanguage(lang.id);
                  void loadBreakdown(lang.id);
                }}
                className="flex-1 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors"
                style={
                  active
                    ? { backgroundColor: "var(--harmony-accent)", color: "#fff" }
                    : { color: "var(--harmony-text)" }
                }
              >
                {lang.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-3.5 overflow-y-auto p-5 text-sm">
        {loading ? (
          <div className="flex items-center justify-center gap-2.5 py-10 text-sm" style={{ color: "var(--harmony-muted)" }}>
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading track breakdown...</span>
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm font-medium text-red-600 dark:text-red-300">
            {error}
          </div>
        ) : analysis ? (
          <>
            <div
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: "var(--harmony-canvas)",
                borderColor: "var(--harmony-border)",
              }}
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                  {labels.s1}
                </span>
                <span
                  className="rounded-full px-3 py-0.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  {analysis.creationType === "AI Created" ? labels.ai : labels.human}
                </span>
              </div>
              <p className="text-[15px] leading-relaxed">{analysis.creationSummary}</p>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: "var(--harmony-border)" }}>
              <div className="mb-1.5 text-xs sm:text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                {labels.s2}
              </div>
              <div className="mb-1 text-base font-bold">{analysis.artistName || song.artist}</div>
              <p className="text-[15px] leading-relaxed" style={{ color: "var(--harmony-muted)" }}>
                {analysis.artistBrief}
              </p>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: "var(--harmony-border)" }}>
              <div className="mb-1.5 text-xs sm:text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                {labels.s3}
              </div>
              <p className="text-[15px] leading-relaxed">{analysis.lyricsOverview}</p>
              {analysis.keyLines.length > 0 && (
                <div className="mt-3 space-y-2">
                  {analysis.keyLines.slice(0, 3).map((line, i) => (
                    <div
                      key={i}
                      className="rounded-xl border p-3"
                      style={{
                        backgroundColor: "var(--harmony-canvas)",
                        borderColor: "var(--harmony-border)",
                      }}
                    >
                      <div className="text-[15px] font-semibold">&ldquo;{line.line}&rdquo;</div>
                      <div className="mt-1 text-xs sm:text-sm leading-relaxed" style={{ color: "var(--harmony-muted)" }}>
                        <strong style={{ color: "var(--harmony-accent)" }}>{labels.meaning}: </strong>
                        {line.meaning}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : null}
      </div>

      {/* Footer: + Add to Sonora (hidden if error/rejected) */}
      {!error && (
        <div
          className="border-t px-5 py-3.5"
          style={{
            backgroundColor: "var(--harmony-sidebar)",
            borderColor: "var(--harmony-border)",
          }}
        >
          <button
            type="button"
            disabled={adding || added || loading}
            onClick={handleAdd}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-85"
            style={{ backgroundColor: added ? "#16a34a" : "var(--harmony-accent)" }}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" />
                <span>Added to Sonora Library</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                <span>{adding ? "Adding to Sonora..." : "+ Add to Sonora"}</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};
