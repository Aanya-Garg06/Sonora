import React, { useEffect, useState } from "react";
import { audioEngine } from "../lib/audioEngine";

interface NowPlayingProgressProps {
  songDurationSec?: number;
  songDurationLabel: string;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, "0")}`;
}

export const NowPlayingProgress: React.FC<NowPlayingProgressProps> = ({
  songDurationSec,
  songDurationLabel,
}) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(songDurationSec || 30);

  useEffect(() => {
    return audioEngine.subscribeProgress((sec, dur) => {
      setCurrentTime(sec);
      if (dur > 0) setAudioDuration(dur);
    });
  }, []);

  const effectiveDuration = Math.max(1, audioDuration || songDurationSec || 30);
  const progressPct = Math.min(100, (currentTime / effectiveDuration) * 100);

  return (
    <div className="mt-3 space-y-1">
      <input
        type="range"
        min={0}
        max={effectiveDuration}
        value={Math.min(currentTime, effectiveDuration)}
        onChange={(e) => audioEngine.seek(Number(e.target.value))}
        aria-label="Seek song progress"
        className="harmony-slider w-full"
        style={{
          background: `linear-gradient(to right, var(--harmony-accent) ${progressPct}%, rgba(145,98,106,0.2) ${progressPct}%)`,
          borderRadius: "999px",
          height: "4px",
        }}
      />
      <div
        className="font-mono-nums flex items-center justify-between text-[11px]"
        style={{ color: "var(--harmony-muted)" }}
      >
        <span>{formatClock(currentTime)}</span>
        <span>
          {formatClock(effectiveDuration)} · Full: {songDurationLabel}
        </span>
      </div>
    </div>
  );
};
