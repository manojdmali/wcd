import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  X,
  BookOpen,
  Building,
  HelpCircle,
  PhoneCall,
  ArrowRight,
  Sparkles,
  ChevronRight,
  CreditCard,
  Layers,
  Copy,
  Check
} from 'lucide-react';
import { ODISHA_SCHEMES } from '../../data/mockData';
import { OFFICIAL_FAQS, OFFICIAL_DEPARTMENTS, EMERGENCY_HELPLINES, SearchFAQ } from '../../data/searchKnowledge';
import { getTranslation } from '../../data/translations';

interface GlobalSearchBarProps {
  className?: string;
  isMobileModal?: boolean;
  onCloseMobileModal?: () => void;
}

export const GlobalSearchBar: React.FC<GlobalSearchBarProps> = ({
  className = '',
  isMobileModal = false,
  onCloseMobileModal
}) => {
  const {
    language,
    setActiveModule,
    setPortalSection,
    setCitizenActiveTab,
    setRole,
    setIsAssistantOpen,
    addToast
  } = useApp();

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'schemes' | 'departments' | 'faqs' | 'helplines'>('all');
  const [selectedFaq, setSelectedFaq] = useState<SearchFAQ | null>(null);
  const [copiedFaqId, setCopiedFaqId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Global keyboard shortcut (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
        setSelectedFaq(null);
        if (onCloseMobileModal) onCloseMobileModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCloseMobileModal]);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        if (!isMobileModal) {
          setIsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileModal]);

  // Real-time multi-index filtering
  const searchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return {
        schemes: [],
        departments: [],
        faqs: [],
        helplines: [],
        total: 0
      };
    }

    // 1. Schemes Match
    const matchedSchemes = ODISHA_SCHEMES.filter(sch => {
      return (
        sch.name.toLowerCase().includes(trimmed) ||
        (sch.nameOdia && sch.nameOdia.toLowerCase().includes(trimmed)) ||
        (sch.nameHindi && sch.nameHindi.toLowerCase().includes(trimmed)) ||
        sch.shortName.toLowerCase().includes(trimmed) ||
        sch.description.toLowerCase().includes(trimmed) ||
        sch.benefitDetails.toLowerCase().includes(trimmed) ||
        sch.targetGroup.toLowerCase().includes(trimmed) ||
        sch.category.toLowerCase().includes(trimmed)
      );
    });

    // 2. Departments / Modules Match
    const matchedDepartments = OFFICIAL_DEPARTMENTS.filter(dept => {
      return (
        dept.name.toLowerCase().includes(trimmed) ||
        (dept.nameOdia && dept.nameOdia.toLowerCase().includes(trimmed)) ||
        (dept.nameHindi && dept.nameHindi.toLowerCase().includes(trimmed)) ||
        dept.code.toLowerCase().includes(trimmed) ||
        dept.description.toLowerCase().includes(trimmed) ||
        dept.keywords.some(k => k.toLowerCase().includes(trimmed)) ||
        dept.keyResponsibilities.some(r => r.toLowerCase().includes(trimmed))
      );
    });

    // 3. FAQs Match
    const matchedFaqs = OFFICIAL_FAQS.filter(faq => {
      return (
        faq.question.toLowerCase().includes(trimmed) ||
        faq.questionOdia.toLowerCase().includes(trimmed) ||
        (faq.questionHindi && faq.questionHindi.toLowerCase().includes(trimmed)) ||
        faq.answer.toLowerCase().includes(trimmed) ||
        faq.categoryLabel.toLowerCase().includes(trimmed) ||
        faq.keywords.some(k => k.toLowerCase().includes(trimmed))
      );
    });

    // 4. Helplines Match
    const matchedHelplines = EMERGENCY_HELPLINES.filter(h => {
      return (
        h.number.includes(trimmed) ||
        h.name.toLowerCase().includes(trimmed) ||
        h.desc.toLowerCase().includes(trimmed)
      );
    });

    const total = matchedSchemes.length + matchedDepartments.length + matchedFaqs.length + matchedHelplines.length;

    return {
      schemes: matchedSchemes,
      departments: matchedDepartments,
      faqs: matchedFaqs,
      helplines: matchedHelplines,
      total
    };
  }, [query]);

  // Handlers for selection
  const handleSelectScheme = (schemeId: string) => {
    setPortalSection('citizen');
    setActiveModule('citizen');
    setCitizenActiveTab('schemes');
    setIsOpen(false);
    if (onCloseMobileModal) onCloseMobileModal();
    addToast(
      language === 'or'
        ? 'କଲ୍ୟାଣକାରୀ ଯୋଜନା ବିବରଣୀ ପୃଷ୍ଠା ଖୋଲାଗଲା'
        : language === 'hi'
        ? 'कल्याणकारी योजना विवरण पृष्ठ खोला गया'
        : 'Navigated to scheme details in Schemes Catalog',
      'info'
    );
  };

  const handleSelectDepartment = (dept: typeof OFFICIAL_DEPARTMENTS[0]) => {
    if (dept.portalSection === 'admin') {
      setPortalSection('admin');
      setActiveModule(dept.moduleId);
      setRole('state_officer');
    } else {
      setPortalSection('citizen');
      setActiveModule(dept.moduleId);
    }
    setIsOpen(false);
    if (onCloseMobileModal) onCloseMobileModal();
    addToast(`Opened ${dept.code} — ${dept.name}`, 'info');
  };

  const handleCopyFaq = (faq: SearchFAQ) => {
    const qText = language === 'or' ? faq.questionOdia : language === 'hi' && faq.questionHindi ? faq.questionHindi : faq.question;
    const aText = language === 'or' ? faq.answerOdia : language === 'hi' && faq.answerHindi ? faq.answerHindi : faq.answer;
    const textToCopy = `Q: ${qText}\n\nA: ${aText}\n\nHelpline: ${faq.helpline || '181 (WCD Helpline)'}`;
    navigator.clipboard?.writeText(textToCopy);
    setCopiedFaqId(faq.id);
    addToast(getTranslation(language, 'copied'), 'success');
    setTimeout(() => setCopiedFaqId(null), 2500);
  };

  const handlePopularSearchClick = (term: string) => {
    setQuery(term);
    inputRef.current?.focus();
  };

  const popularSearches = useMemo(() => {
    if (language === 'or') {
      return [
        { label: 'ସୁଭଦ୍ରା ₹୧୦,୦୦୦', term: 'Subhadra' },
        { label: 'NPCI ବ୍ୟାଙ୍କ ସିଡିଂ', term: 'NPCI' },
        { label: 'ପୁଷ୍ଟିକର ଛତୁଆ (THR)', term: 'Chhatua' },
        { label: 'ମମତା ₹୫,୦୦୦', term: 'MAMATA' },
        { label: '୭-ଦିନିଆ ଅଭିଯୋଗ SLA', term: 'Grievance' },
        { label: 'ସାଥୀ ଅଙ୍ଗନୱାଡି ଆପ୍', term: 'SATHI' },
        { label: '୧୮୧ ମହିଳା ହେଲ୍ପଲାଇନ', term: '181' }
      ];
    } else if (language === 'hi') {
      return [
        { label: 'सुभद्रा ₹१०,०००', term: 'Subhadra' },
        { label: 'एनपीसीआई बैंक सीडिंग', term: 'NPCI' },
        { label: 'पोषक छतुआ (THR)', term: 'Chhatua' },
        { label: 'ममता ₹५,०००', term: 'MAMATA' },
        { label: '७-दिवसीय शिकायत SLA', term: 'Grievance' },
        { label: 'साथी आंगनवाड़ी ऐप', term: 'SATHI' },
        { label: '१८१ महिला हेल्पलाइन', term: '181' }
      ];
    }
    return [
      { label: 'Subhadra ₹10,000', term: 'Subhadra' },
      { label: 'NPCI Bank Seeding', term: 'NPCI' },
      { label: 'Take Home Ration (Chhatua)', term: 'Chhatua' },
      { label: 'MAMATA ₹5,000', term: 'MAMATA' },
      { label: '7-Day SLA Grievance', term: 'Grievance' },
      { label: 'SATHI Anganwadi App', term: 'SATHI' },
      { label: '181 Women Helpline', term: '181' }
    ];
  }, [language]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      
      {/* Search Input Bar */}
      <div className="relative flex items-center w-full">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
          <Search className="w-4 h-4 text-slate-500" />
        </div>

        <input
          ref={inputRef}
          type="text"
          id="global-navbar-search-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={getTranslation(language, 'searchPlaceholder')}
          className="w-full pl-10 pr-20 py-2 sm:py-2.5 bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 font-medium rounded-xl border border-slate-300/80 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:outline-none transition-all shadow-inner"
        />

        {/* Right Input Badges / Clear Button */}
        <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
          {query ? (
            <button
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono font-bold text-slate-600 bg-white border border-slate-300 rounded shadow-2xs">
              <span className="text-[11px]">⌘</span>K
            </kbd>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* AUTOCOMPLETE / RESULTS DROPDOWN                                           */}
      {/* ========================================================================= */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200/90 z-50 overflow-hidden flex flex-col max-h-[80vh] sm:max-h-[540px] animate-in fade-in zoom-in-95 duration-150">
          
          {/* Top Filter Category Navigation Bar */}
          <div className="p-2.5 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <span>{language === 'or' ? 'ସମସ୍ତ ଫଳାଫଳ' : language === 'hi' ? 'सभी परिणाम' : 'All Results'}</span>
              {query && (
                <span className="text-[10px] bg-slate-700 text-slate-200 px-1.5 py-0.2 rounded font-mono">
                  {searchResults.total}
                </span>
              )}
            </button>

            <button
              onClick={() => setSelectedCategory('schemes')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === 'schemes'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{language === 'or' ? 'ଯୋଜନା' : language === 'hi' ? 'योजनाएं' : 'Schemes'}</span>
              {query && searchResults.schemes.length > 0 && (
                <span className="text-[10px] bg-orange-700 text-orange-100 px-1.5 py-0.2 rounded font-mono">
                  {searchResults.schemes.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setSelectedCategory('departments')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === 'departments'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>{language === 'or' ? 'ବିଭାଗ' : language === 'hi' ? 'विभाग' : 'Departments'}</span>
              {query && searchResults.departments.length > 0 && (
                <span className="text-[10px] bg-blue-700 text-blue-100 px-1.5 py-0.2 rounded font-mono">
                  {searchResults.departments.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setSelectedCategory('faqs')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === 'faqs'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{language === 'or' ? 'ପ୍ରଶ୍ନୋତ୍ତର (FAQs)' : language === 'hi' ? 'प्रश्नोत्तरी (FAQs)' : 'FAQs'}</span>
              {query && searchResults.faqs.length > 0 && (
                <span className="text-[10px] bg-emerald-700 text-emerald-100 px-1.5 py-0.2 rounded font-mono">
                  {searchResults.faqs.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setSelectedCategory('helplines')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                selectedCategory === 'helplines'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{language === 'or' ? 'ହେଲ୍ପଲାଇନ' : language === 'hi' ? 'हेल्पलाइन' : 'Helplines'}</span>
              {query && searchResults.helplines.length > 0 && (
                <span className="text-[10px] bg-rose-700 text-rose-100 px-1.5 py-0.2 rounded font-mono">
                  {searchResults.helplines.length}
                </span>
              )}
            </button>
          </div>

          {/* Results Scroll Area */}
          <div className="p-3 sm:p-4 overflow-y-auto divide-y divide-slate-100 space-y-4">
            
            {/* 1. EMPTY QUERY: SHOW POPULAR SEARCHES & QUICK LINKS */}
            {!query.trim() && (
              <div className="space-y-4 py-2">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2">
                    {getTranslation(language, 'popularSearches')}
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    {popularSearches.map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handlePopularSearchClick(item.term)}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300 border border-slate-200 text-xs font-semibold text-slate-700 transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        <Search className="w-3 h-3 text-slate-400" />
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Direct Helplines Strip */}
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block mb-2">
                    {getTranslation(language, 'helplineTitle')}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                    {EMERGENCY_HELPLINES.slice(0, 3).map((h, i) => (
                      <a
                        key={i}
                        href={`tel:${h.number}`}
                        className="p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center gap-2.5 transition-colors"
                      >
                        <div className="p-1.5 rounded-lg bg-orange-100 text-orange-700 font-bold">
                          <PhoneCall className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <span className="font-extrabold text-slate-900 block">{h.number}</span>
                          <span className="text-[10px] text-slate-500 block">{h.name}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 2. NO RESULTS FOUND */}
            {query.trim() && searchResults.total === 0 && (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center mx-auto">
                  <Search className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    No results found for &ldquo;{query}&rdquo;
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                    Try searching for &ldquo;Subhadra&rdquo;, &ldquo;MAMATA&rdquo;, &ldquo;Chhatua&rdquo;, &ldquo;NPCI&rdquo;, or &ldquo;Anganwadi&rdquo;.
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setIsAssistantOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-xl text-xs shadow-sm hover:from-orange-500 hover:to-amber-500 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-yellow-200" />
                    <span>{getTranslation(language, 'askSucheta')}</span>
                  </button>
                </div>
              </div>
            )}

            {/* 3. SCHEMES RESULTS */}
            {(selectedCategory === 'all' || selectedCategory === 'schemes') && searchResults.schemes.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-orange-700 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{language === 'or' ? 'କଲ୍ୟାଣକାରୀ ଯୋଜନା' : language === 'hi' ? 'कल्याणकारी योजनाएं' : 'Welfare Schemes'} ({searchResults.schemes.length})</span>
                  </span>
                </div>

                <div className="space-y-2">
                  {searchResults.schemes.map((sch) => {
                    const displayName = language === 'or' && sch.nameOdia ? sch.nameOdia : language === 'hi' && sch.nameHindi ? sch.nameHindi : sch.name;
                    return (
                      <div
                        key={sch.id}
                        onClick={() => handleSelectScheme(sch.id)}
                        className="p-3 rounded-2xl bg-slate-50/80 hover:bg-orange-50/60 border border-slate-200 hover:border-orange-300 transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-xl bg-orange-100 text-orange-700 font-bold shrink-0 mt-0.5 sm:mt-0">
                            <CreditCard className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h5 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-orange-700 transition-colors">
                                {displayName}
                              </h5>
                              <span className="text-[10px] font-bold bg-orange-100 text-orange-800 px-2 py-0.2 rounded-full border border-orange-200 uppercase">
                                {sch.category}
                              </span>
                              <span className="text-[10px] font-mono text-slate-500">₹{sch.budgetCr} Cr</span>
                            </div>
                            <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                              {sch.benefitDetails}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-0.5">
                              Target: {sch.targetGroup}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-xs font-bold text-orange-600 group-hover:text-orange-700 shrink-0 self-end sm:self-center">
                          <span>{getTranslation(language, 'viewDetails')}</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 4. DEPARTMENTS & MODULES RESULTS */}
            {(selectedCategory === 'all' || selectedCategory === 'departments') && searchResults.departments.length > 0 && (
              <div className="space-y-2 pt-3">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5" />
                    <span>{language === 'or' ? 'ବିଭାଗ ଓ ମଡ୍ୟୁଲ' : language === 'hi' ? 'विभाग एवं मॉड्यूल' : 'Departments & Modules'} ({searchResults.departments.length})</span>
                  </span>
                </div>

                <div className="space-y-2">
                  {searchResults.departments.map((dept) => {
                    const deptTitle = language === 'or' && dept.nameOdia ? dept.nameOdia : language === 'hi' && dept.nameHindi ? dept.nameHindi : dept.name;
                    return (
                      <div
                        key={dept.id}
                        onClick={() => handleSelectDepartment(dept)}
                        className="p-3 rounded-2xl bg-slate-50/80 hover:bg-blue-50/60 border border-slate-200 hover:border-blue-300 transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-xl bg-blue-100 text-blue-700 font-bold shrink-0 mt-0.5 sm:mt-0">
                            <Layers className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h5 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                                {deptTitle}
                              </h5>
                              <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.2 rounded-full border border-blue-200">
                                {dept.code}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">
                              {dept.description}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-0.5">
                              Nodal: {dept.nodalOfficer}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-xs font-bold text-blue-600 group-hover:text-blue-700 shrink-0 self-end sm:self-center">
                          <span>Open</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. FAQS & KNOWLEDGE RESULTS */}
            {(selectedCategory === 'all' || selectedCategory === 'faqs') && searchResults.faqs.length > 0 && (
              <div className="space-y-2 pt-3">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{language === 'or' ? 'ପ୍ରଶ୍ନୋତ୍ତର ଓ ସହାୟିକା' : language === 'hi' ? 'प्रश्नोत्तरी एवं दिशानिर्देश' : 'Frequently Asked Questions & Guides'} ({searchResults.faqs.length})</span>
                  </span>
                </div>

                <div className="space-y-2">
                  {searchResults.faqs.map((faq) => {
                    const qText = language === 'or' ? faq.questionOdia : language === 'hi' && faq.questionHindi ? faq.questionHindi : faq.question;
                    const aText = language === 'or' ? faq.answerOdia : language === 'hi' && faq.answerHindi ? faq.answerHindi : faq.answer;
                    return (
                      <div
                        key={faq.id}
                        className="p-3.5 rounded-2xl bg-slate-50/80 hover:bg-emerald-50/60 border border-slate-200 hover:border-emerald-300 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2.5">
                            <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <div>
                              <h5 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                                {qText}
                              </h5>
                              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.2 rounded-full inline-block mt-1">
                                {faq.categoryLabel}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleCopyFaq(faq)}
                            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer shrink-0"
                            title="Copy Answer"
                          >
                            {copiedFaqId === faq.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>

                        {/* Answer Snippet */}
                        <p className="text-xs text-slate-600 mt-2.5 pl-6 leading-relaxed">
                          {aText}
                        </p>

                        {/* Helpline / Action Footer */}
                        <div className="mt-3 pl-6 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                          {faq.helpline && (
                            <span className="flex items-center gap-1 font-semibold text-slate-700">
                              <PhoneCall className="w-3 h-3 text-orange-600" />
                              <span>Helpline: {faq.helpline}</span>
                            </span>
                          )}
                          <button
                            onClick={() => setSelectedFaq(faq)}
                            className="text-emerald-700 hover:text-emerald-800 font-bold ml-auto cursor-pointer flex items-center gap-1"
                          >
                            <span>{getTranslation(language, 'viewDetails')}</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 6. HELPLINES RESULTS */}
            {(selectedCategory === 'all' || selectedCategory === 'helplines') && searchResults.helplines.length > 0 && (
              <div className="space-y-2 pt-3">
                <div className="flex items-center justify-between pb-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>{getTranslation(language, 'helplineTitle')} ({searchResults.helplines.length})</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.helplines.map((h, idx) => (
                    <a
                      key={idx}
                      href={`tel:${h.number}`}
                      className="p-3 rounded-2xl bg-rose-50/50 hover:bg-rose-50 border border-rose-200 flex items-center justify-between gap-3 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-rose-100 text-rose-800 font-black text-sm font-mono shrink-0">
                          {h.number}
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-slate-900 group-hover:text-rose-700">
                            {h.name}
                          </h6>
                          <p className="text-[10px] text-slate-500 line-clamp-1">{h.desc}</p>
                        </div>
                      </div>
                      <div className="p-1.5 rounded-lg bg-white text-rose-600 shadow-2xs border border-rose-200 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                        <PhoneCall className="w-3.5 h-3.5" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Bottom Footer Info */}
          <div className="p-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 px-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Sucheta Knowledge Lake</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline">Press <kbd className="font-mono bg-white px-1 py-0.5 rounded border border-slate-300 text-[10px]">Esc</kbd></span>
              <button
                onClick={() => setIsOpen(false)}
                className="font-bold text-slate-700 hover:text-slate-900 cursor-pointer"
              >
                {getTranslation(language, 'close')}
              </button>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* DETAILED FAQ POPUP MODAL                                                  */}
      {/* ========================================================================= */}
      {selectedFaq && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 space-y-5 animate-in zoom-in-95 duration-200">
            
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                    {selectedFaq.categoryLabel}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                    {language === 'or'
                      ? selectedFaq.questionOdia
                      : language === 'hi' && selectedFaq.questionHindi
                      ? selectedFaq.questionHindi
                      : selectedFaq.question}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setSelectedFaq(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Answer Content */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3">
              <p>
                {language === 'or'
                  ? selectedFaq.answerOdia
                  : language === 'hi' && selectedFaq.answerHindi
                  ? selectedFaq.answerHindi
                  : selectedFaq.answer}
              </p>
              
              {/* English translation secondary if Odia/Hindi active */}
              {language !== 'en' && (
                <div className="pt-3 border-t border-slate-200 text-xs text-slate-500">
                  <strong>In English:</strong> {selectedFaq.answer}
                </div>
              )}
            </div>

            {/* Helpline & Action */}
            <div className="flex items-center justify-between gap-3 pt-2 text-xs">
              {selectedFaq.helpline ? (
                <a
                  href="tel:181"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-50 text-orange-800 font-bold border border-orange-200"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-orange-600" />
                  <span>Call: {selectedFaq.helpline}</span>
                </a>
              ) : <div></div>}

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyFaq(selectedFaq)}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Answer</span>
                </button>
                <button
                  onClick={() => setSelectedFaq(null)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition-all cursor-pointer"
                >
                  {getTranslation(language, 'close')}
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
