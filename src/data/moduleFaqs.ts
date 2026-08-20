export interface ModuleFAQItem {
  id: string;
  moduleId:
    | 'citizen'
    | 'nirdhara'
    | 'sathi'
    | 'drusti'
    | 'prahari'
    | 'rakhya'
    | 'pravaha'
    | 'schemes'
    | 'integrations'
    | 'transparency';
  category: string;
  categoryOdia?: string;
  categoryHindi?: string;
  question: string;
  questionOdia: string;
  questionHindi?: string;
  answer: string;
  answerOdia: string;
  answerHindi?: string;
  keySteps?: string[];
  keyStepsOdia?: string[];
  keyStepsHindi?: string[];
  tip?: string;
  tipOdia?: string;
  tipHindi?: string;
  helpline?: string;
  relatedModuleId?: string;
  officialRef?: string;
  tags: string[];
}

export const MODULE_FAQS_DATA: ModuleFAQItem[] = [
  // =========================================================================
  // 1. CITIZEN PORTAL & ENTITLEMENTS (citizen)
  // =========================================================================
  {
    id: 'faq-cit-subhadra-dates',
    moduleId: 'citizen',
    category: 'Subhadra Yojana',
    categoryOdia: 'ସୁଭଦ୍ରା ଯୋଜନା',
    categoryHindi: 'सुभद्रा योजना',
    question: 'When are the Subhadra Yojana installment payments credited to bank accounts?',
    questionOdia: 'ସୁଭଦ୍ରା ଯୋଜନାର କିସ୍ତି ଟଙ୍କା କେବେ ବ୍ୟାଙ୍କ ଖାତାରେ ଜମା ହୁଏ?',
    questionHindi: 'सुभद्रा योजना की किस्त राशि बैंक खाते में कब जमा होती है?',
    answer: 'Under Subhadra Yojana, eligible women in Odisha receive ₹10,000 annually in two equal installments of ₹5,000 each: the 1st installment on Rakhi Purnima and the 2nd installment on International Women’s Day (March 8). Over a 5-year period, each beneficiary receives a cumulative sum of ₹50,000 directly deposited via Aadhaar-seeded NPCI bank transfer.',
    answerOdia: 'ସୁଭଦ୍ରା ଯୋଜନାରେ ଯୋଗ୍ୟ ମହିଳାଙ୍କୁ ବାର୍ଷିକ ₹୧୦,୦୦୦ ଦୁଇଟି ସମାନ କିସ୍ତିରେ (ପ୍ରଥମ କିସ୍ତି: ପବିତ୍ର ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମା ଏବଂ ଦ୍ୱିତୀୟ କିସ୍ତି: ମାର୍ଚ୍ଚ ୮ ଅନ୍ତର୍ଜାତୀୟ ମହିଳା ଦିବସ) ₹୫,୦୦୦ ଲେଖାଏଁ ମିଳିଥାଏ। ୫ ବର୍ଷରେ ମୋଟ ₹୫୦,୦୦୦ ଆଧାର-ସିଡେଡ୍ ବ୍ୟାଙ୍କ ଖାତାରେ ଜମା ହୁଏ।',
    answerHindi: 'सुभद्रा योजना के तहत ओडिशा की पात्र महिलाओं को प्रति वर्ष ₹10,000 दो समान किस्तों (पहली किस्त: राखी पूर्णिमा एवं दूसरी किस्त: 8 मार्च अंतर्राष्ट्रीय महिला दिवस) में ₹5,000-₹5,000 सीधे आधार-सीडेड बैंक खाते में मिलते हैं। 5 वर्षों में कुल ₹50,000 प्राप्त होते हैं।',
    keySteps: [
      'Installment 1: Disbursed on auspicious Rakhi Purnima (₹5,000)',
      'Installment 2: Disbursed on International Women’s Day (March 8, ₹5,000)',
      'Payment verified via PFMS & IFMS Odisha single-debit transfer'
    ],
    keyStepsOdia: [
      'କିସ୍ତି ୧: ପବିତ୍ର ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମାରେ ପ୍ରଦାନ (₹୫,୦୦୦)',
      'କିସ୍ତି ୨: ଅନ୍ତର୍ଜାତୀୟ ମହିଳା ଦିବସ (୮ ମାର୍ଚ୍ଚ)ରେ ପ୍ରଦାନ (₹୫,୦୦୦)',
      'PFMS ଓ IFMS ମାଧ୍ୟମରେ ସିଧାସଳଖ ବ୍ୟାଙ୍କ ଖାତାକୁ ଜମା'
    ],
    keyStepsHindi: [
      'किस्त 1: राखी पूर्णिमा पर्व पर ₹5,000 का भुगतान',
      'किस्त 2: अंतर्राष्ट्रीय महिला दिवस (8 मार्च) पर ₹5,000 का भुगतान',
      'पीएफएमएस एवं ओड़िशा ट्रेजरी द्वारा सीधे बैंक खाते में जमा'
    ],
    tip: 'Ensure your Aadhaar is linked to your single-holder active bank account to prevent DBT failure.',
    tipOdia: 'ଡିବିଟି ବିଫଳତା ଏଡ଼ାଇବା ପାଇଁ ନିଜ ବ୍ୟାଙ୍କ ଖାତାକୁ ଆଧାର ସହିତ ସଂଯୋଗ (NPCI Seeding) କରନ୍ତୁ।',
    tipHindi: 'डीबीटी विफलता से बचने के लिए अपने बैंक खाते को आधार से एनपीसीआई पर सक्रिय रूप से लिंक रखें।',
    helpline: '14678 (Subhadra Helpline)',
    officialRef: 'WCD Dept Notification No. 18920/WCD',
    tags: ['subhadra', 'installment', 'rakhi', 'march 8', 'payment', 'dates']
  },
  {
    id: 'faq-cit-npci-fix',
    moduleId: 'citizen',
    category: 'DBT & Banking',
    categoryOdia: 'ଡିବିଟି ଓ ବ୍ୟାଙ୍କ ସମସ୍ୟା',
    categoryHindi: 'डीबीटी एवं बैंकिंग',
    question: 'How do I resolve a "Bank Account NPCI Seeding Failed" error in DBT payments?',
    questionOdia: 'ଡିବିଟି ପାଉଣାରେ "NPCI ଆଧାର ସିଡିଂ ବିଫଳ" ସମସ୍ୟାର ସମାଧାନ କିପରି କରିବେ?',
    questionHindi: 'डीबीटी भुगतान में "एनपीसीआई आधार सीडिंग विफल" त्रुटि को कैसे ठीक करें?',
    answer: 'A DBT rejection occurs when your bank account is not mapped to the NPCI (National Payments Corporation of India) Aadhaar mapper or is inactive. To fix this, visit your bank branch with your original Aadhaar and bank passbook, submit the "Aadhaar Mandate & NPCI Seeding Application Form", and request DBT activation. Once seeded, SUCHETA automatically retries pending disbursements in the subsequent treasury cycle.',
    answerOdia: 'ବ୍ୟାଙ୍କ ଖାତା NPCI ମ୍ୟାପରରେ ଆଧାର ସହିତ ସକ୍ରିୟ ନଥିଲେ ଡିବିଟି ପାଉଣା ଅଟକିଯାଏ। ସମାଧାନ ପାଇଁ ନିଜ ବ୍ୟାଙ୍କ ଶାଖାକୁ ଯାଇ ଆଧାର କାର୍ଡ ଓ ପାସବୁକ୍ ସହ "NPCI Seeding Mandate" ଫର୍ମ ଦାଖଲ କରନ୍ତୁ। ସଂଯୋଗ ହେବା ପରେ ପରବର୍ତ୍ତୀ ବ୍ୟାଚ୍‌ରେ ବାକି ଥିବା ଟଙ୍କା ସ୍ୱତଃ ଜମା ହୋଇଯିବ।',
    answerHindi: 'जब बैंक खाता एनपीसीआई मैपर पर सक्रिय नहीं होता, तब डीबीटी भुगतान रुक जाता है। इसे ठीक करने के लिए अपनी बैंक शाखा में आधार कार्ड और पासबुक के साथ "एनपीसीआई आधार सीडिंग मैंडेट" फॉर्म जमा करें। सीडिंग सक्रिय होते ही रुकी हुई राशि स्वतः जारी हो जाती है।',
    keySteps: [
      'Step 1: Download or collect the Aadhaar NPCI Seeding form from your bank.',
      'Step 2: Submit with self-attested Aadhaar photocopy & passbook.',
      'Step 3: Ask the branch executive to enable DBT receiving flag on your account.',
      'Step 4: Status updates within 48–72 hours on SUCHETA Citizen Ledger.'
    ],
    helpline: '155335 / 181',
    officialRef: 'RBI/2016-17/255 & NPCI DBT Circular No. 34',
    tags: ['npci', 'aadhaar seeding', 'failed dbt', 'bank rejection', 'pfms']
  },
  {
    id: 'faq-cit-grievance-sla',
    moduleId: 'citizen',
    category: 'Grievance Redressal',
    categoryOdia: 'ଅଭିଯୋଗ ନିବାରଣ (SLA)',
    categoryHindi: 'शिकायत निवारण (एसएलए)',
    question: 'What is the 7-Day SLA Grievance mechanism and how can I track my complaint?',
    questionOdia: '୭-ଦିନିଆ ସମାଧାନ ସେବା (7-Day SLA) କ’ଣ ଏବଂ ଅଭିଯୋଗ କିପରି ଟ୍ରାକ୍ କରିବେ?',
    questionHindi: '७-दिवसीय समाधान सेवा (7-Day SLA) क्या है और अपनी शिकायत कैसे ट्रैक करें?',
    answer: 'The Government of Odisha guarantees a strict 7-day Service Level Agreement (SLA) for resolving welfare scheme grievances. Once filed via the portal or 181 helpline, a unique tracking token (e.g. GRV-2026-XXXX) is generated. The grievance is automatically assigned to the Block Child Development Project Officer (CDPO). If unresolved within 5 days, it auto-escalates to the District Collector and State WCD Secretary.',
    answerOdia: 'ଓଡ଼ିଶା ସରକାରଙ୍କ ୭-ଦିନିଆ ସେବା ନିୟମ ଅନୁସାରେ ପ୍ରତ୍ୟେକ ଅଭିଯୋଗର ୭ ଦିନ ମଧ୍ୟରେ ସମାଧାନ ବାଧ୍ୟତାମୂଳକ। ଅଭିଯୋଗ ଦାଖଲ ପରେ ମିଳିଥିବା GRV ଟୋକନ୍ ଦ୍ୱାରା ଅନଲାଇନ୍ ଟ୍ରାକ୍ କରିପାରିବେ। ୫ ଦିନ ମଧ୍ୟରେ ସମାଧାନ ନହେଲେ ଏହା ସ୍ୱତଃ ଜିଲ୍ଲାପାଳଙ୍କ ନିକଟକୁ ଏସ୍କାଲେଟ୍ ହୁଏ।',
    answerHindi: 'ओडिशा सरकार के ७-दिवसीय सेवा गारंटी नियम के तहत हर शिकायत का ७ दिन में समाधान अनिवार्य है। शिकायत दर्ज करने पर मिलने वाले टोकन से स्थिति ट्रैक कर सकते हैं। ५ दिन में निस्तारण न होने पर मामला सीधे जिला कलेक्टर को अग्रेषित हो जाता है।',
    tip: 'Keep your Grievance Token Number safe. SMS alerts are dispatched at every escalation stage.',
    tipOdia: 'ଅଭିଯୋଗ ଟୋକନ୍ ନମ୍ବର ସାଇତି ରଖନ୍ତୁ; ପ୍ରତ୍ୟେକ ସ୍ତରରେ ମୋବାଇଲକୁ SMS ସୂଚନା ଆସିବ।',
    tipHindi: 'शिकायत टोकन संख्या सुरक्षित रखें; हर चरण पर मोबाइल पर एसएमएस अलर्ट प्राप्त होता है।',
    helpline: '181 (Women Helpline) / 1098 (Childline)',
    tags: ['grievance', 'sla', '7 days', 'tracking', 'complaint', 'cdpo']
  },
  {
    id: 'faq-cit-golden-id-privacy',
    moduleId: 'citizen',
    category: 'Golden Record & Privacy',
    categoryOdia: 'ଗୋଲ୍ଡେନ୍ ଆଇଡି ଓ ଗୋପନୀୟତା',
    categoryHindi: 'गोल्डन आईडी एवं गोपनीयता',
    question: 'What is the Golden Record ID (NIR-OD-...) and how does it protect my family’s privacy?',
    questionOdia: 'ଗୋଲ୍ଡେନ୍ ରେକର୍ଡ ଆଇଡି (NIR-OD-...) କ’ଣ ଏବଂ ଏହା କିପରି ପରିବାରର ତଥ୍ୟ ସୁରକ୍ଷିତ ରଖେ?',
    questionHindi: 'गोल्डन रिकॉर्ड आईडी (NIR-OD-...) क्या है और यह परिवार के डेटा की सुरक्षा कैसे करता है?',
    answer: 'The Golden Record ID (NIR-OD-YYYY-XXXXX) is a unified, privacy-safe identifier created under the NIRDHARA master data engine. In compliance with the Digital Personal Data Protection (DPDP) Act 2023 §9, actual Aadhaar numbers and bank details are cryptographically tokenized and never exposed publicly. It connects all 9 welfare schemes to your household with zero repeated paperwork.',
    answerOdia: 'ଗୋଲ୍ଡେନ୍ ରେକର୍ଡ ଆଇଡି ହେଉଛି ନିର୍ଦ୍ଧାରା ବ୍ୟବସ୍ଥାର ଏକୀକୃତ ସୁରକ୍ଷିତ ପରିଚୟ। DPDP ଆଇନ ଅନୁସାରେ ଆଧାର ଓ ବ୍ୟାଙ୍କ ତଥ୍ୟକୁ ସୁରକ୍ଷିତ ରଖି ବିଭିନ୍ନ ଯୋଜନାର ଲାଭ ବିନା ବାରମ୍ବାର ଦାଖଲରେ ଉପଲବ୍ଧ କରାଏ।',
    answerHindi: 'गोल्डन रिकॉर्ड आईडी निर्धार प्रणाली द्वारा जारी एक सुरक्षित डिजिटल पहचान है। डीपीडीपी अधिनियम 2023 §9 के तहत आधार एवं बैंक विवरण सुरक्षित रहते हैं और बार-बार दस्तावेज़ जमा किए बिना सभी योजनाओं का लाभ मिलता है।',
    tags: ['golden record', 'privacy', 'dpdp', 'security', 'digital id']
  },

  // =========================================================================
  // 2. NIRDHARA - MASTER DATA MANAGEMENT (nirdhara)
  // =========================================================================
  {
    id: 'faq-nir-what-is-mdm',
    moduleId: 'nirdhara',
    category: 'Architecture & Deduplication',
    categoryOdia: 'ନିର୍ଦ୍ଧାରା କାର୍ଯ୍ୟପ୍ରଣାଳୀ',
    categoryHindi: 'कार्यप्रणाली एवं वास्तुकला',
    question: 'How does NIRDHARA create a single Golden Record without replacing legacy department silos?',
    questionOdia: 'ନିର୍ଦ୍ଧାରା ପୁରୁଣା ବିଭାଗୀୟ ଡାଟାବେସ୍ ନବଦଳାଇ କିପରି ଗୋଟିଏ ଗୋଲ୍ଡେନ୍ ରେକର୍ଡ ଗଠନ କରେ?',
    questionHindi: 'निर्धार पुराने विभागीय डेटाबेस को बदले बिना एकीकृत गोल्डन रिकॉर्ड कैसे बनाता है?',
    answer: 'NIRDHARA acts as an intelligent Master Data Management (MDM) orchestration layer across 11 government databases (Poshan Tracker, MAMATA, Subhadra, e-PDS Ration, NFSA, Mission Shakti, etc.). Instead of rewriting legacy databases, it reads data feeds via standardized APIs, resolves phonetic spelling variances in Odia and English using deterministic and probabilistic matching (Jaro-Winkler & Levenshtein algorithms), and links them into a single canonical Golden Record.',
    answerOdia: 'ନିର୍ଦ୍ଧାରା ୧୧ଟି ସରକାରୀ ଡାଟାବେସ୍‌କୁ ସଂଯୋଗ କରି ଏକ କେନ୍ଦ୍ରୀୟ MDM ଲେୟାର ଭାବରେ କାର୍ଯ୍ୟ କରେ। ପୁରୁଣା ସଫ୍ଟୱେର୍ ନବଦଳାଇ ଏହା ଆଧୁନିକ ମ୍ୟାଚିଂ ଆଲଗୋରିଦମ୍ ସାହାଯ୍ୟରେ ଓଡ଼ିଆ ଓ ଇଂରାଜୀ ନାମ ଏବଂ ଠିକଣା ଯାଞ୍ଚ କରି ଗୋଟିଏ ସ୍ୱଚ୍ଛ ରେକର୍ଡ ପ୍ରସ୍ତୁତ କରେ।',
    answerHindi: 'निर्धार 11 सरकारी डेटाबेस के ऊपर एक मास्टर डेटा मैनेजमेंट लेयर की तरह काम करता है। यह लेगेसी सिस्टम को बदले बिना एल्गोरिदम द्वारा नामों और पतों की विसंगतियों को ठीक कर एकल प्रमाणित गोल्डन रिकॉर्ड तैयार करता है।',
    officialRef: 'Odisha State Data Policy & MDM Framework 2025',
    tags: ['nirdhara', 'mdm', 'deduplication', 'golden record', 'matching', 'apis']
  },
  {
    id: 'faq-nir-merge-split-protocol',
    moduleId: 'nirdhara',
    category: 'Record Management',
    categoryOdia: 'ରେକର୍ଡ ସଂଯୋଗ ଓ ଅଲଗା ପ୍ରକ୍ରିୟା',
    categoryHindi: 'रिकॉर्ड विलय एवं पृथक्करण',
    question: 'What is the supervisor protocol for merging or splitting duplicate beneficiary records?',
    questionOdia: 'ଡୁପ୍ଲିକେଟ୍ ରେକର୍ଡ ମିଶ୍ରଣ (Merge) କିମ୍ବା ପୃଥକ (Split) କରିବା ପାଇଁ ସୁପରଭାଇଜର ପ୍ରୋଟୋକଲ କ’ଣ?',
    questionHindi: 'डुप्लिकेट लाभार्थी रिकॉर्ड के विलय (Merge) अथवा पृथक्करण (Split) का पर्यवेक्षक प्रोटोकॉल क्या है?',
    answer: 'When NIRDHARA flags a match confidence between 75% and 94%, it queues the case for human verification. The CDPO/Supervisor inspects demographic identifiers, photo tokens, and ASHA/Anganwadi physical verification notes. To approve a merge, the officer must record a mandatory digital audit justification. If a record was erroneously merged in the past, an authorized officer can execute a reversible 1-click Split with immutable blockchain audit logs.',
    answerOdia: '୭୫% ରୁ ୯୪% ମ୍ୟାଚ୍ କନଫିଡେନ୍ସ ଥିବା ରେକର୍ଡଗୁଡ଼ିକ ସୁପରଭାଇଜରଙ୍କ ଯାଞ୍ଚ ପାଇଁ କ୍ୟୁରେ ରହେ। କ୍ଷେତ୍ରସ୍ତରୀୟ ଯାଞ୍ଚ ପରେ ଅଡିଟ୍ କାରଣ ଲେଖି ରେକର୍ଡ ମିଶ୍ରଣ କରାଯାଏ। ଭୁଲ୍ ହୋଇଥିଲେ ଏହାକୁ ପୁଣି ସ୍ପ୍ଲିଟ୍ (Split) କରାଯାଇପାରିବ।',
    answerHindi: '75% से 94% मैच आत्मविश्वास वाले मामलों को मानवीय सत्यापन के लिए भेजा जाता है। सीडीपीओ/पर्यवेक्षक द्वारा भौतिक सत्यापन पश्चात ऑडिट टिप्पणी दर्ज कर रिकॉर्ड विलय किया जाता है। आवश्यकता पड़ने पर इसे सुरक्षित रूप से विभाजित भी किया जा सकता है।',
    tags: ['merge', 'split', 'audit', 'duplicate', 'confidence score', 'supervisor']
  },
  {
    id: 'faq-nir-dpdp-compliance',
    moduleId: 'nirdhara',
    category: 'Legal & Privacy',
    categoryOdia: 'ଆଇନଗତ ଓ ତଥ୍ୟ ସୁରକ୍ଷା',
    categoryHindi: 'कानूनी एवं डेटा सुरक्षा',
    question: 'How does NIRDHARA enforce Section 9 of the DPDP Act 2023 for children and women?',
    questionOdia: 'ନିର୍ଦ୍ଧାରା କିପରି ଶିଶୁ ଏବଂ ମହିଳାଙ୍କ ତଥ୍ୟ ସୁରକ୍ଷା ପାଇଁ DPDP ଆଇନର ଧାରା ୯ ପାଳନ କରେ?',
    questionHindi: 'निर्धार बच्चों और महिलाओं के डेटा संरक्षण के लिए डीपीडीपी अधिनियम 2023 की धारा 9 का अनुपालन कैसे करता है?',
    answer: 'Under Section 9 of the Digital Personal Data Protection Act 2023, processing of personal data of children requires verifiable parental consent and prohibits behavioral tracking or targeted ads. NIRDHARA strictly enforces role-based access control (RBAC), end-to-end tokenization of Aadhaar/Bank details, auto-masking on screen displays, and non-disclosure of child identities pursuant to JJ Act §74.',
    answerOdia: 'DPDP ଆଇନ ଧାରା ୯ ଏବଂ ଶିଶୁ ନ୍ୟାୟ ଆଇନ (JJ Act §74) ଅନୁସାରେ ଶିଶୁଙ୍କ ବ୍ୟକ୍ତିଗତ ତଥ୍ୟ ଓ ପରିଚୟ ସମ୍ପୂର୍ଣ୍ଣ ଗୋପନୀୟ ରଖାଯାଏ ଏବଂ କେବଳ ଅନୁମୋଦିତ ଅଧିକାରୀ ହିଁ ସୀମିତ ଅଧିକାର ପାଆନ୍ତି।',
    answerHindi: 'डीपीडीपी अधिनियम की धारा 9 और किशोर न्याय अधिनियम §74 के तहत बच्चों के व्यक्तिगत डेटा को पूरी तरह एन्क्रिप्ट व मास्क रखा जाता है। कोई भी अनाधिकृत व्यक्ति इसे नहीं देख सकता।',
    officialRef: 'DPDP Act 2023 (Act No. 22 of 2023) §9',
    tags: ['dpdp', 'section 9', 'jj act', 'consent', 'masking', 'child safety']
  },

  // =========================================================================
  // 3. SATHI - ANGANWADI WORKER FIELD APP (sathi)
  // =========================================================================
  {
    id: 'faq-sat-offline-sync',
    moduleId: 'sathi',
    category: 'Offline Operations',
    categoryOdia: 'ଅଫଲାଇନ୍ କାର୍ଯ୍ୟ ଓ ସିଙ୍କ୍',
    categoryHindi: 'ऑफलाइन कार्य एवं सिंक',
    question: 'How does the SATHI app operate and sync data in remote zero-network tribal hamlets?',
    questionOdia: 'ନେଟୱାର୍କ ନଥିବା ଦୁର୍ଗମ ଆଦିବାସୀ ଅଞ୍ଚଳରେ ସାଥୀ (SATHI) ଆପ୍ କିପରି ଅଫଲାଇନ୍ କାର୍ଯ୍ୟ କରେ?',
    questionHindi: 'बिना नेटवर्क वाले सुदूर आदिवासी क्षेत्रों में साथी (SATHI) ऐप ऑफलाइन कैसे काम करता है?',
    answer: 'SATHI utilizes an embedded SQLite and local storage architecture with Conflict-Free Replicated Data Types (CRDTs). Anganwadi workers can record daily attendance, enter child height/weight measurements, and issue Take-Home Ration (Chhatua) without internet connectivity. When the device enters a cellular or Wi-Fi zone, background bi-directional sync pushes queued transactions to the State Data Lake with automatic timestamp conflict resolution.',
    answerOdia: 'ସାଥୀ ଆପ୍ ସମ୍ପୂର୍ଣ୍ଣ ଅଫଲାଇନ୍ ସୁବିଧାଯୁକ୍ତ। ଇଣ୍ଟରନେଟ୍ ନଥିବା ସମୟରେ ମଧ୍ୟ ଅଙ୍ଗନୱାଡି କର୍ମୀ ଉପସ୍ଥାନ, ଶିଶୁ ଓଜନ/ଉଚ୍ଚତା ମାପ ଏବଂ ଛତୁଆ ବଣ୍ଟନ ତଥ୍ୟ ରେକର୍ଡ କରିପାରିବେ। ନେଟୱାର୍କ ଆସିବା କ୍ଷଣି ସମସ୍ତ ତଥ୍ୟ ସ୍ୱତଃ କେନ୍ଦ୍ରୀୟ ସର୍ଭରରେ ସିଙ୍କ୍ (Sync) ହୋଇଯାଏ।',
    answerHindi: 'साथी ऐप पूरी तरह ऑफलाइन काम करने में सक्षम है। इंटरनेट न होने पर भी दैनिक उपस्थिति, बच्चों का वजन-कद और छतुआ वितरण दर्ज किया जा सकता है। नेटवर्क मिलते ही सारा डेटा सुरक्षित रूप से सिंक हो जाता है।',
    keySteps: [
      'Record beneficiary measurements and visits completely offline.',
      'Data is encrypted locally on the tablet/smartphone with AES-256.',
      'Sync indicator displays pending records count.',
      'Auto-sync triggers as soon as internet connection is detected.'
    ],
    tags: ['sathi', 'offline', 'sync', 'anganwadi worker', 'sqlite', 'zero connectivity']
  },
  {
    id: 'faq-sat-who-zscore',
    moduleId: 'sathi',
    category: 'Growth & Nutrition',
    categoryOdia: 'ଶିଶୁ ବୃଦ୍ଧି ଓ ପୋଷଣ ମାପ',
    categoryHindi: 'शिशु विकास एवं पोषण गणना',
    question: 'How does the WHO Z-score calculator classify child nutrition status in SATHI?',
    questionOdia: 'ସାଥୀ ଆପ୍‌ରେ WHO Z-Score କିପରି ଶିଶୁର ପୋଷଣ ସ୍ଥିତି ନିର୍ଦ୍ଧାରଣ କରେ?',
    questionHindi: 'साथी ऐप में डब्ल्यूएचओ जेड-स्कोर कैसे बाल पोषण स्थिति का वर्गीकरण करता है?',
    answer: 'SATHI automatically calculates the Weight-for-Age, Height-for-Age, and Weight-for-Height Z-scores using official WHO Multicentre Growth Reference Standards. Classification thresholds: 1) Normal: Z-score > -2 SD, 2) Moderate Acute Malnutrition (MAM): -3 SD to -2 SD (triggers 4 extra eggs/week & THR), 3) Severe Acute Malnutrition (SAM): < -3 SD or MUAC < 115mm (triggers immediate NRC referral protocol).',
    answerOdia: 'ସାଥୀ ଆପ୍ WHO ମାନଦଣ୍ଡ ଅନୁଯାୟୀ ଶିଶୁର ଓଜନ ଓ ଉଚ୍ଚତା ଭିତ୍ତିରେ Z-Score ହିସାବ କରେ: ସାଧାରଣ (Normal > -2 SD), ମଧ୍ୟମ କୁପୋଷଣ (MAM: -2 ରୁ -3 SD, ଅତିରିକ୍ତ ଅଣ୍ଡା ଓ ଛତୁଆ), ଗୁରୁତର କୁପୋଷଣ (SAM: < -3 SD, NRC ରେଫରାଲ୍)।',
    answerHindi: 'साथी ऐप डब्ल्यूएचओ मानकों के अनुसार जेड-स्कोर निकालता है: सामान्य (> -2 SD), मध्यम कुपोषण (एमएएम: -2 से -3 SD, अतिरिक्त अंडे व राशन), गंभीर कुपोषण (एसएएम: < -3 SD, तुरंत एनआरसी रेफरल)।',
    tags: ['zscore', 'sam', 'mam', 'who', 'growth chart', 'muac', 'nrc']
  },
  {
    id: 'faq-sat-voice-notes',
    moduleId: 'sathi',
    category: 'Smart Tools',
    categoryOdia: 'ଓଡ଼ିଆ ଭଏସ୍ ନୋଟ୍ସ',
    categoryHindi: 'ओड़िया वॉयस नोट्स',
    question: 'How does the Odia Voice Notes feature assist Anganwadi workers during field visits?',
    questionOdia: 'ଗୃହ ପରିଦର୍ଶନ ସମୟରେ ଓଡ଼ିଆ ଭଏସ୍ ନୋଟ୍ସ ଅଙ୍ଗନୱାଡି କର୍ମୀଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରେ?',
    questionHindi: 'गृह भ्रमण के दौरान ओड़िया वॉयस नोट्स आंगनवाड़ी कार्यकर्ताओं की मदद कैसे करता है?',
    answer: 'Anganwadi workers can speak observations naturally in colloquial Odia (e.g. "ପିଲାର ଝାଡ଼ା ହେଉଛି, ଓଆରଏସ ଦିଆଗଲା"). SATHI uses an on-device lightweight Odia speech engine to transcribe speech into structured medical observations, creating an actionable clinical follow-up task without tedious manual typing.',
    answerOdia: 'କର୍ମୀମାନେ ଲେଖିବା ପରିବର୍ତ୍ତେ ନିଜ ମାତୃଭାଷା ଓଡ଼ିଆରେ କଥା ହୋଇ ଭଏସ୍ ରେକର୍ଡ କରିପାରିବେ। ଆପ୍ ଏହାକୁ ତୁରନ୍ତ ଟେକ୍ସଟ୍ ଏବଂ ଟାସ୍କରେ ପରିଣତ କରିଦିଏ।',
    answerHindi: 'कार्यकर्ता लिखने के बजाय बोलकर ओड़िया में वॉयस नोट रिकॉर्ड कर सकती हैं। ऐप इसे तुरंत लिखित प्रारूप और अनुवर्ती कार्य में बदल देता है।',
    tags: ['voice notes', 'odia speech', 'field visit', 'smart typing', 'transcription']
  },

  // =========================================================================
  // 4. DRUSTI - GEOSPATIAL GIS & 30-DISTRICT ANALYTICS (drusti)
  // =========================================================================
  {
    id: 'faq-dru-gis-mapping',
    moduleId: 'drusti',
    category: 'GIS & Spatial Analytics',
    categoryOdia: 'ଭୂ-ସ୍ଥାନିକ ମ୍ୟାପିଂ (GIS)',
    categoryHindi: 'भू-स्थानिक मैपिंग (जीआईएस)',
    question: 'How are 72,587 Anganwadi Centres and 314 blocks mapped in DRUSTI GIS?',
    questionOdia: 'ଦୃଷ୍ଟି (DRUSTI) GIS ରେ ରାଜ୍ୟର ୭୨,୫୮୭ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ର ଓ ୩୧୪ ବ୍ଲକ୍ କିପରି ମ୍ୟାପ୍ ହୋଇଛି?',
    questionHindi: 'दृष्टि (DRUSTI) जीआईएस में 72,587 आंगनवाड़ी केंद्र और 314 ब्लॉक कैसे मैप किए गए हैं?',
    answer: 'DRUSTI incorporates multi-layer geospatial mapping powered by Odisha Space Applications Centre (ORSAC) satellite basemaps. Each of the 72,587 AWCs is geocoded with high-precision lat/long coordinates, building infrastructure telemetry (own pucca building, piped drinking water, solar lighting, child toilets), and demographic service radius overlay.',
    answerOdia: 'ଦୃଷ୍ଟି ପୋର୍ଟାଲ ORSAC ଉପଗ୍ରହ ମାନଚିତ୍ର ସହିତ ସଂଯୋଗ ହୋଇ ପ୍ରତ୍ୟେକ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରର ଅବସ୍ଥିତି, ପକ୍କା ଗୃହ, ପାନୀୟ ଜଳ, ବିଦ୍ୟୁତ୍ ଏବଂ ଶିଶୁ ଶୌଚାଳୟର ସ୍ଥିତି ଲାଇଭ୍ ଦେଖାଏ।',
    answerHindi: 'दृष्टि पोर्टल ओरसैक सैटेलाइट मैप्स द्वारा संचालित है, जहां हर आंगनवाड़ी की सटीक स्थिति, पक्का भवन, पेयजल, बिजली और शौचालय की उपलब्धता का वास्तविक समय में नक्शा दिखता है।',
    tags: ['drusti', 'gis', 'orsac', 'awc mapping', 'infrastructure', 'geospatial']
  },
  {
    id: 'faq-dru-vulnerability-index',
    moduleId: 'drusti',
    category: 'Decision Support',
    categoryOdia: 'ଜିଲ୍ଲା କଲେକ୍ଟର ଡ୍ୟାସବୋର୍ଡ',
    categoryHindi: 'जिला कलेक्टर डैशबोर्ड',
    question: 'How is the Composite Vulnerability Index (CVI) computed for district prioritization?',
    questionOdia: 'ଜିଲ୍ଲାଗୁଡ଼ିକର ଅଗ୍ରାଧିକାର ନିର୍ଦ୍ଧାରଣ ପାଇଁ ମିଳିତ ଅସୁରକ୍ଷିତତା ସୂଚକାଙ୍କ (CVI) କିପରି ନିର୍ଣ୍ଣୟ ହୁଏ?',
    questionHindi: 'जिलों की प्राथमिकता तय करने के लिए समग्र संवेदनशीलता सूचकांक (सीवीआई) की गणना कैसे होती है?',
    answer: 'The CVI is calculated on a 0–100 scale using weighted composite metrics: 1) Stunting and Wasting Prevalence (35%), 2) Tribal/PVTG Concentration (25%), 3) Maternal Under-nutrition (20%), and 4) DBT & Nutrition Saturation Gap (20%). High-priority red-zone pockets enable District Collectors to redirect resources to aspirational blocks.',
    answerOdia: 'CVI ସୂଚକାଙ୍କ ଶିଶୁ କୁପୋଷଣ ହାର, ଜନଜାତି ବହୁଳତା, ମାତୃ ସ୍ୱାସ୍ଥ୍ୟ ଏବଂ ସରକାରୀ ଯୋଜନା ପହଞ୍ଚି ନଥିବା ତଥ୍ୟକୁ ଆଧାର କରି ୦ ରୁ ୧୦୦ ସ୍କୋରରେ ହିସାବ କରାଯାଏ।',
    answerHindi: 'सीवीआई सूचकांक कुपोषण दर, आदिवासी जनसंख्या, मातृ स्वास्थ्य और योजनाओं की पहुंच के अंतर को मिलाकर 0 से 100 के पैमाने पर तय किया जाता है।',
    officialRef: 'WCD Odisha Aspirational Blocks Strategic Plan 2026',
    tags: ['cvi', 'vulnerability', 'collector', 'mayurbhanj', 'malkangiri', 'tribal']
  },

  // =========================================================================
  // 5. PRAHARI - PREDICTIVE AI NUTRITION SENTINEL (prahari)
  // =========================================================================
  {
    id: 'faq-pra-early-warning',
    moduleId: 'prahari',
    category: 'Predictive AI',
    categoryOdia: 'ପୂର୍ବାନୁମାନ ଭିତ୍ତିକ AI',
    categoryHindi: 'भविष्यसूचक एआई',
    question: 'How does PRAHARI predict child malnutrition 3–4 weeks before clinical onset?',
    questionOdia: 'ପ୍ରହରୀ (PRAHARI) କିପରି କୁପୋଷଣ ହେବାର ୩–୪ ସପ୍ତାହ ପୂର୍ବରୁ ଚିହ୍ନଟ କରେ?',
    questionHindi: 'प्रहरी (PRAHARI) कुपोषण के लक्षण दिखने से ३–४ सप्ताह पूर्व पहचान कैसे करता है?',
    answer: 'PRAHARI analyzes multi-dimensional longitudinal health trajectories using gradient-boosted decision models. By correlating monthly growth velocity deceleration, seasonal diarrhea/fever spikes, household food security indicators, maternal hemoglobin levels, and sibling malnutrition history, PRAHARI computes a Malnutrition Velocity Risk Index (MVRI). An MVRI > 0.70 triggers preemptive supplementary eggs and supportive AWW visits before the child deteriorates into SAM.',
    answerOdia: 'ପ୍ରହରୀ AI ଶିଶୁର ମାସିକ ଓଜନ ବୃଦ୍ଧିର ଗତି, ଋତୁକାଳୀନ ରୋଗ, ମାଆର ରକ୍ତହୀନତା ଏବଂ ପରିବାରର ଖାଦ୍ୟ ସ୍ଥିତିକୁ ବିଶ୍ଳେଷଣ କରି କୁପୋଷଣ ହେବା ପୂର୍ବରୁ ସତର୍କ କରାଏ, ଯାହାଦ୍ୱାରା ଆଗୁଆ ଅତିରିକ୍ତ ପୋଷଣ ଯୋଗାଇ ଦିଆଯାଏ।',
    answerHindi: 'प्रहरी एआई मासिक वृद्धि दर, मौसमी बीमारी, माता के हीमोग्लोबिन और पारिवारिक स्थिति का विश्लेषण कर 3-4 सप्ताह पहले जोखिम की पहचान करता है, जिससे बच्चे को गंभीर कुपोषण से बचाया जा सके।',
    officialRef: 'Odisha AI in Nutrition Clinical Protocol (92.4% Pilot Accuracy)',
    tags: ['prahari', 'predictive ai', 'growth faltering', 'early warning', 'mvri', 'sam prevention']
  },
  {
    id: 'faq-pra-clinical-boundary',
    moduleId: 'prahari',
    category: 'Safety & Ethics',
    categoryOdia: 'ନିରାପତ୍ତା ଓ ନୀତିଶାସ୍ତ୍ର',
    categoryHindi: 'सुरक्षा एवं नीतिशास्त्र',
    question: 'Does PRAHARI replace doctors or medical diagnosis at Nutrition Rehabilitation Centres (NRC)?',
    questionOdia: 'ପ୍ରହରୀ AI ଡାକ୍ତର କିମ୍ବା NRC ଚିକିତ୍ସକଙ୍କ ସ୍ଥାନ ନିଏ କି?',
    questionHindi: 'क्या प्रहरी एआई डॉक्टरों या पोषण पुनर्वास केंद्रों (एनआरसी) के विशेषज्ञों का स्थान लेता है?',
    answer: 'No. PRAHARI is an early-stage screening and decision-support sentinel tool designed solely to assist frontline workers (Anganwadi SATHI and ASHA). Clinical diagnoses, medical prescriptions, and inpatient admissions at Nutrition Rehabilitation Centres (NRC) remain strictly under the authority of qualified medical practitioners and pediatricians.',
    answerOdia: 'ନା, ପ୍ରହରୀ କୌଣସି ଡାକ୍ତରଙ୍କ ବିକଳ୍ପ ନୁହେଁ। ଏହା କେବଳ କର୍ମୀମାନଙ୍କୁ ପ୍ରାରମ୍ଭିକ ସତର୍କତା ଦେଇ ସହାୟତା କରେ; ଚିକିତ୍ସା ଓ ନିଷ୍ପତ୍ତି କେବଳ ଡାକ୍ତରଙ୍କ ଦ୍ୱାରା ନିଆଯାଏ।',
    answerHindi: 'नहीं, प्रहरी किसी डॉक्टर का विकल्प नहीं है। यह केवल अग्रिम पंक्ति के कार्यकर्ताओं को पूर्व-चेतावनी देने वाला सहायक टूल है; चिकित्सीय निर्णय डॉक्टर ही लेते हैं।',
    tags: ['clinical boundary', 'ai ethics', 'nrc', 'pediatrician', 'screening']
  },

  // =========================================================================
  // 6. RAKHYA - CHILD PROTECTION & DPDP SHIELD (rakhya)
  // =========================================================================
  {
    id: 'faq-rak-jj-act-compliance',
    moduleId: 'rakhya',
    category: 'Child Protection Law',
    categoryOdia: 'ଶିଶୁ ସୁରକ୍ଷା ଆଇନ',
    categoryHindi: 'बाल संरक्षण कानून',
    question: 'How does RAKHYA comply with Section 74 of the Juvenile Justice (JJ) Act?',
    questionOdia: 'ରକ୍ଷା (RAKHYA) କିପରି ଶିଶୁ ନ୍ୟାୟ ଆଇନ (JJ Act) ର ଧାରା ୭୪ ପାଳନ କରେ?',
    questionHindi: 'रक्षा (RAKHYA) किशोर न्याय (जेजे) अधिनियम की धारा 74 का पालन कैसे करता है?',
    answer: 'Section 74 of the Juvenile Justice (Care and Protection of Children) Act prohibits the disclosure of child identity in any media or portal. RAKHYA strictly redacts child names, photos, family addresses, and institution names from all public and non-authorized officer views. Only certified Child Welfare Committees (CWCs), Juvenile Justice Boards (JJBs), and designated District Child Protection Officers (DCPOs) can view protected case files with full cryptographic audit logging.',
    answerOdia: 'ଶିଶୁ ନ୍ୟାୟ ଆଇନ ଧାରା ୭୪ ଅନୁସାରେ କୌଣସି ସୁରକ୍ଷା ଆବଶ୍ୟକ କରୁଥିବା ଶିଶୁର ନାମ, ଫଟୋ କିମ୍ବା ଠିକଣା ପ୍ରକାଶ କରାଯାଇପାରିବ ନାହିଁ। ରକ୍ଷା ମଡ୍ୟୁଲ୍ ଏହାକୁ ସମ୍ପୂର୍ଣ୍ଣ ମାସ୍କ (Masked) ରଖି କେବଳ CWC ଓ DCPO ମାନଙ୍କୁ ଅନୁମତି ଦିଏ।',
    answerHindi: 'किशोर न्याय अधिनियम की धारा 74 के तहत किसी भी बच्चे की पहचान सार्वजनिक नहीं की जा सकती। रक्षा मॉड्यूल में बच्चों के नाम व पते पूरी तरह गोपनीय रहते हैं और केवल बाल कल्याण समिति (सीडब्ल्यूसी) को ही अधिकृत पहुंच मिलती है।',
    officialRef: 'JJ Act 2015 §74 & Odisha Child Protection Rules',
    helpline: '1098 (Childline 24x7)',
    tags: ['rakhya', 'jj act', 'section 74', 'cwc', 'trackchild', 'dcpo', 'childline']
  },
  {
    id: 'faq-rak-sos-workflow',
    moduleId: 'rakhya',
    category: 'Emergency Response',
    categoryOdia: 'ଜରୁରୀକାଳୀନ SOS ପ୍ରକ୍ରିୟା',
    categoryHindi: 'आपातकालीन एसओएस प्रक्रिया',
    question: 'What happens when an Emergency Child SOS (1098) alert is triggered in RAKHYA?',
    questionOdia: 'ରକ୍ଷା ପୋର୍ଟାଲରେ ଏମରଜେନ୍ସି SOS (1098) ଆଲର୍ଟ ଆସିଲେ କ’ଣ କାର୍ଯ୍ୟାନୁଷ୍ଠାନ ହୁଏ?',
    questionHindi: 'रक्षा पोर्टल पर आपातकालीन बाल एसओएस (1098) अलर्ट आने पर क्या कार्रवाई होती है?',
    answer: 'When a distress call is logged via Childline 1098 or the emergency button, RAKHYA generates a Tier-1 Critical Red Ticket. The nearest District Child Protection Unit (DCPU), local Police Special Juvenile Police Unit (SJPU), and village Child Protection Committee (CPC) receive immediate broadcast alerts with automated GPS mapping to initiate on-ground rescue within 2 hours.',
    answerOdia: '୧୦୯୮ କିମ୍ବା SOS ବଟନ୍ ଚିପିବା ମାତ୍ରେ ତୁରନ୍ତ ରେଡ୍ ଆଲର୍ଟ ଜାରି ହୁଏ। ନିକଟସ୍ଥ DCPU, ଶିଶୁ ସୁରକ୍ଷା ପୋଲିସ ଏବଂ ଅଙ୍ଗନୱାଡି କର୍ମୀ ୨ ଘଣ୍ଟା ମଧ୍ୟରେ ଉଦ୍ଧାର ପାଇଁ ପହଞ୍ଚନ୍ତି।',
    answerHindi: '1098 या एसओएस अलर्ट मिलते ही 2 घंटे के भीतर जिला बाल संरक्षण इकाई (डीसीपीयू) और विशेष पुलिस टीम मौके पर पहुंचकर बच्चे की सुरक्षा सुनिश्चित करती है।',
    helpline: '1098 (Toll-Free Childline)',
    tags: ['sos', 'emergency', '1098', 'rescue', 'dcpu', 'child protection']
  },

  // =========================================================================
  // 7. PRAVAHA - DBT LEDGER & PFMS TREASURY (pravaha)
  // =========================================================================
  {
    id: 'faq-pra-3point-reconciliation',
    moduleId: 'pravaha',
    category: 'Treasury & PFMS',
    categoryOdia: 'ଟ୍ରେଜେରୀ ଓ ପିଏଫଏମଏସ ଯାଞ୍ଚ',
    categoryHindi: 'ट्रेजरी एवं पीएफएमएस मिलान',
    question: 'How does the 3-Point Reconciliation in PRAVAHA ensure zero leakages in DBT payments?',
    questionOdia: 'ପ୍ରବାହ (PRAVAHA) ରେ ୩-ପଏଣ୍ଟ ଯାଞ୍ଚ କିପରି ଡିବିଟି ପାଉଣାରେ ହେରଫେର ରୋକିଥାଏ?',
    questionHindi: 'प्रवाह (PRAVAHA) में 3-पॉइंट मिलान डीबीटी भुगतान में शून्य लीकेज कैसे सुनिश्चित करता है?',
    answer: 'PRAVAHA performs real-time cryptographic three-way matching before any money leaves the state treasury: 1) Verified State Budget Allotment from IFMS Odisha, 2) Beneficiary Golden Record entitlement token from NIRDHARA, and 3) NPCI Active Bank Confirmation. Only when all three cryptographic signatures match is an encrypted payment batch dispatched to RBI/PFMS.',
    answerOdia: 'ପ୍ରବାହ ତିନୋଟି ସ୍ତରରେ ଯାଞ୍ଚ କରେ: ୧) ରାଜ୍ୟ ଟ୍ରେଜେରୀ ଆବଣ୍ଟନ, ୨) ନିର୍ଦ୍ଧାରା ପ୍ରମାଣିତ ହିତାଧିକାରୀ ଟୋକନ୍, ୩) NPCI ବ୍ୟାଙ୍କ ନିଶ୍ଚିତତା। ସବୁ ଠିକ୍ ଥିଲେ ହିଁ ଟଙ୍କା ହିତାଧିକାରୀଙ୍କ ଖାତାକୁ ଯାଏ।',
    answerHindi: 'प्रवाह तीन स्तरों पर डिजिटल मिलान करता है: 1) राज्य बजट आवंटन, 2) निर्धार प्रमाणित लाभार्थी टोकन, 3) एनपीसीआई बैंक पुष्टि। तीनों के सही होने पर ही सीधे बैंक में भुगतान होता है।',
    tags: ['pravaha', 'dbt', 'pfms', 'ifms', 'reconciliation', 'zero leakage']
  },
  {
    id: 'faq-pra-auto-retry',
    moduleId: 'pravaha',
    category: 'Failed Transactions',
    categoryOdia: 'ବିଫଳ କିସ୍ତି ସ୍ୱତଃ ପୁନଃପ୍ରେରଣ',
    categoryHindi: 'विफल लेनदेन का स्वतः पुनःप्रयास',
    question: 'How does automated intelligent re-try work for failed DBT bank transactions?',
    questionOdia: 'ବ୍ୟାଙ୍କ କାରଣରୁ ଫେଲ୍ ହୋଇଥିବା ଡିବିଟି ଟଙ୍କା ପାଇଁ ଅଟୋ-ରିଟ୍ରାଏ କିପରି କାମ କରେ?',
    questionHindi: 'बैंक विफलता के कारण रुके डीबीटी भुगतानों के लिए ऑटो-रीट्राई कैसे काम करता है?',
    answer: 'When a transaction fails due to transient bank server timeout or temporary account freeze, PRAVAHA categorizes the error code. Transient technical errors (e.g. NPCI-91, Bank Timeout) are re-queued automatically every 48 hours without citizen intervention. Permanent errors (e.g. Account Closed, Dormant) trigger an automated SMS and Anganwadi SATHI field task to assist the beneficiary in updating their bank mandate.',
    answerOdia: 'ସର୍ଭର ସମସ୍ୟା ଯୋଗୁଁ ଫେଲ୍ ହୋଇଥିବା ଟଙ୍କା ପ୍ରତି ୪୮ ଘଣ୍ଟାରେ ସ୍ୱତଃ ପୁଣି ଚେଷ୍ଟା କରାଯାଏ। ବ୍ୟାଙ୍କ ଖାତା ବନ୍ଦ ଥିଲେ ହିତାଧିକାରୀଙ୍କୁ SMS ଓ କର୍ମୀଙ୍କୁ ସୂଚନା ଦିଆଯାଏ।',
    answerHindi: 'तकनीकी खराबी से रुके लेनदेन 48 घंटे में स्वतः पुनः भेजे जाते हैं। यदि खाता बंद हो, तो लाभार्थी को एसएमएस भेजकर बैंक सुधार का संदेश दिया जाता है।',
    tags: ['failed dbt', 'auto retry', 'npci error', 'reconciliation', 'banking']
  },

  // =========================================================================
  // 8. SCHEMES CATALOG & ELIGIBILITY (schemes)
  // =========================================================================
  {
    id: 'faq-sch-simultaneous-benefits',
    moduleId: 'schemes',
    category: 'Scheme Eligibility',
    categoryOdia: 'ଏକାସାଙ୍ଗରେ ଏକାଧିକ ଯୋଜନା',
    categoryHindi: 'एक साथ एकाधिक योजनाएं',
    question: 'Can an eligible woman in Odisha receive both Subhadra Yojana and MAMATA Yojana simultaneously?',
    questionOdia: 'ଓଡ଼ିଶାର ଜଣେ ଯୋଗ୍ୟ ମହିଳା ଏକାସାଙ୍ଗରେ ଉଭୟ ସୁଭଦ୍ରା ଯୋଜନା ଓ ମମତା ଯୋଜନାର ଲାଭ ପାଇପାରିବେ କି?',
    questionHindi: 'क्या ओडिशा की कोई पात्र महिला एक साथ सुभद्रा योजना और ममता योजना दोनों का लाभ ले सकती है?',
    answer: 'Yes! Subhadra Yojana and MAMATA Yojana cater to distinct socio-economic objectives. Subhadra Yojana is a universal empowerment entitlement (₹10,000/year for women aged 21–60), whereas MAMATA is a targeted maternity nutrition grant (₹5,000 + ₹2,000 for pregnant and lactating mothers for the first 2 live births). An eligible pregnant mother is entitled to receive benefits under both schemes concurrently.',
    answerOdia: 'ହଁ! ଜଣେ ଯୋଗ୍ୟ ମହିଳା ଏକାସାଙ୍ଗରେ ଉଭୟ ସୁଭଦ୍ରା ଯୋଜନା (ବାର୍ଷିକ ₹୧୦,୦୦୦) ଏବଂ ମମତା ଯୋଜନା (ଗର୍ଭକାଳୀନ ପୋଷଣ ସହାୟତା) ର ସମ୍ପୂର୍ଣ୍ଣ ଲାଭ ପାଇପାରିବେ।',
    answerHindi: 'हाँ! एक पात्र महिला सुभद्रा योजना (वार्षिक ₹10,000) और ममता योजना (मातृत्व पोषण ₹5,000+₹2,000) दोनों का लाभ एक साथ बिना किसी कटौती के प्राप्त कर सकती है।',
    tags: ['subhadra', 'mamata', 'dual benefit', 'maternity', 'empowerment', 'schemes']
  },
  {
    id: 'faq-sch-mission-shakti-loan',
    moduleId: 'schemes',
    category: 'Mission Shakti',
    categoryOdia: 'ମିଶନ ଶକ୍ତି ଋଣ ସୁବିଧା',
    categoryHindi: 'मिशन शक्ति ऋण सुविधा',
    question: 'What are the rules and process for Mission Shakti 0% Interest Loans up to ₹10 Lakhs?',
    questionOdia: 'ମିଶନ ଶକ୍ତି ଅଧୀନରେ ₹୧୦ ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ୦% ସୁଧ ଋଣ ପାଇବାର ନିୟମ କ’ଣ?',
    questionHindi: 'मिशन शक्ति के तहत ₹10 लाख तक 0% ब्याज ऋण प्राप्त करने के नियम क्या हैं?',
    answer: 'Women Self Help Groups (WSHGs) registered under Mission Shakti with active bank linkages and timely repayment track records are eligible for bank loans up to ₹10 Lakhs at 0% effective interest. The state government directly reimburses the full bank interest component (interest subvention) into the SHG savings account through automated IFMS treasury credits.',
    answerOdia: 'ନିୟମିତ କାର୍ଯ୍ୟ କରୁଥିବା ମିଶନ ଶକ୍ତି ମହିଳା SHG ଗୋଷ୍ଠୀ ₹୧୦ ଲକ୍ଷ ପର୍ଯ୍ୟନ୍ତ ବ୍ୟାଙ୍କ ଋଣ ୦% ସୁଧରେ ପାଇପାରିବେ। ସମସ୍ତ ସୁଧ ଟଙ୍କା ରାଜ୍ୟ ସରକାର ସିଧାସଳଖ SHG ଖାତାକୁ ଫେରସ୍ତ କରନ୍ତି।',
    answerHindi: 'मिशन शक्ति से जुड़े महिला स्वयं सहायता समूह ₹10 लाख तक का बैंक ऋण 0% प्रभावी ब्याज पर ले सकते हैं। पूरा ब्याज राज्य सरकार सीधे समूह के खाते में जमा करती है।',
    helpline: '181 / District Mission Shakti Office',
    tags: ['mission shakti', '0 percent loan', 'shg', 'interest subvention', 'women entrepreneurship']
  },

  // =========================================================================
  // 9. INTEGRATION TOWER - 11 SYSTEMS GATEWAY (integrations)
  // =========================================================================
  {
    id: 'faq-int-11-systems',
    moduleId: 'integrations',
    category: 'System Interoperability',
    categoryOdia: '୧୧ଟି ବିଭାଗୀୟ ସଂଯୋଗ',
    categoryHindi: '११ विभागीय प्रणालियों का एकीकरण',
    question: 'Which 11 government systems are integrated into SUCHETA and how is data synced?',
    questionOdia: 'ସୁଚେତା (SUCHETA) ରେ କେଉଁ ୧୧ଟି ସରକାରୀ ବିଭାଗ ସଂଯୋଗ ହୋଇଛି ଏବଂ ଡାଟା କିପରି ସିଙ୍କ୍ ହୁଏ?',
    questionHindi: 'सुचेता में कौन सी 11 सरकारी प्रणालियाँ जुड़ी हैं और डेटा कैसे सिंक होता है?',
    answer: 'SUCHETA bridges 11 departmental platforms: 1) Poshan Tracker (MoWCD), 2) MAMATA Portal, 3) Subhadra Portal, 4) e-PDS / NFSA Ration, 5) Mission Shakti SHG Database, 6) IFMS Odisha Treasury, 7) PFMS / NPCI DBT Gateway, 8) TrackChild & Mission Vatsalya, 9) ORSAC Geospatial GIS, 10) RCH / Anmol (Health & Family Welfare), and 11) Mo Sarkar 5T Feedback. Data synchronization operates on event-driven webhooks and scheduled micro-batches protected by circuit breakers and dead-letter queues.',
    answerOdia: 'ସୁଚେତା ପୋଷଣ ଟ୍ରାକର, ମମତା, ସୁଭଦ୍ରା, ରାସନ କାର୍ଡ (e-PDS), ମିଶନ ଶକ୍ତି, ଟ୍ରେଜେରୀ (IFMS), PFMS, ଟ୍ରାକଚାଇଲ୍ଡ, ORSAC, ସ୍ୱାସ୍ଥ୍ୟ ବିଭାଗ (RCH) ଏବଂ ମୋ ସରକାର ସହିତ ସିଧାସଳଖ ସଂଯୁକ୍ତ।',
    answerHindi: 'सुचेता पोषण ट्रैकर, ममता, सुभद्रा, राशन कार्ड, मिशन शक्ति, ओड़िशा ट्रेजरी, पीएफएमएस, ट्रैकचाइल्ड, ओरसैक और स्वास्थ्य विभाग सहित 11 प्रणालियों से सुरक्षित एपीआई द्वारा जुड़ा है।',
    officialRef: 'WCD Interoperability Architecture Guidelines v3.2',
    tags: ['integrations', '11 systems', 'poshan tracker', 'ifms', 'epds', 'rch', 'api gateway']
  },
  {
    id: 'faq-int-security-circuit-breaker',
    moduleId: 'integrations',
    category: 'Security & Reliability',
    categoryOdia: 'ନିରାପତ୍ତା ଓ ସାଇବର ସୁରକ୍ଷା',
    categoryHindi: 'सुरक्षा एवं साइबर विश्वसनीयता',
    question: 'What security protocols and circuit breakers protect inter-departmental data exchanges?',
    questionOdia: 'ବିଭାଗୀୟ ତଥ୍ୟ ଆଦାନପ୍ରଦାନ ସମୟରେ କେଉଁ ସୁରକ୍ଷା ବ୍ୟବସ୍ଥା ଓ ସର୍କିଟ୍ ବ୍ରେକର ବ୍ୟବହାର ହୁଏ?',
    questionHindi: 'विभागीय डेटा आदान-प्रदान में कौन से सुरक्षा प्रोटोकॉल और सर्किट ब्रेकर काम करते हैं?',
    answer: 'All API exchanges use mutual Transport Layer Security (mTLS 1.3), JSON Web Token (JWT) OAuth 2.0 authorization, and AES-256 field-level encryption for sensitive Aadhaar tokens. If a partner department API experiences high latency or downtime, an automated Circuit Breaker trips to prevent system cascading failures, rerouting requests to local caching and Dead-Letter Queues (DLQ) for guaranteed replay.',
    answerOdia: 'ସମସ୍ତ ଡାଟା ଆଦାନପ୍ରଦାନ mTLS 1.3, OAuth 2.0 ଏବଂ AES-256 ଏନକ୍ରିପସନ୍ ଦ୍ୱାରା ସୁରକ୍ଷିତ। କୌଣସି ବିଭାଗୀୟ ସର୍ଭର ଡାଉନ୍ ଥିଲେ ସର୍କିଟ୍ ବ୍ରେକର ସିଷ୍ଟମକୁ ସୁରକ୍ଷିତ ରଖି ପରେ ଡାଟା ପଠାଏ।',
    answerHindi: 'सभी डेटा एक्सचेंज एमटीएलएस 1.3, ओ-ऑथ 2.0 और एईएस-256 एन्क्रिप्शन से सुरक्षित हैं। किसी सर्वर में रुकावट आने पर सर्किट ब्रेकर प्रणाली पूरे सिस्टम को क्रैश होने से बचाती है।',
    tags: ['security', 'mtls', 'circuit breaker', 'jwt', 'encryption', 'api reliability']
  },

  // =========================================================================
  // 10. TRANSPARENCY & PUBLIC DASHBOARD (transparency)
  // =========================================================================
  {
    id: 'faq-tra-sroi-metrics',
    moduleId: 'transparency',
    category: 'Maturity & Impact',
    categoryOdia: 'ସାମାଜିକ ପ୍ରଭାବ (SROI)',
    categoryHindi: 'सामाजिक प्रभाव (एसआरओआई)',
    question: 'How is the Social Return on Investment (SROI) calculated on the Public Dashboard?',
    questionOdia: 'ସାର୍ବଜନୀନ ଡ୍ୟାସବୋର୍ଡରେ ସାମାଜିକ ଲାଭ ମାପକ (SROI) କିପରି ହିସାବ କରାଯାଏ?',
    questionHindi: 'सार्वजनिक डैशबोर्ड पर सामाजिक रिटर्न (एसआरओआई) की गणना कैसे की जाती है?',
    answer: 'The Social Return on Investment (SROI) measures the monetized socio-economic value generated for every ₹1 spent by the Government of Odisha on WCD programmes. Factors include: 1) Lifetime earnings improvement from early child stunting prevention (3.8x multiplier), 2) Women household asset creation via Subhadra and Mission Shakti loans, and 3) Reduced out-of-pocket maternal healthcare expenditures. The current state benchmark shows ₹4.12 social return for every ₹1 invested.',
    answerOdia: 'SROI ମାଧ୍ୟମରେ ସରକାରଙ୍କ ଖର୍ଚ୍ଚ ହୋଇଥିବା ପ୍ରତି ₹୧ ବଦଳରେ ସମାଜକୁ ମିଳୁଥିବା ଆର୍ଥିକ ଓ ସ୍ୱାସ୍ଥ୍ୟ ଲାଭ (ବର୍ତ୍ତମାନ ₹୪.୧୨) ଗଣନା କରାଯାଏ।',
    answerHindi: 'एसआरओआई से यह मापा जाता है कि सरकार द्वारा खर्च किए गए प्रत्येक ₹1 पर समाज को कितना दीर्घकालिक लाभ मिल रहा है। वर्तमान में यह ₹4.12 का सामाजिक लाभ दर्शाता है।',
    officialRef: 'Odisha Economic Survey & Social Impact Assessment 2026',
    tags: ['sroi', 'maturity index', 'transparency', 'public dashboard', 'impact', 'open data']
  },
  {
    id: 'faq-tra-open-data',
    moduleId: 'transparency',
    category: 'Open Data & Privacy',
    categoryOdia: 'ଖୋଲା ତଥ୍ୟ ଓ ଗୋପନୀୟତା',
    categoryHindi: 'ओपन डेटा एवं गोपनीयता',
    question: 'How does SUCHETA publish public data without compromising citizen personal privacy?',
    questionOdia: 'ସୁଚେତା କିପରି ବ୍ୟକ୍ତିଗତ ଗୋପନୀୟତା ରକ୍ଷା କରି ସାର୍ବଜନୀନ ଖୋଲା ତଥ୍ୟ (Open Data) ପ୍ରକାଶ କରେ?',
    questionHindi: 'सुचेता व्यक्तिगत गोपनीयता की रक्षा करते हुए सार्वजनिक ओपन डेटा कैसे प्रकाशित करता है?',
    answer: 'All public metrics are aggregated strictly at the State, District, and Block administrative tiers using k-anonymity (k ≥ 10) and differential privacy principles. No personally identifiable information (PII), individual names, or household identifiers are ever exposed on the public dashboard or open data export files.',
    answerOdia: 'ସାର୍ବଜନୀନ ଡ୍ୟାସବୋର୍ଡରେ କେବଳ ଜିଲ୍ଲା ଓ ବ୍ଲକ୍ ସ୍ତରୀୟ ମୋଟ ତଥ୍ୟ ଦିଆଯାଏ; କୌଣସି ବ୍ୟକ୍ତି ବା ପରିବାରର ବ୍ୟକ୍ତିଗତ ନାମ କିମ୍ବା ପରିଚୟ କେବେହେଲେ ପ୍ରକାଶ ପାଏ ନାହିଁ।',
    answerHindi: 'सार्वजनिक डैशबोर्ड पर केवल जिला एवं ब्लॉक स्तर के सामूहिक आंकड़े ही प्रदर्शित होते हैं। किसी भी नागरिक की व्यक्तिगत पहचान या नाम पूरी तरह सुरक्षित रहता है।',
    tags: ['open data', 'k-anonymity', 'differential privacy', 'transparency', 'reports']
  }
];

export const getFaqsForModule = (moduleId: string): ModuleFAQItem[] => {
  return MODULE_FAQS_DATA.filter(faq => faq.moduleId === moduleId);
};
