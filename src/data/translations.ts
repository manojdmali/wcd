export type TranslationKey =
  | 'govtOfOdisha'
  | 'wcdDept'
  | 'portalTitle'
  | 'portalSubtitle'
  | 'citizenPortal'
  | 'adminPortal'
  | 'searchPlaceholder'
  | 'askSucheta'
  | 'citizenProfile'
  | 'householdNutrition'
  | 'dbtPayments'
  | 'schemesCatalog'
  | 'grievancesSla'
  | 'publicDashboard'
  | 'font'
  | 'contrast'
  | 'online'
  | 'offline'
  | 'skipToContent'
  | 'languageLabel'
  | 'english'
  | 'odia'
  | 'hindi'
  | 'selectLanguage'
  | 'roleCitizen'
  | 'roleAww'
  | 'roleSupervisor'
  | 'roleCollector'
  | 'roleStateOfficer'
  | 'quickSearch'
  | 'popularSearches'
  | 'helplineTitle'
  | 'viewDetails'
  | 'checkEligibility'
  | 'trackGrievance'
  | 'fileGrievance'
  | 'downloadIdCard'
  | 'copied'
  | 'close'
  | 'filterAll'
  | 'filterDbt'
  | 'filterNutrition'
  | 'filterConvergence'
  | 'filterProtection'
  | 'verifiedGoldenId'
  | 'annualBenefit'
  | 'totalDisbursed'
  | 'nextInstallment'
  | 'slaGuarantee'
  | 'activeSchemes'
  | 'householdMembers'
  | 'voiceAssistantPrompt'
  | 'langChangedToast';

export interface LanguageOption {
  code: 'en' | 'or' | 'hi';
  name: string;
  nativeName: string;
  scriptLabel: string;
  flagSymbol: string;
  description: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    scriptLabel: 'Primary Official',
    flagSymbol: '🌐',
    description: 'Universal official administration interface'
  },
  {
    code: 'or',
    name: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    scriptLabel: 'ରାଜ୍ୟ ସରକାରୀ ଭାଷା',
    flagSymbol: '🏛️',
    description: 'State official language for citizens & frontline workers'
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    scriptLabel: 'राष्ट्रभाषा / संपर्क भाषा',
    flagSymbol: '🇮🇳',
    description: 'National language for interstate & central convergence'
  }
];

