export interface SearchFAQ {
  id: string;
  question: string;
  questionOdia: string;
  questionHindi?: string;
  category: 'subhadra' | 'mamata' | 'nutrition' | 'dbt_bank' | 'grievance' | 'dpdp';
  categoryLabel: string;
  answer: string;
  answerOdia: string;
  answerHindi?: string;
  keywords: string[];
  relatedSchemeId?: string;
  helpline?: string;
}

export interface SearchDepartment {
  id: string;
  name: string;
  nameOdia: string;
  nameHindi?: string;
  code: string;
  category: 'department' | 'agency' | 'module';
  description: string;
  portalSection: 'citizen' | 'admin';
  moduleId: string;
  keyResponsibilities: string[];
  nodalOfficer: string;
  keywords: string[];
}

export const OFFICIAL_FAQS: SearchFAQ[] = [
  {
    id: 'faq-subhadra-installments',
    question: 'How much money is given under Subhadra Yojana and on which dates?',
    questionOdia: 'ସୁଭଦ୍ରା ଯୋଜନାରେ କେତେ ଟଙ୍କା ଏବଂ କେଉଁ ତାରିଖରେ ମିଳିଥାଏ?',
    questionHindi: 'सुभद्रा योजना के तहत कितनी राशि और किन तिथियों पर दी जाती है?',
    category: 'subhadra',
    categoryLabel: 'Subhadra Yojana',
    answer: 'Under Subhadra Yojana, eligible women in Odisha receive ₹10,000 per year in two equal installments of ₹5,000 each: the 1st installment on Rakhi Purnima and the 2nd installment on International Women’s Day (March 8). Over 5 years, each beneficiary receives ₹50,000 directly into their Aadhaar-seeded bank account.',
    answerOdia: 'ସୁଭଦ୍ରା ଯୋଜନାରେ ଯୋଗ୍ୟ ମହିଳାଙ୍କୁ ବାର୍ଷିକ ₹୧୦,୦୦୦ ଦୁଇଟି କିସ୍ତିରେ (ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମା ଓ ମାର୍ଚ୍ଚ ୮ ଅନ୍ତର୍ଜାତୀୟ ମହିଳା ଦିବସ) ₹୫,୦୦୦ ଲେଖାଏଁ ପ୍ରଦାନ କରାଯାଏ। ୫ ବର୍ଷରେ ମୋଟ ₹୫୦,୦୦୦ ଡିବିଟି ଜରିଆରେ ମିଳେ।',
    answerHindi: 'सुभद्रा योजना के तहत ओडिशा की पात्र महिलाओं को प्रति वर्ष ₹10,000 दो समान किस्तों (राखी पूर्णिमा और 8 मार्च अंतर्राष्ट्रीय महिला दिवस) में ₹5,000-₹5,000 सीधे आधार-लिंक्ड बैंक खाते में दिए जाते हैं। 5 वर्षों में कुल ₹50,000 डीबीटी से प्राप्त होते हैं।',
    keywords: ['subhadra', 'installment', 'amount', '5000', '10000', 'rakhi purnima', 'march 8', 'dates', 'money', 'payment'],
    relatedSchemeId: 'subhadra',
    helpline: '14678 (Subhadra Toll-Free)'
  },
  {
    id: 'faq-subhadra-eligibility',
    question: 'Who is eligible to apply for Subhadra Yojana?',
    questionOdia: 'ସୁଭଦ୍ରା ଯୋଜନା ପାଇଁ କିଏ ଯୋଗ୍ୟ ଅଟନ୍ତି?',
    questionHindi: 'सुभद्रा योजना के लिए कौन पात्र है?',
    category: 'subhadra',
    categoryLabel: 'Subhadra Yojana',
    answer: 'Any woman resident of Odisha aged between 21 and 60 years who possesses an Aadhaar card linked with a single-holder DBT-enabled bank account. Families paying income tax or with regular government employee pensioners are excluded.',
    answerOdia: 'ଓଡ଼ିଶାର ୨୧ ରୁ ୬୦ ବର୍ଷ ବୟସ୍କା ମହିଳା ଯାହାଙ୍କର ନିଜସ୍ୱ ଆଧାର ଏବଂ ଏକକ ବ୍ୟାଙ୍କ ଖାତା (NPCI ସିଡେଡ୍) ଅଛି ସେମାନେ ଯୋଗ୍ୟ। ଆୟକରଦାତା ଓ ସରକାରୀ ଚାକିରିଆ ପରିବାର ବାସନ୍ଦ।',
    answerHindi: 'ओडिशा की 21 से 60 वर्ष आयु वर्ग की कोई भी महिला जिसके पास एकल आधार-सीडेड बैंक खाता है, पात्र है। आयकरदाता और सरकारी कर्मचारी पेंशनभोगी परिवार अपात्र हैं।',
    keywords: ['subhadra', 'eligibility', 'age limit', '21 to 60', 'criteria', 'who can apply', 'income tax'],
    relatedSchemeId: 'subhadra',
    helpline: '14678'
  },
  {
    id: 'faq-npci-seeding',
    question: 'Why did my DBT payment fail and how do I fix NPCI Aadhaar seeding?',
    questionOdia: 'ମୋର ଡିବିଟି ଟଙ୍କା କାହିଁକି ଫେଲ୍ ହେଲା ଏବଂ NPCI ଆଧାର ସିଡିଂ କିପରି କରିବି?',
    questionHindi: 'मेरा डीबीटी भुगतान विफल क्यों हुआ और एनपीसीआई आधार सीडिंग कैसे ठीक करें?',
    category: 'dbt_bank',
    categoryLabel: 'DBT & Banking',
    answer: 'DBT payments under PFMS require your Aadhaar number to be actively mapped to your bank account on the NPCI mapper. If your payment failed: 1) Visit your bank branch and submit the "Aadhaar DBT Mandate Form", 2) Verify e-KYC status, 3) Once active, the system automatically disburses pending amounts in the next treasury batch.',
    answerOdia: 'ଡିବିଟି ପାଇଁ ବ୍ୟାଙ୍କ ଖାତା NPCI ମ୍ୟାପରରେ ଆଧାର ସହିତ ସଂଯୋଗ ହେବା ଆବଶ୍ୟକ। ବ୍ୟାଙ୍କ ଶାଖାକୁ ଯାଇ "ଆଧାର ଡିବିଟି ମାଣ୍ଡେଟ୍ ଫର୍ମ" ଦାଖଲ କରନ୍ତୁ। ଏହା ସକ୍ରିୟ ହେଲେ ପରବର୍ତ୍ତୀ ବ୍ୟାଚ୍‌ରେ ଟଙ୍କା ଆସିଯିବ।',
    answerHindi: 'डीबीटी के लिए बैंक खाते का एनपीसीआई मैपर में आधार से सक्रिय जुड़ाव जरूरी है। अपनी बैंक शाखा में जाकर "आधार डीबीटी मैंडेट फॉर्म" जमा करें। सक्रिय होने पर अगली ट्रेजरी बैच में राशि आ जाएगी।',
    keywords: ['npci', 'aadhaar seeding', 'failed payment', 'dbt error', 'bank rejected', 'pfms', 'mandate'],
    helpline: '155335 / 181'
  },
  {
    id: 'faq-mamata-installments',
    question: 'What are the conditional cash benefits under MAMATA Yojana?',
    questionOdia: 'ମମତା ଯୋଜନାରେ କେଉଁ କେଉଁ ସର୍ତ୍ତରେ ଟଙ୍କା ମିଳେ?',
    questionHindi: 'ममता योजना के तहत सशर्त वित्तीय लाभ क्या हैं?',
    category: 'mamata',
    categoryLabel: 'MAMATA Scheme',
    answer: 'MAMATA scheme provides ₹5,000 conditional cash transfer in installments to pregnant and lactating mothers for the first two live births: Installment 1 (₹3,000) upon early pregnancy registration and completing 2 ANC check-ups + TT immunization; Installment 2 (₹2,000) upon institutional delivery, child birth registration, and completion of infant vaccination up to 9 months.',
    answerOdia: 'ମମତା ଯୋଜନାରେ ପ୍ରଥମ ୨ଟି ଶିଶୁ ଜନ୍ମ ପାଇଁ ₹୫,୦୦୦ ସହାୟତା ମିଳେ। ପ୍ରଥମ କିସ୍ତି ₹୩,୦୦୦ (ଗର୍ଭାବସ୍ଥା ପଞ୍ଜୀକରଣ ଓ ୨ଟି ANC) ଏବଂ ଦ୍ୱିତୀୟ କିସ୍ତି ₹୨,୦୦୦ (ଡାକ୍ତରଖାନା ପ୍ରସବ ଓ ଟୀକାକରଣ ପରେ)।',
    answerHindi: 'ममता योजना में पहले 2 जीवित जन्मों के लिए गर्भवती एवं धात्री माताओं को ₹5,000 की सहायता 2 किस्तों (किस्त 1: ₹3,000 एएनसी पर, किस्त 2: ₹2,000 संस्थागत प्रसव एवं टीकाकरण पर) में मिलती है।',
    keywords: ['mamata', 'pregnancy', 'anc checkup', 'maternal benefit', '5000', 'delivery', 'immunization', 'mother'],
    relatedSchemeId: 'mamata',
    helpline: '181 (Women Helpline)'
  },
  {
    id: 'faq-chhatua-thr',
    question: 'What is Take Home Ration (Chhatua) and who is eligible?',
    questionOdia: 'ପୁଷ୍ଟିକର ଛତୁଆ (Take Home Ration) କାହାକୁ ମିଳିଥାଏ?',
    questionHindi: 'टेक होम राशन (छतुआ) क्या है और कौन पात्र है?',
    category: 'nutrition',
    categoryLabel: 'Supplementary Nutrition',
    answer: 'Under the Supplementary Nutrition Programme (SNP), micronutrient-fortified Take Home Ration (Chhatua made of roasted wheat, gram, groundnuts, sugar, and vitamins) is distributed monthly to children aged 6 months to 3 years, pregnant women, and lactating mothers via local Anganwadi Centres produced by Mission Shakti WSHGs.',
    answerOdia: '୬ ମାସରୁ ୩ ବର୍ଷର ଶିଶୁ, ଗର୍ଭବତୀ ଓ ପ୍ରସୂତୀ ମାଆମାନଙ୍କୁ ପ୍ରତି ମାସରେ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରରୁ ମିଶନ ଶକ୍ତି ମହିଳା ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ ଦ୍ୱାରା ପ୍ରସ୍ତୁତ ପୁଷ୍ଟିକର ଛତୁଆ ଯୋଗାଇ ଦିଆଯାଏ।',
    answerHindi: 'पूरक पोषण कार्यक्रम के तहत 6 माह से 3 वर्ष के बच्चों, गर्भवती और धात्री माताओं को मिशन शक्ति एसएचजी द्वारा निर्मित सूक्ष्म पोषक तत्वों से युक्त छतुआ (टेक होम राशन) हर माह आंगनवाड़ी से मिलता है।',
    keywords: ['chhatua', 'thr', 'take home ration', 'supplementary nutrition', 'anganwadi', 'shg', 'eggs'],
    relatedSchemeId: 'snp',
    helpline: '181'
  },
  {
    id: 'faq-grievance-sla',
    question: 'What is the time limit for resolving citizen grievances under ORTPSA?',
    questionOdia: 'ଅଭିଯୋଗ ସମାଧାନ ପାଇଁ ସରକାରୀ ସମୟସୀମା କେତେ (ORTPSA)?',
    questionHindi: 'ओआरटीपीएसए के तहत नागरिक शिकायत समाधान की समय सीमा क्या है?',
    category: 'grievance',
    categoryLabel: 'Grievances & ORTPSA',
    answer: 'Under the Odisha Right to Public Services Act (ORTPSA), all citizen grievances submitted on SUCHETA have a strict statutory 7-day Service Level Agreement (SLA). The grievance is auto-assigned to the concerned CDPO/Supervisor, with auto-escalation to the District Collector if unresolved within 7 days.',
    answerOdia: 'ଓଡ଼ିଶା ଲୋକସେବା ଅଧିକାର ଆଇନ (ORTPSA) ଅନୁସାରେ SUCHETA ରେ ଦାଖଲ ଅଭିଯୋଗ ୭ ଦିନ ମଧ୍ୟରେ ସମାଧାନ ହେବା ବାଧ୍ୟତାମୂଳକ। ୭ ଦିନରେ ନହେଲେ ଜିଲ୍ଲାପାଳଙ୍କ ପାଖକୁ ସ୍ୱୟଂଚାଳିତ ଭାବେ ଏସ୍କାଲେଟ୍ ହୁଏ।',
    answerHindi: 'ओडिशा लोक सेवा अधिकार अधिनियम (ORTPSA) के तहत SUCHETA पर दर्ज शिकायतों का वैधानिक 7-दिवसीय समाधान एसएलए है। 7 दिनों में समाधान न होने पर यह सीधे जिलाधिकारी को अग्रेषित हो जाता है।',
    keywords: ['grievance', 'sla', '7 days', 'ortpsa', 'complaint', 'escalation', 'collector', 'cdpo', 'delay'],
    helpline: '181 / 155335'
  },
  {
    id: 'faq-dpdp-privacy',
    question: 'How is citizen privacy protected under SUCHETA?',
    questionOdia: 'SUCHETA ରେ ନାଗରିକଙ୍କ ଡାଟା ଗୋପନୀୟତା କିପରି ସୁରକ୍ଷିତ?',
    questionHindi: 'SUCHETA में नागरिक डेटा गोपनीयता कैसे सुरक्षित है?',
    category: 'dpdp',
    categoryLabel: 'Data Protection & DPDP',
    answer: 'SUCHETA complies with the Digital Personal Data Protection (DPDP) Act 2023 §9. All Aadhaar numbers and bank accounts are masked (only showing last 4 digits). Data is encrypted at rest (AES-256) and in transit, with role-based access control and strict purpose limitation for welfare benefits.',
    answerOdia: 'SUCHETA ଡିଜିଟାଲ୍ ବ୍ୟକ୍ତିଗତ ଡାଟା ସୁରକ୍ଷା ଆଇନ (DPDP Act 2023 §9) ମାନି କାମ କରେ। ଆଧାର ଓ ବ୍ୟାଙ୍କ ତଥ୍ୟ ମାସ୍କ ହୋଇ ରହେ ଏବଂ AES-256 ଏନକ୍ରିପସନ୍ ଦ୍ୱାରା ସୁରକ୍ଷିତ।',
    answerHindi: 'SUCHETA डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम (DPDP Act 2023 §9) के तहत आधार और बैंक खाते केवल अंतिम 4 अंकों में मास्क रहते हैं और एईएस-256 एन्क्रिप्शन द्वारा सुरक्षित हैं।',
    keywords: ['dpdp', 'privacy', 'security', 'masked aadhaar', 'consent', 'encryption', 'protection'],
    helpline: '181'
  },
  {
    id: 'faq-ashirbad-scheme',
    question: 'What is the Ashirbad Scheme for COVID-affected children?',
    questionOdia: 'କୋଭିଡ ପ୍ରଭାବିତ ଶିଶୁଙ୍କ ପାଇଁ ଆଶୀର୍ବାଦ ଯୋଜନା କ’ଣ?',
    questionHindi: 'कोविड प्रभावित बच्चों के लिए आशीर्वाद योजना क्या है?',
    category: 'nutrition',
    categoryLabel: 'Child Protection',
    answer: 'Ashirbad Scheme provides monthly financial assistance of ₹2,500/month (for children who lost both parents) or ₹1,500/month (for children who lost the earning parent) along with free education, BSKY health insurance, and child protection support until age 18.',
    answerOdia: 'ଆଶୀର୍ବାଦ ଯୋଜନାରେ ଅନାଥ ଶିଶୁଙ୍କୁ ମାସିକ ₹୨,୫୦୦ ଏବଂ ଅର୍ଜନକ୍ଷମ ଅଭିଭାବକ ହରାଇଥିବା ଶିଶୁଙ୍କୁ ମାସିକ ₹୧,୫୦୦ ସହାୟତା ଓ ମାଗଣା ପାଠପଢ଼ା ୧୮ ବର୍ଷ ଯାଏଁ ମିଳେ।',
    answerHindi: 'आशीर्वाद योजना में अनाथ बच्चों को ₹2,500/माह और कमाने वाले अभिभावक को खोने वाले बच्चों को ₹1,500/माह की वित्तीय सहायता 18 वर्ष की आयु तक दी जाती है।',
    keywords: ['ashirbad', 'orphan', 'child protection', '2500', 'covid', 'child care', 'foster care'],
    relatedSchemeId: 'ashirbad',
    helpline: '1098 (Childline)'
  }
];

