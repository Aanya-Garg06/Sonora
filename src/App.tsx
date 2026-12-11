import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Heart,
  Home,
  Library,
  ListMusic,
  LogOut,
  Menu,
  Moon,
  MoreHorizontal,
  MoreVertical,
  Music2,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  Play,
  Plus,
  Radio,
  Repeat,
  Search,
  Settings,
  Shuffle,
  SkipBack,
  SkipForward,
  Sun,
  Trash2,
  Upload,
  User as UserIcon,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { AnalysisModal } from "./components/AnalysisModal";
import { AuthModal, type AuthTab } from "./components/AuthModal";
import { BookmarkOverlayCard } from "./components/BookmarkOverlayCard";
import { ExtensionModal } from "./components/ExtensionModal";
import { NowPlayingProgress } from "./components/NowPlayingProgress";
import { SonoraLogo } from "./components/SonoraLogo";
import { SpectrumVisualizer } from "./components/SpectrumVisualizer";
import { ThemeDrawer } from "./components/ThemeDrawer";
import { audioEngine, downloadSongAudio } from "./lib/audioEngine";
import { applyThemeToDocument } from "./lib/themes";
import type {
  AnalysisLanguage,
  Playlist,
  Song,
  SongAnalysis,
  SongCategory,
  SongIndustry,
  ThemePreferences,
  UserPublic,
} from "./types/music";

type NavSection = "home" | "browse" | "radio" | "library" | "playlist" | "search";

const TOP_CATEGORIES: readonly ("All" | SongCategory)[] = [
  "All",
  "Indian",
  "Global",
  "K-Pop",
  "Devotional",
  "Podcasts",
];

function resolveSongCategory(song: Song): SongCategory {
  if (song.category) return song.category;
  const ind = (song.industry || "").toLowerCase();
  const genre = (song.genre || "").toLowerCase();
  if (ind === "devotional" || genre.includes("bhajan") || genre.includes("devotional") || genre.includes("aarti")) {
    return "Devotional";
  }
  if (ind === "k-pop" || genre.includes("k-pop")) {
    return "K-Pop";
  }
  if (ind === "podcasts" || genre.includes("podcast")) {
    return "Podcasts";
  }
  if (ind === "bollywood" || ind === "tollywood" || ind === "kollywood" || ind === "punjabi") {
    return "Indian";
  }
  return "Global";
}

function inferCategoryFromIndustry(ind: SongIndustry): SongCategory {
  if (ind === "Devotional") return "Devotional";
  if (ind === "K-Pop") return "K-Pop";
  if (ind === "Podcasts") return "Podcasts";
  if (ind === "Bollywood" || ind === "Tollywood" || ind === "Kollywood" || ind === "Punjabi") {
    return "Indian";
  }
  return "Global";
}

const HERO_SLIDES: {
  id: string;
  title: string;
  subtitle: string;
  note: string;
  featuredSongId: string;
  category: SongCategory;
  mainImg: string;
  polaroidA: string;
  polaroidB: string;
}[] = [
  {
    id: "slide-indian",
    title: "INDIAN HITS & SOUL",
    subtitle: "Bollywood, Punjabi, Tollywood, Kollywood & Sufi — Apna Bana Le, Kesariya & more.",
    note: "same songs new feelings",
    featuredSongId: "song-apna-bana-le",
    category: "Indian",
    mainImg: "/src/assets/images/hero_roadtrip_vibes_1795421068398.jpg",
    polaroidA: "/src/assets/images/cover_sunset_train_1795421091373.jpg",
    polaroidB: "/src/assets/images/cover_indie_dreams_1795421068063.jpg",
  },
  {
    id: "slide-global",
    title: "GLOBAL POP & K-POP",
    subtitle: "Sabrina Carpenter, Billie Eilish, The Weeknd, BTS, BLACKPINK & virtual icons.",
    note: "good music better days",
    featuredSongId: "song-espresso",
    category: "Global",
    mainImg: "/src/assets/images/hero_cassette_scrapbook_1795421069249.jpg",
    polaroidA: "/src/assets/images/cover_late_night_city_1795421068328.jpg",
    polaroidB: "/src/assets/images/cover_rose_silhouette_1795421091670.jpg",
  },
  {
    id: "slide-devotional",
    title: "DEVOTIONAL & PODCASTS",
    subtitle: "Peaceful bhajans, Hanuman Chalisa, mantras & engaging music/story podcasts.",
    note: "music is always a good idea",
    featuredSongId: "song-hanuman-chalisa",
    category: "Devotional",
    mainImg: "/src/assets/images/cover_focus_desk_1795421068630.jpg",
    polaroidA: "/src/assets/images/cover_chill_vibes_1795421069329.jpg",
    polaroidB: "/src/assets/images/cover_espresso_glam_1795421095099.jpg",
  },
];

