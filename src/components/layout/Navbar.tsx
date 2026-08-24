import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Sparkles,
  Volume2,
  Globe,
  Wifi,
  WifiOff,
  UserCheck,
  Shield,
  Layers,
  LayoutDashboard,
  Users,
  Smartphone,
  Eye,
  Activity,
  CreditCard,
  BookOpen,
  Network,
  Sun,
  Menu,
  X,
  User,
  FileText,
  MessageSquarePlus,
  ChevronRight,
  PhoneCall,
  ShieldCheck,
  Building,
  HeartHandshake,
  CheckCircle2,
  Lock,
  Calculator,
  Search,
  Languages,
  LogOut,
  LogIn
} from 'lucide-react';
import { Role } from '../../types';
import { OdishaLogo } from '../common/OdishaLogo';
import { GlobalSearchBar } from '../common/GlobalSearchBar';
import { LanguageSelector } from '../common/LanguageSelector';
import { getTranslation } from '../../data/translations';

export const Navbar: React.FC = () => {
  const {
    role,
    setRole,
    language,
    setLanguage,
    portalSection,
    setPortalSection,
    isAdminAuthenticated,
    setIsAdminAuthenticated,
    isCitizenAuthenticated,
    setIsCitizenAuthenticated,
    fontSize,
    setFontSize,
    highContrast,
    setHighContrast,
    activeModule,
    setActiveModule,
    citizenActiveTab,
    setCitizenActiveTab,
    setIsAssistantOpen,
    isOffline,
    setIsOffline,
    currentCitizen,
    addToast
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleRoleChange = (newRole: Role) => {
    setRole(newRole);
    if (newRole === 'citizen') {
      setPortalSection('citizen');
      setActiveModule('citizen');
    } else {
      setPortalSection('admin');
      if (newRole === 'anganwadi_worker') setActiveModule('sathi');
      else if (newRole === 'collector') setActiveModule('drusti');
      else if (newRole === 'supervisor') setActiveModule('prahari');
      else if (newRole === 'state_officer') setActiveModule('nirdhara');
    }

    addToast(`Switched view to ${newRole.replace('_', ' ').toUpperCase()}`, 'info');
  };

  // Main citizen menu items with subtab mapping & multi-lingual labels
  const citizenMenuItems = [
    {
      id: 'profile',
      moduleId: 'citizen',
      tabId: 'profile' as const,
      label:
        language === 'or'
          ? 'ନାଗରିକ ପ୍ରୋଫାଇଲ୍'
          : language === 'hi'
          ? 'नागरिक प्रोफ़ाइल'
          : 'Citizen Profile',
      badge: 'Golden ID',
      icon: User,
      desc: language === 'or' ? 'ଡିଜିଟାଲ୍ ଆଇଡି ଓ ଆଧାର' : language === 'hi' ? 'डिजिटल आईडी एवं आधार' : 'Digital ID & Aadhaar'
    },
    {
      id: 'details',
      moduleId: 'citizen',
      tabId: 'details' as const,
      label:
        language === 'or'
          ? 'ପରିବାର ଓ ପୋଷଣ'
          : language === 'hi'
          ? 'परिवार एवं पोषण'
          : 'Household & Nutrition',
      badge: 'Family',
      icon: Users,
      desc: language === 'or' ? 'ସଦସ୍ୟ ଓ ଶିଶୁ ସ୍ୱାସ୍ଥ୍ୟ' : language === 'hi' ? 'सदस्य एवं बाल स्वास्थ्य' : 'Members & Child Health'
    },
    {
      id: 'dbt',
      moduleId: 'citizen',
      tabId: 'dbt' as const,
      label:
        language === 'or'
          ? 'ଡିବିଟି ପାଉଣା (DBT)'
          : language === 'hi'
          ? 'डीबीटी भुगतान'
          : 'DBT Payments',
      badge: isCitizenAuthenticated ? '₹17,500' : 'DBT',
      icon: CreditCard,
      desc: language === 'or' ? 'ସୁଭଦ୍ରା ଓ ମମତା ଲେଜର' : language === 'hi' ? 'सुभद्रा एवं ममता लेज़र' : 'Subhadra & MAMATA'
    },
    {
      id: 'schemes',
      moduleId: 'citizen',
      tabId: 'schemes' as const,
      label:
        language === 'or'
          ? '୯ଟି ଯୋଜନା'
          : language === 'hi'
          ? '९ कल्याणकारी योजनाएं'
          : 'Schemes Data',
      badge: '9 Schemes',
      icon: BookOpen,
      desc: language === 'or' ? 'କାଟାଲଗ୍ ଓ ଯୋଗ୍ୟତା' : language === 'hi' ? 'कैटलॉग एवं पात्रता' : 'Catalog & Eligibility'
    },
    {
      id: 'grievances',
      moduleId: 'citizen',
      tabId: 'grievances' as const,
      label:
        language === 'or'
          ? 'ଅଭିଯୋଗ (SLA)'
          : language === 'hi'
          ? 'शिकायत एवं निवारण'
          : 'Grievance & SLA',
      badge: '7-Day SLA',
      icon: MessageSquarePlus,
      desc: language === 'or' ? '୭-ଦିନିଆ ସମାଧାନ' : language === 'hi' ? '७-दिवसीय समाधान' : 'Track / Lodge Issue'
    },
    {
      id: 'transparency',
      moduleId: 'transparency',
      tabId: 'profile' as const,
      label:
        language === 'or'
          ? 'ସାର୍ବଜନୀନ ଡ୍ୟାସବୋର୍ଡ'
          : language === 'hi'
          ? 'सार्वजनिक डैशबोर्ड'
          : 'Public Dashboard',
      badge: '30 Dist',
      icon: LayoutDashboard,
      desc: language === 'or' ? 'ରାଜ୍ୟ ସ୍ତରୀୟ ତଥ୍ୟ' : language === 'hi' ? 'राज्य स्तरीय आंकड़े' : 'State Metrics'
    }
  ];

  const adminNavItems = [
    {
      id: 'nirdhara',
      label: language === 'or' ? 'ନିର୍ଦ୍ଧାର (Golden Record)' : language === 'hi' ? 'निर्धार (गोल्डन रिकॉर्ड)' : 'NIRDHARA (Golden Record)',
      icon: Layers,
      badge: 'MDM'
    },
    {
      id: 'sathi',
      label: language === 'or' ? 'ସାଥୀ (Anganwadi App)' : language === 'hi' ? 'साथी (आंगनवाड़ी ऐप)' : 'SATHI (Anganwadi App)',
      icon: Smartphone,
      badge: 'Field'
    },
    {
      id: 'drusti',
      label: language === 'or' ? 'ଦୃଷ୍ଟି (Geospatial GIS)' : language === 'hi' ? 'दृष्टि (भू-स्थानिक जीआईएस)' : 'DRUSTI (Geospatial GIS)',
      icon: Eye,
      badge: '30 Dist'
    },
    {
      id: 'prahari',
      label: language === 'or' ? 'ପ୍ରହରୀ (Predictive AI)' : language === 'hi' ? 'प्रहरी (भविष्यसूचक एआई)' : 'PRAHARI (Predictive AI)',
      icon: Activity,
      badge: 'Sentinel'
    },
    {
      id: 'rakhya',
      label: language === 'or' ? 'ରକ୍ଷା (Child Shield)' : language === 'hi' ? 'रक्षा (बाल संरक्षण)' : 'RAKHYA (Child Shield)',
      icon: Shield,
      badge: 'DPDP'
    },
    {
      id: 'pravaha',
      label: language === 'or' ? 'ପ୍ରବାହ (DBT Ledger)' : language === 'hi' ? 'प्रवाह (डीबीटी लेज़र)' : 'PRAVAHA (DBT Ledger)',
      icon: CreditCard,
      badge: 'PFMS'
    },
    {
      id: 'integrations',
      label: language === 'or' ? '୧୧ଟି ବିଭାଗୀୟ ସଂଯୋଗ' : language === 'hi' ? '११ विभागीय एकीकरण' : '11 Systems Gateway',
      icon: Network,
      badge: 'APIs'
    },
    {
      id: 'transparency',
      label: language === 'or' ? 'ମ୍ୟାଚୁରିଟି ଇଣ୍ଡେକ୍ସ' : language === 'hi' ? 'परिपक्वता सूचकांक' : 'Maturity Index',
      icon: LayoutDashboard,
      badge: 'SROI'
    },
  ];

  const handleCitizenMenuClick = (item: typeof citizenMenuItems[0]) => {
    setActiveModule(item.moduleId);
    if (item.moduleId === 'citizen') {
      if (!isCitizenAuthenticated && ['profile', 'details', 'dbt', 'grievances'].includes(item.tabId)) {
        setIsCitizenAuthenticated(true);
        addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
      }
      setCitizenActiveTab(item.tabId as 'profile' | 'details' | 'dbt' | 'schemes' | 'grievances' | 'faqs');
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        
        {/* ========================================================================= */}
        {/* TOP ACCESSIBILITY & GOVT UTILITY BAR (GIGW Compliant)                    */}
        {/* ========================================================================= */}
        <div className="bg-slate-900 text-slate-300 text-[11px] px-3 sm:px-6 py-1 flex items-center justify-between border-b border-slate-800">
          
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            <span className="font-extrabold text-amber-400 tracking-wider">
              {getTranslation(language, 'govtOfOdisha')}
            </span>
            <span className="hidden md:inline text-slate-500">•</span>
            <span className="hidden md:inline text-slate-300">
              {getTranslation(language, 'wcdDept')}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3">
            
            {/* Font Size Adjuster */}
            <div className="flex items-center gap-1 bg-slate-800 rounded px-1.5 py-0.5 border border-slate-700">
              <span className="text-[10px] text-slate-400 hidden sm:inline mr-0.5">
                {getTranslation(language, 'font')}:
              </span>
              <button
                onClick={() => setFontSize('sm')}
                className={`px-1 py-0.2 rounded text-[10px] font-bold ${
                  fontSize === 'sm' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
                title="Small Font"
              >
                A-
              </button>
              <button
                onClick={() => setFontSize('md')}
                className={`px-1 py-0.2 rounded text-[10px] font-bold ${
                  fontSize === 'md' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
                title="Standard Font"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('lg')}
                className={`px-1 py-0.2 rounded text-[10px] font-bold ${
                  fontSize === 'lg' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
                title="Large Font"
              >
                A+
              </button>
            </div>

            {/* High Contrast Toggle */}
            <button
              onClick={() => {
                setHighContrast(!highContrast);
                addToast(!highContrast ? 'High Contrast Mode Enabled' : 'Standard Contrast Mode Restored', 'info');
              }}
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                highContrast
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
              title="Toggle High Contrast"
            >
              <Sun className="w-3 h-3" />
              <span className="hidden sm:inline">{getTranslation(language, 'contrast')}</span>
            </button>

            {/* Offline Simulation Toggle */}
            <button
              onClick={() => {
                setIsOffline(!isOffline);
                addToast(
                  !isOffline ? 'Offline Mode Active' : 'Online: Synchronized with State Lake',
                  !isOffline ? 'warning' : 'success'
                );
              }}
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                isOffline
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-emerald-400 hover:bg-slate-800'
              }`}
              title="Toggle network state"
            >
              {isOffline ? <WifiOff className="w-3 h-3" /> : <Wifi className="w-3 h-3" />}
              <span className="hidden sm:inline">{isOffline ? getTranslation(language, 'offline') : getTranslation(language, 'online')}</span>
            </button>

            {/* Topbar Language Dropdown */}
            <LanguageSelector variant="compact" />

          </div>

        </div>

        {/* ========================================================================= */}
        {/* MAIN BRAND, SEARCH, LANGUAGE & SECTION SWITCHER NAVBAR                   */}
        {/* ========================================================================= */}
        <div className="px-3 sm:px-6 py-2.5 max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Brand Identity with Odisha Government Logo */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <OdishaLogo size="md" className="w-9 h-9 sm:w-11 sm:h-11" />
            <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-base sm:text-xl md:text-2xl font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                  SUCHETA
                  <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-800 border border-orange-300 px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full">
                    Govt of Odisha
                  </span>
                </h1>
              </div>
              <p className="text-[10px] sm:text-xs font-semibold text-slate-600 line-clamp-1">
                {language === 'or'
                  ? 'ରାଜ୍ୟ ଏକୀକୃତ ଶିଶୁ ଓ ମହିଳା ସଶକ୍ତୀକରଣ ଟ୍ରାକିଂ ଆପ୍ଲିକେସନ'
                  : language === 'hi'
                  ? 'राज्य एकीकृत बाल एवं महिला सशक्तिकरण ट्रैकिंग एप्लिकेशन'
                  : 'State Unified Child & Women Empowerment Tracking Application'}
              </p>
            </div>
          </div>

          {/* Desktop Global Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xs lg:max-w-md xl:max-w-lg mx-2 lg:mx-3">
            <GlobalSearchBar className="w-full" />
          </div>

          {/* Right Action Controls: Language Dropdown, Section Switcher, AI Assistant, Mobile Toggles */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Prominent Navbar Language Selection Dropdown */}
            <LanguageSelector variant="navbar-pill" className="hidden sm:inline-block" />

            {/* Mobile Search Button */}
            <button
              id="mobile-search-toggle-btn"
              onClick={() => setMobileSearchOpen(true)}
              className="md:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
              title="Search Schemes, Departments & FAQs"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4 text-slate-700" />
            </button>

            {/* Citizen vs Admin Section Toggle */}
            <div className="bg-slate-100 p-0.5 sm:p-1 rounded-xl border border-slate-200 flex items-center shadow-xs">
              <button
                id="citizen-section-tab"
                onClick={() => {
                  setPortalSection('citizen');
                  setActiveModule('citizen');
                  setRole('citizen');
                  addToast('Switched to Citizen Access', 'info');
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  portalSection === 'citizen'
                    ? 'bg-white text-orange-700 shadow-xs border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="w-3.5 h-3.5 text-orange-600" />
                <span className="hidden sm:inline">
                  {language === 'or' ? 'ନାଗରିକ' : language === 'hi' ? 'नागरिक' : 'Citizen'}
                </span>
              </button>

              <button
                id="admin-section-tab"
                onClick={() => {
                  setPortalSection('admin');
                  if (activeModule === 'citizen') setActiveModule('nirdhara');
                  if (role === 'citizen') setRole('state_officer');
                  if (!isAdminAuthenticated) addToast('Please log in to access Admin Portal', 'info');
                  else addToast('Admin Command Active', 'info');
                }}
                className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  portalSection === 'admin'
                    ? 'bg-slate-900 text-amber-400 shadow-xs border border-slate-800'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Shield className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">
                  {language === 'or' ? 'ପ୍ରଶାସନ' : language === 'hi' ? 'प्रशासन' : 'Admin'}
                </span>
              </button>
            </div>

            {/* SUCHeTa Sahayak AI Voice Assistant Button */}
            <button
              id="open-sucheta-sahayak-btn"
              onClick={() => setIsAssistantOpen(true)}
              className="relative flex items-center gap-1.5 bg-gradient-to-r from-orange-600 via-amber-600 to-rose-600 hover:from-orange-500 hover:to-rose-500 text-white font-extrabold px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl shadow-xs transition-all text-xs cursor-pointer"
              title="Open Voice AI Assistant"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-200 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="hidden xl:inline font-bold">
                {language === 'or' ? 'ସୁଚେତା AI' : language === 'hi' ? 'सुचेता AI' : 'SUCHeTa AI'}
              </span>
              <Volume2 className="w-3 h-3 text-yellow-200" />
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>

        {/* ========================================================================= */}
        {/* MENU BAR — wrapping pill grid, never overflows                          */}
        {/* ========================================================================= */}
        <nav className="bg-slate-50 border-t border-slate-200 px-3 sm:px-6 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">

            {/* ── CITIZEN NAV ── */}
            {portalSection === 'citizen' ? (
              <div className="flex flex-wrap gap-1.5">
                {citizenMenuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    (item.moduleId === 'citizen' && activeModule === 'citizen' && citizenActiveTab === item.tabId) ||
                    (item.moduleId === 'transparency' && activeModule === 'transparency');

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleCitizenMenuClick(item)}
                      title={item.desc}
                      className={`group relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-orange-600 text-white border-orange-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-orange-300 hover:text-orange-700 hover:bg-orange-50'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-white' : 'text-orange-500'}`} />
                      <span className="whitespace-nowrap">{item.label}</span>
                      {isActive && (
                        <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-white/70 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              /* ── ADMIN NAV ── */
              <div className="flex flex-wrap gap-1.5">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeModule === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveModule(item.id)}
                      title={item.label}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-slate-900 text-amber-400 border-slate-800 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                      <span className="whitespace-nowrap">{item.badge}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Right: beneficiary pill (citizen) or role picker / logout (admin) */}
            {portalSection === 'citizen' ? (
              isCitizenAuthenticated ? (
                <div className="hidden lg:flex items-center gap-1.5 shrink-0 text-xs font-semibold text-slate-600 bg-white px-2.5 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  <span className="whitespace-nowrap">
                    {language === 'or' ? 'ହିତାଧିକାରୀ: ' : language === 'hi' ? 'लाभार्थी: ' : 'Beneficiary: '}
                    <strong className="text-slate-900">{currentCitizen.displayName}</strong>
                  </span>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsCitizenAuthenticated(true);
                    setCitizenActiveTab('profile');
                    addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
                  }}
                  className="hidden lg:flex items-center gap-1.5 shrink-0 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl border border-orange-600 transition-all cursor-pointer shadow-xs"
                  title="Citizen Login"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span className="whitespace-nowrap">Citizen Login</span>
                </button>
              )
            ) : isAdminAuthenticated ? (
              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden lg:flex items-center gap-1.5 bg-slate-800 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs font-bold text-amber-300">
                  <Shield className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="whitespace-nowrap">{role.replace('_', ' ').toUpperCase()}</span>
                </div>
                <button
                  onClick={() => {
                    setIsAdminAuthenticated(false);
                    setPortalSection('citizen');
                    setRole('citizen');
                    setActiveModule('citizen');
                    addToast('Logged out of Admin Portal', 'info');
                  }}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold transition-all cursor-pointer"
                  title="Log out of admin"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Log Out</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 shrink-0 bg-white border border-slate-300 rounded-xl px-2.5 py-1.5 text-xs shadow-xs">
                <UserCheck className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                <select
                  value={role}
                  onChange={(e) => handleRoleChange(e.target.value as Role)}
                  className="bg-transparent text-slate-900 font-bold focus:outline-none cursor-pointer text-xs"
                >
                  <option value="state_officer">State Secretary</option>
                  <option value="collector">District Collector</option>
                  <option value="supervisor">Supervisor / CDPO</option>
                  <option value="anganwadi_worker">Anganwadi Worker</option>
                </select>
              </div>
            )}

          </div>
        </nav>

        {/* ========================================================================= */}
        {/* MOBILE SLIDE-OUT MENU DRAWER                                             */}
        {/* ========================================================================= */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
            <div className="w-5/6 max-w-sm bg-white h-full shadow-2xl flex flex-col justify-between p-5 overflow-y-auto animate-in slide-in-from-right duration-300">
              
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <OdishaLogo size="sm" className="w-8 h-8" />
                    <div>
                      <h3 className="font-extrabold text-sm text-slate-900">SUCHETA ODISHA</h3>
                      <p className="text-[10px] text-slate-500">WCD Citizen & Officer Portal</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Mobile Language Selector */}
                <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 shadow-xs">
                  <LanguageSelector variant="mobile" onLanguageChange={() => setMobileMenuOpen(false)} />
                </div>

                {/* Beneficiary Quick Card — login prompt when guest */}
                {isCitizenAuthenticated ? (
                  <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-3 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-600 text-white font-bold flex items-center justify-center text-sm shadow-xs">
                      {currentCitizen.displayName.charAt(0)}
                    </div>
                    <div className="truncate">
                      <h4 className="text-xs font-bold text-slate-900 truncate">{currentCitizen.displayName}</h4>
                      <p className="text-[10px] text-slate-600 truncate">{currentCitizen.village}, {currentCitizen.district}</p>
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded-full inline-block mt-0.5">
                        {getTranslation(language, 'verifiedGoldenId')}
                      </span>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setIsCitizenAuthenticated(true);
                      setCitizenActiveTab('profile');
                      setMobileMenuOpen(false);
                      addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
                    }}
                    className="w-full bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-2xl p-3 flex items-center gap-3 border border-orange-500 shadow-xs cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <LogIn className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <h4 className="text-xs font-extrabold">{language === 'or' ? 'ନାଗରିକ ଲଗ୍ ଇନ୍' : language === 'hi' ? 'नागरिक लॉगिन' : 'Citizen Login'}</h4>
                      <p className="text-[10px] text-orange-100">
                        {language === 'or' ? 'ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ ସେବା ଦେଖିବାକୁ ଲଗ୍ ଇନ୍ କରନ୍ତୁ' : language === 'hi' ? 'अपनी व्यक्तिगत सेवाएँ देखने के लिए लॉगिन करें' : 'Log in to view your personal services'}
                      </p>
                    </div>
                  </button>
                )}

                {/* Mobile Drawer Search Bar */}
                <div className="pt-1">
                  <GlobalSearchBar isMobileModal={true} onCloseMobileModal={() => setMobileMenuOpen(false)} />
                </div>

                {/* Menu List */}
                <div className="space-y-1">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-2 py-1">
                    {portalSection === 'citizen' ? 'Citizen Menu Sections' : 'Admin & Officer Modules'}
                  </div>

                  {portalSection === 'citizen' ? (
                    citizenMenuItems.map((item) => {
                      const Icon = item.icon;
                      const isActive =
                        (item.moduleId === 'citizen' && activeModule === 'citizen' && citizenActiveTab === item.tabId) ||
                        (item.moduleId === 'transparency' && activeModule === 'transparency');

                      return (
                        <button
                          key={item.id}
                          onClick={() => handleCitizenMenuClick(item)}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-orange-600 text-white font-bold shadow-xs'
                              : 'text-slate-700 hover:bg-slate-100 font-semibold'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-orange-600'}`} />
                            <div>
                              <div className="text-xs">{item.label}</div>
                              <div className={`text-[10px] ${isActive ? 'text-orange-100' : 'text-slate-500'}`}>
                                {item.desc}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                              isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {item.badge}
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    adminNavItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeModule === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveModule(item.id);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                            isActive
                              ? 'bg-slate-900 text-amber-400 font-bold shadow-xs'
                              : 'text-slate-700 hover:bg-slate-100 font-semibold'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-600'}`} />
                            <span className="text-xs">{item.label}</span>
                          </div>
                          <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono">
                            {item.badge}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Emergency Helplines in Drawer */}
                <div className="pt-3 border-t border-slate-200 space-y-2">
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-2">
                    {getTranslation(language, 'helplineTitle')}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                    <a href="tel:181" className="p-2 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 font-bold block">
                      181<br/><span className="text-[8px] font-normal">Women</span>
                    </a>
                    <a href="tel:1098" className="p-2 bg-sky-50 border border-sky-200 rounded-xl text-sky-900 font-bold block">
                      1098<br/><span className="text-[8px] font-normal">Child</span>
                    </a>
                    <a href="tel:155335" className="p-2 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-bold block">
                      155335<br/><span className="text-[8px] font-normal">Subhadra</span>
                    </a>
                  </div>
                </div>

              </div>

              {/* Bottom Drawer Button */}
              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={() => {
                    setIsAssistantOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-extrabold text-xs rounded-xl shadow-md cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-yellow-200" />
                  <span>
                    {language === 'or' ? 'ସୁଚେତା AI କଥା ହୁଅନ୍ତୁ' : language === 'hi' ? 'सुचेता AI से बात करें' : 'Ask SUCHeTa AI Voice'}
                  </span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Mobile Search Modal Overlay */}
        {mobileSearchOpen && (
          <div className="md:hidden fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex flex-col p-4 animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-3 text-white">
              <span className="text-xs font-bold flex items-center gap-1.5 text-orange-400">
                <Search className="w-4 h-4" />
                <span>{getTranslation(language, 'quickSearch')}</span>
              </span>
              <button
                onClick={() => setMobileSearchOpen(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="w-full">
              <GlobalSearchBar
                isMobileModal={true}
                onCloseMobileModal={() => setMobileSearchOpen(false)}
              />
            </div>
          </div>
        )}

      </header>

      {/* Mobile Sticky Bottom Navigation Bar (Ultra Ergonomic 1-Thumb Touch) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 shadow-2xl flex items-center justify-around">
        
        {/* 1. Profile */}
        <button
          onClick={() => {
            setActiveModule('citizen');
            if (!isCitizenAuthenticated) {
              setIsCitizenAuthenticated(true);
              addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
            }
            setCitizenActiveTab('profile');
          }}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all cursor-pointer ${
            activeModule === 'citizen' && citizenActiveTab === 'profile'
              ? 'text-orange-600 font-extrabold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">
            {language === 'or' ? 'ପ୍ରୋଫାଇଲ' : language === 'hi' ? 'प्रोफ़ाइल' : 'Profile'}
          </span>
        </button>

        {/* 2. Details */}
        <button
          onClick={() => {
            setActiveModule('citizen');
            if (!isCitizenAuthenticated) {
              setIsCitizenAuthenticated(true);
              addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
            }
            setCitizenActiveTab('details');
          }}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all cursor-pointer ${
            activeModule === 'citizen' && citizenActiveTab === 'details'
              ? 'text-orange-600 font-extrabold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">
            {language === 'or' ? 'ବିବରଣୀ' : language === 'hi' ? 'विवरण' : 'Details'}
          </span>
        </button>

        {/* 3. DBT */}
        <button
          onClick={() => {
            setActiveModule('citizen');
            if (!isCitizenAuthenticated) {
              setIsCitizenAuthenticated(true);
              addToast(`Citizen login successful. Welcome, ${currentCitizen.displayName}!`, 'success');
            }
            setCitizenActiveTab('dbt');
          }}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all cursor-pointer ${
            activeModule === 'citizen' && citizenActiveTab === 'dbt'
              ? 'text-orange-600 font-extrabold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="relative">
            <CreditCard className="w-5 h-5" />
            <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-emerald-500"></span>
          </div>
          <span className="text-[10px] mt-0.5 font-medium">
            {language === 'or' ? 'ଡିବିଟି' : language === 'hi' ? 'डीबीटी' : 'DBT'}
          </span>
        </button>

        {/* 4. Schemes */}
        <button
          onClick={() => {
            setActiveModule('citizen');
            setCitizenActiveTab('schemes');
          }}
          className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all cursor-pointer ${
            activeModule === 'citizen' && citizenActiveTab === 'schemes'
              ? 'text-orange-600 font-extrabold scale-105'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">
            {language === 'or' ? 'ଯୋଜନା' : language === 'hi' ? 'योजनाएं' : 'Schemes'}
          </span>
        </button>

        {/* 5. Voice AI */}
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="flex flex-col items-center justify-center p-1.5 rounded-xl text-orange-600 font-bold transition-all cursor-pointer"
        >
          <div className="p-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-sm animate-pulse">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="text-[10px] mt-0.5 font-extrabold text-orange-700">
            {language === 'or' ? 'AI ସହାୟକ' : language === 'hi' ? 'AI सहायक' : 'AI Voice'}
          </span>
        </button>

      </div>
    </>
  );
};
