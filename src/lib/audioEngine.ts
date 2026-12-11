import type { Song } from "../types/music";

// Real Audio Playback Engine for Sonora
// Plays authentic song & podcast audio streams via native HTMLAudioElement
// without spurious unload errors or intrusive stream alerts.

export class SonoraAudioEngine {
  private htmlAudio: HTMLAudioElement | null = null;
  private song: Song | null = null;
  private playing = false;
  private currentTime = 0;
  private activeDuration = 30;
  private volume = 0.78;
  private muted = false;
  private retriedIds = new Set<string>();

  private onTimeUpdate?: (sec: number) => void;
  private onDurationChange?: (durSec: number) => void;
  private onEnded?: () => void;
  private onPlayStateChange?: (isPlaying: boolean) => void;
  private progressListeners = new Set<(sec: number, dur: number) => void>();

  public subscribeProgress(cb: (sec: number, dur: number) => void): () => void {
    this.progressListeners.add(cb);
    cb(this.currentTime, this.activeDuration);
    return () => {
      this.progressListeners.delete(cb);
    };
  }

  private emitProgress(): void {
    for (const cb of this.progressListeners) {
      cb(this.currentTime, this.activeDuration);
    }
  }

  public getCurrentTime(): number {
    return this.currentTime;
  }

  public setCallbacks(cbs: {
    onTimeUpdate?: (sec: number) => void;
    onDurationChange?: (durSec: number) => void;
    onEnded?: () => void;
    onPlayStateChange?: (isPlaying: boolean) => void;
  }): void {
    this.onTimeUpdate = cbs.onTimeUpdate;
    this.onDurationChange = cbs.onDurationChange;
    this.onEnded = cbs.onEnded;
    this.onPlayStateChange = cbs.onPlayStateChange;
  }

  private releaseAudioElement(): void {
    if (!this.htmlAudio) return;
    const old = this.htmlAudio;
    this.htmlAudio = null;
    old.onloadedmetadata = null;
    old.ontimeupdate = null;
    old.onended = null;
    old.onerror = null;
    old.pause();
    old.removeAttribute("src");
    old.load();
  }

  private async trySilentFallbackStream(song: Song): Promise<void> {
    if (this.retriedIds.has(song.id)) return;
    this.retriedIds.add(song.id);
    const queries = Array.from(
      new Set([`${song.title} ${song.artist}`.trim(), song.title.trim()].filter(Boolean))
    );
    for (const q of queries) {
      try {
        const res = await fetch(`/api/songs/discover?q=${encodeURIComponent(q)}`);
        if (!res.ok) continue;
        const data = (await res.json()) as { songs?: Song[] };
        const fresh = data.songs?.find((item) => Boolean(item.audioUrl));
        if (fresh?.audioUrl && this.song?.id === song.id) {
          this.loadSong({ ...song, audioUrl: fresh.audioUrl }, true);
          return;
        }
      } catch {
        // Try next query cleanly
      }
    }
  }

  public loadSong(song: Song, autoplay = false): void {
    const wasSame = this.song?.id === song.id && this.song?.audioUrl === song.audioUrl;
    this.releaseAudioElement();

    this.song = song;
    if (!wasSame) {
      this.currentTime = 0;
      this.activeDuration = song.durationSec || 30;
    }
    this.onTimeUpdate?.(this.currentTime);
    this.onDurationChange?.(this.activeDuration);
    this.emitProgress();

    if (song.audioUrl) {
      const audio = new Audio(song.audioUrl);
      audio.preload = "metadata";
      audio.volume = this.muted ? 0 : this.volume;

      audio.onloadedmetadata = () => {
        if (this.htmlAudio === audio && Number.isFinite(audio.duration) && audio.duration > 0) {
          this.activeDuration = audio.duration;
          this.onDurationChange?.(audio.duration);
          this.emitProgress();
        }
      };

      audio.ontimeupdate = () => {
        if (this.htmlAudio === audio) {
          this.currentTime = audio.currentTime;
          this.onTimeUpdate?.(this.currentTime);
          this.emitProgress();
        }
      };

      audio.onended = () => {
        if (this.htmlAudio === audio) {
          this.playing = false;
          this.onPlayStateChange?.(false);
          this.onEnded?.();
        }
      };

      audio.onerror = () => {
        if (this.htmlAudio !== audio) return;
        this.playing = false;
        this.onPlayStateChange?.(false);
        void this.trySilentFallbackStream(song);
      };

      this.htmlAudio = audio;
    }

    if (autoplay) {
      void this.play();
    } else {
      this.playing = false;
      this.onPlayStateChange?.(false);
    }
  }

  public async play(): Promise<void> {
    if (!this.song) return;

    if (!this.htmlAudio) {
      this.playing = false;
      this.onPlayStateChange?.(false);
      await this.trySilentFallbackStream(this.song);
      return;
    }

    try {
      this.htmlAudio.volume = this.muted ? 0 : this.volume;
      if (this.currentTime >= Math.max(0.5, this.activeDuration - 0.3)) {
        this.currentTime = 0;
        this.htmlAudio.currentTime = 0;
      }
      await this.htmlAudio.play();
      this.playing = true;
      this.onPlayStateChange?.(true);
    } catch {
      this.playing = false;
      this.onPlayStateChange?.(false);
    }
  }

  public pause(): void {
    this.playing = false;
    this.onPlayStateChange?.(false);
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  public seek(sec: number): void {
    if (!this.song) return;
    const maxDur =
      this.htmlAudio && Number.isFinite(this.htmlAudio.duration) && this.htmlAudio.duration > 0
        ? this.htmlAudio.duration
        : this.activeDuration;
    const clamped = Math.max(0, Math.min(sec, maxDur));
    this.currentTime = clamped;
    if (this.htmlAudio) {
      this.htmlAudio.currentTime = clamped;
    }
    this.onTimeUpdate?.(this.currentTime);
    this.emitProgress();
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.htmlAudio) {
      this.htmlAudio.volume = this.muted ? 0 : this.volume;
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.setVolume(this.volume);
  }

  public getFrequencyBars(count = 20): number[] {
    if (!this.playing) {
      return Array.from({ length: count }, (_, i) => 0.14 + ((i * 7) % 5) * 0.04);
    }
    const t = performance.now() / 160;
    return Array.from({ length: count }, (_, i) => {
      const wave = 0.5 + 0.42 * Math.sin(t + i * 0.75) * Math.cos(t * 0.6 - i * 0.35);
      return Math.max(0.16, Math.min(0.95, wave));
    });
  }

  public destroy(): void {
    this.playing = false;
    this.releaseAudioElement();
  }
}

export const audioEngine = new SonoraAudioEngine();

export async function downloadSongAudio(song: Song): Promise<void> {
  const safeName = `${song.title} - ${song.artist}`
    .replace(/[\\/:*?"<>|]/g, "")
    .trim();

  if (!song.audioUrl) {
    throw new Error("No audio stream available for download.");
  }

  if (song.audioUrl.startsWith("blob:") || song.audioUrl.startsWith("data:")) {
    const a = document.createElement("a");
    a.href = song.audioUrl;
    a.download = `${safeName}.mp3`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  }

  const proxyUrl = `/api/audio/proxy?url=${encodeURIComponent(song.audioUrl)}&filename=${encodeURIComponent(`${safeName}.m4a`)}`;
  const a = document.createElement("a");
  a.href = proxyUrl;
  a.download = `${safeName}.m4a`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
