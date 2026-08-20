import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Maximize2, Play, Pause } from 'lucide-react';

interface HeroVideoProps {
  className?: string;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({ className = '' }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    // Attempt autoplay immediately
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {
        // Autoplay may need user gesture in some browsers
      });
    }
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const toggleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  return (
    <div
      ref={containerRef}
      id="hero-video-container"
      className={`relative w-full rounded-3xl overflow-hidden shadow-xl border border-slate-200/90 bg-slate-950 group ${className}`}
    >
      {/* Clean video container without any overlays or text */}
      <div className="relative aspect-video sm:aspect-[21/9] min-h-[300px] sm:min-h-[420px] md:min-h-[480px] w-full flex items-center justify-center bg-slate-950">
        <video
          ref={videoRef}
          id="hero-video-player"
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          controls={false}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="./hero.mp4" type="video/mp4" />
          <source src="./hero-video.mp4" type="video/mp4" />
          Your browser does not support HTML5 video playback.
        </video>

        {/* Minimalist Floating Controls on Hover */}
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
          <button
            onClick={togglePlay}
            className="p-1.5 rounded-full text-white/90 hover:text-white hover:bg-white/20 transition-colors"
            title={isPlaying ? 'Pause' : 'Play'}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
          </button>

          <button
            onClick={toggleMute}
            className="p-1.5 rounded-full text-white/90 hover:text-white hover:bg-white/20 transition-colors"
            title={isMuted ? 'Unmute' : 'Mute'}
            aria-label={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-full text-white/90 hover:text-white hover:bg-white/20 transition-colors"
            title="Fullscreen"
            aria-label="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
