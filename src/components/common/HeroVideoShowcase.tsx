import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { OdishaLogo } from './OdishaLogo';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  CreditCard,
  Mic,
  Activity,
  Users,
  ChevronRight,
  BookOpen,
  Building,
  GraduationCap
} from 'lucide-react';

interface HeroVideoShowcaseProps {
  onActionClick?: (action: string) => void;
}

interface VideoChapter {
  id: string;
  timeSec: number;
  title: string;
  titleOdia: string;
  badge: string;
  description: string;
  descriptionOdia: string;
  schemeTarget: string;
  icon: any;
  color: string;
}

export const HeroVideoShowcase: React.FC<HeroVideoShowcaseProps> = ({ onActionClick }) => {
  const { language, setIsAssistantOpen } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const chapters: VideoChapter[] = [
    {
      id: 'heritage-digital',
      timeSec: 0,
      title: 'Digital Connectivity Across 30 Districts',
      titleOdia: 'ପ୍ରତି ଗାଁ ଓ ପଞ୍ଚାୟତରେ ଡିଜିଟାଲ ସଂଯୋଗୀକରଣ',
      badge: 'Heritage & Modernity',
      description: 'Unified welfare architecture connecting 51,000+ villages from temple heritage to smart digital infrastructure.',
      descriptionOdia: 'ପ୍ରାଚୀନ ଐତିହ୍ୟ ସହ ଆଧୁନିକ ଡିଜିଟାଲ ପ୍ରଯୁକ୍ତିର ମିଳନ — ୫୧,୦୦୦+ ଗ୍ରାମରେ ତ୍ୱରିତ ସେବା।',
      schemeTarget: 'view_schemes',
      icon: Building,
      color: 'from-amber-600 to-orange-700'
    },
    {
      id: 'maternal-care',
      timeSec: 2,
      title: 'Maternal & Infant Health Security (MAMATA)',
      titleOdia: 'ମମତା ଓ ମାତୃତ୍ୱ ପୁଷ୍ଟି ସୁରକ୍ଷା',
      badge: 'MAMATA & SNP',
      description: '₹7,000 direct maternal nutrition support and zero-gap institutional delivery tracking.',
      descriptionOdia: 'ଗର୍ଭବତୀ ଓ ପ୍ରସୂତୀ ମାଆଙ୍କ ସୁରକ୍ଷା ତଥା ନବଜାତ ଶିଶୁର ସୁସ୍ଥ ବିକାଶ ପାଇଁ ସମ୍ପୂର୍ଣ୍ଣ ସହାୟତା।',
      schemeTarget: 'eligibility_check',
      icon: HeartHandshake,
      color: 'from-rose-600 to-amber-700'
    },
    {
      id: 'poshan-growth',
      timeSec: 4,
      title: 'Universal Child Growth & POSHAN 2.0',
      titleOdia: 'ପ୍ରାଥମିକ ଶିଶୁ ଯତ୍ନ ଓ ଅଭିବୃଦ୍ଧି ପରୀକ୍ଷା',
      badge: 'PRAHARI AI Growth',
      description: '360° health, supplementary nutrition, and real-time early detection of malnutrition.',
      descriptionOdia: 'ଅଙ୍ଗନବାଡ଼ି କେନ୍ଦ୍ର ଜରିଆରେ ଗରମ ରନ୍ଧା ଖାଦ୍ୟ, ଟିକାକରଣ ଓ ପୁଷ୍ଟିକର ଆହାର।',
      schemeTarget: 'eligibility_check',
      icon: Activity,
      color: 'from-emerald-600 to-teal-700'
    },
    {
      id: 'girl-child-sathi',
      timeSec: 6,
      title: 'Girl Child Education & Frontline SATHI Support',
      titleOdia: 'କନ୍ୟା ଶିକ୍ଷା ଓ ଫ୍ରଣ୍ଟଲାଇନ ସାଥୀ ସହାୟତା',
      badge: 'Mission Shakti & SATHI',
      description: 'Empowering girls with quality education and equipping 72,000+ frontline Anganwadi workers with digital tablets.',
      descriptionOdia: 'କନ୍ୟା ଶିକ୍ଷା ପ୍ରୋତ୍ସାହନ ଓ ୭୨,୦୦୦+ ଅଙ୍ଗନବାଡ଼ି କର୍ମୀଙ୍କୁ ଡିଜିଟାଲ ଟାବଲେଟ ସଶକ୍ତୀକରଣ।',
      schemeTarget: 'view_schemes',
      icon: GraduationCap,
      color: 'from-blue-600 to-indigo-700'
    },
    {
      id: 'subhadra-vision',
      timeSec: 8,
      title: 'Subhadra Yojana & Odisha 2026 Vision',
      titleOdia: 'ସୁଭଦ୍ରା ଯୋଜନା ଓ ସମୃଦ୍ଧ ଓଡ଼ିଶା ୨୦୨୬',
      badge: '₹10,000/yr Subhadra DBT',
      description: 'Transformative ₹10,000 annual grant empowering 1.25 Crore women and building the future of Odisha.',
      descriptionOdia: 'ପ୍ରତିବର୍ଷ ₹୧୦,୦୦୦ ସିଧାସଳଖ ଆର୍ଥିକ ଅନୁଦାନ ସହ ୧.୨୫ କୋଟି ମହିଳାଙ୍କ ସ୍ୱାବଲମ୍ବନ।',
      schemeTarget: 'check_dbt',
      icon: CreditCard,
      color: 'from-orange-600 to-amber-700'
    }
  ];

  // Sync active chapter based on time
  useEffect(() => {
    const chapter = chapters.reduce((prev, curr, idx) => {
      if (currentTime >= curr.timeSec) {
        return idx;
      }
      return prev;
    }, 0);
    setActiveChapterIndex(chapter);
  }, [currentTime]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    } else {
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (timeSec: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = timeSec;
      setCurrentTime(timeSec);
    } else {
      setCurrentTime(timeSec);
    }
  };

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleAction = (action: string) => {
    if (action === 'open_ai') {
      setIsAssistantOpen(true);
    } else if (onActionClick) {
      onActionClick(action);
    }
  };

  const activeChapter = chapters[activeChapterIndex] || chapters[0];
  const ActiveChapterIcon = activeChapter.icon;

  return (
    <section id="hero-video-section" className="space-y-4">
      {/* 1. Dedicated Top Hero Video Showcase Container */}
      <div
        ref={containerRef}
        className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-950 text-white group"
      >
        {/* Video Stage with default muted & loop autoplay */}
        <div className="relative aspect-video sm:aspect-[21/9] min-h-[360px] sm:min-h-[440px] md:min-h-[500px] w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950/40">
          
          {/* HTML5 Video Element (Muted and Loop by default) */}
          <video
            ref={videoRef}
            className="w-full h-full object-cover absolute inset-0 opacity-95 transition-opacity duration-700"
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={() => {
              setVideoLoaded(true);
              if (videoRef.current) {
                setDuration(videoRef.current.duration || 10);
                videoRef.current.play().catch(() => {});
              }
            }}
            onTimeUpdate={() => {
              if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
            }}
            onError={() => {
              setVideoError(true);
            }}
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            <source src="/odisha-hero-video.mp4" type="video/mp4" />
          </video>

          {/* Interactive Dynamic Animated Presentation Scene Layer (Works smoothly whether native video is playing or buffering) */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20 z-10 pointer-events-none" />

          {/* Floating Subtle Ambient Glow Nodes */}
          <div className="absolute top-12 right-12 w-64 h-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none animate-pulse"></div>
          <div className="absolute bottom-12 left-12 w-72 h-72 rounded-full bg-orange-600/15 blur-3xl pointer-events-none animate-pulse" style={{ animationDelay: '2s' }}></div>

          {/* Video Overlay Content Layer */}
          <div className="relative z-20 w-full h-full p-6 sm:p-8 md:p-10 flex flex-col justify-between">
            
            {/* Top Bar: Official Badge & Live Indicators */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-md flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
                  {language === 'or' ? 'ରାଜ୍ୟ ବାର୍ତ୍ତା ଚଳଚ୍ଚିତ୍ର' : 'Official State Vision Film'}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/20 text-[11px] font-bold backdrop-blur-md hidden sm:flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  WCD & Mission Shakti 2026
                </span>
              </div>

              {/* Video Controls Pill */}
              <div className="flex items-center gap-2 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-lg">
                <button
                  onClick={togglePlay}
                  className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                  title={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>
                <button
                  onClick={toggleMute}
                  className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-amber-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
                <button
                  onClick={() => handleSeek(0)}
                  className="p-2 rounded-full hover:bg-white/20 text-white transition-colors hidden sm:block"
                  title="Replay from start"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleFullscreen}
                  className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
                  title="Fullscreen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Middle / Lower Content: Active Scene Narrative & Actions */}
            <div className="max-w-3xl space-y-4 my-auto sm:my-0">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-orange-600/30 border border-orange-400/40 text-orange-200 text-xs font-bold backdrop-blur-md animate-in fade-in duration-300">
                <ActiveChapterIcon className="w-4 h-4 text-amber-300" />
                <span>{activeChapter.badge}</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md">
                  {language === 'or' ? activeChapter.titleOdia : activeChapter.title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium leading-relaxed max-w-2xl drop-shadow-sm">
                  {language === 'or' ? activeChapter.descriptionOdia : activeChapter.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => handleAction(activeChapter.schemeTarget)}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-600 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-white font-extrabold text-sm shadow-xl shadow-orange-600/30 transition-all transform hover:-translate-y-0.5 active:scale-95 border border-amber-300/30 cursor-pointer"
                >
                  <span>
                    {activeChapter.id === 'subhadra-vision'
                      ? (language === 'or' ? 'ସୁଭଦ୍ରା କିସ୍ତି ସ୍ଥିତି ଯାଞ୍ଚ କରନ୍ତୁ' : 'Track Subhadra Installments')
                      : activeChapter.id === 'maternal-care'
                      ? (language === 'or' ? 'ମମତା ଯୋଗ୍ୟତା ପରୀକ୍ଷା' : 'Check MAMATA Eligibility')
                      : activeChapter.id === 'poshan-growth'
                      ? (language === 'or' ? 'ଶିଶୁ ପୋଷଣ ସ୍କୋର ଯାଞ୍ଚ' : 'Check Child Growth Score')
                      : (language === 'or' ? 'ସମସ୍ତ ଯୋଜନା ଦେଖନ୍ତୁ' : 'Explore All Schemes')}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleAction('open_ai')}
                  className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm backdrop-blur-md border border-white/30 transition-all cursor-pointer"
                >
                  <Mic className="w-4 h-4 text-amber-300" />
                  <span>{language === 'or' ? 'ସୁଚେତା AI କୁ ପଚାରନ୍ତୁ' : 'Ask SUCHeTa Sahayak'}</span>
                </button>
              </div>

            </div>

            {/* Bottom Bar: Interactive Storyboard Chapters & Progress Bar */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              
              {/* Progress Slider */}
              <div className="relative w-full h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, Math.max(5, (currentTime / (duration || 10)) * 100))}%` }}
                />
              </div>

              {/* 5 Chapters Pill Navigation */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {chapters.map((ch, idx) => {
                  const isCurrent = activeChapterIndex === idx;
                  const ChapterIcon = ch.icon;

                  return (
                    <button
                      key={ch.id}
                      onClick={() => handleSeek(ch.timeSec)}
                      className={`text-left p-2 sm:p-2.5 rounded-xl text-xs transition-all border flex items-center gap-2 ${
                        isCurrent
                          ? 'bg-amber-500/30 border-amber-400/80 text-white font-bold shadow-sm'
                          : 'bg-black/30 hover:bg-white/10 border-white/10 text-slate-300 font-medium'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg shrink-0 ${isCurrent ? 'bg-amber-500 text-slate-950 font-black' : 'bg-white/10 text-slate-300'}`}>
                        <ChapterIcon className="w-3.5 h-3.5" />
                      </div>
                      <div className="truncate">
                        <div className="text-[10px] text-amber-300 uppercase font-black tracking-wider truncate">
                          0{idx + 1} • {ch.badge}
                        </div>
                        <div className="text-xs truncate font-semibold text-white/90">
                          {language === 'or' ? ch.titleOdia : ch.title}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* 2. Official Government Header Crest Banner & Helplines (Below Video) */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 w-full md:w-auto">
          <OdishaLogo size="md" className="w-12 h-12" />
          <div className="h-9 w-px bg-slate-200 hidden sm:block"></div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 border border-orange-200 px-2.5 py-0.5 rounded-full">
                GOVT OF ODISHA
              </span>
              <span className="text-xs font-bold text-slate-800">
                Department of Women & Child Development and Mission Shakti
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-0.5 font-medium">
              {language === 'or'
                ? 'ରାଜ୍ୟ ଏକୀକୃତ ଶିଶୁ, ସ୍ୱାସ୍ଥ୍ୟ-ପୋଷଣ ଓ ଅଧିକାର ଅନୁଧ୍ୟାନ ବ୍ୟବସ୍ଥା (SUCHETA)'
                : 'State Unified Child, Health-Nutrition & Entitlement Tracking Architecture'}
            </p>
          </div>
        </div>

        {/* Emergency Helplines Pill Group */}
        <div className="flex items-center gap-2 flex-wrap w-full md:w-auto justify-start md:justify-end text-xs">
          <a
            href="tel:181"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-xl font-bold transition-colors"
            title="Women Helpline"
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span>181 (Women Helpline)</span>
          </a>

          <a
            href="tel:1098"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 rounded-xl font-bold transition-colors"
            title="Childline"
          >
            <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
            <span>1098 (Childline)</span>
          </a>

          <a
            href="tel:155335"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl font-bold transition-colors"
            title="Subhadra Yojana Toll-free"
          >
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
            <span>155335 (Subhadra)</span>
          </a>
        </div>
      </div>
    </section>
  );
};
