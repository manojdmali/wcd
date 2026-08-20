import React from 'react';

interface AudioWaveVisualizerProps {
  isPlaying: boolean;
  isListening?: boolean;
  color?: string;
}

export const AudioWaveVisualizer: React.FC<AudioWaveVisualizerProps> = ({
  isPlaying,
  isListening,
  color = '#2563EB',
}) => {
  if (!isPlaying && !isListening) {
    return (
      <div className="flex items-center gap-1 h-6 px-2">
        <span className="w-1 h-2 bg-slate-300 rounded-full"></span>
        <span className="w-1 h-3 bg-slate-300 rounded-full"></span>
        <span className="w-1 h-2 bg-slate-300 rounded-full"></span>
        <span className="w-1 h-4 bg-slate-300 rounded-full"></span>
        <span className="w-1 h-2 bg-slate-300 rounded-full"></span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 h-6 px-2">
      {[...Array(7)].map((_, i) => (
        <span
          key={i}
          className="w-1 rounded-full animate-pulse transition-all duration-200"
          style={{
            backgroundColor: color,
            height: isListening
              ? `${Math.max(6, (i % 3 + 1) * 8 + (i % 2) * 6)}px`
              : `${Math.max(6, ((i * 4) % 18) + 8)}px`,
            animationDelay: `${i * 120}ms`,
            animationDuration: isListening ? '600ms' : '900ms',
          }}
        />
      ))}
    </div>
  );
};
