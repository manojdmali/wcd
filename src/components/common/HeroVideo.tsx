import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Volume2, VolumeX, Play, Pause, ChevronLeft, ChevronRight,
  Maximize2, ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

// ── Slide data ────────────────────────────────────────────────────────────────
const SLIDES = [
  {
    id: 1,
    tag: 'Flagship DBT Scheme',
    title: 'Subhadra Yojana',
    titleOdia: 'ସୁଭଦ୍ରା ଯୋଜନା',
    subtitle: '₹10,000 per year directly to 1 Crore women of Odisha',
    subtitleOdia: 'ଓଡ଼ିଶାର ୧ କୋଟି ମହିଳାଙ୍କ ବ୍ୟାଙ୍କ ଖାତାକୁ ₹୧୦,୦୦୦',
    stat: '₹10,145 Cr',
    statLabel: 'Annual Outlay',
    accent: 'from-orange-900/80 via-amber-900/60 to-transparent',
    badge: 'bg-amber-500',
    img: null,
  },
  {
    id: 2,
    tag: 'Maternal Health',
    title: 'MAMATA Yojana',
    titleOdia: 'ମମତା ଯୋଜନା',
    subtitle: '₹5,000 maternity cash transfer for safe delivery & nutrition',
    subtitleOdia: 'ସୁରକ୍ଷିତ ପ୍ରସବ ଓ ପୁଷ୍ଟି ପାଇଁ ₹୫,୦୦୦ ମାତୃତ୍ୱ ସହାୟତା',
    stat: '2.84 Lakh',
    statLabel: 'Pregnant Women',
    accent: 'from-rose-900/80 via-pink-900/60 to-transparent',
    badge: 'bg-rose-500',
    img: null,
  },
  {
    id: 3,
    tag: 'Child Nutrition',
    title: 'PRAHARI Sentinel AI',
    titleOdia: 'ପ୍ରହରୀ AI ସେଣ୍ଟିନେଲ',
    subtitle: 'Predicts child growth faltering 3–4 weeks early across 71,000 AWCs',
    subtitleOdia: '୭୧,୦୦୦ ଅଙ୍ଗନୱାଡ଼ି କେନ୍ଦ୍ରରେ ଶିଶୁ ପୁଷ୍ଟିହୀନତା ୩-୪ ସପ୍ତାହ ପୂର୍ବରୁ ଚିହ୍ନଟ',
    stat: '92.4%',
    statLabel: 'AI Accuracy',
    accent: 'from-violet-900/80 via-purple-900/60 to-transparent',
    badge: 'bg-violet-500',
    img: null,
  },
  {
    id: 4,
    tag: 'Nutrition Programme',
    title: 'Supplementary Nutrition (SNP)',
    titleOdia: 'ପୂରକ ପୋଷଣ କାର୍ଯ୍ୟକ୍ରମ',
    subtitle: 'Fortified Chhatua, eggs & hot meals for 38.2 Lakh children under 6',
    subtitleOdia: '୩୮.୨ ଲକ୍ଷ ଶିଶୁଙ୍କ ପାଇଁ ଛତୁଆ, ଅଣ୍ଡା ଓ ଗରମ ଖାଦ୍ୟ',
    stat: '38.2 Lakh',
    statLabel: 'Children Covered',
    accent: 'from-emerald-900/80 via-teal-900/60 to-transparent',
    badge: 'bg-emerald-500',
    img: null,
  },
  {
    id: 5,
    tag: 'Mission Shakti',
    title: 'SHG Empowerment',
    titleOdia: 'ସ୍ୱୟଂ ସହାୟତା ଗୋଷ୍ଠୀ',
    subtitle: '70.2 Lakh women in Self Help Groups driving financial independence',
    subtitleOdia: '୭୦.୨ ଲକ୍ଷ ମହିଳା ସ୍ୱୟଂ ସହାୟତା ଗୋଷ୍ଠୀ ଜରିଆରେ ଆର୍ଥିକ ସ୍ୱାବଲମ୍ବୀ',
    stat: '70.2 Lakh',
    statLabel: 'SHG Members',
    accent: 'from-blue-900/80 via-sky-900/60 to-transparent',
    badge: 'bg-blue-500',
    img: null,
  },
];

