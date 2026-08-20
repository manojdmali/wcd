import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ChevronDown,
  ChevronUp,
  Search,
  HelpCircle,
  Sparkles,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  ExternalLink,
  PhoneCall,
  ShieldCheck,
  BookOpen,
  Filter,
  Layers,
  Smartphone,
  Eye,
  Activity,
  Shield,
  CreditCard,
  Network,
  LayoutDashboard,
  Users,
  X,
  Plus,
  Minus
} from 'lucide-react';
import { MODULE_FAQS_DATA, ModuleFAQItem, getFaqsForModule } from '../../data/moduleFaqs';
import { getTranslation } from '../../data/translations';

interface ModuleFAQAccordionProps {
  moduleId?:
    | 'citizen'
    | 'nirdhara'
    | 'sathi'
    | 'drusti'
    | 'prahari'
    | 'rakhya'
    | 'pravaha'
    | 'schemes'
    | 'integrations'
    | 'transparency'
    | 'all';
  title?: string;
  subtitle?: string;
  showModuleSelector?: boolean;
  className?: string;
}

export const ModuleFAQAccordion: React.FC<ModuleFAQAccordionProps> = ({
  moduleId = 'citizen',
  title,
  subtitle,
  showModuleSelector = true,
  className = ''
}) => {
  const { language, setIsAssistantOpen, addToast, setActiveModule, setCitizenActiveTab } = useApp();

  const [selectedModule, setSelectedModule] = useState<string>(moduleId);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [helpfulFeedback, setHelpfulFeedback] = useState<Record<string, 'yes' | 'no'>>({});

  // Module configuration with localized titles & icons
  const moduleConfig: Record<string, { name: string; nameOdia: string; nameHindi: string; icon: any; color: string }> = {
    all: {
      name: 'All Modules Knowledge Base',
      nameOdia: 'ସମସ୍ତ ବିଭାଗୀୟ ପ୍ରଶ୍ନୋତ୍ତର',
      nameHindi: 'सभी मॉड्यूल प्रश्नोत्तरी',
      icon: BookOpen,
      color: 'text-orange-600 bg-orange-50 border-orange-200'
    },
    citizen: {
      name: 'Citizen Portal & Entitlements',
      nameOdia: 'ନାଗରିକ ପୋର୍ଟାଲ ଓ ଯୋଜନା ସୁବିଧା',
      nameHindi: 'नागरिक पोर्टल एवं अधिकार',
      icon: Users,
      color: 'text-orange-700 bg-orange-50 border-orange-200'
    },
    nirdhara: {
      name: 'NIRDHARA (Golden Record MDM)',
      nameOdia: 'ନିର୍ଦ୍ଧାରା (ଗୋଲ୍ଡେନ୍ ରେକର୍ଡ)',
      nameHindi: 'निर्धार (गोल्डन रिकॉर्ड)',
      icon: Layers,
      color: 'text-blue-700 bg-blue-50 border-blue-200'
    },
    sathi: {
      name: 'SATHI (Anganwadi Field App)',
      nameOdia: 'ସାଥୀ (ଅଙ୍ଗନୱାଡି କର୍ମୀ ଆପ୍)',
      nameHindi: 'साथी (आंगनवाड़ी फील्ड ऐप)',
      icon: Smartphone,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200'
    },
    drusti: {
      name: 'DRUSTI (Geospatial GIS)',
      nameOdia: 'ଦୃଷ୍ଟି (ଭୂ-ସ୍ଥାନିକ ମ୍ୟାପିଂ)',
      nameHindi: 'दृष्टि (भू-स्थानिक जीआईएस)',
      icon: Eye,
      color: 'text-indigo-700 bg-indigo-50 border-indigo-200'
    },
    prahari: {
      name: 'PRAHARI (Predictive AI)',
      nameOdia: 'ପ୍ରହରୀ (ପୂର୍ବାନୁମାନ AI)',
      nameHindi: 'प्रहरी (भविष्यसूचक एआई)',
      icon: Activity,
      color: 'text-purple-700 bg-purple-50 border-purple-200'
    },
    rakhya: {
      name: 'RAKHYA (Child Shield & DPDP)',
      nameOdia: 'ରକ୍ଷା (ଶିଶୁ ସୁରକ୍ଷା ଓ DPDP)',
      nameHindi: 'रक्षा (बाल संरक्षण एवं डीपीडीपी)',
      icon: Shield,
      color: 'text-rose-700 bg-rose-50 border-rose-200'
    },
    pravaha: {
      name: 'PRAVAHA (DBT & PFMS Ledger)',
      nameOdia: 'ପ୍ରବାହ (ଡିବିଟି ଓ ଟ୍ରେଜେରୀ)',
      nameHindi: 'प्रवाह (डीबीटी एवं ट्रेजरी लेज़र)',
      icon: CreditCard,
      color: 'text-teal-700 bg-teal-50 border-teal-200'
    },
    schemes: {
      name: '9 Welfare Schemes Data',
      nameOdia: '୯ଟି କଲ୍ୟାଣକାରୀ ଯୋଜନା',
      nameHindi: '९ कल्याणकारी योजनाएं',
      icon: BookOpen,
      color: 'text-amber-700 bg-amber-50 border-amber-200'
    },
    integrations: {
      name: '11 Systems API Gateway',
      nameOdia: '୧୧ଟି ବିଭାଗୀୟ ଏକୀକରଣ',
      nameHindi: '११ विभागीय एकीकरण',
      icon: Network,
      color: 'text-cyan-700 bg-cyan-50 border-cyan-200'
    },
    transparency: {
      name: 'Public Dashboard & SROI',
      nameOdia: 'ସାର୍ବଜନୀନ ଡ୍ୟାସବୋର୍ଡ ଓ ପ୍ରଭାବ',
      nameHindi: 'सार्वजनिक डैशबोर्ड एवं प्रभाव',
      icon: LayoutDashboard,
      color: 'text-slate-800 bg-slate-100 border-slate-300'
    }
  };

  // Filter FAQs based on selectedModule, searchQuery, category
  const filteredFaqs = useMemo(() => {
    return MODULE_FAQS_DATA.filter((faq) => {
      // 1. Module filter
      if (selectedModule !== 'all' && faq.moduleId !== selectedModule) {
        return false;
      }

      // 2. Category filter
      if (selectedCategory !== 'all' && faq.category !== selectedCategory) {
        return false;
      }

      // 3. Search query filter (search in questions, answers, tags, and keywords in all languages)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchQuestion =
          faq.question.toLowerCase().includes(q) ||
          faq.questionOdia.toLowerCase().includes(q) ||
          (faq.questionHindi && faq.questionHindi.toLowerCase().includes(q));
        const matchAnswer =
          faq.answer.toLowerCase().includes(q) ||
          faq.answerOdia.toLowerCase().includes(q) ||
          (faq.answerHindi && faq.answerHindi.toLowerCase().includes(q));
        const matchTags = faq.tags.some((t) => t.toLowerCase().includes(q));
        const matchCategory = faq.category.toLowerCase().includes(q);

        return matchQuestion || matchAnswer || matchTags || matchCategory;
      }

      return true;
    });
  }, [selectedModule, selectedCategory, searchQuery]);

  // Extract unique categories for filter pills
  const availableCategories = useMemo(() => {
    const relevantFaqs =
      selectedModule === 'all'
        ? MODULE_FAQS_DATA
        : MODULE_FAQS_DATA.filter((f) => f.moduleId === selectedModule);
    const set = new Set<string>();
    relevantFaqs.forEach((f) => set.add(f.category));
    return Array.from(set);
  }, [selectedModule]);

  // Toggle single accordion
  const toggleAccordion = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Expand all / collapse all
  const handleExpandAll = () => {
    const newMap: Record<string, boolean> = {};
    filteredFaqs.forEach((f) => {
      newMap[f.id] = true;
    });
    setExpandedIds(newMap);
    addToast('Expanded all questions in view', 'info');
  };

  const handleCollapseAll = () => {
    setExpandedIds({});
    addToast('Collapsed all questions in view', 'info');
  };

  // Copy answer to clipboard
  const handleCopyAnswer = (faq: ModuleFAQItem) => {
    const textToCopy = `Q: ${faq.question}\n\nA: ${faq.answer}\n\n[Source: SUCHETA Odisha State Portal - ${faq.officialRef || 'Official Guidelines'}]`;
    navigator.clipboard?.writeText(textToCopy);
    setCopiedId(faq.id);
    addToast('Answer and reference copied to clipboard', 'success');
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Feedback handler
  const handleFeedback = (faqId: string, type: 'yes' | 'no') => {
    setHelpfulFeedback((prev) => ({
      ...prev,
      [faqId]: type
    }));
    addToast(type === 'yes' ? 'Thank you for your feedback!' : 'We will improve this explanation.', 'info');
  };

  // Localized text getters
  const getFaqQuestion = (faq: ModuleFAQItem) => {
    if (language === 'or') return faq.questionOdia;
    if (language === 'hi' && faq.questionHindi) return faq.questionHindi;
    return faq.question;
  };

  const getFaqAnswer = (faq: ModuleFAQItem) => {
    if (language === 'or') return faq.answerOdia;
    if (language === 'hi' && faq.answerHindi) return faq.answerHindi;
    return faq.answer;
  };

  const getFaqCategory = (faq: ModuleFAQItem) => {
    if (language === 'or' && faq.categoryOdia) return faq.categoryOdia;
    if (language === 'hi' && faq.categoryHindi) return faq.categoryHindi;
    return faq.category;
  };

  const getFaqKeySteps = (faq: ModuleFAQItem) => {
    if (language === 'or' && faq.keyStepsOdia) return faq.keyStepsOdia;
    if (language === 'hi' && faq.keyStepsHindi) return faq.keyStepsHindi;
    return faq.keySteps || [];
  };

  const getFaqTip = (faq: ModuleFAQItem) => {
    if (language === 'or' && faq.tipOdia) return faq.tipOdia;
    if (language === 'hi' && faq.tipHindi) return faq.tipHindi;
    return faq.tip;
  };

  const getModuleName = (modKey: string) => {
    const conf = moduleConfig[modKey] || moduleConfig.citizen;
    if (language === 'or') return conf.nameOdia;
    if (language === 'hi') return conf.nameHindi;
    return conf.name;
  };

  const activeModInfo = moduleConfig[selectedModule] || moduleConfig.citizen;
  const ActiveIcon = activeModInfo.icon;

  return (
    <section className={`bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-7 shadow-xs space-y-6 ${className}`}>
      
      {/* 1. Header Banner & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        
        <div className="flex items-start sm:items-center gap-3.5">
          <div className={`p-3 rounded-2xl border shrink-0 ${activeModInfo.color} shadow-xs`}>
            <ActiveIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-orange-100 text-orange-900 border border-orange-200 px-2 py-0.5 rounded-full">
                {language === 'or' ? 'ଅଫିସିଆଲ୍ ପ୍ରଶ୍ନୋତ୍ତର' : language === 'hi' ? 'आधिकारिक प्रश्नोत्तरी' : 'Official FAQ Accordion'}
              </span>
              <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full border border-slate-200">
                {filteredFaqs.length} {language === 'or' ? 'ପ୍ରଶ୍ନ ଉପଲବ୍ଧ' : language === 'hi' ? 'प्रश्न उपलब्ध' : 'Questions'}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mt-0.5">
              {title ||
                (language === 'or'
                  ? `${getModuleName(selectedModule)} — ସାଧାରଣ ପ୍ରଶ୍ନୋତ୍ତର ଓ ନିୟମାବଳୀ`
                  : language === 'hi'
                  ? `${getModuleName(selectedModule)} — सामान्य प्रश्नोत्तरी एवं दिशानिर्देश`
                  : `${getModuleName(selectedModule)} — Frequently Asked Questions`)}
            </h3>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              {subtitle ||
                (language === 'or'
                  ? 'ଏଆଇ ସହାୟକ ବିନା ତୁରନ୍ତ ଉତ୍ତର ଓ ସରକାରୀ ନିୟମ ଜାଣନ୍ତୁ।'
                  : language === 'hi'
                  ? 'एआई सहायक के बिना तुरंत त्वरित उत्तर एवं सरकारी नियम जानें।'
                  : 'Instant answers, eligibility criteria, and operational workflows without needing AI.')}
            </p>
          </div>
        </div>

        {/* Action Controls: Expand/Collapse All & Ask AI Fallback */}
        <div className="flex items-center gap-2 flex-wrap shrink-0">
          <button
            onClick={handleExpandAll}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer"
            title="Expand all questions"
          >
            <Plus className="w-3.5 h-3.5 text-slate-600" />
            <span>{language === 'or' ? 'ସବୁ ଖୋଲନ୍ତୁ' : language === 'hi' ? 'सभी खोलें' : 'Expand All'}</span>
          </button>
          
          <button
            onClick={handleCollapseAll}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer"
            title="Collapse all questions"
          >
            <Minus className="w-3.5 h-3.5 text-slate-600" />
            <span>{language === 'or' ? 'ସବୁ ବନ୍ଦ କରନ୍ତୁ' : language === 'hi' ? 'सभी बंद करें' : 'Collapse All'}</span>
          </button>

          <button
            onClick={() => setIsAssistantOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-extrabold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
            title="Ask Voice AI"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
            <span>{getTranslation(language, 'askSucheta')}</span>
          </button>
        </div>

      </div>

      {/* 2. Optional Module Switcher Strip */}
      {showModuleSelector && (
        <div className="space-y-2">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-orange-600" />
            <span>{language === 'or' ? 'ଅନ୍ୟ ବିଭାଗର ପ୍ରଶ୍ନୋତ୍ତର ଦେଖନ୍ତୁ:' : language === 'hi' ? 'अन्य मॉड्यूल के प्रश्न देखें:' : 'Browse FAQs by Module:'}</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {Object.keys(moduleConfig).map((modKey) => {
              const info = moduleConfig[modKey];
              const ModIcon = info.icon;
              const isSelected = selectedModule === modKey;
              return (
                <button
                  key={modKey}
                  onClick={() => {
                    setSelectedModule(modKey);
                    setSelectedCategory('all');
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-amber-400 shadow-xs border border-slate-800'
                      : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200'
                  }`}
                >
                  <ModIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                  <span>{getModuleName(modKey)}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. Search Bar & Category Filter Pills */}
      <div className="space-y-3 bg-slate-50 p-3.5 sm:p-4 rounded-2xl border border-slate-200">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'or'
                ? 'ପ୍ରଶ୍ନ, ସୁଭଦ୍ରା, ଆଧାର, NPCI, Z-Score, DPDP ଇତ୍ୟାଦି ଖୋଜନ୍ତୁ...'
                : language === 'hi'
                ? 'प्रश्न, सुभद्रा, आधार, एनपीसीआई, जेड-स्कोर, डीपीडीपी आदि खोजें...'
                : 'Search questions, keywords (e.g. Subhadra, NPCI, Z-score, DPDP, PFMS)...'
            }
            className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent font-medium shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Pills */}
        {availableCategories.length > 1 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3 text-slate-400" />
              {language === 'or' ? 'ବିଭାଗ:' : language === 'hi' ? 'श्रेणी:' : 'Category:'}
            </span>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {language === 'or' ? 'ସମସ୍ତ' : language === 'hi' ? 'सभी' : 'All'}
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-orange-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

      </div>

      {/* 4. The Accordion Items List */}
      <div className="space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-3">
            <HelpCircle className="w-10 h-10 text-slate-400 mx-auto" />
            <h4 className="text-sm font-bold text-slate-800">
              {language === 'or'
                ? 'କୌଣସି ପ୍ରଶ୍ନ ମିଳିଲା ନାହିଁ'
                : language === 'hi'
                ? 'कोई प्रासंगिक प्रश्न नहीं मिला'
                : 'No matching FAQ found'}
            </h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {language === 'or'
                ? 'ଅନ୍ୟ କୌଣସି ଶବ୍ଦ ଖୋଜନ୍ତୁ କିମ୍ବା ସୁଚେତା AI ସହାୟକଙ୍କୁ ମାତୃଭାଷାରେ ପଚାରନ୍ତୁ।'
                : language === 'hi'
                ? 'अन्य कीवर्ड से खोजें या सुचेता एआई सहायक से अपनी भाषा में पूछें।'
                : 'Try adjusting your search query or ask SUCHeTa AI Voice Assistant directly.'}
            </p>
            <button
              onClick={() => setIsAssistantOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-orange-600 text-white font-bold text-xs rounded-xl shadow-xs hover:bg-orange-700 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-yellow-200" />
              <span>{getTranslation(language, 'askSucheta')}</span>
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq, index) => {
            const isExpanded = !!expandedIds[faq.id];
            const isCopied = copiedId === faq.id;
            const feedback = helpfulFeedback[faq.id];

            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? 'border-orange-300 bg-white shadow-sm ring-1 ring-orange-200/50'
                    : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                
                {/* Accordion Question Header Clickable Trigger */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(faq.id)}
                  aria-expanded={isExpanded}
                  className="w-full p-4 sm:p-5 flex items-start justify-between gap-4 text-left cursor-pointer select-none"
                >
                  <div className="space-y-1.5 flex-1">
                    
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200">
                        {getFaqCategory(faq)}
                      </span>
                      {faq.officialRef && (
                        <span className="text-[9px] font-semibold text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200 hidden sm:inline">
                          {faq.officialRef}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight leading-snug flex items-center gap-2">
                      <span className="text-orange-600 font-black text-xs sm:text-sm shrink-0">
                        Q{index + 1}.
                      </span>
                      <span>{getFaqQuestion(faq)}</span>
                    </h4>

                  </div>

                  {/* Accordion Chevron Icon */}
                  <div
                    className={`p-2 rounded-xl border transition-transform duration-200 shrink-0 ${
                      isExpanded
                        ? 'bg-orange-600 text-white border-orange-600 rotate-180'
                        : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>

                </button>

                {/* Collapsible Answer Body */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-5 pt-1 space-y-4 border-t border-slate-100 animate-in fade-in-50 duration-150">
                    
                    {/* Primary Answer Paragraph */}
                    <div className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed bg-slate-50/70 p-4 rounded-xl border border-slate-200/80">
                      {getFaqAnswer(faq)}
                    </div>

                    {/* Step-by-Step Guidance (if present) */}
                    {getFaqKeySteps(faq).length > 0 && (
                      <div className="space-y-2 bg-amber-50/60 border border-amber-200/80 rounded-xl p-3.5">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                          <span>
                            {language === 'or' ? 'ପଦକ୍ଷେପ ଓ ମାର୍ଗଦର୍ଶିକା:' : language === 'hi' ? 'चरणबद्ध दिशानिर्देश:' : 'Key Operational Steps & Workflow:'}
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {getFaqKeySteps(faq).map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2 text-xs text-amber-950 font-medium">
                              <span className="w-4 h-4 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                                {sIdx + 1}
                              </span>
                              <span className="leading-snug">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Proactive Tip / Warning Alert (if present) */}
                    {getFaqTip(faq) && (
                      <div className="flex items-start gap-2.5 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 font-medium">
                        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                        <div className="leading-snug">
                          <strong className="font-bold">
                            {language === 'or' ? 'ପରାମର୍ଶ: ' : language === 'hi' ? 'सुझाव: ' : 'Official Advisory: '}
                          </strong>
                          {getFaqTip(faq)}
                        </div>
                      </div>
                    )}

                    {/* Helpline & Action Links Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                      
                      {/* Left: Helplines */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {faq.helpline && (
                          <a
                            href={`tel:${faq.helpline.split(' ')[0]}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{faq.helpline}</span>
                          </a>
                        )}
                        {faq.officialRef && (
                          <span className="text-[10px] font-mono text-slate-500">
                            Ref: {faq.officialRef}
                          </span>
                        )}
                      </div>

                      {/* Right: Feedback & Copy Answer */}
                      <div className="flex items-center gap-2">
                        
                        {/* Helpful question rating */}
                        <div className="flex items-center gap-1 text-[11px] text-slate-500">
                          <span className="hidden sm:inline">
                            {language === 'or' ? 'ସହାୟକ ହେଲା କି?' : language === 'hi' ? 'क्या यह उपयोगी था?' : 'Helpful?'}
                          </span>
                          <button
                            onClick={() => handleFeedback(faq.id, 'yes')}
                            className={`p-1 rounded-md border transition-colors ${
                              feedback === 'yes'
                                ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                                : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600'
                            }`}
                            title="Yes, this was helpful"
                          >
                            <ThumbsUp className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleFeedback(faq.id, 'no')}
                            className={`p-1 rounded-md border transition-colors ${
                              feedback === 'no'
                                ? 'bg-rose-100 border-rose-300 text-rose-800'
                                : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600'
                            }`}
                            title="No, needs more detail"
                          >
                            <ThumbsDown className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Copy Answer Button */}
                        <button
                          onClick={() => handleCopyAnswer(faq)}
                          className="flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg border border-slate-200 transition-colors cursor-pointer"
                          title="Copy text"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-[11px] text-emerald-700">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-slate-500" />
                              <span className="text-[11px]">Copy</span>
                            </>
                          )}
                        </button>

                      </div>

                    </div>

                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

      {/* 5. Bottom Help Center Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-0.5 text-center sm:text-left">
          <div className="text-xs font-bold text-amber-400 flex items-center justify-center sm:justify-start gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'or'
                ? 'ଆପଣଙ୍କ ପ୍ରଶ୍ନର ଉତ୍ତର ଏଠାରେ ମିଳିଲା ନାହିଁ କି?'
                : language === 'hi'
                ? 'क्या आपको अपना विशिष्ट प्रश्न यहां नहीं मिला?'
                : 'Still have a specific query or grievance?'}
            </span>
          </div>
          <p className="text-xs text-slate-300 font-medium">
            {language === 'or'
              ? 'ସୁଚେତା ଏଆଇ ସହାୟକ ସହିତ ଓଡ଼ିଆରେ କଥା ହୁଅନ୍ତୁ କିମ୍ବା ୧୮୧ ମହିଳା ହେଲ୍ପଲାଇନରେ କଲ୍ କରନ୍ତୁ।'
              : language === 'hi'
              ? 'सुचेता एआई सहायक से अपनी भाषा में बात करें या 181 महिला हेल्पलाइन पर कॉल करें।'
              : 'Speak directly with SUCHeTa Multilingual AI or dial official 24x7 state helplines.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="tel:181"
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-extrabold text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
            <span>Dial 181</span>
          </a>

          <button
            onClick={() => setIsAssistantOpen(true)}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-slate-950 font-black text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950" />
            <span>{getTranslation(language, 'askSucheta')}</span>
          </button>
        </div>
      </div>

    </section>
  );
};