export default function App() {
  // Core Data State
  const [songs, setSongs] = useState<Song[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [queueIds, setQueueIds] = useState<string[]>([]);
  const [currentSongId, setCurrentSongId] = useState<string>("song-apna-bana-le");
  const [recentlyPlayedIds, setRecentlyPlayedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("sonora_recently_played");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
    } catch {
      return [];
    }
  });
  const [analysesMap, setAnalysesMap] = useState<Record<string, SongAnalysis>>({});

  // Playback State (Real Song Streams + Uploaded Audio)
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffleOn, setShuffleOn] = useState(false);
  const [repeatMode, setRepeatMode] = useState<"off" | "all" | "one">("all");
  const [volume, setVolume] = useState(0.78);
  const [muted, setMuted] = useState(false);

  // Navigation, Flexible Sidebar & Search State
  const [activeNav, setActiveNav] = useState<NavSection>("home");
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [heroIndex, setHeroIndex] = useState(0);
  const [homeCategoryFilter, setHomeCategoryFilter] = useState<"All" | SongCategory>("All");
  const [browseCategoryFilter, setBrowseCategoryFilter] = useState<"All" | SongCategory>("All");
  const [showAllSection, setShowAllSection] = useState<"none" | "madeForYou" | "trending" | "queue">("none");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Theme & Color Picker State
  const [themePrefs, setThemePrefs] = useState<ThemePreferences>({
    id: "default-theme",
    themeMode: "light",
    presetId: "rose-scrapbook",
    accentColor: "#B86B77",
    surfaceTint: "#FAF3EE",
  });

  // Auth State (JWT persisted for session restoration; account controls stay in the header)
  const [user, setUser] = useState<UserPublic | null>(null);
  const [authToken, setAuthToken] = useState<string>(() => {
    try { return localStorage.getItem("sonora_auth_token") || ""; } catch { return ""; }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialTab, setAuthInitialTab] = useState<AuthTab>("login");
  const [resetParams, setResetParams] = useState<{ email: string; token: string }>({
    email: "",
    token: "",
  });

  // Feature Modals / Popovers
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);
  const [extensionModalOpen, setExtensionModalOpen] = useState(false);
  const [bookmarkPreviewOpen, setBookmarkPreviewOpen] = useState(false);
  const [analysisModalOpen, setAnalysisModalOpen] = useState(false);
  const [analysisTargetSong, setAnalysisTargetSong] = useState<Song | null>(null);
  const [activeAnalysis, setActiveAnalysis] = useState<SongAnalysis | null>(null);
  const [analysisLanguage, setAnalysisLanguage] = useState<AnalysisLanguage>("English");
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const [createPlaylistOpen, setCreatePlaylistOpen] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState("");
  const [newPlaylistSubtitle, setNewPlaylistSubtitle] = useState("");
  const [pendingPlaylistSongId, setPendingPlaylistSongId] = useState<string | null>(null);

  // Online Real Song Discovery State (Search & Inside Playlists)
  const [discoverResults, setDiscoverResults] = useState<Song[]>([]);
  const [discoverLoading, setDiscoverLoading] = useState(false);
  const [discoverError, setDiscoverError] = useState("");
  const [playlistSongSearch, setPlaylistSongSearch] = useState("");
  const [playlistOnlineResults, setPlaylistOnlineResults] = useState<Song[]>([]);
  const [playlistOnlineLoading, setPlaylistOnlineLoading] = useState(false);

  const [addSongModalOpen, setAddSongModalOpen] = useState(false);
  const [newSongTitle, setNewSongTitle] = useState("");
  const [newSongArtist, setNewSongArtist] = useState("");
  const [newSongGenre, setNewSongGenre] = useState("Bollywood Romantic");
  const [newSongIndustry, setNewSongIndustry] = useState<SongIndustry>("Bollywood");
  const [newSongOriginalLang, setNewSongOriginalLang] = useState<
    "Hindi" | "English" | "Tamil" | "Telugu" | "Punjabi" | "Korean"
  >("Hindi");
  const [newSongDuration, setNewSongDuration] = useState(215);
  const [uploadedAudioUrl, setUploadedAudioUrl] = useState<string | undefined>(undefined);
  const [externalAudioUrl, setExternalAudioUrl] = useState("");
  const [uploadingAudio, setUploadingAudio] = useState(false);

  const [openSongMenuId, setOpenSongMenuId] = useState<string | null>(null);
  const [downloadingSongId, setDownloadingSongId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string>("");

  const songsRef = useRef<Song[]>([]);
  const queueIdsRef = useRef<string[]>([]);
  const currentSongIdRef = useRef<string>("song-apna-bana-le");
  const repeatRef = useRef<"off" | "all" | "one">("all");
  const shuffleRef = useRef<boolean>(false);

  songsRef.current = songs;
  queueIdsRef.current = queueIds;
  currentSongIdRef.current = currentSongId;
  repeatRef.current = repeatMode;
  shuffleRef.current = shuffleOn;

  const notifyToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((curr) => (curr === msg ? "" : curr)), 3200);
  }, []);

  // Load initial workspace data silently from backend API
  const loadWorkspaceData = useCallback(async () => {
    try {
      const authHeaders = authToken ? { Authorization: `Bearer ${authToken}` } : {};
      const [songsRes, plRes, qRes, prefRes, anRes] = await Promise.all([
        fetch("/api/songs"),
        fetch("/api/playlists", { headers: authHeaders }),
        fetch("/api/queue"),
        fetch("/api/preferences"),
        fetch("/api/analyses"),
      ]);
      const [songsData, plData, qData, prefData, anData] = await Promise.all([
        songsRes.json(),
        plRes.json(),
        qRes.json(),
        prefRes.json(),
        anRes.json(),
      ]);

      if (Array.isArray(songsData.songs)) setSongs(songsData.songs);
      if (Array.isArray(plData.playlists)) setPlaylists(plData.playlists);
      if (Array.isArray(qData.songIds)) setQueueIds(qData.songIds);
      if (typeof qData.currentSongId === "string") setCurrentSongId(qData.currentSongId);
      if (prefData && prefData.accentColor) {
        setThemePrefs(prefData);
        applyThemeToDocument(prefData);
      }
      if (Array.isArray(anData.analyses)) {
        const map: Record<string, SongAnalysis> = {};
        for (const a of anData.analyses as SongAnalysis[]) {
          map[a.songId] = a;
        }
        setAnalysesMap(map);
      }
    } catch {
      notifyToast("Could not sync workspace data from server.");
    }
  }, [notifyToast, authToken]);

  const recordRecentlyPlayed = useCallback((songId: string) => {
    setRecentlyPlayedIds((prev) => {
      const next = [songId, ...prev.filter((id) => id !== songId)].slice(0, 30);
      try {
        localStorage.setItem("sonora_recently_played", JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    void loadWorkspaceData();
  }, [loadWorkspaceData]);

  useEffect(() => {
    if (!authToken) {
      setUser(null);
      setPlaylists([]);
      return;
    }
    let cancelled = false;
    fetch("/api/auth/me", { headers: { Authorization: `Bearer ${authToken}` } })
      .then(async (res) => {
        if (!res.ok) throw new Error("Session expired");
        return res.json();
      })
      .then((data) => { if (!cancelled) setUser(data.user); })
      .catch(() => {
        if (!cancelled) {
          setUser(null);
          setAuthToken("");
          try { localStorage.removeItem("sonora_auth_token"); } catch { /* storage may be unavailable */ }
        }
      });
    return () => { cancelled = true; };
  }, [authToken]);

  useEffect(() => {
    // Check URL for Forgot Password reset link (?resetToken=...&email=...)
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("resetToken");
    const emailParam = params.get("email");
    const importTitle = params.get("importTitle");
    const importArtist = params.get("importArtist");
    const importUrl = params.get("importUrl");
    const noplayParam = params.get("noplay") === "1";
    if (tokenParam && emailParam) {
      setResetParams({ email: emailParam, token: tokenParam });
      setAuthInitialTab("reset");
      setAuthModalOpen(true);
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (importTitle && importTitle.trim()) {
      window.history.replaceState({}, document.title, window.location.pathname);
      void (async () => {
        try {
          const res = await fetch("/api/songs/import", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: importTitle.trim(),
              artist: (importArtist || "Unknown Artist").trim(),
              sourceUrl: importUrl || undefined,
            }),
          });
          if (res.ok) {
            const imported = (await res.json()) as Song;
            setSongs((prev) =>
              prev.some((s) => s.id === imported.id)
                ? prev.map((s) => (s.id === imported.id ? imported : s))
                : [imported, ...prev]
            );
            if (!noplayParam) {
              setCurrentSongId(imported.id);
              recordRecentlyPlayed(imported.id);
              audioEngine.loadSong(imported, true);
              notifyToast(`Playing "${imported.title}" in Sonora!`);
            } else {
              notifyToast(`Added "${imported.title}" to your Library!`);
            }
          }
        } catch {
          // Ignore network error on URL handoff
        }
      })();
    }
  }, [loadWorkspaceData, notifyToast, recordRecentlyPlayed]);

  // Silently sync newly added bookmark/external songs when user returns to Sonora tab
  useEffect(() => {
    const syncSongsSilently = async () => {
      try {
        const res = await fetch("/api/songs");
        if (!res.ok) return;
        const data = (await res.json()) as { songs?: Song[] };
        if (Array.isArray(data.songs)) {
          setSongs(data.songs);
        }
      } catch {
        // Ignore transient background refresh errors
      }
    };
    const onVisibility = () => {
      if (!document.hidden) void syncSongsSilently();
    };
    window.addEventListener("focus", syncSongsSilently);
    window.addEventListener("sonora-library-updated", syncSongsSilently);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("focus", syncSongsSilently);
      window.removeEventListener("sonora-library-updated", syncSongsSilently);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  // Apply theme CSS variables whenever preferences change
  useEffect(() => {
    applyThemeToDocument(themePrefs);
  }, [themePrefs]);

  const currentSong = useMemo(
    () => songs.find((s) => s.id === currentSongId) || songs[0] || null,
    [songs, currentSongId]
  );

  useEffect(() => {
    if (!currentSong) return;
    try {
      if ("mediaSession" in navigator && typeof MediaMetadata !== "undefined") {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: currentSong.title,
          artist: currentSong.artist,
          album: currentSong.album || "Sonora",
        });
      }
    } catch {
      // Ignore if MediaMetadata is restricted
    }
  }, [currentSong]);

  // Sync audio engine callbacks
  const playSongById = useCallback(
    (songId: string, autoplay = true) => {
      const target = songsRef.current.find((s) => s.id === songId);
      if (!target) return;
      setCurrentSongId(target.id);
      if (autoplay) {
        recordRecentlyPlayed(target.id);
      }
      audioEngine.loadSong(target, autoplay);
      void fetch("/api/queue", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentSongId: target.id }),
      });
    },
    [recordRecentlyPlayed]
  );

  const handleNextTrack = useCallback(() => {
    const list = queueIdsRef.current.length ? queueIdsRef.current : songsRef.current.map((s) => s.id);
    if (!list.length) return;
    if (shuffleRef.current && list.length > 1) {
      const candidates = list.filter((id) => id !== currentSongIdRef.current);
      const nextId = candidates[Math.floor(Math.random() * candidates.length)];
      playSongById(nextId, true);
      return;
    }
    const idx = list.indexOf(currentSongIdRef.current);
    const nextIdx = (idx + 1) % list.length;
    playSongById(list[nextIdx], true);
  }, [playSongById]);

  const handlePrevTrack = useCallback(() => {
    if (audioEngine.getCurrentTime() > 4) {
      audioEngine.seek(0);
      return;
    }
    const list = queueIdsRef.current.length ? queueIdsRef.current : songsRef.current.map((s) => s.id);
    if (!list.length) return;
    const idx = list.indexOf(currentSongIdRef.current);
    const prevIdx = idx <= 0 ? list.length - 1 : idx - 1;
    playSongById(list[prevIdx], true);
  }, [playSongById]);

  useEffect(() => {
    audioEngine.setCallbacks({
      onPlayStateChange: (playing) => setIsPlaying(playing),
      onEnded: () => {
        if (repeatRef.current === "one") {
          audioEngine.seek(0);
          void audioEngine.play();
        } else if (repeatRef.current === "all") {
          handleNextTrack();
        } else {
          setIsPlaying(false);
        }
      },
    });
  }, [handleNextTrack]);

  // Load first song metadata into engine once songs arrive
  useEffect(() => {
    if (currentSong && !isPlaying && audioEngine.getCurrentTime() === 0) {
      audioEngine.loadSong(currentSong, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSong?.id]);

  const togglePlayPause = () => {
    if (!currentSong) return;
    if (isPlaying) {
      audioEngine.pause();
    } else {
      recordRecentlyPlayed(currentSong.id);
      void audioEngine.play();
    }
  };

  const handleDownloadSong = async (song: Song) => {
    if (downloadingSongId === song.id) return;
    setDownloadingSongId(song.id);
    setOpenSongMenuId(null);
    notifyToast(`Preparing download for "${song.title}"...`);
    try {
      await downloadSongAudio(song);
      notifyToast(`Downloaded "${song.title}"`);
    } catch {
      notifyToast(`Could not download "${song.title}"`);
    } finally {
      setDownloadingSongId(null);
    }
  };

  const handleToggleLikeSong = async (song: Song) => {
    if (!authToken) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      notifyToast("Sign in to save liked songs.");
      return;
    }
    const nextLiked = !song.isLiked;
    const nextCount = Math.max(0, song.likesCount + (nextLiked ? 1 : -1));
    setSongs((prev) =>
      prev.map((s) => (s.id === song.id ? { ...s, isLiked: nextLiked, likesCount: nextCount } : s))
    );
    await fetch(`/api/songs/${song.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}) },
      body: JSON.stringify({ isLiked: nextLiked, likesCount: nextCount }),
    });
    const plRes = await fetch("/api/playlists", { headers: authToken ? { Authorization: `Bearer ${authToken}` } : {} });
    const plData = await plRes.json();
    if (Array.isArray(plData.playlists)) setPlaylists(plData.playlists);
  };

  const getAnalysisCacheKey = useCallback(
    (songId: string, lang: AnalysisLanguage) => (lang === "English" ? songId : `${songId}::${lang}`),
    []
  );

  const handleRunAnalysis = async (params: {
    songId: string;
    title: string;
    artist: string;
    language?: AnalysisLanguage;
    lyricsSnippet?: string;
    audioContextNotes?: string;
    forceRefresh?: boolean;
  }) => {
    const lang = params.language || analysisLanguage;
    setAnalysisLanguage(lang);
    const matchedSong = songs.find((s) => s.id === params.songId) || currentSong;
    setAnalysisTargetSong(matchedSong);
    setAnalysisError("");
    setAnalysisLoading(true);
    setAnalysisModalOpen(true);

    try {
      const res = await fetch("/api/analyses/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...params, language: lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Analysis failed.");
      }
      setActiveAnalysis(data);
      setAnalysesMap((prev) => ({ ...prev, [data.songId]: data }));
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : "Could not analyze track.");
    } finally {
      setAnalysisLoading(false);
    }
  };

  const handleOpenSongAnalysis = (song: Song) => {
    setAnalysisTargetSong(song);
    setAnalysisError("");
    setAnalysisModalOpen(true);
    const cacheKey = getAnalysisCacheKey(song.id, analysisLanguage);
    const cached = analysesMap[cacheKey];
    if (cached && cached.creationType && cached.artistBrief && cached.lyricsOverview) {
      setActiveAnalysis(cached);
    } else {
      setActiveAnalysis(null);
      void handleRunAnalysis({
        songId: song.id,
        title: song.title,
        artist: song.artist,
        language: analysisLanguage,
      });
    }
  };

  const handleSelectAnalysisLanguage = (lang: AnalysisLanguage) => {
    setAnalysisLanguage(lang);
    setAnalysisError("");
    const targetId =
      analysisTargetSong?.id || activeAnalysis?.baseSongId || activeAnalysis?.songId?.split("::")[0] || currentSong?.id;
    const targetTitle = analysisTargetSong?.title || activeAnalysis?.songTitle || currentSong?.title || "";
    const targetArtist = analysisTargetSong?.artist || activeAnalysis?.artist || currentSong?.artist || "Unknown Artist";
    if (!targetId || !targetTitle) return;

    const cacheKey = getAnalysisCacheKey(targetId, lang);
    const cached = analysesMap[cacheKey];
    if (cached && cached.creationType && cached.artistBrief && cached.lyricsOverview) {
      setActiveAnalysis(cached);
      return;
    }
    void handleRunAnalysis({
      songId: targetId,
      title: targetTitle,
      artist: targetArtist,
      language: lang,
    });
  };

  const handleAddToQueue = async (song: Song) => {
    const updated = Array.from(new Set([...queueIds, song.id]));
    setQueueIds(updated);
    setOpenSongMenuId(null);
    await fetch("/api/queue", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ songIds: updated }),
    });
    notifyToast(`Added "${song.title}" to Queue`);
  };

  const handleRemoveFromQueue = async (songId: string) => {
    const updated = queueIds.filter((id) => id !== songId);
    setQueueIds(updated);
    await fetch("/api/queue", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ songIds: updated }),
    });
  };

  const handlePlayPlaylist = (pl: Playlist) => {
    if (!pl.songIds.length) return;
    setQueueIds(pl.songIds);
    playSongById(pl.songIds[0], true);
    void fetch("/api/queue", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ songIds: pl.songIds, currentSongId: pl.songIds[0] }),
    });
    notifyToast(`Playing "${pl.name}"`);
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      notifyToast("Sign in to create a playlist.");
      return;
    }
    if (!newPlaylistName.trim()) return;
    const starterSong = pendingPlaylistSongId
      ? songs.find((s) => s.id === pendingPlaylistSongId)
      : null;
    const res = await fetch("/api/playlists", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: JSON.stringify({
        name: newPlaylistName.trim(),
        subtitle: newPlaylistSubtitle.trim() || "My Sonora Playlist",
        tags: ["Custom", "Mix"],
        coverUrl: starterSong?.coverUrl || currentSong?.coverUrl,
        songIds: pendingPlaylistSongId ? [pendingPlaylistSongId] : [],
      }),
    });
    if (res.ok) {
      const created: Playlist = await res.json();
      setPlaylists((prev) => [...prev, created]);
      setNewPlaylistName("");
      setNewPlaylistSubtitle("");
      setPendingPlaylistSongId(null);
      setCreatePlaylistOpen(false);
      setSelectedPlaylistId(created.id);
      setActiveNav("playlist");
      notifyToast(`Created playlist "${created.name}"`);
    }
  };

  const handleDeletePlaylist = async (playlistId: string) => {
    const res = await fetch(`/api/playlists/${playlistId}`, {
      method: "DELETE",
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
    });
    if (res.ok) {
      setPlaylists((prev) => {
        const remaining = prev.filter((p) => p.id !== playlistId);
        if (selectedPlaylistId === playlistId) {
          setSelectedPlaylistId(remaining[0]?.id || "");
          if (!remaining.length) setActiveNav("home");
        }
        return remaining;
      });
      notifyToast("Playlist deleted");
    }
  };

  const handleAddSongToPlaylist = async (playlistId: string, songId: string) => {
    if (!authToken) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      notifyToast("Sign in to manage playlists.");
      return;
    }
    const res = await fetch(`/api/playlists/${playlistId}/songs`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}) },
      body: JSON.stringify({ songId }),
    });
    if (res.ok) {
      const updated: Playlist = await res.json();
      setPlaylists((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setOpenSongMenuId(null);
      notifyToast(`Added to "${updated.name}"`);
    }
  };

  const handleRemoveSongFromPlaylist = async (playlistId: string, songId: string) => {
    const res = await fetch(`/api/playlists/${playlistId}/songs/${songId}`, {
      method: "DELETE",
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
    });
    if (res.ok) {
      const updated: Playlist = await res.json();
      setPlaylists((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      notifyToast("Removed song from playlist");
    }
  };

  const handleDiscoverOnline = async (query: string, target: "search" | "playlist") => {
    const q = query.trim();
    if (!q) return;
    if (target === "search") {
      setDiscoverLoading(true);
      setDiscoverError("");
    } else {
      setPlaylistOnlineLoading(true);
    }

    try {
      const res = await fetch(`/api/songs/discover?q=${encodeURIComponent(q)}`);
      const data = (await res.json()) as { songs?: Song[]; error?: string };
      if (!res.ok) throw new Error(data.error || "Discovery failed");
      const found = Array.isArray(data.songs) ? data.songs : [];
      if (target === "search") setDiscoverResults(found);
      else setPlaylistOnlineResults(found);
      if (found.length === 0) {
        notifyToast(`No songs or podcasts found for "${q}".`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Online search failed.";
      if (target === "search") {
        setDiscoverResults([]);
        setDiscoverError(msg);
      }
      notifyToast(msg);
    } finally {
      if (target === "search") setDiscoverLoading(false);
      else setPlaylistOnlineLoading(false);
    }
  };

  const handleImportSong = async (
    song: Song,
    opts?: { playlistId?: string; play?: boolean; analyze?: boolean }
  ) => {
    try {
      const res = await fetch("/api/songs/import", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}) },
        body: JSON.stringify({ song, playlistId: opts?.playlistId }),
      });
      if (!res.ok) throw new Error("Could not import song.");
      const saved: Song = await res.json();

      setSongs((prev) => (prev.some((s) => s.id === saved.id) ? prev : [saved, ...prev]));
      songsRef.current = songsRef.current.some((s) => s.id === saved.id)
        ? songsRef.current
        : [saved, ...songsRef.current];

      if (opts?.playlistId) {
        setPlaylists((prev) =>
          prev.map((p) =>
            p.id === opts.playlistId
              ? { ...p, songIds: Array.from(new Set([...p.songIds, saved.id])) }
              : p
          )
        );
      }

      if (opts?.play) {
        playSongById(saved.id, true);
      }
      if (opts?.analyze) {
        handleOpenSongAnalysis(saved);
      } else {
        notifyToast(
          opts?.playlistId ? `Added "${saved.title}" to playlist` : `Saved "${saved.title}"`
        );
      }
    } catch (err) {
      notifyToast(err instanceof Error ? err.message : "Could not save song.");
    }
  };

  const handleUploadLocalAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!authToken) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      notifyToast("Sign in before uploading audio.");
      e.target.value = "";
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      file.type.startsWith("video/") ||
      /\.(mp4|mov|avi|mkv|webm|flv|wmv|m4v)$/i.test(file.name)
    ) {
      e.target.value = "";
      notifyToast("This is not a song or podcast.");
      return;
    }
    const objUrl = URL.createObjectURL(file);
    if (!newSongTitle) {
      setNewSongTitle(file.name.replace(/\.[^/.]+$/, ""));
    }
    const probe = new Audio(objUrl);
    probe.onloadedmetadata = () => {
      if (probe.duration && Number.isFinite(probe.duration)) {
        setNewSongDuration(Math.round(probe.duration));
      }
      URL.revokeObjectURL(objUrl);
    };

    setUploadingAudio(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/media/upload", {
        method: "POST",
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
        body: formData,
      });
      if (res.ok) {
        const data = (await res.json()) as { audioUrl?: string };
        if (data.audioUrl) {
          setUploadedAudioUrl(data.audioUrl);
          notifyToast(`Uploaded full audio "${file.name}"`);
          return;
        }
      }
      setUploadedAudioUrl(objUrl);
    } catch {
      setUploadedAudioUrl(objUrl);
    } finally {
      setUploadingAudio(false);
    }
  };

  const handleCreateSong = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) {
      setAuthInitialTab("login");
      setAuthModalOpen(true);
      notifyToast("Sign in before adding a song.");
      return;
    }
    if (!newSongTitle.trim() || !newSongArtist.trim() || uploadingAudio) return;
    const finalAudioUrl = uploadedAudioUrl || externalAudioUrl.trim() || undefined;
    const res = await fetch("/api/songs", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}) },
      body: JSON.stringify({
        title: newSongTitle.trim(),
        artist: newSongArtist.trim(),
        genre: newSongGenre.trim() || "Indie Pop",
        category: inferCategoryFromIndustry(newSongIndustry),
        industry: newSongIndustry,
        isAiCreated: newSongIndustry === "AI & Virtual",
        originalLanguage: newSongOriginalLang,
        durationSec: newSongDuration,
        audioUrl: finalAudioUrl,
        section: "trending",
      }),
    });
    if (res.ok) {
      const created: Song = await res.json();
      setSongs((prev) => [created, ...prev]);
      setNewSongTitle("");
      setNewSongArtist("");
      setUploadedAudioUrl(undefined);
      setExternalAudioUrl("");
      setAddSongModalOpen(false);
      notifyToast(`Added "${created.title}" to your Library — click to play!`);
    }
  };

  const handleDeleteSong = async (songId: string) => {
    if (user?.role !== "admin") {
      notifyToast("Only an admin can remove catalogue tracks.");
      return;
    }
    const res = await fetch(`/api/songs/${songId}`, {
      method: "DELETE",
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
    });
    if (res.ok) {
      setSongs((prev) => prev.filter((s) => s.id !== songId));
      setQueueIds((prev) => prev.filter((id) => id !== songId));
      setOpenSongMenuId(null);
      notifyToast("Track removed from library");
    }
  };

  const handleUpdatePrefs = async (next: ThemePreferences) => {
    setThemePrefs(next);
    applyThemeToDocument(next);
    await fetch("/api/preferences", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
  };

  // User-created playlists only (zero pre-made playlists)
  const sidebarPlaylists = useMemo(() => playlists, [playlists]);

  const trendingSongs = useMemo(() => {
    if (homeCategoryFilter === "All") return songs;
    return songs.filter((s) => resolveSongCategory(s) === homeCategoryFilter);
  }, [songs, homeCategoryFilter]);

  const queueSongs = useMemo(
    () =>
      queueIds
        .map((id) => songs.find((s) => s.id === id))
        .filter((s): s is Song => Boolean(s)),
    [queueIds, songs]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { matchedSongs: [], matchedPlaylists: [] };
    return {
      matchedSongs: songs.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          s.album.toLowerCase().includes(q) ||
          s.genre.toLowerCase().includes(q) ||
          resolveSongCategory(s).toLowerCase().includes(q) ||
          (s.industry || "").toLowerCase().includes(q)
      ),
      matchedPlaylists: playlists.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      ),
    };
  }, [searchQuery, songs, playlists]);

  const activeSlide = HERO_SLIDES[heroIndex] || HERO_SLIDES[0];
  const activeSlideSong = useMemo(
    () =>
      songs.find((s) => s.id === activeSlide.featuredSongId) ||
      songs.find((s) => resolveSongCategory(s) === activeSlide.category) ||
      currentSong ||
      songs[0] ||
      null,
    [songs, activeSlide, currentSong]
  );
  const selectedPlaylist =
    playlists.find((p) => p.id === selectedPlaylistId) || playlists[0] || null;

  const playlistCandidateSongs = useMemo(() => {
    if (!selectedPlaylist) return [];
    const existingSet = new Set(selectedPlaylist.songIds);
    const q = playlistSongSearch.trim().toLowerCase();
    return songs
      .filter((s) => !existingSet.has(s.id))
      .filter(
        (s) =>
          !q ||
          s.title.toLowerCase().includes(q) ||
          s.artist.toLowerCase().includes(q) ||
          resolveSongCategory(s).toLowerCase().includes(q) ||
          (s.industry || "").toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [songs, selectedPlaylist, playlistSongSearch]);

  const filteredBrowseSongs = useMemo(() => {
    if (browseCategoryFilter === "All") return songs;
    return songs.filter((s) => resolveSongCategory(s) === browseCategoryFilter);
  }, [songs, browseCategoryFilter]);

  const likedSongsList = useMemo(() => songs.filter((s) => s.isLiked), [songs]);

  const savedLibrarySongs = useMemo(
    () =>
      songs.filter(
        (s) =>
          s.id.startsWith("ext-") ||
          s.id.startsWith("song-it-") ||
          Boolean(s.createdAt) ||
          Boolean(s.youtubeId) ||
          (s.audioUrl?.startsWith("/uploads/") ?? false)
      ),
    [songs]
  );

  const recentlyPlayedSongs = useMemo(
    () =>
      recentlyPlayedIds
        .map((id) => songs.find((s) => s.id === id))
        .filter((s): s is Song => Boolean(s)),
    [recentlyPlayedIds, songs]
  );

  return (
    <div
      className="flex min-h-screen flex-col transition-colors duration-200"
      style={{
        backgroundColor: "var(--harmony-canvas)",
        color: "var(--harmony-text)",
      }}
    >
      {/* Top Bar */}
      <header
        className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b px-5 backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--harmony-canvas) 92%, transparent)",
          borderColor: "var(--harmony-border)",
        }}
      >
        {/* Zone 1: Mobile Menu Toggle + Brand Bow & Sonora Wordmark */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen((v) => !v)}
            aria-label="Toggle navigation sidebar"
            className="rounded-xl border p-2 transition-colors lg:hidden"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveNav("home");
              setShowAllSection("none");
              setSearchQuery("");
            }}
            className="flex shrink-0 items-center gap-2.5 text-left focus-visible:outline-2"
          >
            <svg
              width="28"
              height="22"
              viewBox="0 0 36 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M18 14C13 8 5 4 3 9C1 14 7 19 18 14Z"
                fill="var(--harmony-accent)"
                fillOpacity="0.45"
                stroke="var(--harmony-accent)"
                strokeWidth="1.8"
              />
              <path
                d="M18 14C23 8 31 4 33 9C35 14 29 19 18 14Z"
                fill="var(--harmony-accent)"
                fillOpacity="0.45"
                stroke="var(--harmony-accent)"
                strokeWidth="1.8"
              />
              <path
                d="M16 15L11 26M20 15L25 26"
                stroke="var(--harmony-accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="18" cy="14" r="3.2" fill="var(--harmony-accent)" />
            </svg>
            <span className="font-display text-2xl font-semibold tracking-tight" style={{ color: "var(--harmony-accent)" }}>
              sonora
            </span>
          </button>
        </div>

        {/* Center Search Input */}
        <div className="relative hidden max-w-md flex-1 md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--harmony-muted)" }}
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.trim()) {
                setActiveNav("search");
              } else if (activeNav === "search") {
                setActiveNav("home");
              }
            }}
            placeholder="Search songs, artists, albums, or playlists..."
            className="w-full rounded-full border py-2 pr-4 pl-10 text-sm outline-none transition-shadow focus-visible:ring-2"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
              color: "var(--harmony-text)",
            }}
          />
        </div>

        {/* Right Utility Actions (NO Notification Bell, NO Auth Dropdown) */}
        <div className="flex shrink-0 items-center gap-2.5">
          <span
            className="font-script hidden text-lg leading-none xl:inline-block"
            style={{ color: "var(--harmony-muted)" }}
          >
            good music better days
          </span>

          <button
            type="button"
            onClick={() => setExtensionModalOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--harmony-accent)" }}
          >
            <SonoraLogo className="h-5 w-6 text-white" />
            <span>Sonora</span>
          </button>

          <button
            type="button"
            onClick={() =>
              handleUpdatePrefs({
                ...themePrefs,
                themeMode: themePrefs.themeMode === "light" ? "dark" : "light",
              })
            }
            aria-label="Toggle Light and Dark Mode"
            title="Toggle Light / Dark Mode"
            className="rounded-xl border p-2 transition-colors hover:opacity-80"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            {themePrefs.themeMode === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setThemeDrawerOpen(true)}
            aria-label="Open theme and color picker"
            title="Themes & Color Picker"
            className="rounded-xl border p-2 transition-colors hover:opacity-80"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            <Palette className="h-4 w-4" />
          </button>

          {/* Direct Auth Controls (No Dropdown Menu) */}
          {user ? (
            <div
              className="flex items-center gap-2 rounded-full border py-1 pr-2.5 pl-1"
              style={{
                backgroundColor: "var(--harmony-card)",
                borderColor: "var(--harmony-border)",
              }}
            >
              <img
                src={user.avatarUrl || "/src/assets/images/cover_espresso_glam_1795421095099.jpg"}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="hidden max-w-[110px] truncate text-xs font-semibold sm:inline">
                {user.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setUser(null);
                  setAuthToken("");
                  try { localStorage.removeItem("sonora_auth_token"); } catch { /* storage may be unavailable */ }
                  notifyToast("Signed out of Sonora");
                }}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setAuthInitialTab("login");
                setAuthModalOpen(true);
              }}
              className="flex shrink-0 items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-2 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--harmony-card)",
                borderColor: "var(--harmony-border)",
                color: "var(--harmony-text)",
              }}
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: "var(--harmony-accent)" }}
              >
                <UserIcon className="h-3.5 w-3.5" />
              </span>
              <span>Sign In / Sign Up</span>
            </button>
          )}
        </div>
      </header>

      {/* Main 3-Column Studio Workspace */}
      <div className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col lg:flex-row">
        {/* FLEXIBLE LEFT SIDEBAR */}
        <aside
          className={`${
            mobileSidebarOpen ? "flex" : "hidden lg:flex"
          } w-full shrink-0 flex-col justify-between border-b transition-all duration-200 lg:border-r lg:border-b-0 ${
            sidebarCollapsed ? "lg:w-20 lg:px-2.5 lg:py-4" : "p-4 lg:w-64"
          }`}
          style={{
            backgroundColor: "var(--harmony-sidebar)",
            borderColor: "var(--harmony-border)",
          }}
        >
          <div className="flex min-h-0 flex-1 flex-col gap-5">
            {/* Sidebar Collapse / Expand Header */}
            <div
              className={`hidden items-center lg:flex ${
                sidebarCollapsed ? "justify-center" : "justify-between px-1"
              }`}
            >
              {!sidebarCollapsed && (
                <span className="text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
                  Menu
                </span>
              )}
              <button
                type="button"
                onClick={() => setSidebarCollapsed((c) => !c)}
                aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="rounded-lg p-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                style={{ color: "var(--harmony-muted)" }}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Primary Navigation */}
            <nav
              className={`grid gap-1 ${
                sidebarCollapsed
                  ? "grid-cols-1"
                  : "grid-cols-2 sm:grid-cols-4 lg:grid-cols-1"
              }`}
            >
              {[
                { id: "home" as const, label: "Home", icon: Home },
                { id: "browse" as const, label: "Browse", icon: Compass },
                { id: "radio" as const, label: "Radio", icon: Radio },
                { id: "library" as const, label: "Your Library", icon: Library },
              ].map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      setActiveNav(item.id);
                      setShowAllSection("none");
                      setMobileSidebarOpen(false);
                    }}
                    className={`flex items-center rounded-xl py-2.5 text-sm font-medium transition-colors ${
                      sidebarCollapsed ? "justify-center px-2" : "gap-3 px-3"
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: "var(--harmony-accent-soft)",
                            color: "var(--harmony-accent)",
                          }
                        : { color: "var(--harmony-text)" }
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </button>
                );
              })}
            </nav>

            {/* Playlists Section (Scrollable & Flexible) */}
            <div className="flex min-h-0 flex-1 flex-col">
              <div
                className={`mb-2.5 flex items-center ${
                  sidebarCollapsed ? "justify-center" : "justify-between px-2"
                }`}
              >
                {!sidebarCollapsed && (
                  <span className="text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
                    Playlists
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setCreatePlaylistOpen(true)}
                  aria-label="Create new playlist"
                  title="Create Playlist"
                  className="rounded-lg p-1 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[420px] space-y-1 overflow-y-auto pr-0.5 lg:max-h-none lg:flex-1">
                {sidebarPlaylists.length === 0 ? (
                  !sidebarCollapsed && (
                    <div
                      className="rounded-xl border border-dashed p-3 text-center text-xs"
                      style={{
                        borderColor: "var(--harmony-border)",
                        color: "var(--harmony-muted)",
                      }}
                    >
                      <p>No playlists yet.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setPendingPlaylistSongId(null);
                          setCreatePlaylistOpen(true);
                        }}
                        className="mt-2 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white"
                        style={{ backgroundColor: "var(--harmony-accent)" }}
                      >
                        <Plus className="h-3 w-3" />
                        <span>Create Playlist</span>
                      </button>
                    </div>
                  )
                ) : (
                  sidebarPlaylists.map((pl) => {
                    const isActive = activeNav === "playlist" && selectedPlaylistId === pl.id;
                    const countText = `${pl.songIds.length} ${pl.songIds.length === 1 ? "song" : "songs"}`;
                    return (
                      <button
                        key={pl.id}
                        type="button"
                        title={pl.name}
                        onClick={() => {
                          setSelectedPlaylistId(pl.id);
                          setActiveNav("playlist");
                          setMobileSidebarOpen(false);
                        }}
                        className={`flex w-full items-center rounded-xl py-1.5 text-left transition-colors hover:bg-black/5 dark:hover:bg-white/5 ${
                          sidebarCollapsed ? "justify-center px-1" : "gap-3 px-2"
                        }`}
                        style={
                          isActive
                            ? { backgroundColor: "var(--harmony-accent-soft)" }
                            : undefined
                        }
                      >
                        <img
                          src={pl.coverUrl}
                          alt={pl.name}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 shrink-0 rounded-xl object-cover"
                        />
                        {!sidebarCollapsed && (
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-medium">{pl.name}</div>
                            <div className="tabular-nums text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                              {countText}
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Compact Bottom Quick Controls */}
          <div
            className={`mt-4 flex border-t pt-3 ${
              sidebarCollapsed ? "flex-col items-center gap-2" : "items-center justify-between px-1"
            }`}
            style={{ borderColor: "var(--harmony-border)" }}
          >
            <button
              type="button"
              onClick={() => setThemeDrawerOpen(true)}
              aria-label="Theme settings"
              title="Theme & Color Settings"
              className="flex items-center gap-2 rounded-lg p-1.5 text-xs hover:bg-black/5 dark:hover:bg-white/5"
              style={{ color: "var(--harmony-muted)" }}
            >
              <Settings className="h-4 w-4 shrink-0" />
              {!sidebarCollapsed && <span>Theme</span>}
            </button>

            <button
              type="button"
              onClick={() => currentSong && handleOpenSongAnalysis(currentSong)}
              aria-label="Analyze current track"
              title="Analyze"
              className="flex items-center gap-1.5 rounded-lg p-1.5 text-xs font-semibold hover:bg-black/5 dark:hover:bg-white/5"
              style={{ color: "var(--harmony-accent)" }}
            >
              {sidebarCollapsed ? <span>Analyze</span> : <span>Analyze Track</span>}
            </button>
          </div>
        </aside>

        {/* CENTER MAIN VIEWPORT */}
        <main className="min-w-0 flex-1 space-y-8 overflow-y-auto p-5 lg:p-7">
          {/* Mobile Search */}
          <div className="relative md:hidden">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2"
              style={{ color: "var(--harmony-muted)" }}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim()) setActiveNav("search");
                else if (activeNav === "search") setActiveNav("home");
              }}
              placeholder="Search songs, artists, albums, or playlists..."
              className="w-full rounded-full border py-2 pr-4 pl-10 text-sm outline-none"
              style={{
                backgroundColor: "var(--harmony-card)",
                borderColor: "var(--harmony-border)",
              }}
            />
          </div>

          {/* SEARCH VIEW */}
          {activeNav === "search" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-display text-2xl font-semibold">
                  Search results for &ldquo;{searchQuery}&rdquo;
                </h1>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={discoverLoading}
                    onClick={() => handleDiscoverOnline(searchQuery, "search")}
                    className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-60"
                    style={{ backgroundColor: "var(--harmony-accent)" }}
                  >
                    <Search className="h-3.5 w-3.5" />
                    <span>{discoverLoading ? "Searching Online..." : "Find Real Songs Online"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setDiscoverResults([]);
                      setDiscoverError("");
                      setActiveNav("home");
                    }}
                    className="text-xs font-medium hover:underline"
                    style={{ color: "var(--harmony-accent)" }}
                  >
                    Clear search
                  </button>
                </div>
              </div>

              {discoverError && (
                <div className="rounded-2xl border border-red-400/40 bg-red-500/10 p-4 text-sm font-semibold text-red-700 dark:text-red-300">
                  {discoverError}
                </div>
              )}

              {searchResults.matchedSongs.length === 0 &&
              searchResults.matchedPlaylists.length === 0 &&
              discoverResults.length === 0 ? (
                <div
                  className="rounded-2xl border p-8 text-center"
                  style={{
                    backgroundColor: "var(--harmony-card)",
                    borderColor: "var(--harmony-border)",
                  }}
                >
                  <p className="text-base font-medium">
                    {/\b(vlog|unboxing|tutorial|gameplay|trailer|teaser|reaction|shorts|reels?|tiktok|funny video|cat video|movie|vimeo)\b/i.test(
                      searchQuery
                    ) || /\.(mp4|mov|avi|mkv|webm)$/i.test(searchQuery)
                      ? "This is not a song or podcast."
                      : `No matching songs or podcasts in your library yet — search online or analyze "${searchQuery}".`}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                    <button
                      type="button"
                      disabled={discoverLoading}
                      onClick={() => handleDiscoverOnline(searchQuery, "search")}
                      className="rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
                      style={{ backgroundColor: "var(--harmony-accent)" }}
                    >
                      {discoverLoading ? "Searching..." : `Search Real Songs for "${searchQuery}"`}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleRunAnalysis({
                          songId: `search-${searchQuery.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
                          title: searchQuery,
                          artist: "Song Lookup",
                        })
                      }
                      className="rounded-xl border px-4 py-2 text-xs font-semibold"
                      style={{ borderColor: "var(--harmony-border)" }}
                    >
                      Analyze &ldquo;{searchQuery}&rdquo;
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {searchResults.matchedSongs.length > 0 && (
                    <div className="space-y-2">
                      <h2 className="text-sm font-semibold" style={{ color: "var(--harmony-muted)" }}>
                        Library Songs
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {searchResults.matchedSongs.map((song) => (
                          <div
                            key={song.id}
                            className="flex items-center justify-between gap-2 rounded-2xl border p-3"
                            style={{
                              backgroundColor: "var(--harmony-card)",
                              borderColor: "var(--harmony-border)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => playSongById(song.id, true)}
                              className="flex min-w-0 flex-1 items-center gap-3 text-left"
                            >
                              <img
                                src={song.coverUrl}
                                alt={song.title}
                                referrerPolicy="no-referrer"
                                className="h-12 w-12 rounded-xl object-cover"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold">{song.title}</div>
                                <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                                  {song.artist} · {song.industry || song.genre}
                                </div>
                              </div>
                            </button>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {selectedPlaylist && (
                                <button
                                  type="button"
                                  onClick={() => handleAddSongToPlaylist(selectedPlaylist.id, song.id)}
                                  title={`Add to ${selectedPlaylist.name}`}
                                  className="rounded-lg border px-2 py-1 text-[11px] font-semibold"
                                  style={{ borderColor: "var(--harmony-border)" }}
                                >
                                  + Playlist
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDownloadSong(song)}
                                disabled={downloadingSongId === song.id}
                                aria-label={`Download ${song.title}`}
                                title="Download Song"
                                className="rounded-lg border p-1.5 opacity-80 hover:opacity-100 disabled:opacity-40"
                                style={{ borderColor: "var(--harmony-border)" }}
                              >
                                <Download className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleOpenSongAnalysis(song)}
                                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold"
                                style={{
                                  backgroundColor: "var(--harmony-accent-soft)",
                                  color: "var(--harmony-accent)",
                                }}
                              >
                                Analyze
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {discoverResults.length > 0 && (
                    <div className="space-y-2">
                      <h2 className="text-sm font-semibold" style={{ color: "var(--harmony-accent)" }}>
                        Online Real Songs Found ({discoverResults.length})
                      </h2>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {discoverResults.map((song) => (
                          <div
                            key={song.id}
                            className="flex items-center justify-between gap-2 rounded-2xl border p-3"
                            style={{
                              backgroundColor: "var(--harmony-card)",
                              borderColor: "var(--harmony-border)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handleImportSong(song, { play: true })}
                              className="flex min-w-0 flex-1 items-center gap-3 text-left"
                            >
                              <img
                                src={song.coverUrl}
                                alt={song.title}
                                referrerPolicy="no-referrer"
                                className="h-12 w-12 rounded-xl object-cover"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold">{song.title}</div>
                                <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                                  {song.artist} · {song.genre}
                                </div>
                              </div>
                            </button>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {selectedPlaylist && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleImportSong(song, { playlistId: selectedPlaylist.id })
                                  }
                                  className="rounded-lg border px-2 py-1 text-[11px] font-semibold"
                                  style={{ borderColor: "var(--harmony-border)" }}
                                >
                                  + {selectedPlaylist.name}
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleImportSong(song, { play: true, analyze: true })}
                                className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white"
                                style={{ backgroundColor: "var(--harmony-accent)" }}
                              >
                                Analyze
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* HOME VIEW */}
          {activeNav === "home" && (
            <>
              {/* Hero Scrapbook Carousel */}
              <section
                className="relative overflow-hidden rounded-3xl border shadow-sm"
                style={{
                  backgroundColor: "var(--harmony-card)",
                  borderColor: "var(--harmony-border)",
                }}
              >
                <div className="grid min-h-[240px] items-stretch xl:grid-cols-12">
                  {/* Left Headline & Controls */}
                  <div className="relative flex min-w-0 flex-col justify-between gap-4 p-6 xl:col-span-7 xl:p-8">
                    <div className="min-w-0">
                      <h1 className="font-display break-words text-2xl font-bold leading-tight tracking-tight italic sm:text-3xl xl:text-[32px]">
                        {activeSlide.title}
                      </h1>
                      <p className="mt-2 break-words text-sm leading-relaxed" style={{ color: "var(--harmony-muted)" }}>
                        {activeSlide.subtitle}
                      </p>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const categorySongs = songs.filter(
                            (s) => resolveSongCategory(s) === activeSlide.category
                          );
                          const queueList = categorySongs.length
                            ? categorySongs.map((s) => s.id)
                            : songs.map((s) => s.id);
                          const firstId = activeSlideSong?.id || queueList[0];
                          if (firstId) {
                            setQueueIds(queueList);
                            playSongById(firstId, true);
                          }
                        }}
                        className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
                        style={{ backgroundColor: "var(--harmony-accent)" }}
                      >
                        <Play className="h-4 w-4 fill-current" />
                        <span>Play</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => activeSlideSong && handleToggleLikeSong(activeSlideSong)}
                        aria-label="Like featured song"
                        className="rounded-full border p-2.5 transition-colors"
                        style={{ borderColor: "var(--harmony-border)" }}
                      >
                        <Heart
                          className={`h-4 w-4 ${activeSlideSong?.isLiked ? "fill-current" : ""}`}
                          style={
                            activeSlideSong?.isLiked
                              ? { color: "var(--harmony-accent)" }
                              : undefined
                          }
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => activeSlideSong && handleOpenSongAnalysis(activeSlideSong)}
                        aria-label="Analyze featured song"
                        title="Analyze Featured Song"
                        className="rounded-full border p-2.5 transition-colors"
                        style={{ borderColor: "var(--harmony-border)" }}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>

                      <span className="font-script ml-1 text-lg" style={{ color: "var(--harmony-muted)" }}>
                        {activeSlide.note}
                      </span>
                    </div>
                  </div>

                  {/* Right Full-Height Feature Photography */}
                  <div className="relative h-56 min-w-0 overflow-hidden xl:col-span-5 xl:h-auto xl:min-h-[240px]">
                    <img
                      src={activeSlide.mainImg}
                      alt={activeSlide.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent xl:bg-gradient-to-r xl:from-black/15" />

                    {/* Carousel Controls */}
                    <div className="absolute right-4 bottom-4 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous slide"
                        onClick={() =>
                          setHeroIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs hover:bg-black/65"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next slide"
                        onClick={() => setHeroIndex((i) => (i + 1) % HERO_SLIDES.length)}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs hover:bg-black/65"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Carousel Dots */}
                    <div className="absolute bottom-4 left-4 flex items-center gap-1.5">
                      {HERO_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          aria-label={`Go to slide ${idx + 1}`}
                          onClick={() => setHeroIndex(idx)}
                          className={`h-2 rounded-full transition-all ${
                            idx === heroIndex ? "w-5 bg-white" : "w-2 bg-white/55"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Your Playlists (100% User-Created — Zero Pre-Made Playlists) */}
              {(showAllSection === "none" || showAllSection === "madeForYou") && (
                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-2xl font-semibold">Your Playlists</h2>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingPlaylistSongId(null);
                        setCreatePlaylistOpen(true);
                      }}
                      className="flex items-center gap-1 text-xs font-semibold hover:underline"
                      style={{ color: "var(--harmony-accent)" }}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Create Playlist</span>
                    </button>
                  </div>

                  {playlists.length === 0 ? (
                    <div
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed p-5"
                      style={{
                        backgroundColor: "var(--harmony-card)",
                        borderColor: "var(--harmony-border)",
                      }}
                    >
                      <div>
                        <div className="text-sm font-semibold">Build your own playlists</div>
                        <p className="mt-0.5 text-xs" style={{ color: "var(--harmony-muted)" }}>
                          No pre-made playlists — create your own playlist, add any song, devotional track, K-Pop hit or podcast, and analyze it inside.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPendingPlaylistSongId(null);
                          setCreatePlaylistOpen(true);
                        }}
                        className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                        style={{ backgroundColor: "var(--harmony-accent)" }}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Create Your First Playlist</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                      {playlists.map((pl) => (
                        <div key={pl.id} className="group space-y-2.5">
                          <div
                            className="relative aspect-square overflow-hidden rounded-2xl border"
                            style={{ borderColor: "var(--harmony-border)" }}
                          >
                            <img
                              src={pl.coverUrl}
                              alt={pl.name}
                              referrerPolicy="no-referrer"
                              onClick={() => {
                                setSelectedPlaylistId(pl.id);
                                setActiveNav("playlist");
                              }}
                              className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            <button
                              type="button"
                              onClick={() => handlePlayPlaylist(pl)}
                              aria-label={`Play ${pl.name}`}
                              className="absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-md transition-transform hover:scale-105"
                            >
                              <Play className="ml-0.5 h-4 w-4 fill-current" />
                            </button>
                          </div>
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPlaylistId(pl.id);
                                setActiveNav("playlist");
                              }}
                              className="block truncate text-left text-sm font-semibold hover:underline"
                            >
                              {pl.name}
                            </button>
                            <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                              {pl.subtitle}
                            </div>
                            <div className="tabular-nums text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                              {pl.songIds.length} {pl.songIds.length === 1 ? "song" : "songs"}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Music & Podcasts Catalog */}
              {(showAllSection === "none" || showAllSection === "trending") && (
                <section className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-2xl font-semibold">Music &amp; Podcasts</h2>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setAddSongModalOpen(true)}
                        className="flex items-center gap-1 text-xs font-semibold hover:underline"
                        style={{ color: "var(--harmony-accent)" }}
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add / Upload Song
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setShowAllSection((s) => (s === "trending" ? "none" : "trending"))
                        }
                        className="text-xs font-semibold hover:underline"
                        style={{ color: "var(--harmony-muted)" }}
                      >
                        {showAllSection === "trending" ? "Show less" : `See all (${trendingSongs.length})`}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {TOP_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setHomeCategoryFilter(cat)}
                        className="rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                        style={
                          homeCategoryFilter === cat
                            ? {
                                backgroundColor: "var(--harmony-accent)",
                                color: "#fff",
                                borderColor: "var(--harmony-accent)",
                              }
                            : {
                                backgroundColor: "var(--harmony-card)",
                                borderColor: "var(--harmony-border)",
                              }
                        }
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {(showAllSection === "trending" ? trendingSongs : trendingSongs.slice(0, 15)).map(
                      (song) => {
                        const isActiveSong = currentSong?.id === song.id;
                        return (
                          <div key={song.id} className="group relative space-y-2.5">
                            <div
                              className="relative aspect-square overflow-hidden rounded-2xl border"
                              style={{
                                borderColor: isActiveSong
                                  ? "var(--harmony-accent)"
                                  : "var(--harmony-border)",
                              }}
                            >
                              <img
                                src={song.coverUrl}
                                alt={song.title}
                                referrerPolicy="no-referrer"
                                onClick={() => playSongById(song.id, true)}
                                className="h-full w-full cursor-pointer object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  isActiveSong ? togglePlayPause() : playSongById(song.id, true)
                                }
                                aria-label={`Play ${song.title}`}
                                className="absolute right-2.5 bottom-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-neutral-900 shadow-md transition-transform hover:scale-105"
                              >
                                {isActiveSong && isPlaying ? (
                                  <Pause className="h-4 w-4 fill-current" />
                                ) : (
                                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                                )}
                              </button>
                            </div>

                            <div className="flex items-start justify-between gap-1">
                              <div className="min-w-0">
                                <button
                                  type="button"
                                  onClick={() => playSongById(song.id, true)}
                                  className="block w-full truncate text-left text-sm font-semibold hover:underline"
                                >
                                  {song.title}
                                </button>
                                <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                                  {song.artist}
                                </div>
                              </div>
                              <div className="relative">
                                <button
                                  type="button"
                                  aria-label={`More actions for ${song.title}`}
                                  onClick={() =>
                                    setOpenSongMenuId((curr) =>
                                      curr === song.id ? null : song.id
                                    )
                                  }
                                  className="rounded-lg p-1 opacity-70 hover:opacity-100"
                                >
                                  <MoreVertical className="h-4 w-4" />
                                </button>

                                {openSongMenuId === song.id && (
                                  <div
                                    className="absolute right-0 z-20 mt-1 w-52 rounded-xl border p-1.5 text-xs shadow-xl"
                                    style={{
                                      backgroundColor: "var(--harmony-card)",
                                      borderColor: "var(--harmony-border)",
                                    }}
                                  >
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setOpenSongMenuId(null);
                                        handleOpenSongAnalysis(song);
                                      }}
                                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-semibold hover:bg-black/5 dark:hover:bg-white/5"
                                      style={{ color: "var(--harmony-accent)" }}
                                    >
                                      <span>Analyze</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDownloadSong(song)}
                                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-black/5 dark:hover:bg-white/5"
                                    >
                                      <Download className="h-3.5 w-3.5" />
                                      <span>Download Song</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleAddToQueue(song)}
                                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left hover:bg-black/5 dark:hover:bg-white/5"
                                    >
                                      <ListMusic className="h-3.5 w-3.5" />
                                      <span>Add to Queue</span>
                                    </button>
                                    {playlists.length === 0 ? (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setOpenSongMenuId(null);
                                          setPendingPlaylistSongId(song.id);
                                          setCreatePlaylistOpen(true);
                                        }}
                                        className="block w-full truncate rounded-lg px-2.5 py-1.5 text-left font-medium hover:bg-black/5 dark:hover:bg-white/5"
                                      >
                                        + New Playlist with Song
                                      </button>
                                    ) : (
                                      playlists.slice(0, 4).map((pl) => (
                                        <button
                                          key={pl.id}
                                          type="button"
                                          onClick={() => handleAddSongToPlaylist(pl.id, song.id)}
                                          className="block w-full truncate rounded-lg px-2.5 py-1.5 text-left hover:bg-black/5 dark:hover:bg-white/5"
                                        >
                                          + Add to {pl.name}
                                        </button>
                                      ))
                                    )}
                                    {user?.role === "admin" && (
                                      <button
                                        type="button"
                                        onClick={() => handleDeleteSong(song.id)}
                                        className="mt-1 flex w-full items-center gap-2 rounded-lg border-t px-2.5 py-2 text-left text-red-600 dark:text-red-400"
                                        style={{ borderColor: "var(--harmony-border)" }}
                                      >
                                        <Trash2 className="h-3.5 w-3.5" />
                                        <span>Remove Track</span>
                                      </button>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      }
                    )}
                  </div>
                </section>
              )}

              {/* Bottom Scrapbook Cassette Banner */}
              <section
                className="relative overflow-hidden rounded-3xl border"
                style={{ borderColor: "var(--harmony-border)" }}
              >
                <img
                  src="/src/assets/images/hero_cassette_scrapbook_1795421069249.jpg"
                  alt="Vintage cassette and vinyl scrapbook"
                  referrerPolicy="no-referrer"
                  className="h-44 w-full object-cover"
                />
                <div className="absolute inset-0 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-black/70 via-black/45 to-black/65 px-6 py-4 text-white">
                  <div>
                    <div className="font-script text-2xl text-pink-200">
                      good music, happy mind · better songs, bigger dreams
                    </div>
                    <p className="mt-1 text-xs text-white/85">
                      Stream songs, bhajans &amp; podcasts, download tracks, and see artist stories &amp; simple lyrics meaning.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => currentSong && handleOpenSongAnalysis(currentSong)}
                      className="rounded-xl px-4 py-2 text-xs font-semibold text-white"
                      style={{ backgroundColor: "var(--harmony-accent)" }}
                    >
                      Analyze Playing Song
                    </button>
                    {currentSong && (
                      <button
                        type="button"
                        onClick={() => handleDownloadSong(currentSong)}
                        disabled={downloadingSongId === currentSong.id}
                        className="flex items-center gap-1.5 rounded-xl border border-white/35 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs hover:bg-white/25 disabled:opacity-50"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download Music</span>
                      </button>
                    )}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* BROWSE VIEW */}
          {activeNav === "browse" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-semibold">Browse Catalog</h1>
                  <p className="text-xs" style={{ color: "var(--harmony-muted)" }}>
                    {filteredBrowseSongs.length} songs &amp; podcasts ready to play, download, or analyze
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddSongModalOpen(true)}
                  className="flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Upload / Add Song</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {TOP_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setBrowseCategoryFilter(cat)}
                    className="rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors"
                    style={
                      browseCategoryFilter === cat
                        ? {
                            backgroundColor: "var(--harmony-accent)",
                            color: "#fff",
                            borderColor: "var(--harmony-accent)",
                          }
                        : {
                            backgroundColor: "var(--harmony-card)",
                            borderColor: "var(--harmony-border)",
                          }
                    }
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {filteredBrowseSongs.map((song, idx) => (
                  <div
                    key={song.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                    style={{
                      backgroundColor: "var(--harmony-card)",
                      borderColor:
                        currentSong?.id === song.id
                          ? "var(--harmony-accent)"
                          : "var(--harmony-border)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => playSongById(song.id, true)}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="font-mono-nums w-6 text-xs" style={{ color: "var(--harmony-muted)" }}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <img
                        src={song.coverUrl}
                        alt={song.title}
                        referrerPolicy="no-referrer"
                        className="h-11 w-11 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold">{song.title}</div>
                        <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                          {song.artist} · {song.genre}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-2">
                      <span className="font-mono-nums text-xs" style={{ color: "var(--harmony-muted)" }}>
                        {song.durationLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleLikeSong(song)}
                        aria-label={`Like ${song.title}`}
                        className="p-1.5"
                      >
                        <Heart
                          className={`h-4 w-4 ${song.isLiked ? "fill-current" : ""}`}
                          style={song.isLiked ? { color: "var(--harmony-accent)" } : undefined}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadSong(song)}
                        disabled={downloadingSongId === song.id}
                        aria-label={`Download ${song.title}`}
                        title="Download Song"
                        className="rounded-lg border p-1.5 opacity-80 hover:opacity-100 disabled:opacity-40"
                        style={{ borderColor: "var(--harmony-border)" }}
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenSongAnalysis(song)}
                        className="rounded-xl px-3 py-1.5 text-xs font-semibold"
                        style={{
                          backgroundColor: "var(--harmony-accent-soft)",
                          color: "var(--harmony-accent)",
                        }}
                      >
                        Analyze
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* RADIO VIEW */}
          {activeNav === "radio" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="font-display text-2xl font-semibold">Sonora Live Stations</h1>
                  <p className="text-xs" style={{ color: "var(--harmony-muted)" }}>
                    Continuous stations across Indian, Global, K-Pop, Devotional &amp; Podcasts
                  </p>
                </div>
                {currentSong && (
                  <div
                    className="flex items-center gap-3 rounded-2xl border px-4 py-2.5"
                    style={{
                      backgroundColor: "var(--harmony-card)",
                      borderColor: "var(--harmony-border)",
                    }}
                  >
                    <Radio className="h-4 w-4 shrink-0" style={{ color: "var(--harmony-accent)" }} />
                    <div className="min-w-0 max-w-[200px]">
                      <div className="truncate text-xs font-semibold">{currentSong.title}</div>
                      <div className="truncate text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                        {currentSong.artist}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenSongAnalysis(currentSong)}
                      className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                      style={{ backgroundColor: "var(--harmony-accent)" }}
                    >
                      Analyze
                    </button>
                  </div>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    name: "Indian Hits & Regional FM",
                    desc: "Bollywood · Punjabi · Tollywood · Kollywood · Sufi",
                    cover: "/src/assets/images/cover_focus_desk_1795421068630.jpg",
                    category: "Indian" as SongCategory,
                  },
                  {
                    name: "Global Pop & Virtual Radio",
                    desc: "Sabrina Carpenter · Billie Eilish · The Weeknd · Virtual Artists",
                    cover: "/src/assets/images/cover_late_night_city_1795421068328.jpg",
                    category: "Global" as SongCategory,
                  },
                  {
                    name: "K-Pop Essentials FM",
                    desc: "BTS · BLACKPINK · NewJeans · Stray Kids · IU",
                    cover: "/src/assets/images/cover_espresso_glam_1795421095099.jpg",
                    category: "K-Pop" as SongCategory,
                  },
                  {
                    name: "Devotional & Peaceful Radio",
                    desc: "Bhajans · Hanuman Chalisa · Aarti · Mantras",
                    cover: "/src/assets/images/cover_indie_dreams_1795421068063.jpg",
                    category: "Devotional" as SongCategory,
                  },
                  {
                    name: "Podcasts & Audio Stories",
                    desc: "Music stories · Interviews · Hindi & Global shows",
                    cover: "/src/assets/images/cover_chill_vibes_1795421069329.jpg",
                    category: "Podcasts" as SongCategory,
                  },
                ].map((station) => {
                  const stationSongs = songs.filter(
                    (s) => resolveSongCategory(s) === station.category
                  );
                  return (
                    <div
                      key={station.name}
                      className="flex items-center gap-4 rounded-2xl border p-4"
                      style={{
                        backgroundColor: "var(--harmony-card)",
                        borderColor: "var(--harmony-border)",
                      }}
                    >
                      <img
                        src={station.cover}
                        alt={station.name}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 rounded-2xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="font-display text-lg font-semibold">{station.name}</div>
                        <div className="mt-1 text-xs" style={{ color: "var(--harmony-muted)" }}>
                          {station.desc}
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              if (!stationSongs.length) return;
                              const ids = stationSongs.map((s) => s.id);
                              setQueueIds(ids);
                              playSongById(ids[0], true);
                              notifyToast(`Tuned in to ${station.name}`);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white"
                            style={{ backgroundColor: "var(--harmony-accent)" }}
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span>Tune In ({stationSongs.length})</span>
                          </button>
                          {stationSongs.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                const firstSong = stationSongs[0];
                                const ids = stationSongs.map((s) => s.id);
                                setQueueIds(ids);
                                playSongById(firstSong.id, true);
                                handleOpenSongAnalysis(firstSong);
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                              style={{
                                borderColor: "var(--harmony-border)",
                                backgroundColor: "var(--harmony-canvas)",
                              }}
                            >
                              <span>Analyze</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* YOUR LIBRARY VIEW */}
          {activeNav === "library" && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-display text-2xl font-semibold">Your Library</h1>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setAddSongModalOpen(true)}
                    className="flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: "var(--harmony-card)",
                      borderColor: "var(--harmony-border)",
                    }}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Add Full MP3</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCreatePlaylistOpen(true)}
                    className="rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                    style={{ backgroundColor: "var(--harmony-accent)" }}
                  >
                    + New Playlist
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-4">
                <div
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: "var(--harmony-card)", borderColor: "var(--harmony-border)" }}
                >
                  <div className="text-xs" style={{ color: "var(--harmony-muted)" }}>Saved &amp; Uploaded</div>
                  <div className="tabular-nums mt-1 text-2xl font-bold">{savedLibrarySongs.length}</div>
                </div>
                <div
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: "var(--harmony-card)", borderColor: "var(--harmony-border)" }}
                >
                  <div className="text-xs" style={{ color: "var(--harmony-muted)" }}>Liked Songs</div>
                  <div className="tabular-nums mt-1 text-2xl font-bold">{likedSongsList.length}</div>
                </div>
                <div
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: "var(--harmony-card)", borderColor: "var(--harmony-border)" }}
                >
                  <div className="text-xs" style={{ color: "var(--harmony-muted)" }}>Saved Playlists</div>
                  <div className="tabular-nums mt-1 text-2xl font-bold">{playlists.length}</div>
                </div>
                <div
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: "var(--harmony-card)", borderColor: "var(--harmony-border)" }}
                >
                  <div className="text-xs" style={{ color: "var(--harmony-muted)" }}>Recently Played</div>
                  <div className="tabular-nums mt-1 text-2xl font-bold">
                    {recentlyPlayedSongs.length}
                  </div>
                </div>
              </div>

              {/* Added from YouTube/Bookmark & Uploaded Full MP3s */}
              <div className="space-y-3">
                <h2 className="text-sm font-semibold">Saved &amp; Uploaded Songs</h2>
                {savedLibrarySongs.length === 0 ? (
                  <div
                    className="rounded-2xl border border-dashed p-6 text-center text-xs"
                    style={{
                      backgroundColor: "var(--harmony-card)",
                      borderColor: "var(--harmony-border)",
                      color: "var(--harmony-muted)",
                    }}
                  >
                    Songs you add from YouTube (&#9834; Sonora), Link Analyzer, or external MP3 uploads will appear here.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {savedLibrarySongs.map((song, idx) => (
                      <div
                        key={song.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                        style={{
                          backgroundColor: "var(--harmony-card)",
                          borderColor:
                            currentSong?.id === song.id
                              ? "var(--harmony-accent)"
                              : "var(--harmony-border)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => playSongById(song.id, true)}
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <span className="font-mono-nums w-6 text-xs" style={{ color: "var(--harmony-muted)" }}>
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <img
                            src={song.coverUrl}
                            alt={song.title}
                            referrerPolicy="no-referrer"
                            className="h-11 w-11 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold">{song.title}</div>
                            <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                              {song.artist} · {song.album}
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-2">
                          <span className="font-mono-nums text-xs" style={{ color: "var(--harmony-muted)" }}>
                            {song.durationLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => playSongById(song.id, true)}
                            aria-label={`Play ${song.title}`}
                            className="rounded-lg border p-1.5 hover:opacity-100"
                            style={{ borderColor: "var(--harmony-border)" }}
                          >
                            <Play className="h-3.5 w-3.5 fill-current" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleLikeSong(song)}
                            aria-label={`Like ${song.title}`}
                            className="p-1.5"
                          >
                            <Heart
                              className={`h-4 w-4 ${song.isLiked ? "fill-current" : ""}`}
                              style={song.isLiked ? { color: "var(--harmony-accent)" } : undefined}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadSong(song)}
                            disabled={downloadingSongId === song.id}
                            aria-label={`Download ${song.title}`}
                            title="Download Song"
                            className="rounded-lg border p-1.5 opacity-80 hover:opacity-100 disabled:opacity-40"
                            style={{ borderColor: "var(--harmony-border)" }}
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenSongAnalysis(song)}
                            className="rounded-xl px-3 py-1.5 text-xs font-semibold"
                            style={{
                              backgroundColor: "var(--harmony-accent-soft)",
                              color: "var(--harmony-accent)",
                            }}
                          >
                            Analyze
                          </button>
                          {user?.role === "admin" && (
                            <button
                              type="button"
                              onClick={() => handleDeleteSong(song.id)}
                              aria-label={`Remove ${song.title}`}
                              title="Remove Track"
                              className="rounded-lg p-1.5 text-red-600 opacity-75 hover:opacity-100 dark:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h2 className="text-sm font-semibold">Recently Played</h2>
                {recentlyPlayedSongs.length === 0 ? (
                  <div
                    className="rounded-2xl border border-dashed p-6 text-center text-xs"
                    style={{
                      backgroundColor: "var(--harmony-card)",
                      borderColor: "var(--harmony-border)",
                      color: "var(--harmony-muted)",
                    }}
                  >
                    Play any song, devotional track, or podcast and it will appear here.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {recentlyPlayedSongs.map((song, idx) => (
                      <div
                        key={song.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                        style={{
                          backgroundColor: "var(--harmony-card)",
                          borderColor:
                            currentSong?.id === song.id
                              ? "var(--harmony-accent)"
                              : "var(--harmony-border)",
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => playSongById(song.id, true)}
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <span className="font-mono-nums w-6 text-xs" style={{ color: "var(--harmony-muted)" }}>
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <img
                            src={song.coverUrl}
                            alt={song.title}
                            referrerPolicy="no-referrer"
                            className="h-11 w-11 rounded-xl object-cover"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold">{song.title}</div>
                            <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                              {song.artist}
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-2">
                          <span className="font-mono-nums text-xs" style={{ color: "var(--harmony-muted)" }}>
                            {song.durationLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleLikeSong(song)}
                            aria-label={`Like ${song.title}`}
                            className="p-1.5"
                          >
                            <Heart
                              className={`h-4 w-4 ${song.isLiked ? "fill-current" : ""}`}
                              style={song.isLiked ? { color: "var(--harmony-accent)" } : undefined}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadSong(song)}
                            disabled={downloadingSongId === song.id}
                            aria-label={`Download ${song.title}`}
                            title="Download Song"
                            className="rounded-lg border p-1.5 opacity-80 hover:opacity-100 disabled:opacity-40"
                            style={{ borderColor: "var(--harmony-border)" }}
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenSongAnalysis(song)}
                            className="rounded-xl px-3 py-1.5 text-xs font-semibold"
                            style={{
                              backgroundColor: "var(--harmony-accent-soft)",
                              color: "var(--harmony-accent)",
                            }}
                          >
                            Analyze
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* PLAYLIST DETAIL VIEW */}
          {activeNav === "playlist" && (
            selectedPlaylist ? (
              <section className="space-y-6">
                <div
                  className="flex flex-wrap items-center gap-6 rounded-3xl border p-6"
                  style={{
                    backgroundColor: "var(--harmony-card)",
                    borderColor: "var(--harmony-border)",
                  }}
                >
                  <img
                    src={selectedPlaylist.coverUrl}
                    alt={selectedPlaylist.name}
                    referrerPolicy="no-referrer"
                    className="h-32 w-32 rounded-2xl object-cover shadow-md"
                  />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="text-xs font-semibold" style={{ color: "var(--harmony-accent)" }}>
                      Your Playlist
                    </div>
                    <h1 className="font-display text-3xl font-bold">{selectedPlaylist.name}</h1>
                    <p className="text-sm" style={{ color: "var(--harmony-muted)" }}>
                      {selectedPlaylist.subtitle} · {selectedPlaylist.songIds.length}{" "}
                      {selectedPlaylist.songIds.length === 1 ? "song" : "songs"}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      {selectedPlaylist.songIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => handlePlayPlaylist(selectedPlaylist)}
                          className="flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-white"
                          style={{ backgroundColor: "var(--harmony-accent)" }}
                        >
                          <Play className="h-4 w-4 fill-current" />
                          <span>Play All</span>
                        </button>
                      )}
                      {selectedPlaylist.songIds[0] && (
                        <button
                          type="button"
                          onClick={() => {
                            const firstSong = songs.find(
                              (s) => s.id === selectedPlaylist.songIds[0]
                            );
                            if (firstSong) handleOpenSongAnalysis(firstSong);
                          }}
                          className="flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold"
                          style={{ borderColor: "var(--harmony-border)" }}
                        >
                          <span>Analyze Songs</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeletePlaylist(selectedPlaylist.id)}
                        className="flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-500/10 dark:text-red-400"
                        style={{ borderColor: "var(--harmony-border)" }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete Playlist</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Playlist Songs */}
                {selectedPlaylist.songIds.length > 0 && (
                  <div className="space-y-2">
                    {selectedPlaylist.songIds.map((sid, idx) => {
                      const song = songs.find((s) => s.id === sid);
                      if (!song) return null;
                      return (
                        <div
                          key={song.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border px-4 py-3"
                          style={{
                            backgroundColor: "var(--harmony-card)",
                            borderColor:
                              currentSong?.id === song.id
                                ? "var(--harmony-accent)"
                                : "var(--harmony-border)",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => playSongById(song.id, true)}
                            className="flex min-w-0 flex-1 items-center gap-3 text-left"
                          >
                            <span className="font-mono-nums w-5 text-xs" style={{ color: "var(--harmony-muted)" }}>
                              {idx + 1}
                            </span>
                            <img
                              src={song.coverUrl}
                              alt={song.title}
                              referrerPolicy="no-referrer"
                              className="h-10 w-10 rounded-lg object-cover"
                            />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold">{song.title}</div>
                              <div className="truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                                {song.artist}
                              </div>
                            </div>
                          </button>
                          <div className="flex items-center gap-2">
                            <span className="font-mono-nums text-xs" style={{ color: "var(--harmony-muted)" }}>
                              {song.durationLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleDownloadSong(song)}
                              disabled={downloadingSongId === song.id}
                              aria-label={`Download ${song.title}`}
                              title="Download Song"
                              className="rounded-lg border p-1.5 opacity-80 hover:opacity-100 disabled:opacity-40"
                              style={{ borderColor: "var(--harmony-border)" }}
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenSongAnalysis(song)}
                              className="rounded-lg px-2.5 py-1 text-xs font-semibold"
                              style={{
                                backgroundColor: "var(--harmony-accent-soft)",
                                color: "var(--harmony-accent)",
                              }}
                            >
                              Analyze
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleRemoveSongFromPlaylist(selectedPlaylist.id, song.id)
                              }
                              aria-label={`Remove ${song.title} from playlist`}
                              title="Remove from playlist"
                              className="rounded-lg p-1.5 opacity-60 hover:opacity-100"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Add Any Song to This Playlist & Analyze Immediately */}
                <div
                  className="space-y-4 rounded-3xl border p-5"
                  style={{
                    backgroundColor: "var(--harmony-card)",
                    borderColor: "var(--harmony-border)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-semibold">Add Any Song to &ldquo;{selectedPlaylist.name}&rdquo;</h2>
                      <p className="text-xs" style={{ color: "var(--harmony-muted)" }}>
                        Pick from our music &amp; podcast catalog or search any song online — then analyze immediately.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <div className="relative min-w-[220px] flex-1">
                      <Search
                        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                        style={{ color: "var(--harmony-muted)" }}
                      />
                      <input
                        type="search"
                        value={playlistSongSearch}
                        onChange={(e) => setPlaylistSongSearch(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && playlistSongSearch.trim()) {
                            e.preventDefault();
                            void handleDiscoverOnline(playlistSongSearch, "playlist");
                          }
                        }}
                        placeholder="Type any song or artist name (e.g. Arijit, Sidhu, Telugu, English)..."
                        className="w-full rounded-xl border py-2 pr-3 pl-9 text-xs outline-none"
                        style={{
                          backgroundColor: "var(--harmony-canvas)",
                          borderColor: "var(--harmony-border)",
                        }}
                      />
                    </div>
                    <button
                      type="button"
                      disabled={playlistOnlineLoading || !playlistSongSearch.trim()}
                      onClick={() => handleDiscoverOnline(playlistSongSearch, "playlist")}
                      className="rounded-xl px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                      style={{ backgroundColor: "var(--harmony-accent)" }}
                    >
                      {playlistOnlineLoading ? "Searching..." : "Search Online Songs"}
                    </button>
                  </div>

                  {playlistOnlineResults.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold" style={{ color: "var(--harmony-accent)" }}>
                        Online Search Results
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {playlistOnlineResults.map((song) => (
                          <div
                            key={song.id}
                            className="flex items-center justify-between gap-2 rounded-xl border p-2.5"
                            style={{
                              backgroundColor: "var(--harmony-canvas)",
                              borderColor: "var(--harmony-border)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => handleImportSong(song, { play: true })}
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                            >
                              <img
                                src={song.coverUrl}
                                alt={song.title}
                                referrerPolicy="no-referrer"
                                className="h-9 w-9 rounded-lg object-cover"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-xs font-semibold">{song.title}</div>
                                <div className="truncate text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                                  {song.artist}
                                </div>
                              </div>
                            </button>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleImportSong(song, { playlistId: selectedPlaylist.id })
                                }
                                className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                                style={{ borderColor: "var(--harmony-border)" }}
                              >
                                + Add
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleImportSong(song, {
                                    playlistId: selectedPlaylist.id,
                                    play: true,
                                    analyze: true,
                                  })
                                }
                                className="rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white"
                                style={{ backgroundColor: "var(--harmony-accent)" }}
                              >
                                Add &amp; Analyze
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {playlistCandidateSongs.length > 0 && (
                    <div className="space-y-2">
                      <div className="text-xs font-semibold" style={{ color: "var(--harmony-muted)" }}>
                        Ready in Catalog
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {playlistCandidateSongs.map((song) => (
                          <div
                            key={song.id}
                            className="flex items-center justify-between gap-2 rounded-xl border p-2.5"
                            style={{
                              backgroundColor: "var(--harmony-canvas)",
                              borderColor: "var(--harmony-border)",
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => playSongById(song.id, true)}
                              className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                            >
                              <img
                                src={song.coverUrl}
                                alt={song.title}
                                referrerPolicy="no-referrer"
                                className="h-9 w-9 rounded-lg object-cover"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-xs font-semibold">{song.title}</div>
                                <div className="truncate text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                                  {song.artist} · {song.industry || song.genre}
                                </div>
                              </div>
                            </button>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  handleAddSongToPlaylist(selectedPlaylist.id, song.id)
                                }
                                className="rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                                style={{ borderColor: "var(--harmony-border)" }}
                              >
                                + Add
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  await handleAddSongToPlaylist(selectedPlaylist.id, song.id);
                                  handleOpenSongAnalysis(song);
                                }}
                                className="rounded-lg px-2.5 py-1 text-[11px] font-semibold text-white"
                                style={{ backgroundColor: "var(--harmony-accent)" }}
                              >
                                Add &amp; Analyze
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ) : (
              <section
                className="rounded-3xl border border-dashed p-8 text-center"
                style={{
                  backgroundColor: "var(--harmony-card)",
                  borderColor: "var(--harmony-border)",
                }}
              >
                <p className="text-sm font-semibold">No playlists created yet.</p>
                <button
                  type="button"
                  onClick={() => {
                    setPendingPlaylistSongId(null);
                    setCreatePlaylistOpen(true);
                  }}
                  className="mt-3 rounded-xl px-4 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--harmony-accent)" }}
                >
                  + Create Your First Playlist
                </button>
              </section>
            )
          )}
        </main>

        {/* RIGHT SIDEBAR: NOW PLAYING + QUEUE + YOUR MIX */}
        <aside
          className="flex w-full shrink-0 flex-col gap-5 border-t p-5 lg:w-80 lg:border-t-0 lg:border-l xl:w-[340px]"
          style={{
            backgroundColor: "var(--harmony-sidebar)",
            borderColor: "var(--harmony-border)",
          }}
        >
          {/* Now Playing */}
          <section
            className="rounded-3xl border p-4"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <SpectrumVisualizer isPlaying={isPlaying} />
                <span>Now Playing</span>
              </div>
              {currentSong && (
                <button
                  type="button"
                  onClick={() => handleOpenSongAnalysis(currentSong)}
                  className="rounded-lg px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    backgroundColor: "var(--harmony-accent-soft)",
                    color: "var(--harmony-accent)",
                  }}
                >
                  Analyze
                </button>
              )}
            </div>

            {currentSong && (
              <>
                <div className="polaroid-frame relative mx-auto mb-4 overflow-hidden rounded-2xl">
                  <div className="washi-tape absolute -top-1 left-1/2 z-10 h-3.5 w-20 -translate-x-1/2 rotate-[-2deg]" />
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <img
                      src={currentSong.coverUrl}
                      alt={currentSong.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div className="font-script absolute right-2.5 bottom-2 rounded-md bg-white/85 px-2 py-0.5 text-sm text-rose-900 shadow-xs">
                      you are enough
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="sonora-now-title truncate text-base font-bold">{currentSong.title}</div>
                    <div className="sonora-now-artist truncate text-xs" style={{ color: "var(--harmony-muted)" }}>
                      {currentSong.artist}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleDownloadSong(currentSong)}
                      disabled={downloadingSongId === currentSong.id}
                      aria-label="Download current song"
                      title="Download Music"
                      className="rounded-full p-1.5 opacity-75 transition-opacity hover:opacity-100 disabled:opacity-40"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleLikeSong(currentSong)}
                      aria-label="Like current song"
                      className="rounded-full p-1.5 transition-transform active:scale-90"
                    >
                      <Heart
                        className={`h-4 w-4 ${currentSong.isLiked ? "fill-current" : ""}`}
                        style={currentSong.isLiked ? { color: "var(--harmony-accent)" } : undefined}
                      />
                    </button>
                  </div>
                </div>

                {/* Seekable Progress Bar */}
                <NowPlayingProgress
                  songDurationSec={currentSong.durationSec}
                  songDurationLabel={currentSong.durationLabel}
                />

                {/* Playback Controls */}
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShuffleOn((s) => !s)}
                    aria-label="Toggle shuffle"
                    className="p-2 transition-opacity"
                    style={
                      shuffleOn
                        ? { color: "var(--harmony-accent)" }
                        : { color: "var(--harmony-muted)" }
                    }
                  >
                    <Shuffle className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handlePrevTrack}
                    aria-label="Previous song"
                    className="p-2 hover:opacity-80"
                  >
                    <SkipBack className="h-5 w-5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-label={isPlaying ? "Pause song" : "Play song"}
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-md transition-transform hover:scale-105"
                    style={{ backgroundColor: "var(--harmony-accent)" }}
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleNextTrack}
                    aria-label="Next song"
                    className="p-2 hover:opacity-80"
                  >
                    <SkipForward className="h-5 w-5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setRepeatMode((m) => (m === "all" ? "one" : m === "one" ? "off" : "all"))
                    }
                    aria-label="Cycle repeat mode"
                    title={`Repeat: ${repeatMode}`}
                    className="relative p-2 transition-opacity"
                    style={
                      repeatMode !== "off"
                        ? { color: "var(--harmony-accent)" }
                        : { color: "var(--harmony-muted)" }
                    }
                  >
                    <Repeat className="h-4 w-4" />
                    {repeatMode === "one" && (
                      <span className="absolute top-1 right-1 text-[9px] font-bold">1</span>
                    )}
                  </button>
                </div>

                {/* Volume Control */}
                <div className="mt-3 flex items-center gap-2 border-t pt-2" style={{ borderColor: "var(--harmony-border)" }}>
                  <button
                    type="button"
                    aria-label={muted ? "Unmute" : "Mute"}
                    onClick={() => {
                      const next = !muted;
                      setMuted(next);
                      audioEngine.setMuted(next);
                    }}
                    className="opacity-70 hover:opacity-100"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setMuted(false);
                      setVolume(v);
                      audioEngine.setMuted(false);
                      audioEngine.setVolume(v);
                    }}
                    aria-label="Volume"
                    className="harmony-slider flex-1"
                    style={{
                      background: `linear-gradient(to right, var(--harmony-accent) ${(muted ? 0 : volume) * 100}%, rgba(145,98,106,0.2) ${(muted ? 0 : volume) * 100}%)`,
                      borderRadius: "999px",
                      height: "4px",
                    }}
                  />
                </div>
                {/* Direct YouTube Playback Fallback when a YouTube track has no preview audio */}
                {currentSong.youtubeId && !currentSong.audioUrl && (
                  <div className="mt-3 overflow-hidden rounded-xl border" style={{ borderColor: "var(--harmony-border)" }}>
                    <iframe
                      key={currentSong.youtubeId}
                      src={`https://www.youtube.com/embed/${currentSong.youtubeId}?autoplay=1&rel=0`}
                      title={currentSong.title}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      className="h-36 w-full border-0"
                    />
                  </div>
                )}
              </>
            )}
          </section>

          {/* Queue */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <ListMusic className="h-4 w-4" style={{ color: "var(--harmony-accent)" }} />
                <span>Queue</span>
              </div>
              <button
                type="button"
                onClick={() => setShowAllSection((s) => (s === "queue" ? "none" : "queue"))}
                className="text-xs font-medium hover:underline"
                style={{ color: "var(--harmony-muted)" }}
              >
                {showAllSection === "queue" ? "Compact" : "See all"}
              </button>
            </div>

            <div className="space-y-1.5">
              {(showAllSection === "queue" ? queueSongs : queueSongs.slice(0, 5)).map((song) => {
                const isCurr = currentSong?.id === song.id;
                return (
                  <div
                    key={song.id}
                    className="group flex items-center justify-between gap-2 rounded-xl px-2 py-1.5 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                    style={
                      isCurr
                        ? { backgroundColor: "var(--harmony-accent-soft)" }
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      onClick={() => playSongById(song.id, true)}
                      className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                    >
                      <img
                        src={song.coverUrl}
                        alt={song.title}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold">{song.title}</div>
                        <div className="truncate text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                          {song.artist}
                        </div>
                      </div>
                    </button>
                    <div className="flex shrink-0 items-center gap-1">
                      <span className="font-mono-nums text-[11px]" style={{ color: "var(--harmony-muted)" }}>
                        {song.durationLabel}
                      </span>
                      <button
                        type="button"
                        title="Download Song"
                        onClick={() => handleDownloadSong(song)}
                        className="rounded-md p-1 opacity-60 hover:opacity-100"
                      >
                        <Download className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        title="Analyze Track"
                        onClick={() => handleOpenSongAnalysis(song)}
                        className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold opacity-75 hover:opacity-100"
                        style={{ color: "var(--harmony-accent)" }}
                      >
                        Analyze
                      </button>
                      <button
                        type="button"
                        title="Remove from queue"
                        onClick={() => handleRemoveFromQueue(song.id)}
                        className="rounded-md p-1 opacity-0 transition-opacity group-hover:opacity-70 hover:opacity-100"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Your Mix */}
          <section
            className="relative overflow-hidden rounded-2xl border p-4"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-display text-lg font-semibold" style={{ color: "var(--harmony-accent)" }}>
                  Your Mix
                </h3>
                <p className="text-xs" style={{ color: "var(--harmony-muted)" }}>
                  A little bit of everything
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const allIds = songs.map((s) => s.id);
                  if (!allIds.length) return;
                  setShuffleOn(true);
                  setQueueIds(allIds);
                  playSongById(allIds[Math.floor(Math.random() * allIds.length)], true);
                  notifyToast("Playing Your Mix (Shuffled)");
                }}
                aria-label="Play Your Mix"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white shadow-sm"
                style={{ backgroundColor: "var(--harmony-accent)" }}
              >
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              </button>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {songs.slice(0, 4).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => playSongById(s.id, true)}
                  className="overflow-hidden rounded-lg border transition-transform hover:scale-105"
                  style={{ borderColor: "var(--harmony-border)" }}
                >
                  <img
                    src={s.coverUrl}
                    alt={s.title}
                    referrerPolicy="no-referrer"
                    className="h-14 w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </section>
        </aside>
      </div>

      {/* Create Playlist Modal */}
      {createPlaylistOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleCreatePlaylist}
            className="w-full max-w-sm space-y-4 rounded-2xl border p-6 shadow-2xl"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Create New Playlist</h3>
              <button type="button" onClick={() => setCreatePlaylistOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="Playlist name (e.g. monsoon acoustic)"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: "var(--harmony-canvas)",
                borderColor: "var(--harmony-border)",
              }}
            />
            <input
              type="text"
              value={newPlaylistSubtitle}
              onChange={(e) => setNewPlaylistSubtitle(e.target.value)}
              placeholder="Subtitle / vibe"
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: "var(--harmony-canvas)",
                borderColor: "var(--harmony-border)",
              }}
            />
            <button
              type="submit"
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              Save Playlist
            </button>
          </form>
        </div>
      )}

      {/* Add / Upload Full-Length Song Modal */}
      {addSongModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleCreateSong}
            className="w-full max-w-md space-y-4 rounded-2xl border p-6 shadow-2xl"
            style={{
              backgroundColor: "var(--harmony-card)",
              borderColor: "var(--harmony-border)",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Music2 className="h-5 w-5" style={{ color: "var(--harmony-accent)" }} />
                <h3 className="font-display text-lg font-semibold">Add / Upload Full Song</h3>
              </div>
              <button type="button" onClick={() => setAddSongModalOpen(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                required
                value={newSongTitle}
                onChange={(e) => setNewSongTitle(e.target.value)}
                placeholder="Song title"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
              <input
                type="text"
                required
                value={newSongArtist}
                onChange={(e) => setNewSongArtist(e.target.value)}
                placeholder="Artist name"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newSongGenre}
                  onChange={(e) => setNewSongGenre(e.target.value)}
                  placeholder="Genre"
                  className="rounded-xl border px-3.5 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--harmony-canvas)",
                    borderColor: "var(--harmony-border)",
                  }}
                />
                <input
                  type="number"
                  min={30}
                  max={1200}
                  value={newSongDuration}
                  onChange={(e) => setNewSongDuration(Number(e.target.value))}
                  placeholder="Duration (sec)"
                  className="font-mono-nums rounded-xl border px-3.5 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--harmony-canvas)",
                    borderColor: "var(--harmony-border)",
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select
                  aria-label="Industry"
                  value={newSongIndustry}
                  onChange={(e) => setNewSongIndustry(e.target.value as SongIndustry)}
                  className="rounded-xl border px-3.5 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--harmony-canvas)",
                    borderColor: "var(--harmony-border)",
                  }}
                >
                  {(
                    [
                      "Bollywood",
                      "Hollywood",
                      "Tollywood",
                      "Kollywood",
                      "Punjabi",
                      "Devotional",
                      "K-Pop",
                      "Podcasts",
                      "AI & Virtual",
                      "Indie",
                    ] as const
                  ).map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Original Language"
                  value={newSongOriginalLang}
                  onChange={(e) =>
                    setNewSongOriginalLang(
                      e.target.value as
                        | "Hindi"
                        | "English"
                        | "Tamil"
                        | "Telugu"
                        | "Punjabi"
                        | "Korean"
                    )
                  }
                  className="rounded-xl border px-3.5 py-2 text-sm outline-none"
                  style={{
                    backgroundColor: "var(--harmony-canvas)",
                    borderColor: "var(--harmony-border)",
                  }}
                >
                  {(["Hindi", "English", "Tamil", "Telugu", "Punjabi", "Korean"] as const).map(
                    (lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    )
                  )}
                </select>
              </div>
              <label
                className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed p-3 text-xs font-medium"
                style={{ borderColor: "var(--harmony-border)" }}
              >
                <Upload className="h-4 w-4" />
                <span>
                  {uploadingAudio
                    ? "Uploading full audio file..."
                    : uploadedAudioUrl
                    ? "Full-length audio uploaded & saved!"
                    : "Upload full MP3 / WAV / OGG / M4A file"}
                </span>
                <input
                  type="file"
                  accept="audio/*,.mp3,.wav,.ogg,.m4a"
                  onChange={handleUploadLocalAudio}
                  className="hidden"
                />
              </label>
              <input
                type="url"
                value={externalAudioUrl}
                onChange={(e) => setExternalAudioUrl(e.target.value)}
                placeholder="Or paste direct MP3 / audio stream URL (optional)"
                className="w-full rounded-xl border px-3.5 py-2 text-xs outline-none"
                style={{
                  backgroundColor: "var(--harmony-canvas)",
                  borderColor: "var(--harmony-border)",
                }}
              />
            </div>
            <button
              type="submit"
              disabled={uploadingAudio}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white disabled:opacity-60"
              style={{ backgroundColor: "var(--harmony-accent)" }}
            >
              {uploadingAudio ? "Uploading Audio..." : "Add Song to Library"}
            </button>
          </form>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-xl"
          style={{ backgroundColor: "var(--harmony-accent)" }}
        >
          {toastMsg}
        </div>
      )}

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={authModalOpen}
        initialTab={authInitialTab}
        initialResetEmail={resetParams.email}
        initialResetToken={resetParams.token}
        onClose={() => setAuthModalOpen(false)}
        onAuthenticated={(u, t) => {
          setUser(u);
          setAuthToken(t);
          try { localStorage.setItem("sonora_auth_token", t); } catch { /* storage may be unavailable */ }
          notifyToast(`Welcome, ${u.name}!`);
        }}
      />

      <AnalysisModal
        isOpen={analysisModalOpen}
        song={analysisTargetSong}
        analysis={activeAnalysis}
        language={analysisLanguage}
        loading={analysisLoading}
        error={analysisError}
        onClose={() => setAnalysisModalOpen(false)}
        onSelectLanguage={handleSelectAnalysisLanguage}
        onRunAnalysis={handleRunAnalysis}
      />

      <ThemeDrawer
        isOpen={themeDrawerOpen}
        prefs={themePrefs}
        onClose={() => setThemeDrawerOpen(false)}
        onChangePrefs={handleUpdatePrefs}
      />

      <ExtensionModal
        isOpen={extensionModalOpen}
        currentSong={currentSong}
        onClose={() => setExtensionModalOpen(false)}
        onPreviewCard={() => setBookmarkPreviewOpen(true)}
        onOpenInTrack={(targetSong) => {
          if (targetSong) {
            setSongs((prev) =>
              prev.some((s) => s.id === targetSong.id) ? prev : [targetSong, ...prev]
            );
            playSongById(targetSong.id, true);
          }
          setBookmarkPreviewOpen(true);
        }}
        onSongAdded={(song) => {
          setSongs((prev) =>
            prev.some((s) => s.id === song.id)
              ? prev.map((s) => (s.id === song.id ? song : s))
              : [song, ...prev]
          );
          notifyToast(`Added "${song.title}" to your Library!`);
        }}
      />

      <BookmarkOverlayCard
        isOpen={bookmarkPreviewOpen}
        song={currentSong}
        onClose={() => setBookmarkPreviewOpen(false)}
        onSongAdded={(song) => {
          setSongs((prev) =>
            prev.some((s) => s.id === song.id)
              ? prev.map((s) => (s.id === song.id ? song : s))
              : [song, ...prev]
          );
          notifyToast(`Added "${song.title}" to your Library!`);
        }}
      />
    </div>
  );
}