interface HeroVideoProps {
  className?: string;
}

export const HeroVideo: React.FC<HeroVideoProps> = ({ className = '' }) => {
  const { language, setCitizenActiveTab, setIsAssistantOpen } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-advance slides every 5s
  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setActiveSlide(s => (s + 1) % SLIDES.length);
        setIsTransitioning(false);
      }, 300);
    }, 5000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTimer]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const goTo = (idx: number) => {
    if (idx === activeSlide) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveSlide(idx);
      setIsTransitioning(false);
    }, 300);
    startTimer();
  };

  const prev = () => goTo((activeSlide - 1 + SLIDES.length) % SLIDES.length);
  const next = () => goTo((activeSlide + 1) % SLIDES.length);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) { videoRef.current.play(); setIsPlaying(true); }
    else { videoRef.current.pause(); setIsPlaying(false); }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) containerRef.current.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  };

  const slide = SLIDES[activeSlide];
  const isOdia = language === 'or';

  return (
    <div
      ref={containerRef}
      className={`relative w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950 group ${className}`}
      style={{ minHeight: '340px' }}
    >
      {/* ── Video background ── */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          autoPlay muted loop playsInline
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src="/wcd/hero.mp4" type="video/mp4" />
          <source src="/wcd/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Dark base overlay */}
        <div className="absolute inset-0 bg-slate-950/55" />
      </div>

      {/* ── Slide colour gradient overlay (transitions) ── */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${slide.accent} transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* ── Main slide content ── */}
      <div
        className={`relative z-10 flex flex-col justify-end h-full px-6 sm:px-10 pb-16 pt-10 sm:pt-14 transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
        style={{ minHeight: '340px' }}
      >
        {/* Top row: tag */}
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full text-white ${slide.badge}`}>
            {slide.tag}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl font-black text-white leading-tight drop-shadow-lg">
          {isOdia ? slide.titleOdia : slide.title}
        </h1>

        {/* Subtitle */}
        <p className="mt-2 text-sm sm:text-base text-white/80 font-medium max-w-xl leading-relaxed drop-shadow">
          {isOdia ? slide.subtitleOdia : slide.subtitle}
        </p>

        {/* Stat pill + CTA */}
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white/15 border border-white/25 backdrop-blur-sm rounded-2xl px-4 py-2">
            <span className="text-xl font-black text-white font-mono">{slide.stat}</span>
            <span className="text-xs text-white/70 font-semibold">{slide.statLabel}</span>
          </div>
          <button
            onClick={() => setCitizenActiveTab('schemes')}
            className="flex items-center gap-1.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-extrabold px-4 py-2.5 rounded-2xl transition-colors cursor-pointer shadow-lg"
          >
            {isOdia ? 'ଯୋଜନା ଦେଖନ୍ତୁ' : 'Explore Schemes'}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsAssistantOpen(true)}
            className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/25 text-white text-xs font-bold px-4 py-2.5 rounded-2xl transition-colors cursor-pointer backdrop-blur-sm"
          >
            {isOdia ? 'AI ସହାୟତା' : 'Ask AI Assistant'}
          </button>
        </div>
      </div>

      {/* ── Slide indicators (dots) ── */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`rounded-full transition-all duration-300 cursor-pointer ${
              i === activeSlide
                ? 'w-6 h-2 bg-white'
                : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* ── Prev / Next arrows ── */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white border border-white/20 backdrop-blur-sm transition-all cursor-pointer opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 hover:bg-black/50 text-white border border-white/20 backdrop-blur-sm transition-all cursor-pointer opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* ── Slide counter (top-right) ── */}
      <div className="absolute top-4 right-4 z-20 text-[10px] font-bold text-white/60 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
        {activeSlide + 1} / {SLIDES.length}
      </div>

      {/* ── Video controls (bottom-right) ── */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15 shadow-lg">
        <button onClick={togglePlay} className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer" title={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
        </button>
        <button onClick={toggleMute} className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer" title={isMuted ? 'Unmute' : 'Mute'}>
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-amber-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
        </button>
        <button onClick={toggleFullscreen} className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/15 transition-colors cursor-pointer" title="Fullscreen">
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>


    </div>
  );
};
