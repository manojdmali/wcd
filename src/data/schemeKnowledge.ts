export interface KnowledgeItem {
  id: string;
  schemeId: string;
  topic: string;
  questionEn: string;
  questionOr: string;
  questionHi: string;
  answerEn: string;
  answerOr: string;
  answerHi: string;
  citations: string[];
  keywords: string[];
}

export const SCHEME_KNOWLEDGE_BASE: KnowledgeItem[] = [
  {
    id: 'KNOW-SUB-01',
    schemeId: 'subhadra',
    topic: 'Eligibility Criteria and Age Limits',
    questionEn: 'Who is eligible for Subhadra Yojana in Odisha and what is the age limit?',
    questionOr: 'ଓଡ଼ିଶାରେ ସୁଭଦ୍ରା ଯୋଜନା ପାଇଁ କିଏ ଯୋଗ୍ୟ ଏବଂ ବୟସ ସୀମା କେତେ?',
    questionHi: 'ओडिशा में सुभद्रा योजना के लिए कौन पात्र है और आयु सीमा क्या है?',
    answerEn: 'Under Subhadra Yojana, women residents of Odisha aged between 21 and 60 years are eligible. The beneficiary must possess an Aadhaar card linked to a single-holder bank account enabled with DBT (NPCI mapper active). Income tax payees and regular government employee families are excluded.',
    answerOr: 'ସୁଭଦ୍ରା ଯୋଜନାରେ ୨୧ ରୁ ୬୦ ବର୍ଷ ବୟସର ଓଡ଼ିଶାର ସମସ୍ତ ଯୋଗ୍ୟ ମହିଳା ଉପକୃତ ହୋଇପାରିବେ। ହିତାଧିକାରୀଙ୍କ ନିଜ ନାମରେ ଏକ ଆଧାର ସଂଯୁକ୍ତ ବ୍ୟାଙ୍କ ଖାତା (NPCI Seeding) ରହିବା ବାଧ୍ୟତାମୂଳକ। ଆୟକର ପ୍ରଦାନକାରୀ ଓ ସରକାରୀ ଚାକିରିଆ ପରିବାର ଏଥିରେ ଯୋଗ୍ୟ ନୁହଁନ୍ତି।',
    answerHi: 'सुभद्रा योजना के अंतर्गत ओडिशा की 21 से 60 वर्ष की महिला निवासी पात्र हैं। लाभार्थी के पास आधार से जुड़ा सिंगल बैंक खाता (NPCI मैपिंग सक्रिय) होना अनिवार्य है। आयकर दाता और सरकारी कर्मचारी परिवार इसके पात्र नहीं हैं।',
    citations: ['Subhadra Yojana Operational Guidelines 2026', 'Department of WCD & Mission Shakti, Govt of Odisha'],
    keywords: ['subhadra', 'eligibility', 'age limit', '21 to 60', 'income tax', 'npci', 'aadhaar', 'ସୁଭଦ୍ରା', 'ବୟସ']
  },
  {
    id: 'KNOW-SUB-02',
    schemeId: 'subhadra',
    topic: 'Installment Amount and Disbursement Dates',
    questionEn: 'How much money is given under Subhadra Yojana and when is it paid?',
    questionOr: 'ସୁଭଦ୍ରା ଯୋଜନାରେ କେତେ ଟଙ୍କା ମିଳେ ଏବଂ କେବେ କିସ୍ତି ପ୍ରଦାନ କରାଯାଏ?',
    questionHi: 'सुभद्रा योजना में कितने पैसे मिलते हैं और किस्त कब दी जाती है?',
    answerEn: 'Eligible beneficiaries receive ₹10,000 annually for a total of 5 years (₹50,000 total). Each year, ₹10,000 is distributed in two equal installments of ₹5,000: the 1st installment on Rakhi Purnima and the 2nd installment on International Women’s Day (March 8), directly credited via PFMS DBT.',
    answerOr: 'ସୁଭଦ୍ରା ଯୋଜନାରେ ପ୍ରତିବର୍ଷ ₹୧୦,୦୦୦ ଟଙ୍କା ଲେଖାଏଁ ମୋଟ ୫ ବର୍ଷ ପାଇଁ (ମୋଟ ₹୫୦,୦୦୦) ପ୍ରଦାନ କରାଯିବ। ପ୍ରତିବର୍ଷ ଦୁଇଟି କିସ୍ତିରେ ₹୫,୦୦୦ ଲେଖାଏଁ ମିଳିବ — ପ୍ରଥମ କିସ୍ତି ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମାରେ ଏବଂ ଦ୍ୱିତୀୟ କିସ୍ତି ଆନ୍ତର୍ଜାତୀୟ ମହିଳା ଦିବସ (୮ ମାର୍ଚ୍ଚ) ରେ ବ୍ୟାଙ୍କ ଖାତାକୁ ସିଧାସଳଖ ଆସିବ।',
    answerHi: 'सुभद्रा योजना में प्रति वर्ष ₹10,000 की राशि 5 वर्षों तक (कुल ₹50,000) दी जाती है। यह राशि हर साल ₹5,000 की दो किस्तों में मिलती है — पहली किस्त राखी पूर्णिमा पर और दूसरी किस्त अंतरराष्ट्रीय महिला दिवस (8 मार्च) को सीधे बैंक खाते में DBT द्वारा भेजी जाती है।',
    citations: ['Odisha State Budget 2026-27 (₹10,145 Cr Outlay)', 'Subhadra Resolution No. WCD-1082-2024'],
    keywords: ['subhadra money', '5000', '10000', 'rakhi purnima', 'march 8', 'womens day', 'କିସ୍ତି', 'ଟଙ୍କା']
  },
  {
    id: 'KNOW-MAM-01',
    topic: 'MAMATA Scheme Cash Benefit & Conditions',
    schemeId: 'mamata',
    questionEn: 'What are the benefits under MAMATA Yojana and how to register?',
    questionOr: 'ମମତା ଯୋଜନାରେ କି କି ସୁବିଧା ମିଳେ ଏବଂ କିପରି ପଞ୍ଜୀକରଣ କରିବେ?',
    questionHi: 'ममता योजना में क्या लाभ मिलते हैं और पंजीकरण कैसे करें?',
    answerEn: 'MAMATA scheme provides ₹5,000 cash incentive in two installments to pregnant women aged 19+ for their first 2 live births. Installment 1 (₹3,000) is paid after completing 4 ANC check-ups, TT vaccination, and IFA tablets. Installment 2 (₹2,000) is paid after infant birth registration and completion of full 9-month immunization (BCG, OPV, Pentavalent, Measles/MR). Registration is done at your local Anganwadi Centre.',
    answerOr: 'ମମତା ଯୋଜନାରେ ୧୯ ବର୍ଷରୁ ଊର୍ଦ୍ଧ୍ୱ ଗର୍ଭବତୀ ଓ ପ୍ରସୂତି ମହିଳାଙ୍କୁ ପ୍ରଥମ ଦୁଇଟି ସନ୍ତାନ ପାଇଁ ₹୫,୦୦୦ ଆର୍ଥିକ ପ୍ରୋତ୍ସାହନ ମିଳେ। ପ୍ରଥମ କିସ୍ତି (₹୩,୦୦୦) ୪ଟି ଏଏନସି ଯାଞ୍ଚ ଓ ଟିଟି ଟିକାକରଣ ପରେ ଏବଂ ଦ୍ୱିତୀୟ କିସ୍ତି (₹୨,୦୦୦) ଶିଶୁର ଜନ୍ମ ପଞ୍ଜୀକରଣ ଓ ୯ ମାସର ସମ୍ପୂର୍ଣ୍ଣ ଟିକାକରଣ ପରେ ମିଳିଥାଏ। ନିକଟସ୍ଥ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରରେ ନାମ ଲେଖାଇ ପାରିବେ।',
    answerHi: 'ममता योजना में 19 वर्ष से अधिक उम्र की गर्भवती महिलाओं को पहले 2 जीवित बच्चों के लिए ₹5,000 की वित्तीय सहायता दो किस्तों में दी जाती है। पहली किस्त (₹3,000) 4 एएनसी जांच और टीटी टीकाकरण के बाद, और दूसरी किस्त (₹2,000) शिशु जन्म पंजीकरण और 9 महीने का पूर्ण टीकाकरण पूरा होने पर मिलती है।',
    citations: ['MAMATA Scheme Revised SOP 2026', 'Govt of Odisha WCD Dept'],
    keywords: ['mamata', 'pregnancy', 'maternity', 'anc', 'immunization', '5000', 'ମମତା', 'ଗର୍ଭବତୀ']
  },
  {
    id: 'KNOW-PRA-01',
    topic: 'PRAHARI Predictive Nutrition Sentinel',
    schemeId: 'prahari',
    questionEn: 'What is PRAHARI and how does it prevent child malnutrition in SUCHETA?',
    questionOr: 'ସୁଚେତାରେ ପ୍ରହରୀ (PRAHARI) କ’ଣ ଏବଂ ଏହା କିପରି ଶିଶୁ ଅପପୁଷ୍ଟି ରୋକିଥାଏ?',
    questionHi: 'सुचेता में प्रहरी (PRAHARI) क्या है और यह बच्चों के कुपोषण को कैसे रोकता है?',
    answerEn: 'PRAHARI is SUCHETA’s state-of-the-art predictive intelligence module. Unlike traditional systems that report malnutrition only after a child has already crossed the severe underweight threshold, PRAHARI models longitudinal growth velocity, dietary trends, and maternal markers to anticipate growth faltering 3-4 weeks in advance. It alerts Anganwadi Supervisors and assigns targeted home visits and supplementary nutrition before irreversible stunting occurs.',
    answerOr: 'ପ୍ରହରୀ ହେଉଛି ସୁଚେତାର ଏଆଇ (AI) ଭିତ୍ତିକ ଭବିଷ୍ୟବାଣୀ ପ୍ରଣାଳୀ। ଶିଶୁଟି ଗୁରୁତର ପୁଷ୍ଟିହୀନତାର ଶିକାର ହେବା ପୂର୍ବରୁ, ପ୍ରହରୀ ଶିଶୁର ଓଜନ ଗତିବିଧିକୁ ବିଶ୍ଳେଷଣ କରି ୩ ରୁ ୪ ସପ୍ତାହ ଆଗରୁ ଅଙ୍ଗନୱାଡି କର୍ମୀଙ୍କୁ ସତର୍କ କରାଏ, ଯାହାଦ୍ୱାରା ତୁରନ୍ତ ଘରକୁ ଯାଇ ପୁଷ୍ଟିକର ଖାଦ୍ୟ ଓ ଚିକିତ୍ସା ସହାୟତା ଦିଆଯାଇପାରିବ।',
    answerHi: 'प्रहरी (PRAHARI) सुचेता का एआई-आधारित प्रेडिक्टिव इंटेलिजेंस मॉड्यूल है जो बच्चे का वजन गंभीर रूप से कम होने से 3-4 सप्ताह पहले ही विकास में गिरावट (growth faltering) का पूर्वानुमान लगा लेता है और आंगनवाड़ी कार्यकर्ताओं को समय रहते घर जाकर पोषण सहायता देने के लिए सतर्क करता है।',
    citations: ['SUCHETA Reference Architecture Layer 5', 'Predictive Nutrition Modeling Pilot Odisha 2026'],
    keywords: ['prahari', 'prediction', 'growth faltering', 'malnutrition', 'stunting', 'ai sentinel', 'ପ୍ରହରୀ', 'ପୁଷ୍ଟିହୀନତା']
  },
  {
    id: 'KNOW-NIR-01',
    topic: 'NIRDHARA Golden Record & De-duplication',
    schemeId: 'nirdhara',
    questionEn: 'What is NIRDHARA Golden Record in the SUCHETA platform?',
    questionOr: 'ସୁଚେତା ପ୍ଲାଟଫର୍ମରେ ନିର୍ଦ୍ଧାରା (NIRDHARA) ଗୋଲ୍ଡେନ ରେକର୍ଡ କ’ଣ?',
    questionHi: 'सुचेता प्लेटफॉर्म में निर्धार (NIRDHARA) गोल्डन रिकॉर्ड क्या है?',
    answerEn: 'NIRDHARA provides a single, permanent, and protected Golden Record for every woman and child in Odisha across their entire 25-year life cycle (from pregnancy to preschool, school, adolescence, and SHG adulthood). It unites 11 fragmented legacy systems without rebuilding them, eliminating duplicate entries while ensuring no citizen is left out of due entitlements.',
    answerOr: 'ନିର୍ଦ୍ଧାରା ହେଉଛି ଓଡ଼ିଶାର ପ୍ରତ୍ୟେକ ମହିଳା ଓ ଶିଶୁଙ୍କ ପାଇଁ ଏକ ସ୍ଥାୟୀ ‘ଗୋଲ୍ଡେନ ରେକର୍ଡ’ (Golden Record) ଯାହା ଗର୍ଭାବସ୍ଥାରୁ ଆରମ୍ଭ କରି କିଶୋରୀ ଓ ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ (SHG) ସଦସ୍ୟା ହେବା ପର୍ଯ୍ୟନ୍ତ ସମସ୍ତ ତଥ୍ୟକୁ ଗୋଟିଏ ସୁରକ୍ଷିତ ରେକର୍ଡରେ ଯୋଡ଼ି ରଖେ।',
    answerHi: 'निर्धार (NIRDHARA) ओडिशा की प्रत्येक महिला और बच्चे के लिए एक स्थायी "गोल्डन रिकॉर्ड" प्रदान करता है, जो गर्भावस्था से लेकर स्वयं सहायता समूह (SHG) तक के 25 वर्षों के जीवन चक्र को 11 अलग-अलग प्रणालियों से जोड़कर एक एकल पहचान देता है।',
    citations: ['Life-Cycle Coverage Framework', 'e-Governance Advisory Assessment Odisha 2026'],
    keywords: ['nirdhara', 'golden record', 'identity', 'deduplication', 'lifecycle', 'ନିର୍ଦ୍ଧାରା', 'ଗୋଲ୍ଡେନ ରେକର୍ଡ']
  },
  {
    id: 'KNOW-RAK-01',
    topic: 'RAKHYA Child Protection & Privacy by Design',
    schemeId: 'rakhya',
    questionEn: 'How does RAKHYA protect children and maintain DPDP privacy compliance?',
    questionOr: 'ରାକ୍ଷା (RAKHYA) କିପରି ଶିଶୁ ସୁରକ୍ଷା ଓ ଡାଟା ଗୋପନୀୟତା ବଜାୟ ରଖେ?',
    questionHi: 'राख्या (RAKHYA) बच्चों की सुरक्षा और डेटा गोपनीयता कैसे सुनिश्चित करता है?',
    answerEn: 'RAKHYA is the digital case management module for child protection (child marriage prevention under PCM Act §16, school drop-out, and trafficking prevention). Under DPDP Act 2023 §9 and JJ Act 2015 §74, children’s personal identities are strictly masked by default (e.g. CH-******4821). Unmasking is permissible only by designated statutory officers with mandatory recorded legal justification and an immutable audit trail.',
    answerOr: 'ରାକ୍ଷା ହେଉଛି ଶିଶୁ ସୁରକ୍ଷା ଓ ବାଲ୍ୟବିବାହ ନିରୋଧ ପାଇଁ ଡିଜିଟାଲ୍ କେସ୍ ମ୍ୟାନେଜମେଣ୍ଟ। ଏଥିରେ ଶିଶୁର ପରିଚୟ ସର୍ବଦା ମାସ୍କ (Masked) ରହିଥାଏ (ଯଥା CH-******4821)। କେବଳ ଅଧିକୃତ ଅଧିକାରୀମାନେ ନିୟମାନୁସାରେ ଉପଯୁକ୍ତ କାରଣ ଦର୍ଶାଇ ଏହାକୁ ଉନ୍ମୋଚନ କରିପାରିବେ, ଯାହାର ଅଡିଟ୍ ଲଗ୍ ସଂରକ୍ଷିତ ରହେ।',
    answerHi: 'राख्या (RAKHYA) बाल संरक्षण और बाल विवाह रोकथाम का डिजिटल मॉड्यूल है। DPDP अधिनियम 2023 की धारा 9 के तहत बच्चों की पहचान डिफ़ॉल्ट रूप से मास्क (CH-******4821) रहती है। केवल अधिकृत अधिकारी ही कानूनी कारण दर्ज करके इसे देख सकते हैं जिसका ऑडिट रिकॉर्ड सुरक्षित रहता है।',
    citations: ['DPDP Act 2023 Section 9', 'JJ Act 2015 Section 74', 'PCM Act 2006 Section 16'],
    keywords: ['rakhya', 'child protection', 'masking', 'privacy', 'dpdp act', 'pcm act', 'child marriage', 'ରାକ୍ଷା']
  },
  {
    id: 'KNOW-PRAV-01',
    topic: 'PRAVAHA Benefit Ledger & NPCI Remediation',
    schemeId: 'pravaha',
    questionEn: 'What is PRAVAHA and how does it fix failed DBT payments?',
    questionOr: 'ପ୍ରବାହ (PRAVAHA) କ’ଣ ଏବଂ ଏହା ବିଫଳ ବ୍ୟାଙ୍କ ଟ୍ରାନ୍ସଫର କିପରି ସମାଧାନ କରେ?',
    questionHi: 'प्रवाह (PRAVAHA) क्या है और यह असफल डीबीटी भुगतान को कैसे ठीक करता है?',
    answerEn: 'PRAVAHA is the comprehensive payment integrity and entitlement tracking engine. It monitors the entire flow of funds across all schemes (outlay ₹18,957 Cr) from Sanction ➔ PFMS Treasury ➔ NPCI Bridge ➔ Bank Credit. When a payment fails due to inactive Aadhaar-NPCI mapping or IFSC updates, PRAVAHA automatically flags the exception, alerts the field supervisor, and triggers proactive remediation so no eligible woman is excluded.',
    answerOr: 'ପ୍ରବାହ ହେଉଛି ଡିବିଟି (DBT) ଅର୍ଥ ହସ୍ତାନ୍ତରର ସ୍ୱଚ୍ଛତା ତଦାରଖ ଇଞ୍ଜିନ। ଯଦି ବ୍ୟାଙ୍କରେ NPCI ସିଡିଂ ଅଭାବରୁ କାହାର ସୁଭଦ୍ରା କିମ୍ବା ମମତା କିସ୍ତି ଅଟକିଯାଏ, ପ୍ରବାହ ତୁରନ୍ତ ତାହାକୁ ଚିହ୍ନଟ କରି ସଂଶୋଧନ ପ୍ରକ୍ରିୟା ଆରମ୍ଭ କରେ।',
    answerHi: 'प्रवाह (PRAVAHA) ₹18,957 करोड़ के समग्र बजट का एंड-टू-एंड भुगतान ट्रैकिंग इंजन है। यह सुनिश्चित करता है कि एनपीसीआई (NPCI) मैपिंग या बैंक त्रुटि के कारण किसी भी पात्र महिला की किस्त न रुके, और समस्या आते ही फील्ड वर्कर को समाधान हेतु सूचित करता है।',
    citations: ['PFMS Treasury Integration Protocol', 'DBT Mission Odisha Guidelines'],
    keywords: ['pravaha', 'npci', 'payment failure', 'dbt', 'pfms', 'remediation', 'ledger', 'ପ୍ରବାହ', 'ବ୍ୟାଙ୍କ']
  }
];
