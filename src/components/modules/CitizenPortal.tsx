import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Users,
  CreditCard,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Clock,
  FileText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Building,
  HeartHandshake,
  MessageSquarePlus,
  Send,
  ExternalLink,
  Info,
  MapPin,
  TrendingUp,
  Award,
  Zap,
  Activity,
  Calculator,
  BookOpen,
  Search,
  Check,
  Copy,
  QrCode,
  Download,
  Filter,
  Phone,
  RefreshCw,
  LogIn,
  Lock,
  LogOut,
  BarChart3
} from 'lucide-react';
import { ODISHA_SCHEMES, MOCK_PAYMENTS, MOCK_GRIEVANCES } from '../../data/mockData';
import { HeroVideo } from '../common/HeroVideo';
import { CitizenHeroShowcase } from '../common/CitizenHeroShowcase';
import { EligibilityCheckerModal } from '../ai/EligibilityCheckerModal';
import { OdishaLogo } from '../common/OdishaLogo';
import { ModuleFAQAccordion } from '../common/ModuleFAQAccordion';

export const CitizenPortal: React.FC = () => {
  const {
    currentCitizen,
    currentHousehold,
    language,
    setIsAssistantOpen,
    citizenActiveTab,
    setCitizenActiveTab,
    isCitizenAuthenticated,
    setIsCitizenAuthenticated,
    setActiveModule,
    addToast
  } = useApp();

  // Local states for sub-views
  const [grievanceCategory, setGrievanceCategory] = useState('Payment Delay / Failed DBT');
  const [grievanceScheme, setGrievanceScheme] = useState('Subhadra Yojana');
  const [grievanceDesc, setGrievanceDesc] = useState('');
  const [userGrievances, setUserGrievances] = useState(MOCK_GRIEVANCES);
  const [isEligibilityOpen, setIsEligibilityOpen] = useState(false);
  
  // Scheme search and filter
  const [schemeSearch, setSchemeSearch] = useState('');
  const [schemeCategoryFilter, setSchemeCategoryFilter] = useState<'all' | 'dbt' | 'nutrition' | 'convergence' | 'protection' | 'infrastructure'>('all');

  // DBT filter
  const [dbtSchemeFilter, setDbtSchemeFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState(false);

  const handleCopyCitizenId = () => {
    navigator.clipboard?.writeText(currentCitizen.id);
    setCopiedId(true);
    addToast(`Golden Record ID copied: ${currentCitizen.id}`, 'success');
    setTimeout(() => setCopiedId(false), 2500);
  };

  const handleFileGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceDesc.trim()) return;

    const newTicket = {
      id: `GRV-2026-${Math.floor(100 + Math.random() * 900)}`,
      ticketNo: `GRV-OD-CIT-${Math.floor(1000 + Math.random() * 9000)}`,
      citizenName: currentCitizen.displayName,
      maskedPhone: 'XXXXXX7812',
      district: currentCitizen.district,
      schemeId: grievanceScheme.toLowerCase().includes('subhadra') ? 'subhadra' : 'mamata',
      schemeName: grievanceScheme,
      category: grievanceCategory as any,
      description: grievanceDesc,
      filedDate: new Date().toISOString().split('T')[0],
      slaTargetDays: 7,
      currentStatus: 'submitted' as const,
      assignedOfficer: 'CDPO Kaptipada (Auto-assigned under Odisha Right to Public Services Act)'
    };

    setUserGrievances([newTicket, ...userGrievances]);
    setGrievanceDesc('');
    addToast('Grievance lodged successfully. Tracking token generated.', 'success');
  };

  const handleCitizenLogin = (tab: 'profile' | 'details' | 'dbt' | 'schemes' | 'grievances' | 'faqs' = 'profile') => {
    setIsCitizenAuthenticated(true);
    setCitizenActiveTab(tab);
    addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
  };

  const handleCitizenLogout = () => {
    setIsCitizenAuthenticated(false);
    setCitizenActiveTab('schemes');
    addToast('You have been logged out. Personal data is now hidden.', 'info');
  };

  // Logged-out users should only ever land on public sections
  useEffect(() => {
    if (!isCitizenAuthenticated && ['profile', 'details', 'dbt', 'grievances'].includes(citizenActiveTab)) {
      setCitizenActiveTab('schemes');
    }
  }, [isCitizenAuthenticated]);

  const handleShowcaseAction = (action: string) => {
    if (action === 'check_dbt') {
      if (!isCitizenAuthenticated) handleCitizenLogin('dbt');
      else setCitizenActiveTab('dbt');
    } else if (action === 'view_schemes') {
      setCitizenActiveTab('schemes');
    } else if (action === 'eligibility_check') {
      if (!isCitizenAuthenticated) {
        addToast('Please log in to run the Eligibility Checker', 'info');
        return;
      }
      setIsEligibilityOpen(true);
    }
  };

  // Scroll to section content whenever the active tab changes (triggered by navbar click)
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (contentRef.current) {
      const navbarHeight = 130; // approx sticky header height in px
      const top = contentRef.current.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, [citizenActiveTab]);

  // Filter schemes
  const filteredSchemes = ODISHA_SCHEMES.filter(sch => {
    const matchesCategory = schemeCategoryFilter === 'all' || sch.category === schemeCategoryFilter;
    const matchesSearch =
      sch.name.toLowerCase().includes(schemeSearch.toLowerCase()) ||
      (sch.nameOdia && sch.nameOdia.includes(schemeSearch)) ||
      sch.description.toLowerCase().includes(schemeSearch.toLowerCase()) ||
      sch.targetGroup.toLowerCase().includes(schemeSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filter DBT
  const filteredDbtPayments = MOCK_PAYMENTS.filter(pay => {
    if (dbtSchemeFilter === 'all') return true;
    if (dbtSchemeFilter === 'subhadra') return pay.schemeName.toLowerCase().includes('subhadra');
    if (dbtSchemeFilter === 'mamata') return pay.schemeName.toLowerCase().includes('mamata');
    if (dbtSchemeFilter === 'snp') return pay.schemeName.toLowerCase().includes('supplementary') || pay.schemeName.toLowerCase().includes('nutrition');
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8 max-w-7xl mx-auto pb-24 md:pb-16">
      
      {/* 1. Top Video Showcase (Autoplay, Muted, No Text) */}
      <HeroVideo />

      {/* 2. Interactive Flagship Schemes Deep-Dive Carousel */}
      <CitizenHeroShowcase onActionClick={handleShowcaseAction} hideCrestBanner={false} />

      {/* ── WELCOME STRIP + QUICK ACTION TILES ── */}
      <div className="space-y-4">

        {/* Welcome Banner — personal when logged in, public when guest */}
        {isCitizenAuthenticated ? (
        <div className="bg-gradient-to-r from-orange-700 to-amber-600 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg relative overflow-hidden">
          {/* subtle bg watermark */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
            <OdishaLogo size="xl" className="w-28 h-28" />
          </div>
          <div className="flex items-center gap-3 z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white text-xl font-black shadow-md shrink-0">
              {currentCitizen.displayName.charAt(0)}
            </div>
            <div>
              <p className="text-[11px] font-bold text-orange-100 uppercase tracking-wider">
                {language === 'or' ? 'ସ୍ୱାଗତ, ହିତାଧିକାରୀ' : language === 'hi' ? 'स्वागत है, लाभार्थी' : 'Welcome, Beneficiary'}
              </p>
              <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                {language === 'or' ? currentCitizen.displayNameOdia ?? currentCitizen.displayName : currentCitizen.displayName}
              </h3>
              <p className="text-xs text-orange-100 font-medium mt-0.5">
                {currentCitizen.village}, {currentCitizen.block}, {currentCitizen.district}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 z-10">
            <span className="flex items-center gap-1.5 bg-white/20 border border-white/30 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              {language === 'or' ? 'ଯାଞ୍ଚ ହୋଇଛି' : language === 'hi' ? 'सत्यापित' : 'Verified ID'}
            </span>
            <span className="flex items-center gap-1.5 bg-white/20 border border-white/30 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
              {currentCitizen.schemesEnrolled.length} {language === 'or' ? 'ଯୋଜନା' : language === 'hi' ? 'योजनाएं' : 'Schemes'}
            </span>
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="flex items-center gap-1.5 bg-white text-orange-700 text-[11px] font-extrabold px-3 py-1.5 rounded-xl hover:bg-orange-50 transition-colors cursor-pointer shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {language === 'or' ? 'AI ସହାୟତା' : language === 'hi' ? 'AI सहायता' : 'Ask AI'}
            </button>
            <button
              onClick={handleCitizenLogout}
              title="Log out"
              className="flex items-center gap-1.5 bg-white/20 border border-white/30 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-xl hover:bg-white/30 transition-colors cursor-pointer shadow-sm"
            >
              <LogOut className="w-3.5 h-3.5" />
              {language === 'or' ? 'ଲଗ ଆଉଟ' : language === 'hi' ? 'लॉग आउट' : 'Logout'}
            </button>
          </div>
        </div>

) : (
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg relative overflow-hidden border border-slate-700">
          {/* subtle bg watermark */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
            <OdishaLogo size="xl" className="w-28 h-28" />
          </div>
          <div className="flex items-center gap-3 z-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white shadow-md shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-amber-300 uppercase tracking-wider">
                {language === 'or' ? 'ସାର୍ବଜନୀନ ନାଗରିକ ସେବା' : language === 'hi' ? 'सार्वजनिक नागरिक सेवाएँ' : 'Public Citizen Services'}
              </p>
              <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
                {language === 'or' ? 'ସୁଚେତା ଓଡ଼ିଶାକୁ ସ୍ଵାଗତ' : language === 'hi' ? 'सुचेता ओडिशा में आपका स्वागत है' : 'Welcome to SUCHETA, Odisha'}
              </h3>
              <p className="text-xs text-slate-300 font-medium mt-0.5">
                {language === 'or' ? 'ଯୋଜନା, DBT, ପୋଷଣ ଏବଂ ଅଭିଯୋଗ ସେବା ପାଇଁ ଆପଣଙ୍କ ସରକାରୀ ପୋର୍ଟାଲ' : language === 'hi' ? 'योजनाओं, DBT, पोषण और शिकायत सेवाओं के लिए आपका सरकारी पोर्टल' : 'Your government portal for schemes, DBT, nutrition & grievance services'}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 z-10">
            <span className="flex items-center gap-1.5 bg-white/10 border border-white/20 text-slate-200 text-[11px] font-bold px-3 py-1.5 rounded-xl">
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
              DPDP Compliant
            </span>
            <button
              onClick={() => handleCitizenLogin('profile')}
              className="flex items-center gap-1.5 bg-white text-orange-700 text-[11px] font-extrabold px-4 py-2 rounded-xl hover:bg-orange-50 transition-colors cursor-pointer shadow-md"
            >
              <LogIn className="w-4 h-4" />
              {language === 'or' ? 'ନାଗରିକ ଲଗ୍ ଇନ୍' : language === 'hi' ? 'नागरिक लॉगिन' : 'Citizen Login'}
            </button>
          </div>
        </div>
        )}
        {/* Quick Actions — personal tiles when logged in, public services when guest */}
        {isCitizenAuthenticated ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            {
              tab: 'profile' as const,
              icon: User,
              iconBg: 'bg-violet-50 border-violet-200',
              iconColor: 'text-violet-600',
              activeBg: 'bg-violet-600 border-violet-600',
              label: language === 'or' ? 'ପ୍ରୋଫାଇଲ୍' : language === 'hi' ? 'प्रोफ़ाइल' : 'My Profile',
              sub: language === 'or' ? 'ଡିଜିଟାଲ ID' : language === 'hi' ? 'डिजिटल आईडी' : 'Golden ID',
            },
            {
              tab: 'details' as const,
              icon: Users,
              iconBg: 'bg-sky-50 border-sky-200',
              iconColor: 'text-sky-600',
              activeBg: 'bg-sky-600 border-sky-600',
              label: language === 'or' ? 'ପରିବାର' : language === 'hi' ? 'परिवार' : 'Household',
              sub: language === 'or' ? 'ସଦସ୍ୟ ଓ ଶିଶୁ' : language === 'hi' ? 'सदस्य' : 'Family',
            },
            {
              tab: 'dbt' as const,
              icon: CreditCard,
              iconBg: 'bg-emerald-50 border-emerald-200',
              iconColor: 'text-emerald-600',
              activeBg: 'bg-emerald-600 border-emerald-600',
              label: language === 'or' ? 'DBT ପାଉଣା' : language === 'hi' ? 'DBT भुगतान' : 'DBT Payments',
              sub: '₹17,500',
            },
            {
              tab: 'schemes' as const,
              icon: BookOpen,
              iconBg: 'bg-amber-50 border-amber-200',
              iconColor: 'text-amber-600',
              activeBg: 'bg-amber-600 border-amber-600',
              label: language === 'or' ? 'ଯୋଜନା' : language === 'hi' ? 'योजनाएं' : 'Schemes',
              sub: language === 'or' ? '୯ ଯୋଜନା' : language === 'hi' ? '९ योजनाएं' : '9 Schemes',
            },
            {
              tab: 'grievances' as const,
              icon: MessageSquarePlus,
              iconBg: 'bg-rose-50 border-rose-200',
              iconColor: 'text-rose-600',
              activeBg: 'bg-rose-600 border-rose-600',
              label: language === 'or' ? 'ଅଭିଯୋଗ' : language === 'hi' ? 'शिकायत' : 'Grievance',
              sub: language === 'or' ? '7-ଦିନ SLA' : language === 'hi' ? '७-दिन SLA' : '7-Day SLA',
            },
            {
              tab: 'faqs' as const,
              icon: Activity,
              iconBg: 'bg-indigo-50 border-indigo-200',
              iconColor: 'text-indigo-600',
              activeBg: 'bg-indigo-600 border-indigo-600',
              label: language === 'or' ? 'FAQs' : language === 'hi' ? 'सहायता' : 'FAQs & Help',
              sub: language === 'or' ? 'ସାଧାରଣ ପ୍ରଶ୍ନ' : language === 'hi' ? 'सामान्य प्रश्न' : 'Guidance',
            },
          ].map(({ tab, icon: Icon, iconBg, iconColor, activeBg, label, sub }) => {
            const isActive = citizenActiveTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  if (!isCitizenAuthenticated && ['profile', 'details', 'dbt', 'grievances'].includes(tab)) {
                    handleCitizenLogin(tab);
                  } else {
                    setCitizenActiveTab(tab);
                  }
                }}
                className={`flex flex-col items-start gap-2.5 p-4 rounded-2xl border transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 ${
                  isActive
                    ? `${activeBg} text-white`
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`p-2 rounded-xl border ${isActive ? 'bg-white/20 border-white/30' : `${iconBg}`}`}>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : iconColor}`} />
                </div>
                <div className="text-left">
                  <p className={`text-xs font-extrabold leading-tight ${isActive ? 'text-white' : 'text-slate-900'}`}>{label}</p>
                  <p className={`text-[10px] font-medium mt-0.5 ${isActive ? 'text-white/75' : 'text-slate-500'}`}>{sub}</p>
                </div>
              </button>
            );
          })}
        </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Public: Schemes Catalog */}
          <button
            onClick={() => setCitizenActiveTab('schemes')}
            className="flex flex-col items-start gap-2.5 p-4 rounded-2xl border transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 bg-white border-slate-200 hover:border-amber-300 text-left"
          >
            <div className="p-2 rounded-xl border bg-amber-50 border-amber-200">
              <BookOpen className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs font-extrabold leading-tight text-slate-900">Schemes</p>
              <p className="text-[10px] font-medium mt-0.5 text-slate-500">Browse all 9 schemes & check eligibility</p>
            </div>
          </button>
          {/* Public: Transparency Dashboard */}
          <button
            onClick={() => setActiveModule('transparency')}
            className="flex flex-col items-start gap-2.5 p-4 rounded-2xl border transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 bg-white border-slate-200 hover:border-orange-300 text-left"
          >
            <div className="p-2 rounded-xl border bg-emerald-50 border-emerald-200">
              <BarChart3 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-extrabold leading-tight text-slate-900">Public Dashboard</p>
              <p className="text-[10px] font-medium mt-0.5 text-slate-500">Transparency metrics across 30 districts</p>
            </div>
          </button>
          {/* Public: FAQs & Help */}
          <button
            onClick={() => setCitizenActiveTab('faqs')}
            className="flex flex-col items-start gap-2.5 p-4 rounded-2xl border transition-all cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5 bg-white border-slate-200 hover:border-indigo-300 text-left"
          >
            <div className="p-2 rounded-xl border bg-indigo-50 border-indigo-200">
              <Activity className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <p className="text-xs font-extrabold leading-tight text-slate-900">FAQs & Help</p>
              <p className="text-[10px] font-medium mt-0.5 text-slate-500">Common questions & guidance</p>
            </div>
          </button>
        </div>
        )}

      </div>

      {/* 3. ACTIVE MENU SECTION CONTENT */}
      <div ref={contentRef}>

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 1: 👤 CITIZEN PROFILE & DIGITAL IDENTITY CARD                      */}
      {/* ------------------------------------------------------------------------- */}
      {isCitizenAuthenticated && citizenActiveTab === 'profile' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Main Golden Record Official Digital ID Card */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-700 relative overflow-hidden">
            
            {/* Background Watermark Crest */}
            <div className="absolute right-3 top-3 opacity-10 pointer-events-none">
              <OdishaLogo size="xl" className="w-36 h-36" />
            </div>

            {/* Top Card Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15 relative z-10">
              <div className="flex items-center gap-3">
                <OdishaLogo size="md" className="w-10 h-10 brightness-125" />
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block">
                    GOVERNMENT OF ODISHA • WCD DEPARTMENT
                  </span>
                  <h3 className="text-base sm:text-lg font-black tracking-tight">
                    NIRDHARA Citizen Golden Record Digital Identity Card
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  DPDP Act §9 Verified
                </span>
              </div>
            </div>

            {/* Middle Card Row: Citizen Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 relative z-10">
              
              {/* Photo / Avatar + Name */}
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white text-3xl font-black shadow-lg border-2 border-white/30 shrink-0">
                  {currentCitizen.displayName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {language === 'or' ? currentCitizen.displayNameOdia : currentCitizen.displayName}
                  </h2>
                  <p className="text-xs text-amber-300 font-bold mt-0.5">
                    {currentCitizen.ageYears} Yrs • Female • Adult Woman
                  </p>
                  
                  {/* Copyable Golden Record ID */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="text-xs font-mono bg-white/10 px-2.5 py-1 rounded-lg border border-white/20 text-slate-200">
                      {currentCitizen.id}
                    </span>
                    <button
                      onClick={handleCopyCitizenId}
                      className="p-1 rounded-lg bg-white/15 hover:bg-white/30 text-white transition-colors cursor-pointer"
                      title="Copy Golden Record ID"
                    >
                      {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Geographic & Administrative Hierarchy */}
              <div className="space-y-1.5 text-xs text-slate-300">
                <span className="text-[10px] uppercase font-extrabold text-amber-400/90 tracking-wider block">
                  Geographical Hierarchy
                </span>
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>District: <strong className="text-white">{currentCitizen.district}</strong></span>
                </p>
                <p className="pl-5">Block: <strong className="text-white">{currentCitizen.block}</strong></p>
                <p className="pl-5">GP / Village: <strong className="text-white">{currentCitizen.gp} / {currentCitizen.village}</strong></p>
                <p className="pl-5">Pincode: <strong className="text-white">{currentHousehold.address.pincode}</strong></p>
              </div>

              {/* Anganwadi & Mission Shakti SHG Details */}
              <div className="space-y-1.5 text-xs text-slate-300">
                <span className="text-[10px] uppercase font-extrabold text-amber-400/90 tracking-wider block">
                  Field Linkages
                </span>
                <p className="flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Anganwadi: <strong className="text-white">{currentCitizen.awcName}</strong></span>
                </p>
                <p className="pl-5">Worker: <strong className="text-white">Puspalata Mohapatra (SATHI)</strong></p>
                <p className="flex items-center gap-1.5 pt-1">
                  <HeartHandshake className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>SHG: <strong className="text-white">{currentCitizen.shgMembership?.shgName}</strong></span>
                </p>
                <p className="pl-5">Role: <strong className="text-white">{currentCitizen.shgMembership?.role}</strong> (Credit Linked)</p>
              </div>

            </div>

            {/* Bottom Row: NPCI DBT Status & Quick Download */}
            <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs relative z-10">
              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>NPCI Aadhaar-DBT Seeding: ACTIVE</span>
                </div>
                <span className="text-slate-400 font-mono">Bank: SBI ••••4910</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-400 font-mono">Ration: {currentHousehold.rationCardNumber}</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => addToast('Digital Citizen Card saved to secure downloads', 'success')}
                  className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2 bg-white/15 hover:bg-white/25 text-white font-bold rounded-xl transition-all cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Card</span>
                </button>
              </div>
            </div>

          </div>

          {/* 3 Detail Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Card 1: Verified Identifiers */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Masked Privacy Identifiers</span>
              </h4>
              <div className="space-y-2 text-xs">
                {currentCitizen.identifiers.map((id, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-semibold text-slate-600">{id.type}</span>
                    <span className="font-mono font-bold text-slate-900">{id.maskedValue}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Household Summary */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-orange-600" />
                  <span>Household Linkage</span>
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Linked under NFSA Ration Card <strong className="text-slate-900 font-mono">{currentHousehold.rationCardNumber}</strong> with <strong>{currentHousehold.members.length} registered members</strong>.
                </p>
              </div>
              <button
                onClick={() => setCitizenActiveTab('details')}
                className="mt-4 flex items-center justify-between text-xs font-bold text-orange-600 hover:text-orange-700 pt-2 border-t border-slate-100 cursor-pointer"
              >
                <span>View Family Members & Child</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 3: Financial Entitlements */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  <span>DBT Entitlements Received</span>
                </h4>
                <div className="text-2xl font-black text-slate-900 font-mono">₹17,500</div>
                <p className="text-xs text-slate-500 mt-1">Across Subhadra Yojana, MAMATA, and SNP rations.</p>
              </div>
              <button
                onClick={() => setCitizenActiveTab('dbt')}
                className="mt-4 flex items-center justify-between text-xs font-bold text-blue-600 hover:text-blue-700 pt-2 border-t border-slate-100 cursor-pointer"
              >
                <span>Open DBT Payout Ledger</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>
      )}

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 2: 📋 HOUSEHOLD & CHILD NUTRITION DETAILS                         */}
      {/* ------------------------------------------------------------------------- */}
      {isCitizenAuthenticated && citizenActiveTab === 'details' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Household Hierarchy Members Grid */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  <span>Household Members Hierarchy</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Ration Card: <span className="font-mono font-bold text-slate-800">{currentHousehold.rationCardNumber}</span> • Social Category: <span className="font-bold text-slate-800">{currentHousehold.socialCategory}</span>
                </p>
              </div>
              <span className="text-xs font-bold bg-orange-100 text-orange-800 px-3 py-1 rounded-full border border-orange-200 self-start sm:self-auto">
                {currentHousehold.members.length} Family Members Linked
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {currentHousehold.members.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 p-4 rounded-2xl border border-slate-200 hover:border-orange-300 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold bg-white text-slate-800 px-2.5 py-0.5 rounded border border-slate-200 shadow-2xs">
                        {m.relationship}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">{m.gender}, {m.age} Yrs</span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mt-3">{m.name}</h4>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{m.personId}</p>
                  </div>
                  
                  <div className="mt-4 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="font-bold text-orange-700">{m.schemesCount} Active Schemes</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-100 px-2 py-0.2 rounded-full font-bold">
                      Covered
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Child Nutrition Anthropometry & PRAHARI Sentinel */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-600" />
                  <span>Child Growth & Nutrition Tracking (Aarav Das, 20 Months)</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Digitally synchronized via Anganwadi Worker tablet (SATHI) with State Lake
                </p>
              </div>
              <span className="bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold px-3 py-1 rounded-full shrink-0">
                MAM (Moderate Acute Malnutrition) — Under Nutrition Sentinel
              </span>
            </div>

            {/* 3 Anthropometry Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-500 font-semibold uppercase tracking-wider block">Current Weight</span>
                <div className="text-2xl font-black text-slate-900 font-mono mt-1">9.8 kg</div>
                <span className="text-[11px] text-amber-700 font-bold mt-1 block">WHO Z-Score: -1.9 SD (Underweight Alert)</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-500 font-semibold uppercase tracking-wider block">Current Height</span>
                <div className="text-2xl font-black text-slate-900 font-mono mt-1">81.2 cm</div>
                <span className="text-[11px] text-emerald-700 font-bold mt-1 block">Normal Height-for-Age (Z-Score: -0.4 SD)</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-500 font-semibold uppercase tracking-wider block">MUAC (Mid-Upper Arm)</span>
                <div className="text-2xl font-black text-amber-800 font-mono mt-1">124 mm</div>
                <span className="text-[11px] text-amber-700 font-bold mt-1 block">Yellow Band (Requires Fortified Food)</span>
              </div>
            </div>

            {/* PRAHARI Early Action Advice */}
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-2xl text-xs text-orange-950 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-orange-950 block font-bold mb-0.5">
                  Mukhyamantri Sampoorna Pushti Yojana (Active Entitlement):
                </strong>
                <span>
                  Your child receives 4 additional boiled eggs per week + Take Home Ration Chhatua fortified mix. Next Anganwadi worker home visit by Smt. Puspalata Mohapatra is scheduled for this Friday.
                </span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 3: 💳 DIRECT BENEFIT TRANSFER (DBT) LEDGER                        */}
      {/* ------------------------------------------------------------------------- */}
      {isCitizenAuthenticated && citizenActiveTab === 'dbt' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* DBT Top Summary Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">Total Disbursed</span>
              <div className="text-2xl font-black text-slate-900 font-mono mt-1">₹17,500</div>
              <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% PFMS Success
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">Upcoming Payout</span>
              <div className="text-2xl font-black text-orange-600 font-mono mt-1">₹5,000</div>
              <span className="text-[11px] text-slate-600 font-medium block mt-1">Subhadra (8th March 2027)</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">Aadhaar-NPCI Seeding</span>
              <div className="text-lg font-black text-emerald-700 flex items-center gap-1.5 mt-1 font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>ACTIVE & SEEDED</span>
              </div>
              <span className="text-[11px] text-slate-500 font-mono block mt-1">SBI ••••4910</span>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <span className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider block">Aadhaar Consent</span>
              <div className="text-base font-bold text-slate-900 mt-1">DPDP Act Compliant</div>
              <span className="text-[11px] text-slate-500 block mt-1">Updated 14 Jan 2026</span>
            </div>

          </div>

          {/* Transaction Filter & Table */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Direct Benefit Transfer (DBT) Passbook</h3>
                <p className="text-xs text-slate-500">Official PFMS & Odisha State Treasury Disbursement Ledger</p>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto text-xs">
                <button
                  onClick={() => setDbtSchemeFilter('all')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                    dbtSchemeFilter === 'all' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All (4)
                </button>
                <button
                  onClick={() => setDbtSchemeFilter('subhadra')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                    dbtSchemeFilter === 'subhadra' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Subhadra (₹10,000)
                </button>
                <button
                  onClick={() => setDbtSchemeFilter('mamata')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                    dbtSchemeFilter === 'mamata' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  MAMATA (₹4,000)
                </button>
                <button
                  onClick={() => setDbtSchemeFilter('snp')}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap ${
                    dbtSchemeFilter === 'snp' ? 'bg-white text-orange-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  SNP (₹3,500)
                </button>
              </div>
            </div>

            {/* Transaction Items */}
            <div className="space-y-3 pt-2">
              {filteredDbtPayments.map((pay) => {
                const isSuccess = pay.status === 'paid';
                return (
                  <div
                    key={pay.id}
                    className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className={`p-3 rounded-2xl shrink-0 ${isSuccess ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        <CreditCard className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-sm sm:text-base font-bold text-slate-900">{pay.schemeName}</h4>
                          <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                            isSuccess ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
                          }`}>
                            {isSuccess ? 'CREDITED TO BANK' : 'PROCESSING'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Sanction: <span className="font-mono text-slate-800 font-semibold">{pay.sanctionOrderNo}</span> • PFMS: <span className="font-mono text-slate-800 font-semibold">{pay.pfmsReference}</span>
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Bank: <strong className="text-slate-900">{pay.maskedAccount}</strong> ({pay.bankName})
                        </p>
                      </div>
                    </div>

                    <div className="text-left sm:text-right shrink-0">
                      <div className="text-xl sm:text-2xl font-black text-slate-900 font-mono">
                        ₹{pay.amount.toLocaleString()}
                      </div>
                      <span className="text-xs text-slate-500 font-mono font-medium block mt-0.5">
                        {pay.paymentDate || 'Under Processing'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      )}

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 4: 🏛️ 9 SCHEMES DATA & DETAILED CATALOG                          */}
      {/* ------------------------------------------------------------------------- */}
      {citizenActiveTab === 'schemes' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Header & Filter Controls */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Department Flagship Schemes Catalog (9 Core Schemes)</h3>
                <p className="text-xs text-slate-500">
                  Comprehensive rules, entitlements, and eligibility under Odisha Women & Child Development
                </p>
              </div>

              <button
                onClick={() => {
                  if (!isCitizenAuthenticated) {
                    handleCitizenLogin('schemes');
                  }
                  setIsEligibilityOpen(true);
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold rounded-xl shadow-sm text-xs cursor-pointer"
              >
                <Calculator className="w-4 h-4" />
                <span>{isCitizenAuthenticated ? 'AI Eligibility Screener' : (language === 'or' ? 'ନାଗରିକ ଲଗ୍ ଇନ୍ କରନ୍ତୁ' : language === 'hi' ? 'लॉगिन करके देखें' : 'Login for Eligibility')}</span>
              </button>
            </div>

            {/* Search Input & Category Pills */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={schemeSearch}
                  onChange={(e) => setSchemeSearch(e.target.value)}
                  placeholder="Search schemes by name, entitlement, or keywords (e.g., Subhadra, Chhatua, Nutrition)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 font-medium"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                {[
                  { id: 'all', label: 'All (9)' },
                  { id: 'dbt', label: 'DBT Cash' },
                  { id: 'nutrition', label: 'Nutrition' },
                  { id: 'convergence', label: 'School' },
                  { id: 'protection', label: 'Protection' },
                  { id: 'infrastructure', label: 'AWC Works' }
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSchemeCategoryFilter(cat.id as any)}
                    className={`px-3 py-2 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                      schemeCategoryFilter === cat.id
                        ? 'bg-orange-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

            </div>

          </div>

          {/* Schemes Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSchemes.map((sch) => (
              <div
                key={sch.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs hover:shadow-lg hover:border-orange-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  
                  {/* Category & Tag */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-orange-800 bg-orange-100 px-2.5 py-0.5 rounded-full border border-orange-200">
                        {sch.category.toUpperCase()}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 mt-2 group-hover:text-orange-600 transition-colors">
                        {sch.name}
                      </h4>
                      <p className="text-xs text-orange-800 font-semibold">{sch.nameOdia}</p>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      ₹{sch.budgetCr} Cr
                    </span>
                  </div>

                  {/* Target Group & Description */}
                  <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                    {sch.description}
                  </p>

                  {/* Entitlement Benefit Box */}
                  <div className="mt-4 p-3 bg-slate-50 rounded-2xl text-xs text-slate-800 border border-slate-100 space-y-1">
                    <strong className="text-slate-900 block font-bold">Direct Entitlement:</strong>
                    <p className="text-slate-600 leading-normal">{sch.benefitDetails}</p>
                  </div>

                  {/* Eligibility Summary Bullets */}
                  <div className="mt-3 text-xs space-y-1">
                    <span className="text-[11px] font-bold text-slate-700 block">Eligibility Criteria:</span>
                    <ul className="space-y-1 text-slate-600 list-disc list-inside">
                      {sch.eligibilitySummary.slice(0, 2).map((el, idx) => (
                        <li key={idx} className="line-clamp-1">{el}</li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Card Footer Actions */}
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono text-[11px]">System: {sch.authoritativeSystem}</span>
                  <a
                    href={sch.portalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-orange-600 hover:text-orange-700 font-bold flex items-center gap-1"
                  >
                    <span>Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

      {/* ------------------------------------------------------------------------- */}
      {/* SECTION 5: 📝 GRIEVANCES & ORTPSA 7-DAY RESOLUTION FORUM                  */}
      {/* ------------------------------------------------------------------------- */}
      {isCitizenAuthenticated && citizenActiveTab === 'grievances' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
          
          {/* File New Grievance Form */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <div>
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MessageSquarePlus className="w-5 h-5 text-orange-600" />
                <span>Lodge Cross-Scheme Grievance</span>
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Odisha Right to Public Services Act (ORTPSA) 7-day SLA resolution commitment.
              </p>
            </div>

            <form onSubmit={handleFileGrievance} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Select Scheme</label>
                <select
                  value={grievanceScheme}
                  onChange={(e) => setGrievanceScheme(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-orange-500"
                >
                  <option value="Subhadra Yojana">Subhadra Yojana (₹10,000 DBT)</option>
                  <option value="MAMATA Yojana">MAMATA Yojana (Maternal Health)</option>
                  <option value="Supplementary Nutrition Programme (SNP)">Supplementary Nutrition (Chhatua/Eggs)</option>
                  <option value="Mukhyamantri Sampoorna Pushti Yojana">Sampoorna Pushti Yojana</option>
                  <option value="Mission Shakti Credit Linkage">Mission Shakti SHG Support</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Issue Category</label>
                <select
                  value={grievanceCategory}
                  onChange={(e) => setGrievanceCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-medium focus:outline-none focus:border-orange-500"
                >
                  <option value="Payment Delay / Failed DBT">Payment Delay / Failed DBT</option>
                  <option value="NPCI Seeding Issue">NPCI Seeding / Bank Error</option>
                  <option value="Ration Distribution">Ration / Chhatua Quality Issue</option>
                  <option value="Growth Card Correction">Growth Card Anthropometry Correction</option>
                  <option value="Name Mismatch">Name / Aadhaar Mismatch</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Description of Issue</label>
                <textarea
                  rows={3}
                  value={grievanceDesc}
                  onChange={(e) => setGrievanceDesc(e.target.value)}
                  placeholder="Describe your issue with reference numbers (e.g. Subhadra token or bank branch)..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 font-medium"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Grievance Token</span>
              </button>
            </form>
          </div>

          {/* Track Grievance Status */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900">Track Lodged Grievance Tokens</h4>
              <span className="text-xs bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full border border-slate-200">
                {userGrievances.length} Active Tickets
              </span>
            </div>

            {userGrievances.map((g) => (
              <div key={g.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{g.ticketNo}</span>
                    <span className="text-xs bg-orange-50 text-orange-800 font-bold px-2.5 py-0.5 rounded border border-orange-200">
                      {g.schemeName}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
                    {g.currentStatus.toUpperCase()} (SLA: {g.slaTargetDays} Days)
                  </span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed font-medium">{g.description}</p>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
                  <span>Assigned: <strong className="text-slate-800">{g.assignedOfficer}</strong></span>
                  <span className="font-mono text-[11px] font-semibold">Filed: {g.filedDate}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* 5. TAB 5: FAQs & Rules Section */}
      {citizenActiveTab === 'faqs' && (
        <div className="animate-in fade-in duration-300">
          <ModuleFAQAccordion moduleId="citizen" showModuleSelector={true} />
        </div>
      )}

      {/* Bottom Global FAQ Quick Assistance Section (Shown on all tabs except when already on FAQs tab) */}
      {citizenActiveTab !== 'faqs' && (
        <div className="pt-4">
          <ModuleFAQAccordion
            moduleId="citizen"
            title={
              language === 'or'
                ? 'ନାଗରିକ ସାଧାରଣ ପ୍ରଶ୍ନ ଓ ନିୟମାବଳୀ (Citizen FAQs)'
                : language === 'hi'
                ? 'नागरिक सामान्य प्रश्न एवं दिशानिर्देश (Citizen FAQs)'
                : 'Frequently Asked Questions & Citizen Support'
            }
            subtitle={
              language === 'or'
                ? 'ସୁଭଦ୍ରା ଯୋଜନା, ମମତା, ଡିବିଟି ଓ ଆଧାର ସିଡିଂ ସମ୍ବନ୍ଧୀୟ ପ୍ରଶ୍ନୋତ୍ତର।'
                : language === 'hi'
                ? 'सुभद्रा योजना, ममता, डीबीटी एवं आधार सीडिंग संबंधी प्रश्नोत्तर।'
                : 'Instant guidance on Subhadra Yojana, MAMATA, DBT bank transfers, and 7-day grievance resolution.'
            }
            showModuleSelector={true}
          />
        </div>
      )}

      {/* Embedded Potential Eligibility Screener Modal */}
      {isEligibilityOpen && (
        <EligibilityCheckerModal onClose={() => setIsEligibilityOpen(false)} />
      )}

      </div>{/* end contentRef wrapper */}

    </div>
  );
};