export const TRANSLATIONS: Record<'en' | 'or' | 'hi', Record<TranslationKey, string>> = {
  en: {
    govtOfOdisha: 'GOVT OF ODISHA',
    wcdDept: 'WCD & Mission Shakti Department',
    portalTitle: 'SUCHETA',
    portalSubtitle: 'Unified Social Protection Registry',
    citizenPortal: 'Citizen Services',
    adminPortal: 'Admin Console',
    searchPlaceholder: 'Search schemes, departments, FAQs, or helplines... (Ctrl+K)',
    askSucheta: 'SUCHeTa AI',
    citizenProfile: 'Citizen Profile',
    householdNutrition: 'Household & Nutrition',
    dbtPayments: 'DBT Payments',
    schemesCatalog: '9 Welfare Schemes',
    grievancesSla: 'Grievance & SLA',
    publicDashboard: 'Public Dashboard',
    font: 'Font',
    contrast: 'Contrast',
    online: 'Online',
    offline: 'Offline',
    skipToContent: 'Skip to content',
    languageLabel: 'Language',
    english: 'English',
    odia: 'ଓଡ଼ିଆ',
    hindi: 'हिन्दी',
    selectLanguage: 'Select Portal Language',
    roleCitizen: 'Beneficiary / Citizen',
    roleAww: 'Anganwadi Worker (AWW)',
    roleSupervisor: 'ICDS Supervisor / CDPO',
    roleCollector: 'District Collector / DM',
    roleStateOfficer: 'State WCD Officer',
    quickSearch: 'Quick Search',
    popularSearches: 'Popular Citizen Keywords',
    helplineTitle: 'Emergency Helplines',
    viewDetails: 'View Details',
    checkEligibility: 'Check Eligibility',
    trackGrievance: 'Track Grievance',
    fileGrievance: 'Lodge New Grievance',
    downloadIdCard: 'Download Smart ID',
    copied: 'Copied to clipboard',
    close: 'Close',
    filterAll: 'All Categories',
    filterDbt: 'Direct Cash / DBT',
    filterNutrition: 'Nutrition & SNP',
    filterConvergence: 'Convergence',
    filterProtection: 'Child Protection',
    verifiedGoldenId: 'Verified Golden Record ID',
    annualBenefit: 'Annual Entitlement',
    totalDisbursed: 'Total Disbursed',
    nextInstallment: 'Next Disbursal Batch',
    slaGuarantee: 'Statutory 7-Day SLA',
    activeSchemes: 'Active Enrolled Schemes',
    householdMembers: 'Household Members',
    voiceAssistantPrompt: 'Ask voice assistant in English, Odia, or Hindi...',
    langChangedToast: 'Language updated to English'
  },
  or: {
    govtOfOdisha: 'ଓଡ଼ିଶା ସରକାର',
    wcdDept: 'ମହିଳା ଓ ଶିଶୁ ବିକାଶ ଏବଂ ମିଶନ ଶକ୍ତି ବିଭାଗ',
    portalTitle: 'ସୁଚେତା (SUCHETA)',
    portalSubtitle: 'ସାମାଜିକ ସୁରକ୍ଷା ୟୁନିଫାଏଡ୍ ପୋର୍ଟାଲ',
    citizenPortal: 'ନାଗରିକ ସେବା',
    adminPortal: 'ପ୍ରଶାସନିକ କନ୍ସୋଲ',
    searchPlaceholder: 'ସୁଭଦ୍ରା, ଯୋଜନା, ବିଭାଗ, ପ୍ରଶ୍ନୋତ୍ତର କିମ୍ବା ହେଲ୍ପଲାଇନ ଖୋଜନ୍ତୁ... (Ctrl+K)',
    askSucheta: 'ସୁଚେତା AI ସହାୟକ',
    citizenProfile: 'ନାଗରିକ ପ୍ରୋଫାଇଲ୍',
    householdNutrition: 'ପରିବାର ଓ ପୋଷଣ ବିବରଣୀ',
    dbtPayments: 'ଡିବିଟି ପାଉଣା ଲେଜର',
    schemesCatalog: '୯ଟି କଲ୍ୟାଣକାରୀ ଯୋଜନା',
    grievancesSla: 'ଅଭିଯୋଗ ଓ ସମାଧାନ',
    publicDashboard: 'ସାର୍ବଜନୀନ ଡ୍ୟାସବୋର୍ଡ',
    font: 'ଅକ୍ଷର',
    contrast: 'କଣ୍ଟ୍ରାଷ୍ଟ',
    online: 'ଅନଲାଇନ୍',
    offline: 'ଅଫଲାଇନ୍',
    skipToContent: 'ମୁଖ୍ୟ ବିଷୟବସ୍ତୁକୁ ଯାଆନ୍ତୁ',
    languageLabel: 'ଭାଷା ଚୟନ',
    english: 'English',
    odia: 'ଓଡ଼ିଆ',
    hindi: 'हिन्दी',
    selectLanguage: 'ପୋର୍ଟାଲ ଭାଷା ବାଛନ୍ତୁ',
    roleCitizen: 'ନାଗରିକ / ହିତାଧିକାରୀ',
    roleAww: 'ଅଙ୍ଗନୱାଡି କର୍ମୀ (AWW)',
    roleSupervisor: 'ଆଇସିଡିଏସ୍ ସୁପରଭାଇଜର / CDPO',
    roleCollector: 'ଜିଲ୍ଲାପାଳ / ପ୍ରଶାସକ',
    roleStateOfficer: 'ରାଜ୍ୟ WCD ଅଧିକାରୀ',
    quickSearch: 'ତୁରନ୍ତ ସନ୍ଧାନ',
    popularSearches: 'ମୁଖ୍ୟ ଖୋଜା ଶବ୍ଦଗୁଡ଼ିକ',
    helplineTitle: 'ଜରୁରୀକାଳୀନ ହେଲ୍ପଲାଇନ',
    viewDetails: 'ବିସ୍ତୃତ ବିବରଣୀ ଦେଖନ୍ତୁ',
    checkEligibility: 'ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ',
    trackGrievance: 'ଅଭିଯୋଗ ଟ୍ରାକ୍ କରନ୍ତୁ',
    fileGrievance: 'ନୂତନ ଅଭିଯୋଗ ଦାଖଲ କରନ୍ତୁ',
    downloadIdCard: 'ସ୍ମାର୍ଟ ଆଇଡି ଡାଉନଲୋଡ୍',
    copied: 'କ୍ଲିପବୋର୍ଡରେ କପି ହୋଇଛି',
    close: 'ବନ୍ଦ କରନ୍ତୁ',
    filterAll: 'ସମସ୍ତ ବିଭାଗ',
    filterDbt: 'ଡିବିଟି ନଗଦ ସହାୟତା',
    filterNutrition: 'ପୁଷ୍ଟିକର ଆହାର (SNP)',
    filterConvergence: 'ଅଭିସରଣ ଯୋଜନା',
    filterProtection: 'ଶିଶୁ ସୁରକ୍ଷା',
    verifiedGoldenId: 'ପ୍ରମାଣିତ ଗୋଲ୍ଡେନ୍ ରେକର୍ଡ ଆଇଡି',
    annualBenefit: 'ବାର୍ଷିକ ସହାୟତା',
    totalDisbursed: 'ସର୍ବମୋଟ ପ୍ରଦାନ',
    nextInstallment: 'ପରବର୍ତ୍ତୀ କିସ୍ତି ତାରିଖ',
    slaGuarantee: 'ଆଇନଗତ ୭ ଦିନିଆ SLA ସମାଧାନ',
    activeSchemes: 'ସକ୍ରିୟ ପଞ୍ଜୀକୃତ ଯୋଜନା',
    householdMembers: 'ପରିବାରର ସଦସ୍ୟ',
    voiceAssistantPrompt: 'ଓଡ଼ିଆ, ଇଂରାଜୀ କିମ୍ବା ହିନ୍ଦୀରେ କଥା ହୁଅନ୍ତୁ...',
    langChangedToast: 'ଭାଷା ଓଡ଼ିଆକୁ ପରିବର୍ତ୍ତନ କରାଗଲା'
  },
  hi: {
    govtOfOdisha: 'ओडिशा सरकार',
    wcdDept: 'महिला एवं बाल विकास और मिशन शक्ति विभाग',
    portalTitle: 'सुचेता (SUCHETA)',
    portalSubtitle: 'एकीकृत सामाजिक सुरक्षा रजिस्ट्री',
    citizenPortal: 'नागरिक सेवाएं',
    adminPortal: 'प्रशासनिक कंसोल',
    searchPlaceholder: 'सुभद्रा, योजनाएं, विभाग, अक्सर पूछे जाने वाले प्रश्न या हेल्पलाइन खोजें... (Ctrl+K)',
    askSucheta: 'सुचेता AI सहायक',
    citizenProfile: 'नागरिक प्रोफ़ाइल',
    householdNutrition: 'परिवार एवं पोषण विवरण',
    dbtPayments: 'डीबीटी भुगतान विवरण',
    schemesCatalog: '९ कल्याणकारी योजनाएं',
    grievancesSla: 'शिकायत एवं निवारण (SLA)',
    publicDashboard: 'सार्वजनिक डैशबोर्ड',
    font: 'फ़ॉन्ट',
    contrast: 'कंट्रास्ट',
    online: 'ऑनलाइन',
    offline: 'ऑफलाइन',
    skipToContent: 'मुख्य सामग्री पर जाएं',
    languageLabel: 'भाषा चयन',
    english: 'English',
    odia: 'ଓଡ଼ିଆ',
    hindi: 'हिन्दी',
    selectLanguage: 'पोर्टल भाषा चुनें',
    roleCitizen: 'नागरिक / लाभार्थी',
    roleAww: 'आंगनवाड़ी कार्यकर्ता (AWW)',
    roleSupervisor: 'आईसीडीएस पर्यवेक्षक / सीडीपीओ',
    roleCollector: 'जिलाधिकारी / कलेक्टर',
    roleStateOfficer: 'राज्य डब्ल्यूसीडी अधिकारी',
    quickSearch: 'त्वरित खोज',
    popularSearches: 'लोकप्रिय नागरिक शब्द',
    helplineTitle: 'आपातकालीन हेल्पलाइन',
    viewDetails: 'विवरण देखें',
    checkEligibility: 'पात्रता जांचें',
    trackGrievance: 'शिकायत ट्रैक करें',
    fileGrievance: 'नई शिकायत दर्ज करें',
    downloadIdCard: 'स्मार्ट आईडी डाउनलोड करें',
    copied: 'क्लिपबोर्ड पर कॉपी किया गया',
    close: 'बंद करें',
    filterAll: 'सभी श्रेणियां',
    filterDbt: 'प्रत्यक्ष लाभ अंतरण (DBT)',
    filterNutrition: 'पूरक पोषण कार्यक्रम (SNP)',
    filterConvergence: 'अभिसरण योजनाएं',
    filterProtection: 'बाल संरक्षण',
    verifiedGoldenId: 'सत्यापित गोल्डन रिकॉर्ड आईडी',
    annualBenefit: 'वार्षिक पात्रता राशि',
    totalDisbursed: 'कुल वितरित राशि',
    nextInstallment: 'अगली किस्त की तारीख',
    slaGuarantee: 'वैधानिक ७-दिवसीय एसएलए समाधान',
    activeSchemes: 'सक्रिय नामांकित योजनाएं',
    householdMembers: 'परिवार के सदस्य',
    voiceAssistantPrompt: 'हिन्दी, ओड़िआ या अंग्रेज़ी में बोलें...',
    langChangedToast: 'भाषा बदलकर हिन्दी कर दी गई'
  }
};

export function getTranslation(lang: 'en' | 'or' | 'hi', key: TranslationKey): string {
  const dictionary = TRANSLATIONS[lang] || TRANSLATIONS.en;
  return dictionary[key] || TRANSLATIONS.en[key] || key;
}