export const OFFICIAL_DEPARTMENTS: SearchDepartment[] = [
  {
    id: 'dept-wcd',
    name: 'Department of Women & Child Development',
    nameOdia: 'ମହିଳା ଓ ଶିଶୁ ବିକାଶ ବିଭାଗ',
    nameHindi: 'महिला एवं बाल विकास विभाग',
    code: 'WCD',
    category: 'department',
    description: 'Nodal state department responsible for women empowerment, nutrition programs, ICDS anganwadi network, and child protection.',
    portalSection: 'admin',
    moduleId: 'nirdhara',
    keyResponsibilities: ['Subhadra Yojana implementation', 'ICDS Supplementary Nutrition', 'Child Protection', 'MAMATA DBT'],
    nodalOfficer: 'Principal Secretary, WCD Department, Lok Seva Bhawan, Bhubaneswar',
    keywords: ['wcd', 'women and child development', 'department', 'bhubaneswar', 'secretariat', 'subhadra nodal']
  },
  {
    id: 'dept-mission-shakti',
    name: 'Mission Shakti Department',
    nameOdia: 'ମିଶନ ଶକ୍ତି ବିଭାଗ',
    nameHindi: 'मिशन शक्ति विभाग',
    code: 'MSD',
    category: 'department',
    description: 'Dedicated government department empowering 70 lakh women across 6 lakh Self Help Groups (SHGs) through financial inclusion and enterprise development.',
    portalSection: 'admin',
    moduleId: 'integrations',
    keyResponsibilities: ['SHG Credit Linkage', 'Chhatua THR Production by SHGs', 'Lakhpati Didi Program', 'Market Linkage'],
    nodalOfficer: 'Commissioner-cum-Secretary, Mission Shakti, Bhubaneswar',
    keywords: ['mission shakti', 'shg', 'self help group', 'women empowerment', 'credit linkage', 'lakhpati didi']
  },
  {
    id: 'mod-nirdhara',
    name: 'NIRDHARA — Master Data Management & Golden Record',
    nameOdia: 'ନିର୍ଦ୍ଧାର — ଗୋଲ୍ଡେନ୍ ରେକର୍ଡ ଏମଡିଏମ',
    nameHindi: 'निर्धार — गोल्डन रिकॉर्ड एमडीएम',
    code: 'NIRDHARA',
    category: 'module',
    description: 'Automated deduplication and Golden Record linkage engine resolving citizen identities across 11 siloed departmental databases.',
    portalSection: 'admin',
    moduleId: 'nirdhara',
    keyResponsibilities: ['Deterministic & Probabilistic deduplication', 'Match candidate review', 'Family graph assembly'],
    nodalOfficer: 'State Data Architect & WCD Technology Cell',
    keywords: ['nirdhara', 'golden record', 'mdm', 'deduplication', 'master data', 'identity resolution']
  },
  {
    id: 'mod-sathi',
    name: 'SATHI — Anganwadi Frontline Worker Application',
    nameOdia: 'ସାଥୀ — ଅଙ୍ଗନୱାଡି କର୍ମୀ ଆପ୍',
    nameHindi: 'साथी — आंगनवाड़ी कार्यकर्ता ऐप',
    code: 'SATHI',
    category: 'module',
    description: 'Offline-first progressive field app for 71,000 Anganwadi Workers to log daily attendance, anthropometric growth, and THR delivery.',
    portalSection: 'admin',
    moduleId: 'sathi',
    keyResponsibilities: ['Offline SQLite syncing', 'Daily hot cooked meal attendance', 'Monthly growth monitoring', 'Home visits'],
    nodalOfficer: 'ICDS State Project Director',
    keywords: ['sathi', 'anganwadi worker', 'awc', 'field app', 'offline sync', 'poshan', 'worker tablet']
  },
  {
    id: 'mod-drusti',
    name: 'DRUSTI — Geospatial GIS & 30-District Monitoring',
    nameOdia: 'ଦୃଷ୍ଟି — ଜିଓସ୍ପାସିଆଲ୍ ଜିଆଇଏସ୍ ମନିଟରିଂ',
    nameHindi: 'दृष्टि — भू-स्थानिक जीआईएस मैपिंग',
    code: 'DRUSTI',
    category: 'module',
    description: 'Real-time spatial map covering 30 districts, 314 blocks, and 71,000 AWCs with SAM/MAM malnutrition heatmaps and saturation indexes.',
    portalSection: 'admin',
    moduleId: 'drusti',
    keyResponsibilities: ['District Collector heatmaps', 'Subhadra saturation index', 'Anganwadi infrastructure GIS mapping'],
    nodalOfficer: 'State GIS & Remote Sensing Cell, Odisha',
    keywords: ['drusti', 'gis', 'map', '30 districts', 'heatmap', 'collector dashboard', 'malnutrition map']
  },
  {
    id: 'mod-prahari',
    name: 'PRAHARI — Predictive AI & Sentinel Early Action',
    nameOdia: 'ପ୍ରହରୀ — ପ୍ରେଡିକ୍ଟିଭ୍ ଏଆଇ ପୋଷଣ ସେଣ୍ଟିନେଲ',
    nameHindi: 'प्रहरी — भविष्यसूचक एआई पोषण निगरानी',
    code: 'PRAHARI',
    category: 'module',
    description: 'AI model identifying children and mothers at imminent risk of severe acute malnutrition (SAM) or high-risk pregnancy dropouts.',
    portalSection: 'admin',
    moduleId: 'prahari',
    keyResponsibilities: ['Early risk classification', 'Automated NRC referral generation', 'Dropout prevention'],
    nodalOfficer: 'Chief AI Health Sentinel Officer',
    keywords: ['prahari', 'ai', 'predictive model', 'sam risk', 'malnutrition sentinel', 'early warning']
  },
  {
    id: 'mod-rakhya',
    name: 'RAKHYA — Child Protection & DPDP Safeguard',
    nameOdia: 'ରକ୍ଷା — ଶିଶୁ ସୁରକ୍ଷା ଓ ଡାଟା ପ୍ରାଇଭେସି',
    nameHindi: 'रक्षा — बाल संरक्षण एवं डेटा सुरक्षा',
    code: 'RAKHYA',
    category: 'module',
    description: 'Statutory child protection case tracking (Childline 1098, CWC, JJB) with strict DPDP Act §9 consent and privacy controls.',
    portalSection: 'admin',
    moduleId: 'rakhya',
    keyResponsibilities: ['Child protection triage', 'CWC order tracking', 'Aadhaar masking audit', 'Consent manager'],
    nodalOfficer: 'State Child Protection Society (OSCPS)',
    keywords: ['rakhya', 'child protection', 'cwc', 'jjb', 'childline 1098', 'privacy audit', 'dpdp']
  },
  {
    id: 'mod-pravaha',
    name: 'PRAVAHA — High-Throughput DBT Disbursement Ledger',
    nameOdia: 'ପ୍ରବାହ — ଡିବିଟି ପ୍ରେରଣ ଲେଜର',
    nameHindi: 'प्रवाह — डीबीटी वितरण लेज़र',
    code: 'PRAVAHA',
    category: 'module',
    description: 'Bank-grade double-entry disbursement ledger connected to PFMS, NPCI Bharat BillPay, and Odisha State Treasury IFMS.',
    portalSection: 'admin',
    moduleId: 'pravaha',
    keyResponsibilities: ['Batch PFMS disbursement', 'NPCI re-push for failed mandates', 'State treasury reconciliation'],
    nodalOfficer: 'Director of Treasury & Financial Entitlements',
    keywords: ['pravaha', 'dbt ledger', 'pfms', 'treasury', 'ifms', 'disbursement', 'npci pipeline']
  }
];

export const EMERGENCY_HELPLINES = [
  { number: '181', name: 'Women Helpline', desc: '24x7 Emergency Assistance & Counseling for Women', color: 'rose' },
  { number: '1098', name: 'Childline', desc: 'Emergency Protection for Children in Need of Care', color: 'sky' },
  { number: '155335', name: 'Subhadra Yojana Toll-Free', desc: 'Direct DBT Beneficiary Support & Status', color: 'amber' },
  { number: '14678', name: 'State Welfare Support', desc: 'General WCD Schemes Inquiry', color: 'emerald' },
  { number: '104', name: 'Health Advice Line', desc: 'Maternal & Child Health Medical Guidance', color: 'indigo' },
  { number: '112', name: 'Emergency Police & Fire', desc: 'Unified Emergency Response Support System', color: 'red' }
];
