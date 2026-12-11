import React, { useEffect, useState } from "react";
import { audioEngine } from "../lib/audioEngine";

interface SpectrumVisualizerProps {
  isPlaying: boolean;
}

export const SpectrumVisualizer: React.FC<SpectrumVisualizerProps> = ({ isPlaying }) => {
  const [bars, setBars] = useState<number[]>(() => [0.22, 0.3, 0.25, 0.34, 0.2]);

  useEffect(() => {
    if (!isPlaying) {
      setBars([0.2, 0.28, 0.22, 0.3, 0.18]);
      return;
    }
    const id = window.setInterval(() => {
      setBars(audioEngine.getFrequencyBars(5));
    }, 150);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <div className="flex h-4 items-end gap-0.5" aria-hidden="true">
      {bars.map((val, idx) => (
        <span
          key={idx}
          className="w-0.5 rounded-full transition-all duration-150"
          style={{
            height: `${Math.max(4, Math.round(val * 16))}px`,
            backgroundColor: "var(--harmony-accent)",
          }}
        />
      ))}
    </div>
  );
};
