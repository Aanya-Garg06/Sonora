export type AnalysisLanguage = "English" | "Hindi" | "Punjabi" | "Marathi";

export type SongCategory =
  | "Indian"
  | "Global"
  | "K-Pop"
  | "Devotional"
  | "Podcasts";

export type SongIndustry =
  | "Bollywood"
  | "Hollywood"
  | "Tollywood"
  | "Kollywood"
  | "Punjabi"
  | "Devotional"
  | "K-Pop"
  | "Podcasts"
  | "AI & Virtual"
  | "Indie";

export interface AudioProfile {
  bpm: number;
  musicalKey: string;
  chordProgression: string[];
  style: "pop" | "rnb" | "indie" | "bollywood" | "lofi" | "rock" | "country";
  rootMidi: number;
  energy: number;
}

export interface SongCredits {
  performers: string[];
  producers: string[];
  songwriters: string[];
  engineers: string[];
  workSummary: string;
}

export interface LyricLineMeaning {
  line: string;
  meaning: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSec: number;
  durationLabel: string;
  genre: string;
  mood: string;
  year: number;
  category?: SongCategory;
  industry?: SongIndustry;
  originalLanguage?: "Hindi" | "English" | "Tamil" | "Telugu" | "Punjabi" | "Korean";
  isAiCreated?: boolean;
  sampleLyrics?: LyricLineMeaning[];
  coverUrl: string;
  audioUrl?: string;
  youtubeId?: string;
  sourceUrl?: string;
  mediaType?: "Song" | "Podcast";
  isLiked: boolean;
  likesCount: number;
  section?: "trending" | "queue" | "catalog";
  audioProfile: AudioProfile;
  credits: SongCredits;
  createdAt?: string;
}

export interface Playlist {
  id: string;
  name: string;
  subtitle: string;
  tags: string[];
  displayCountLabel?: string;
  songIds: string[];
  coverUrl: string;
  category: "sidebar" | "madeForYou" | "hero";
  isLiked?: boolean;
  ownerEmail?: string;
  createdAt?: string;
}

export interface SongAnalysis {
  songId: string;
  baseSongId?: string;
  language?: AnalysisLanguage;
  songTitle: string;
  artist: string;
  source: "gemini" | "catalog";
  creationType: "Human Created" | "AI Created" | "Human + AI Hybrid";
  creationSummary: string;
  artistName: string;
  artistBrief: string;
  lyricsOverview: string;
  keyLines: LyricLineMeaning[];
  alternateVersion?: {
    direction: "Human -> AI" | "AI -> Human";
    title: string;
    styleConcept: string;
    sampleLines: string[];
    listenerExperience: string;
  };
  createdAt: string;
}

export interface ThemePreferences {
  id: string;
  themeMode: "light" | "dark";
  presetId: string;
  accentColor: string;
  surfaceTint: string;
}

export interface UserPublic {
  id: string;
  role?: "user" | "admin";
  name: string;
  email: string;
  avatarUrl: string;
  createdAt: string;
}

export interface DbStatus {
  mode: "mongodb" | "local-json-fallback";
  connected: boolean;
  databaseName: string;
  port: number;
  baseUrl: string;
  connectionGuides: {
    compassLocal: string;
    atlasCloud: string;
    envVarName: string;
  };
  collections: {
    songs: number;
    playlists: number;
    users: number;
    analyses: number;
    passwordResets: number;
  };
}
