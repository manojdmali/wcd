import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { OdishaLogo } from './OdishaLogo';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  CreditCard,
  Mic,
  Activity,
  HeartHandshake,
  ArrowRight,
  CheckCircle2,
  Users,
  Building,
  TrendingUp,
  Award,
  Zap,
  PhoneCall,
  Flame,
  Calendar,
  Clock,
  ExternalLink,
  Info
} from 'lucide-react';
import { getTranslation } from '../../data/translations';

interface Slide {
  id: string;
  schemeCode: string;
  tag: string;
  tagOdia: string;
  tagHindi?: string;
  title: string;
  titleOdia: string;
  titleHindi?: string;
  subtitle: string;
  subtitleOdia: string;
  subtitleHindi?: string;
  highlightStat: string;
  highlightLabel: string;
  highlightLabelOdia?: string;
  highlightLabelHindi?: string;
  badge: string;
  gradient: string;
  cardBg: string;
  accentText: string;
  icon: any;
  actionLabel: string;
  actionLabelOdia?: string;
  actionLabelHindi?: string;
  actionAction: 'open_ai' | 'view_schemes' | 'check_dbt' | 'eligibility_check';
  bullets: string[];
  bulletsOdia?: string[];
  bulletsHindi?: string[];
}

export const CitizenHeroShowcase: React.FC<{
  onActionClick: (action: string) => void;
  hideCrestBanner?: boolean;
}> = ({ onActionClick, hideCrestBanner = false }) => {
  const { language, setIsAssistantOpen, addToast } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides: Slide[] = [
    {
      id: 'subhadra-dbt',
      schemeCode: 'SUBHADRA-2026',
      tag: 'FLAGSHIP ODISHA INITIATIVE',
      tagOdia: 'ମୁଖ୍ୟ ରାଜ୍ୟ ଯୋଜନା',
      tagHindi: 'प्रमुख राज्य योजना',
      title: 'Subhadra Yojana (ସୁଭଦ୍ରା ଯୋଜନା)',
      titleOdia: 'ସୁଭଦ୍ରା ଯୋଜନା — ମହିଳା ସଶକ୍ତୀକରଣର ନୂତନ ଅଧ୍ୟାୟ',
      titleHindi: 'सुभद्रा योजना — महिला सशक्तिकरण का नया अध्याय',
      subtitle: 'Guaranteed ₹10,000 annual financial grant disbursed in two installments (₹5,000 on Women\'s Day & ₹5,000 on Rakhi Purnima) directly into Aadhaar-seeded bank accounts.',
      subtitleOdia: '୨୧ ରୁ ୬୦ ବର୍ଷ ବୟସ୍କା ମହିଳାମାନଙ୍କୁ ପ୍ରତିବର୍ଷ ₹୧୦,୦୦୦ ଆର୍ଥିକ ଅନୁଦାନ (ଦୁଇଟି ସମାନ କିସ୍ତିରେ) ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଖାତାରେ ଜମା।',
      subtitleHindi: '२१ से ६० वर्ष की महिलाओं को प्रति वर्ष ₹१०,००० की प्रत्यक्ष वित्तीय सहायता (दो समान किस्तों में) सीधे आधार-लिंक्ड बैंक खाते में।',
      highlightStat: '₹10,000/yr',
      highlightLabel: 'Direct Beneficiary Grant',
      highlightLabelOdia: 'ପ୍ରତ୍ୟକ୍ଷ ଡିବିଟି ଅନୁଦାନ',
      highlightLabelHindi: 'प्रत्यक्ष डीबीटी अनुदान',
      badge: '100% Aadhaar-NPCI Verified',
      gradient: 'from-[#9a3412] via-[#b45309] to-[#78350f]',
      cardBg: 'bg-amber-50/90 border-amber-200 text-amber-950',
      accentText: 'text-amber-800',
      icon: CreditCard,
      actionLabel: 'Track Subhadra Installments',
      actionLabelOdia: 'ସୁଭଦ୍ରା କିସ୍ତି ଟ୍ରାକ୍ କରନ୍ତୁ',
      actionLabelHindi: 'सुभद्रा किस्त ट्रैक करें',
      actionAction: 'check_dbt',
      bullets: [
        '₹5,000 on International Women\'s Day (8th March)',
        '₹5,000 on auspicious Rakhi Purnima celebration',
        'Direct Treasury-to-Bank transfer via NPCI bridge'
      ],
      bulletsOdia: [
        'ଅନ୍ତର୍ଜାତୀୟ ମହିଳା ଦିବସ (୮ ମାର୍ଚ୍ଚ)ରେ ₹୫,୦୦୦',
        'ପବିତ୍ର ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମା ଉତ୍ସବରେ ₹୫,୦୦୦',
        'NPCI ସେତୁ ଜରିଆରେ ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଜମା'
      ],
      bulletsHindi: [
        'अंतर्राष्ट्रीय महिला दिवस (८ मार्च) पर ₹५,०००',
        'पवित्र राखी पूर्णिमा पर्व पर ₹५,०००',
        'एनपीसीआई ब्रिज द्वारा सीधे बैंक खाते में भुगतान'
      ]
    },
    {
      id: 'mamata-maternity',
      schemeCode: 'MAMATA-SNP',
      tag: 'MATERNAL & CHILD HEALTH',
      tagOdia: 'ମାତୃତ୍ୱ ଓ ଶିଶୁ ସୁରକ୍ଷା',
      tagHindi: 'मातृत्व एवं शिशु स्वास्थ्य',
      title: 'MAMATA & Matru Vandana Scheme',
      titleOdia: 'ମମତା ଯୋଜନା ଓ ମାତୃ ବନ୍ଦନା ସହାୟତା',
      titleHindi: 'ममता योजना एवं मातृ वंदना सहायता',
      subtitle: 'Comprehensive ₹5,000 + ₹2,000 financial and nutrition grant for pregnant women and lactating mothers for the first two live births with institutional delivery.',
      subtitleOdia: 'ଗର୍ଭବତୀ ଓ ପ୍ରସୂତୀ ମହିଳାମାନଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଓ ପୁଷ୍ଟିକର ଖାଦ୍ୟ ପାଇଁ ନିୟମିତ କିସ୍ତି ସହାୟତା।',
      subtitleHindi: 'गर्भवती एवं धात्री माताओं को प्रथम दो जीवित जन्मों हेतु संस्थागत प्रसव पर ₹५,००० + ₹२,००० की पोषण सहायता।',
      highlightStat: '₹7,000 Grant',
      highlightLabel: 'Maternity Nutrition Support',
      highlightLabelOdia: 'ମାତୃତ୍ୱ ପୋଷଣ ସହାୟତା',
      highlightLabelHindi: 'मातृत्व पोषण सहायता',
      badge: 'Institutional Delivery Certified',
      gradient: 'from-[#881337] via-[#9f1239] to-[#be123c]',
      cardBg: 'bg-rose-50/90 border-rose-200 text-rose-950',
      accentText: 'text-rose-800',
      icon: HeartHandshake,
      actionLabel: 'Check MAMATA Eligibility',
      actionLabelOdia: 'ମମତା ଯୋଜନା ଯୋଗ୍ୟତା ଯାଞ୍ଚ',
      actionLabelHindi: 'ममता पात्रता जांचें',
      actionAction: 'eligibility_check',
      bullets: [
        'Installment 1: ANC Registration at nearest Anganwadi (AWC)',
        'Installment 2: Institutional delivery & infant BCG/OPV vaccines',
        'Direct cash transfer with zero intermediary interference'
      ]
    },
    {
      id: 'prahari-nutrition',
      schemeCode: 'POSHAN-PRAHARI',
      tag: 'PREDICTIVE NUTRITION SHIELD',
      tagOdia: 'ପୂର୍ବାନୁମାନ ଭିତ୍ତିକ ପୋଷଣ ସୁରକ୍ଷା',
      tagHindi: 'भविष्यसूचक पोषण सुरक्षा कवच',
      title: 'Mukhyamantri Sampoorna Pushti & PRAHARI',
      titleOdia: 'ମୁଖ୍ୟମନ୍ତ୍ରୀ ସମ୍ପୂର୍ଣ୍ଣ ପୁଷ୍ଟି ଯୋଜନା ଓ ପ୍ରହରୀ',
      titleHindi: 'मुख्यमंत्री संपूर्ण पुष्टि योजना एवं प्रहरी',
      subtitle: 'Early warning sentinel predicting growth deceleration 3–4 weeks prior to MAM/SAM onset, providing fortified Take-Home Rations (THR) and extra boiled eggs.',
      subtitleOdia: 'କୁପୋଷଣର ପ୍ରାରମ୍ଭିକ ଚିହ୍ନଟ, ଅତିରିକ୍ତ ଅଣ୍ଡା, ଛତୁଆ ଓ ଅଙ୍ଗନୱାଡି ପରାମର୍ଶ।',
      subtitleHindi: 'कुपोषण के जोखिम की ३–४ सप्ताह पूर्व पहचान, पौष्टिक छतुआ एवं अतिरिक्त उबले अंडे।',
      highlightStat: '3–4 Weeks',
      highlightLabel: 'Early Detection Window',
      highlightLabelOdia: 'ପ୍ରାରମ୍ଭିକ ଚିହ୍ନଟ ଅବଧି',
      highlightLabelHindi: 'प्रारंभिक पहचान अवधि',
      badge: '92.4% Diagnostic Pilot Accuracy',
      gradient: 'from-[#064e3b] via-[#065f46] to-[#047857]',
      cardBg: 'bg-emerald-50/90 border-emerald-200 text-emerald-950',
      accentText: 'text-emerald-800',
      icon: Activity,
      actionLabel: 'Check Child Growth Score',
      actionLabelOdia: 'ଶିଶୁ ବୃଦ୍ଧି ସ୍କୋର ଦେଖନ୍ତୁ',
      actionLabelHindi: 'बाल विकास स्कोर देखें',
      actionAction: 'eligibility_check',
      bullets: [
        'Automated WHO Z-Score growth velocity analytics',
        '4 extra boiled eggs per week for identified vulnerable children',
        'Supportive doorstep visits by Anganwadi SATHI workers'
      ]
    },
    {
      id: 'sucheta-ai',
      schemeCode: 'AI-SAHAYAK-VOICE',
      tag: 'MULTILINGUAL VOICE AI',
      tagOdia: 'ମାତୃଭାଷାରେ ଭଏସ୍ AI ସହାୟକ',
      tagHindi: 'बहुभाषी वॉयस एआई सहायक',
      title: 'SUCHeTa Sahayak — 24x7 Voice & Text AI',
      titleOdia: 'ସୁଚେତା ସହାୟକ — ଓଡ଼ିଆ, ଇଂରାଜୀ ଓ ହିନ୍ଦୀରେ AI ସହାୟତା',
      titleHindi: 'सुचेता सहायक — २४x७ वॉयस एवं टेक्स्ट एआई',
      subtitle: 'Instant answers to all your scheme, installment, and health entitlement questions in fluent Odia, English, or Hindi through real-time speech and chat.',
      subtitleOdia: 'ମାଇକ୍ରୋଫୋନରେ କଥା ହୋଇ କିମ୍ବା ଲେଖି ଯେକୌଣସି ଯୋଜନାର ସୂଚନା ତୁରନ୍ତ ପାଆନ୍ତୁ।',
      subtitleHindi: 'माइक पर बोलकर या लिखकर किसी भी योजना और किस्त की जानकारी तुरंत प्राप्त करें।',
      highlightStat: 'Voice AI',
      highlightLabel: 'Odia • English • Hindi',
      highlightLabelOdia: 'ଓଡ଼ିଆ • English • हिन्दी',
      highlightLabelHindi: 'हिन्दी • ଓଡ଼ିଆ • English',
      badge: 'Grounded in Official WCD SOPs',
      gradient: 'from-[#1e1b4b] via-[#1e3a8a] to-[#1d4ed8]',
      cardBg: 'bg-blue-50/90 border-blue-200 text-blue-950',
      accentText: 'text-blue-800',
      icon: Mic,
      actionLabel: 'Speak with SUCHeTa AI',
      actionLabelOdia: 'ସୁଚେତା AI ସହିତ କଥା ହୁଅନ୍ତୁ',
      actionLabelHindi: 'सुचेता एआई से बात करें',
      actionAction: 'open_ai',
      bullets: [
        'Real-time Odia speech-to-text & high quality voice narration',
        'Grounded solely in verified Government rules & SOPs',
        'Instant rule-based eligibility calculation & scheme advice'
      ]
    },
    {
      id: 'mission-shakti',
      schemeCode: 'MISSION-SHAKTI-SHG',
      tag: 'WOMEN ENTREPRENEURSHIP',
      tagOdia: 'ମହିଳା ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ',
      tagHindi: 'महिला स्वयं सहायता समूह',
      title: 'Mission Shakti Zero-Interest SHG Loans',
      titleOdia: 'ମିଶନ ଶକ୍ତି — ୦% ସୁଧରେ ବ୍ୟାଙ୍କ ଋଣ ସହାୟତା',
      titleHindi: 'मिशन शक्ति — ०% ब्याज पर बैंक ऋण सहायता',
      subtitle: 'Zero-percent interest loans up to ₹10 Lakhs with automated interest subvention for 70 Lakh+ Women SHG members across all 314 blocks of Odisha.',
      subtitleOdia: '୭୦ ଲକ୍ଷରୁ ଊର୍ଦ୍ଧ୍ୱ ଏସଏଚଜି ସଦସ୍ୟାମାନଙ୍କ ପାଇଁ ₹୧୦ ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ବିନା ସୁଧରେ ବ୍ୟାଙ୍କ ଋଣ।',
      subtitleHindi: 'ओडिशा के ३१४ ब्लॉकों में ७० लाख+ महिला एसएचजी सदस्यों हेतु ₹१० लाख तक शून्य ब्याज ऋण।',
      highlightStat: '₹10 Lakhs',
      highlightLabel: '0% Interest Subvention Loan',
      highlightLabelOdia: '୦% ସୁଧ ରିହାତି ଋଣ',
      highlightLabelHindi: '०% ब्याज अनुदान ऋण',
      badge: '314 Blocks & 70 Lakh Women',
      gradient: 'from-[#78350f] via-[#92400e] to-[#b45309]',
      cardBg: 'bg-amber-50/90 border-amber-200 text-amber-950',
      accentText: 'text-amber-800',
      icon: Users,
      actionLabel: 'Explore SHG Entitlements',
      actionLabelOdia: 'ଏସଏଚଜି ସୁବିଧା ଦେଖନ୍ତୁ',
      actionLabelHindi: 'एसएचजी लाभ देखें',
      actionAction: 'view_schemes',
      bullets: [
        'Complete interest subvention reimbursement directly into SHG account',
        'Capacity building, marketing linkage and digital procurement',
        'Unified credit rating synchronized with NIRDHARA record'
      ]
    }
  ];

  // Auto-play interval
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPaused, slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const active = slides[currentSlide];
  const Icon = active.icon;

  const handleAction = () => {
    if (active.actionAction === 'open_ai') {
      setIsAssistantOpen(true);
    } else {
      onActionClick(active.actionAction);
    }
  };

  const getSlideTag = () => {
    if (language === 'or' && active.tagOdia) return active.tagOdia;
    if (language === 'hi' && active.tagHindi) return active.tagHindi;
    return active.tag;
  };

  const getSlideTitle = () => {
    if (language === 'or' && active.titleOdia) return active.titleOdia;
    if (language === 'hi' && active.titleHindi) return active.titleHindi;
    return active.title;
  };

  const getSlideSubtitle = () => {
    if (language === 'or' && active.subtitleOdia) return active.subtitleOdia;
    if (language === 'hi' && active.subtitleHindi) return active.subtitleHindi;
    return active.subtitle;
  };

  const getSlideActionLabel = () => {
    if (language === 'or' && active.actionLabelOdia) return active.actionLabelOdia;
    if (language === 'hi' && active.actionLabelHindi) return active.actionLabelHindi;
    return active.actionLabel;
  };

  const getSlideHighlightLabel = () => {
    if (language === 'or' && active.highlightLabelOdia) return active.highlightLabelOdia;
    if (language === 'hi' && active.highlightLabelHindi) return active.highlightLabelHindi;
    return active.highlightLabel;
  };

  const getSlideBullets = () => {
    if (language === 'or' && active.bulletsOdia) return active.bulletsOdia;
    if (language === 'hi' && active.bulletsHindi) return active.bulletsHindi;
    return active.bullets;
  };

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      
      {/* 1. Official Government Header Crest Banner */}
      {!hideCrestBanner && (
        <div className="bg-white border border-slate-200/90 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-3.5 w-full md:w-auto">
            <OdishaLogo size="md" className="w-12 h-12" />
            <div className="h-9 w-px bg-slate-200 hidden sm:block"></div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 border border-orange-200 px-2.5 py-0.5 rounded-full">
                  {getTranslation(language, 'govtOfOdisha')}
                </span>
                <span className="text-[10px] font-bold text-slate-500 hidden sm:inline">
                  {getTranslation(language, 'wcdDept')}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight mt-0.5">
                {language === 'or'
                  ? 'ସୁଚେତା — ରାଜ୍ୟ ଏକୀକୃତ ଶିଶୁ ଓ ମହିଳା ସଶକ୍ତୀକରଣ ଟ୍ରାକିଂ ଆପ୍ଲିକେସନ'
                  : language === 'hi'
                  ? 'सुचेता — राज्य एकीकृत बाल एवं महिला सशक्तिकरण ट्रैकिंग एप्लिकेशन'
                  : 'SUCHETA — State Unified Child & Women Empowerment Tracking Application'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>DPDP Act 2023 §9 Compliant</span>
            </div>
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all cursor-pointer shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
              <span>{getTranslation(language, 'askSucheta')}</span>
            </button>
          </div>

        </div>
      )}

      {/* 2. Interactive Flagship Showcase Carousel Card */}
      <div className={`relative rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br ${active.gradient} text-white p-6 sm:p-8 transition-all duration-500 border border-white/10`}>
        
        {/* Subtle Watermark Odisha Seal Background */}
        <div className="absolute right-4 bottom-4 opacity-10 pointer-events-none">
          <OdishaLogo size="xl" className="w-44 h-44" />
        </div>

        {/* Carousel Content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left Text & Highlight Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Top Tag & Code Badges */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30 text-amber-200">
                {getSlideTag()}
              </span>
              <span className="text-[10px] font-mono font-bold bg-black/30 px-2.5 py-1 rounded-full border border-white/10 text-white/90">
                {active.schemeCode}
              </span>
              <span className="text-[10px] font-bold bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 px-2.5 py-1 rounded-full flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                {active.badge}
              </span>
            </div>

            {/* Scheme Title */}
            <div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white leading-tight">
                {getSlideTitle()}
              </h3>
              <p className="text-xs sm:text-sm text-white/90 mt-2 leading-relaxed font-medium max-w-2xl">
                {getSlideSubtitle()}
              </p>
            </div>

            {/* Bullets List */}
            <div className="space-y-1.5 pt-1">
              {getSlideBullets().map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-white/95 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0"></div>
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* Action Button & Indicators */}
            <div className="pt-2 flex items-center gap-3 flex-wrap">
              <button
                onClick={handleAction}
                className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-950 font-black text-xs sm:text-sm rounded-xl shadow-lg transition-transform active:scale-95 cursor-pointer"
              >
                <span>{getSlideActionLabel()}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsAssistantOpen(true)}
                className="flex items-center gap-1.5 px-4 py-2.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xs rounded-xl backdrop-blur-md transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
                <span>{getTranslation(language, 'askSucheta')}</span>
              </button>
            </div>

          </div>

          {/* Right Stat Highlight Card (4 Cols) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className={`${active.cardBg} rounded-3xl p-5 sm:p-6 shadow-xl border relative overflow-hidden backdrop-blur-md`}>
              
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-2xl bg-white text-slate-900 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/70">
                  {currentSlide + 1} / {slides.length}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold block opacity-80 uppercase tracking-wider">
                  {getSlideHighlightLabel()}
                </span>
                <h4 className="text-2xl sm:text-3xl font-black tracking-tight">
                  {active.highlightStat}
                </h4>
                <p className="text-[11px] opacity-90 font-medium pt-1">
                  100% Saturation Target in all 30 Districts of Odisha.
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-bold">
                <span className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  Instant Direct Benefit
                </span>
                <span className="underline cursor-pointer" onClick={handleAction}>
                  {getTranslation(language, 'viewDetails')} &rarr;
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Carousel Navigation Arrows & Dots */}
        <div className="relative z-10 mt-6 pt-4 border-t border-white/15 flex items-center justify-between">
          
          {/* Slide Dots Indicator */}
          <div className="flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === currentSlide ? 'w-8 bg-amber-400' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                title={s.title}
              />
            ))}
          </div>

          {/* Prev / Next Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={prevSlide}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/30 border border-white/20 text-white transition-colors cursor-pointer"
              title="Previous Scheme"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="p-2 rounded-xl bg-white/15 hover:bg-white/30 border border-white/20 text-white transition-colors cursor-pointer"
              title="Next Scheme"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
