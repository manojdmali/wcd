import {
  DistrictMetric,
  Scheme,
  Person,
  Household,
  PaymentRecord,
  RiskAlert,
  ProtectionCase,
  AWCRecord,
  SystemIntegration,
  Grievance,
  WorkerTask
} from '../types';

export const ODISHA_SCHEMES: Scheme[] = [
  {
    id: 'subhadra',
    name: 'Subhadra Yojana',
    nameOdia: 'ସୁଭଦ୍ରା ଯୋଜନା',
    nameHindi: 'सुभद्रा योजना',
    shortName: 'Subhadra',
    category: 'dbt',
    budgetCr: 10145,
    targetGroup: 'Eligible women aged 21 to 60 across Odisha',
    authoritativeSystem: 'Subhadra Portal / PFMS',
    description: 'Transformative flagship Direct Benefit Transfer ensuring financial independence and social security for ~1 Crore women across Odisha.',
    descriptionOdia: 'ଓଡ଼ିଶାର ୨୧ ରୁ ୬୦ ବର୍ଷ ବୟସ୍କ ପ୍ରାୟ ୧ କୋଟି ଯୋଗ୍ୟ ମହିଳାଙ୍କୁ ଆର୍ଥିକ ସ୍ୱାବଲମ୍ବୀ କରିବା ପାଇଁ ବାର୍ଷିକ ₹୧୦,୦୦୦ ଡିବିଟି ସହାୟତା।',
    benefitDetails: '₹10,000 per annum paid in 2 equal installments of ₹5,000 on Rakhi Purnima and International Women’s Day (March 8).',
    eligibilitySummary: [
      'Woman resident of Odisha between 21 and 60 years of age',
      'Individual Aadhaar number linked with single bank account',
      'Bank account enabled for DBT (Direct Benefit Transfer) on NPCI mapper',
      'Family is not an income tax payee or government employee pensioner'
    ],
    requiredDocuments: ['Aadhaar Card', 'Aadhaar-seeded Bank Passbook', 'Ration Card / NFSA / SFSS (if available)', 'Active Mobile Number'],
    applicationChannel: 'Online via Subhadra Portal or assisted via Mo Seva Kendra & Anganwadi Centre',
    helpline: '14678 (Toll Free)',
    portalUrl: 'https://subhadra.odisha.gov.in'
  },
  {
    id: 'icds-support',
    name: 'ICDS — State Support & Anganwadi Services',
    nameOdia: 'ଆଇସିଡିଏସ୍ — ରାଜ୍ୟ ସହାୟତା ଓ ଅଙ୍ଗନୱାଡି ସେବା',
    nameHindi: 'आईसीडीएस — आंगनवाड़ी सेवाएं',
    shortName: 'ICDS Services',
    category: 'nutrition',
    budgetCr: 1280,
    targetGroup: 'Children 0-6 years, Pregnant & Lactating Mothers',
    authoritativeSystem: 'Poshan Tracker / AWESOME',
    description: 'Universal holistic early childhood development, immunization, health check-up, and pre-school education through ~71,000 Anganwadi Centres in 338 ICDS projects.',
    descriptionOdia: '୩୩୮ ଆଇସିଡିଏସ୍ ପ୍ରୋଜେକ୍ଟରେ ୭୧,୦୦୦ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ର ଜରିଆରେ ଶିଶୁ ବିକାଶ ଓ ପ୍ରାକ୍-ବିଦ୍ୟାଳୟ ଶିକ୍ଷା।',
    benefitDetails: 'Free early childhood stimulation, growth monitoring, health check-ups, referral services, and pre-school non-formal education.',
    eligibilitySummary: [
      'All children 0 to 6 years residing in the AWC catchment area',
      'All pregnant women and lactating mothers registered at AWC'
    ],
    requiredDocuments: ['Mother & Child Protection (MCP) Card', 'Birth Certificate / Parent Aadhaar'],
    applicationChannel: 'Local Anganwadi Centre (SATHI)',
    helpline: '181 / 1098',
    portalUrl: 'https://wcd.odisha.gov.in'
  },
  {
    id: 'snp',
    name: 'Supplementary Nutrition Programme (SNP)',
    nameOdia: 'ପୂରକ ପୋଷଣ କାର୍ଯ୍ୟକ୍ରମ (ଏସଏନପି)',
    nameHindi: 'पूरक पोषण कार्यक्रम',
    shortName: 'SNP / Chhatua',
    category: 'nutrition',
    budgetCr: 850,
    targetGroup: 'Children 6 months to 6 years, Expectant & Nursing Mothers',
    authoritativeSystem: 'Poshan Tracker / NFSA',
    description: 'Mandatory nutritional entitlement under NFSA §4-6 providing micro-nutrient fortified Take Home Ration (Chhatua) and hot cooked meals.',
    descriptionOdia: 'ଜାତୀୟ ଖାଦ୍ୟ ସୁରକ୍ଷା ଆଇନ ଅନୁସାରେ ପୁଷ୍ଟିକର ଛତୁଆ, ଅଣ୍ଡା ଏବଂ ଗରମ ରନ୍ଧା ଖାଦ୍ୟ ଯୋଗାଣ।',
    benefitDetails: 'Fortified Chhatua (Take Home Ration), 5 boiled eggs per week, morning snacks, and balanced hot cooked meals.',
    eligibilitySummary: [
      'Children aged 6 months to 3 years (Take Home Ration)',
      'Children aged 3 to 6 years (Hot Cooked Meal & Morning Snacks)',
      'Pregnant women and lactating mothers for 6 months post-delivery'
    ],
    requiredDocuments: ['AWC Register / MCP Card'],
    applicationChannel: 'Direct distribution at nearest Anganwadi Centre',
    helpline: '181',
    portalUrl: 'https://wcd.odisha.gov.in'
  },
  {
    id: 'pm-poshan',
    name: 'PM POSHAN (Mid-Day Meal Continuity)',
    nameOdia: 'ପିଏମ ପୋଷଣ (ମଧ୍ୟାହ୍ନ ଭୋଜନ)',
    nameHindi: 'पीएम पोषण योजना',
    shortName: 'PM POSHAN',
    category: 'convergence',
    budgetCr: 709,
    targetGroup: 'School children in Classes I to VIII (Ages 6 to 14)',
    authoritativeSystem: 'School Education MDM Portal',
    description: 'Nutritional continuity bridging pre-school to primary education, ensuring children do not experience a nutrition gap upon entering formal school.',
    descriptionOdia: 'ପ୍ରାକ୍-ବିଦ୍ୟାଳୟରୁ ପ୍ରାଥମିକ ବିଦ୍ୟାଳୟ ପ୍ରବେଶ ସମୟରେ ନିରନ୍ତର ପୁଷ୍ଟିକର ମଧ୍ୟାହ୍ନ ଭୋଜନ।',
    benefitDetails: 'Daily wholesome lunch with balanced calorie and protein norms, iron and folic acid (IFA) supplementation, and regular deworming.',
    eligibilitySummary: [
      'Enrolled students in Government and Government-aided primary & upper primary schools'
    ],
    requiredDocuments: ['School Enrollment / Student ID'],
    applicationChannel: 'Automatic through Government School Enrollment',
    helpline: '1800-345-6722',
    portalUrl: 'https://pmposhan.education.gov.in'
  },
  {
    id: 'samrudhha-anganwadi',
    name: 'Samrudhha Anganwadi Scheme',
    nameOdia: 'ସମୃଦ୍ଧ ଅଙ୍ଗନୱାଡି ଯୋଜନା',
    nameHindi: 'समृद्ध आंगनवाड़ी योजना',
    shortName: 'Samrudhha AWC',
    category: 'infrastructure',
    budgetCr: 635,
    targetGroup: 'Anganwadi Centers, Children and Community',
    authoritativeSystem: 'AWESOME / Odisha Works',
    description: 'Infrastructure transformation upgrading 71,000 AWCs with child-friendly BaLA design, piped drinking water, solar power, smart displays, and sanitised kitchen gardens.',
    descriptionOdia: 'ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରଗୁଡ଼ିକର ରୂପାନ୍ତରଣ, ବିଶୁଦ୍ଧ ପାନୀୟ ଜଳ, ବିଦ୍ୟୁତ, ଏବଂ ଶିଶୁ-ଅନୁକୂଳ ପରିବେଶ।',
    benefitDetails: 'New pucca buildings, dedicated play stations, POSHAN vatika, digital stadiometers, and child-safe sanitation blocks.',
    eligibilitySummary: [
      'Sanctioned Anganwadi Centers with infrastructural gap scores in DRUSTI GIS map'
    ],
    requiredDocuments: ['Geo-tagged AWC survey profile'],
    applicationChannel: 'Departmental Asset Upgrade via DRUSTI geospatial map',
    helpline: '0674-2395678',
    portalUrl: 'https://wcd.odisha.gov.in'
  },
  {
    id: 'sampoorna-pushti',
    name: 'Mukhyamantri Sampoorna Pushti Yojana (MSPY)',
    nameOdia: 'ମୁଖ୍ୟମନ୍ତ୍ରୀ ସମ୍ପୂର୍ଣ୍ଣ ପୁଷ୍ଟି ଯୋଜନା',
    nameHindi: 'मुख्यमंत्री सम्पूर्ण पुष्टि योजना',
    shortName: 'Sampoorna Pushti',
    category: 'nutrition',
    budgetCr: 552,
    targetGroup: 'Adolescent girls 15-19, Underweight children (SAM/MAM), Expectant mothers',
    authoritativeSystem: 'Odisha Nutrition Mission / SATHI',
    description: 'Intensified nutrition support covering adolescent girls across all 30 districts, providing extra eggs, fortified nutritional laddus, and specialized medical feeds for SAM children.',
    descriptionOdia: '୩୦ଟି ଜିଲ୍ଲାର କିଶୋରୀ, ପୁଷ୍ଟିହୀନ ଶିଶୁ ଏବଂ ଗର୍ଭବତୀ ମାତାମାନଙ୍କ ପାଇଁ ସ୍ୱତନ୍ତ୍ର ପୁଷ୍ଟିକର ଖାଦ୍ୟ ପ୍ୟାକେଜ।',
    benefitDetails: '4 additional eggs per week, Kishori nutrition mix, fortified energy laddus, and direct referral follow-up at NRCs.',
    eligibilitySummary: [
      'Adolescent girls aged 15 to 19 years in all 30 districts of Odisha',
      'Children identified with Severe Acute Malnutrition (SAM) or Moderate Acute Malnutrition (MAM)',
      'Pregnant women with Low Mid-Upper Arm Circumference or clinical anemia'
    ],
    requiredDocuments: ['AWC Register / MCP Card / Aadhaar Card'],
    applicationChannel: 'Identified by Anganwadi Worker & screened via PRAHARI decision support',
    helpline: '181',
    portalUrl: 'https://wcd.odisha.gov.in'
  },
  {
    id: 'mamata',
    name: 'MAMATA Yojana',
    nameOdia: 'ମମତା ଯୋଜନା',
    nameHindi: 'ममता योजना',
    shortName: 'MAMATA',
    category: 'maternity',
    budgetCr: 320,
    targetGroup: 'Pregnant & Lactating Mothers (Aged 19 and above)',
    authoritativeSystem: 'MAMATA Portal / PFMS',
    description: 'State conditional cash transfer providing ₹5,000 wage compensation and health incentive to ensure proper rest, institutional delivery, and full infant vaccination.',
    descriptionOdia: 'ଗର୍ଭବତୀ ଓ ପ୍ରସୂତି ମହିଳାଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଏବଂ ପୁଷ୍ଟି ପାଇଁ ₹୫,୦୦୦ ର ଆର୍ଥିକ ପ୍ରୋତ୍ସାହନ।',
    benefitDetails: '₹5,000 transferred in two conditional installments (₹3,000 upon 4 ANC checkups and TT vaccination + ₹2,000 upon infant completion of 9-month immunization).',
    eligibilitySummary: [
      'Pregnant woman aged 19 years and above',
      'Applicable for first two live births (special exemption for tribal PTGs)',
      'Woman or husband not in regular government employment'
    ],
    requiredDocuments: ['MCP Card', 'Aadhaar Card of Mother', 'Aadhaar-seeded Bank Account', 'ANC / Immunization proof'],
    applicationChannel: 'Registration at local Anganwadi Centre through SATHI app',
    helpline: '1800-345-6770',
    portalUrl: 'https://mamata.odisha.gov.in'
  },
  {
    id: 'pmmvy',
    name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
    nameOdia: 'ପ୍ରଧାନମନ୍ତ୍ରୀ ମାତୃ ବନ୍ଦନା ଯୋଜନା',
    nameHindi: 'प्रधानमंत्री मातृ वंदना योजना',
    shortName: 'PMMVY',
    category: 'maternity',
    budgetCr: 180,
    targetGroup: 'Pregnant women and lactating mothers for 1st & 2nd child',
    authoritativeSystem: 'PMMVY Portal (Union Ministry)',
    description: 'Centrally sponsored maternity incentive providing ₹5,000 for the first child and ₹6,000 for the second child if it is a girl, promoting girl child survival.',
    descriptionOdia: 'ପ୍ରଥମ ସନ୍ତାନ ପାଇଁ ₹୫,୦୦୦ ଏବଂ ଦ୍ୱିତୀୟ ସନ୍ତାନ କନ୍ୟା ହେଲେ ₹୬,୦୦୦ ମାତୃତ୍ୱ ସହାୟତା।',
    benefitDetails: 'Cash transfer directly into Aadhaar-seeded bank account in accordance with national maternal health milestones.',
    eligibilitySummary: [
      'Pregnant woman registered within 570 days of LMP (Last Menstrual Period)',
      'For 2nd child: Benefit available if the newborn is a girl child'
    ],
    requiredDocuments: ['Aadhaar Card', 'MCP Card', 'Bank Account with NPCI mapping', 'Child Birth Certificate (for 2nd installment)'],
    applicationChannel: 'Anganwadi Worker / PMMVY Portal (pmmvy.wcd.gov.in)',
    helpline: '104 / 14408',
    portalUrl: 'https://pmmvy.wcd.gov.in'
  },
  {
    id: 'odisha-nutrition-mission',
    name: 'Odisha Nutrition Mission (Convergence)',
    nameOdia: 'ଓଡ଼ିଶା ପୋଷଣ ମିଶନ (ଅଭିସାର)',
    nameHindi: 'ओडिशा पोषण मिशन',
    shortName: 'Nutrition Mission',
    category: 'convergence',
    budgetCr: 100,
    targetGroup: 'State-wide Inter-departmental convergence',
    authoritativeSystem: 'Odisha Nutrition Mission / SUCHETA DRUSTI',
    description: 'State coordination driving inter-sectoral convergence between Health & Family Welfare, School & Mass Education, Food Supplies & Consumer Welfare, and Panchayati Raj.',
    descriptionOdia: 'ସ୍ୱାସ୍ଥ୍ୟ, ଶିକ୍ଷା, ଖାଦ୍ୟ ଯୋଗାଣ ଏବଂ ପଞ୍ଚାୟତିରାଜ ବିଭାଗ ମଧ୍ୟରେ ସମନ୍ୱୟ ରକ୍ଷା।',
    benefitDetails: 'Multi-departmental data synchronization, joint Village Health Nutrition Days (VHSND), and hot-spot focused nutrition interventions.',
    eligibilitySummary: [
      'All vulnerable habitations, PVTG pockets, and high-stunting blocks in Odisha'
    ],
    requiredDocuments: ['Departmental records and baseline surveys'],
    applicationChannel: 'State-level Inter-ministerial coordination',
    helpline: '0674-2396123',
    portalUrl: 'https://wcd.odisha.gov.in'
  }
];

export const ODISHA_DISTRICTS: DistrictMetric[] = [
  { code: 'ANG', name: 'Angul', zone: 'Western', totalPopulation: 1271703, sanctionedAWCs: 2180, operationalAWCs: 2165, goldenRecordCoveragePercent: 95.1, underweightNFHS5: 33.2, stuntedNFHS5: 34.1, wastedNFHS5: 19.8, subhadraBeneficiaries: 298000, annualOutlayCr: 620.4, prahariAccuracyPercent: 92.1, activeProtectionCases: 8, paymentSuccessRate: 98.6 },
  { code: 'BLS', name: 'Balasore', zone: 'Coastal', totalPopulation: 2320529, sanctionedAWCs: 3460, operationalAWCs: 3440, goldenRecordCoveragePercent: 95.7, underweightNFHS5: 31.9, stuntedNFHS5: 32.4, wastedNFHS5: 19.3, subhadraBeneficiaries: 560000, annualOutlayCr: 1090.2, prahariAccuracyPercent: 93.5, activeProtectionCases: 8, paymentSuccessRate: 98.9 },
  { code: 'BRG', name: 'Bargarh', zone: 'Western', totalPopulation: 1481255, sanctionedAWCs: 2560, operationalAWCs: 2540, goldenRecordCoveragePercent: 94.4, underweightNFHS5: 34.7, stuntedNFHS5: 35.2, wastedNFHS5: 20.1, subhadraBeneficiaries: 348000, annualOutlayCr: 710.8, prahariAccuracyPercent: 91.8, activeProtectionCases: 9, paymentSuccessRate: 98.3 },
  { code: 'BDK', name: 'Bhadrak', zone: 'Coastal', totalPopulation: 1506522, sanctionedAWCs: 2340, operationalAWCs: 2320, goldenRecordCoveragePercent: 96.2, underweightNFHS5: 30.4, stuntedNFHS5: 31.0, wastedNFHS5: 18.1, subhadraBeneficiaries: 354000, annualOutlayCr: 680.5, prahariAccuracyPercent: 93.9, activeProtectionCases: 6, paymentSuccessRate: 99.0 },
  { code: 'BOL', name: 'Bolangir', zone: 'Western', totalPopulation: 1648574, sanctionedAWCs: 2980, operationalAWCs: 2955, goldenRecordCoveragePercent: 93.1, underweightNFHS5: 36.8, stuntedNFHS5: 37.5, wastedNFHS5: 21.4, subhadraBeneficiaries: 388000, annualOutlayCr: 820.3, prahariAccuracyPercent: 91.2, activeProtectionCases: 12, paymentSuccessRate: 97.8 },
  { code: 'BDP', name: 'Boudh', zone: 'Western', totalPopulation: 441162, sanctionedAWCs: 980, operationalAWCs: 972, goldenRecordCoveragePercent: 92.8, underweightNFHS5: 37.1, stuntedNFHS5: 38.0, wastedNFHS5: 21.9, subhadraBeneficiaries: 104000, annualOutlayCr: 228.6, prahariAccuracyPercent: 90.5, activeProtectionCases: 5, paymentSuccessRate: 97.5 },
  { code: 'CTC', name: 'Cuttack', zone: 'Coastal', totalPopulation: 2624470, sanctionedAWCs: 3410, operationalAWCs: 3390, goldenRecordCoveragePercent: 98.1, underweightNFHS5: 27.4, stuntedNFHS5: 26.9, wastedNFHS5: 16.2, subhadraBeneficiaries: 630000, annualOutlayCr: 1180.4, prahariAccuracyPercent: 95.3, activeProtectionCases: 5, paymentSuccessRate: 99.4 },
  { code: 'DEO', name: 'Deogarh', zone: 'Western', totalPopulation: 312520, sanctionedAWCs: 720, operationalAWCs: 714, goldenRecordCoveragePercent: 93.5, underweightNFHS5: 35.4, stuntedNFHS5: 36.1, wastedNFHS5: 20.8, subhadraBeneficiaries: 74000, annualOutlayCr: 162.4, prahariAccuracyPercent: 91.0, activeProtectionCases: 4, paymentSuccessRate: 98.1 },
  { code: 'DKN', name: 'Dhenkanal', zone: 'Coastal', totalPopulation: 1192948, sanctionedAWCs: 2060, operationalAWCs: 2045, goldenRecordCoveragePercent: 95.8, underweightNFHS5: 32.6, stuntedNFHS5: 33.2, wastedNFHS5: 19.0, subhadraBeneficiaries: 280000, annualOutlayCr: 578.2, prahariAccuracyPercent: 93.2, activeProtectionCases: 7, paymentSuccessRate: 98.7 },
  { code: 'GJP', name: 'Gajapati', zone: 'Southern / Tribal', totalPopulation: 575880, sanctionedAWCs: 1380, operationalAWCs: 1365, goldenRecordCoveragePercent: 91.2, underweightNFHS5: 40.5, stuntedNFHS5: 41.8, wastedNFHS5: 23.9, subhadraBeneficiaries: 136000, annualOutlayCr: 298.4, prahariAccuracyPercent: 89.4, activeProtectionCases: 13, paymentSuccessRate: 96.8 },
  { code: 'GNJ', name: 'Ganjam', zone: 'Coastal', totalPopulation: 3529031, sanctionedAWCs: 4620, operationalAWCs: 4590, goldenRecordCoveragePercent: 96.8, underweightNFHS5: 32.1, stuntedNFHS5: 31.8, wastedNFHS5: 18.9, subhadraBeneficiaries: 820400, annualOutlayCr: 1610.2, prahariAccuracyPercent: 94.1, activeProtectionCases: 9, paymentSuccessRate: 99.1 },
  { code: 'JGS', name: 'Jagatsinghpur', zone: 'Coastal', totalPopulation: 1136604, sanctionedAWCs: 1840, operationalAWCs: 1828, goldenRecordCoveragePercent: 97.4, underweightNFHS5: 28.9, stuntedNFHS5: 28.4, wastedNFHS5: 17.1, subhadraBeneficiaries: 268000, annualOutlayCr: 542.6, prahariAccuracyPercent: 94.8, activeProtectionCases: 4, paymentSuccessRate: 99.3 },
  { code: 'JPR', name: 'Jajpur', zone: 'Coastal', totalPopulation: 1826275, sanctionedAWCs: 2860, operationalAWCs: 2840, goldenRecordCoveragePercent: 96.5, underweightNFHS5: 31.2, stuntedNFHS5: 31.8, wastedNFHS5: 18.5, subhadraBeneficiaries: 430000, annualOutlayCr: 862.4, prahariAccuracyPercent: 93.7, activeProtectionCases: 7, paymentSuccessRate: 99.0 },
  { code: 'JHR', name: 'Jharsuguda', zone: 'Western', totalPopulation: 590379, sanctionedAWCs: 1020, operationalAWCs: 1012, goldenRecordCoveragePercent: 96.0, underweightNFHS5: 29.8, stuntedNFHS5: 30.4, wastedNFHS5: 17.8, subhadraBeneficiaries: 140000, annualOutlayCr: 290.8, prahariAccuracyPercent: 93.4, activeProtectionCases: 5, paymentSuccessRate: 99.1 },
  { code: 'KLH', name: 'Kalahandi', zone: 'Southern / Tribal', totalPopulation: 1576869, sanctionedAWCs: 2840, operationalAWCs: 2810, goldenRecordCoveragePercent: 92.3, underweightNFHS5: 39.4, stuntedNFHS5: 40.8, wastedNFHS5: 23.5, subhadraBeneficiaries: 380000, annualOutlayCr: 810.5, prahariAccuracyPercent: 90.4, activeProtectionCases: 16, paymentSuccessRate: 97.4 },
  { code: 'KND', name: 'Kandhamal', zone: 'Southern / Tribal', totalPopulation: 733110, sanctionedAWCs: 1950, operationalAWCs: 1930, goldenRecordCoveragePercent: 89.9, underweightNFHS5: 43.1, stuntedNFHS5: 44.0, wastedNFHS5: 25.8, subhadraBeneficiaries: 182000, annualOutlayCr: 410.2, prahariAccuracyPercent: 88.2, activeProtectionCases: 19, paymentSuccessRate: 95.8 },
  { code: 'KDR', name: 'Kendrapara', zone: 'Coastal', totalPopulation: 1440680, sanctionedAWCs: 2260, operationalAWCs: 2245, goldenRecordCoveragePercent: 97.0, underweightNFHS5: 29.6, stuntedNFHS5: 29.2, wastedNFHS5: 17.4, subhadraBeneficiaries: 340000, annualOutlayCr: 668.4, prahariAccuracyPercent: 94.3, activeProtectionCases: 5, paymentSuccessRate: 99.2 },
  { code: 'KJR', name: 'Keonjhar', zone: 'Northern', totalPopulation: 1802777, sanctionedAWCs: 3240, operationalAWCs: 3215, goldenRecordCoveragePercent: 93.8, underweightNFHS5: 36.2, stuntedNFHS5: 37.0, wastedNFHS5: 21.2, subhadraBeneficiaries: 424000, annualOutlayCr: 876.2, prahariAccuracyPercent: 91.6, activeProtectionCases: 11, paymentSuccessRate: 98.0 },
  { code: 'KHD', name: 'Khordha', zone: 'Coastal', totalPopulation: 2251673, sanctionedAWCs: 2890, operationalAWCs: 2880, goldenRecordCoveragePercent: 98.5, underweightNFHS5: 25.1, stuntedNFHS5: 24.8, wastedNFHS5: 15.1, subhadraBeneficiaries: 540000, annualOutlayCr: 1010.6, prahariAccuracyPercent: 96.2, activeProtectionCases: 6, paymentSuccessRate: 99.6 },
  { code: 'KOR', name: 'Koraput', zone: 'Southern / Tribal', totalPopulation: 1379647, sanctionedAWCs: 2980, operationalAWCs: 2950, goldenRecordCoveragePercent: 91.5, underweightNFHS5: 41.2, stuntedNFHS5: 42.6, wastedNFHS5: 24.1, subhadraBeneficiaries: 342000, annualOutlayCr: 790.8, prahariAccuracyPercent: 89.8, activeProtectionCases: 18, paymentSuccessRate: 96.7 },
  { code: 'MKG', name: 'Malkangiri', zone: 'Southern / Tribal', totalPopulation: 612727, sanctionedAWCs: 1560, operationalAWCs: 1542, goldenRecordCoveragePercent: 88.6, underweightNFHS5: 44.8, stuntedNFHS5: 45.6, wastedNFHS5: 26.4, subhadraBeneficiaries: 144000, annualOutlayCr: 318.8, prahariAccuracyPercent: 87.4, activeProtectionCases: 22, paymentSuccessRate: 95.2 },
  { code: 'MAY', name: 'Mayurbhanj', zone: 'Northern', totalPopulation: 2519738, sanctionedAWCs: 4210, operationalAWCs: 4185, goldenRecordCoveragePercent: 94.2, underweightNFHS5: 38.6, stuntedNFHS5: 39.1, wastedNFHS5: 22.4, subhadraBeneficiaries: 584200, annualOutlayCr: 1240.5, prahariAccuracyPercent: 92.4, activeProtectionCases: 14, paymentSuccessRate: 98.4 },
  { code: 'NBR', name: 'Nabarangpur', zone: 'Southern / Tribal', totalPopulation: 1218762, sanctionedAWCs: 2640, operationalAWCs: 2615, goldenRecordCoveragePercent: 90.4, underweightNFHS5: 42.1, stuntedNFHS5: 43.2, wastedNFHS5: 24.8, subhadraBeneficiaries: 286000, annualOutlayCr: 628.4, prahariAccuracyPercent: 88.6, activeProtectionCases: 20, paymentSuccessRate: 96.0 },
  { code: 'NWR', name: 'Nayagarh', zone: 'Coastal', totalPopulation: 962215, sanctionedAWCs: 1760, operationalAWCs: 1748, goldenRecordCoveragePercent: 95.4, underweightNFHS5: 33.8, stuntedNFHS5: 34.4, wastedNFHS5: 19.6, subhadraBeneficiaries: 226000, annualOutlayCr: 468.2, prahariAccuracyPercent: 92.6, activeProtectionCases: 6, paymentSuccessRate: 98.5 },
  { code: 'NUP', name: 'Nuapada', zone: 'Western', totalPopulation: 606490, sanctionedAWCs: 1340, operationalAWCs: 1326, goldenRecordCoveragePercent: 91.8, underweightNFHS5: 38.9, stuntedNFHS5: 39.8, wastedNFHS5: 22.8, subhadraBeneficiaries: 142000, annualOutlayCr: 312.6, prahariAccuracyPercent: 89.9, activeProtectionCases: 10, paymentSuccessRate: 97.1 },
  { code: 'PRI', name: 'Puri', zone: 'Coastal', totalPopulation: 1698730, sanctionedAWCs: 2540, operationalAWCs: 2525, goldenRecordCoveragePercent: 97.2, underweightNFHS5: 28.3, stuntedNFHS5: 27.9, wastedNFHS5: 16.8, subhadraBeneficiaries: 410000, annualOutlayCr: 780.0, prahariAccuracyPercent: 94.6, activeProtectionCases: 4, paymentSuccessRate: 99.2 },
  { code: 'RAY', name: 'Rayagada', zone: 'Southern / Tribal', totalPopulation: 965210, sanctionedAWCs: 2210, operationalAWCs: 2190, goldenRecordCoveragePercent: 90.8, underweightNFHS5: 42.8, stuntedNFHS5: 43.5, wastedNFHS5: 25.1, subhadraBeneficiaries: 238000, annualOutlayCr: 540.3, prahariAccuracyPercent: 88.9, activeProtectionCases: 21, paymentSuccessRate: 96.2 },
  { code: 'SBP', name: 'Sambalpur', zone: 'Western', totalPopulation: 1041099, sanctionedAWCs: 1820, operationalAWCs: 1805, goldenRecordCoveragePercent: 94.8, underweightNFHS5: 30.5, stuntedNFHS5: 31.0, wastedNFHS5: 18.2, subhadraBeneficiaries: 245000, annualOutlayCr: 520.0, prahariAccuracyPercent: 92.8, activeProtectionCases: 7, paymentSuccessRate: 98.8 },
  { code: 'SBN', name: 'Sonepur', zone: 'Western', totalPopulation: 652107, sanctionedAWCs: 1180, operationalAWCs: 1170, goldenRecordCoveragePercent: 93.9, underweightNFHS5: 35.6, stuntedNFHS5: 36.3, wastedNFHS5: 20.6, subhadraBeneficiaries: 154000, annualOutlayCr: 338.4, prahariAccuracyPercent: 91.4, activeProtectionCases: 6, paymentSuccessRate: 98.2 },
  { code: 'SND', name: 'Sundargarh', zone: 'Western', totalPopulation: 2093437, sanctionedAWCs: 3840, operationalAWCs: 3810, goldenRecordCoveragePercent: 93.6, underweightNFHS5: 35.8, stuntedNFHS5: 36.4, wastedNFHS5: 21.0, subhadraBeneficiaries: 489000, annualOutlayCr: 1045.0, prahariAccuracyPercent: 91.7, activeProtectionCases: 11, paymentSuccessRate: 98.2 },
];

export const SYNTHETIC_CITIZENS: Person[] = [
  {
    id: 'NIR-OD-2026-90812',
    displayName: 'Smt. Binapani Das',
    displayNameOdia: 'ଶ୍ରୀମତୀ ବିଣାପାଣି ଦାସ',
    gender: 'Female',
    dateOfBirth: '1995-04-14',
    ageYears: 31,
    lifeCycleStage: 'adult_woman',
    verificationLevel: 'verified',
    householdId: 'HH-OD-MAY-40192',
    district: 'Mayurbhanj',
    block: 'Kaptipada',
    gp: 'Pedagadi',
    village: 'Nuagaon',
    awcId: 'AWC-MAY-KPT-02',
    awcName: 'Kaptipada Sector Anganwadi-II',
    identifiers: [
      { type: 'Aadhaar', maskedValue: 'XXXX XXXX 7812', verified: true },
      { type: 'BankAcc', maskedValue: 'SBI XXXXXXXX4910', verified: true },
      { type: 'RationCard', maskedValue: 'RC-OD-MAY-99120', verified: true },
      { type: 'MCP_Card', maskedValue: 'MCP-OD-2025-0819', verified: true },
      { type: 'SHG_ID', maskedValue: 'SHG-MS-KPT-0412', verified: true }
    ],
    sourceReferences: [
      { system: 'Poshan Tracker', recordId: 'PT-BEN-884102', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' },
      { system: 'Subhadra Portal', recordId: 'SUB-2026-MAY-44910', retrievedAt: '2026-08-20 09:30', freshness: 'Live API', status: 'authoritative' },
      { system: 'Mission Shakti BLIS', recordId: 'MS-BLIS-09124', retrievedAt: '2026-08-19 18:00', freshness: 'Yesterday', status: 'replica' },
      { system: 'PFMS / Treasury', recordId: 'PFMS-OD-2026-10293', retrievedAt: '2026-08-20 10:15', freshness: '15 mins ago', status: 'authoritative' }
    ],
    schemesEnrolled: ['subhadra', 'mamata', 'snp', 'sampoorna-pushti', 'odisha-nutrition-mission'],
    maternalStatus: {
      isPregnant: false,
      lactating: true,
      mcpCardNumber: 'MCP-OD-2025-0819',
      ancVisitsCompleted: 4
    },
    shgMembership: {
      shgName: 'Maa Tarini Self Help Group',
      shgCode: 'SHG-MS-KPT-0412',
      role: 'President',
      bankLinked: true
    }
  },
  {
    id: 'NIR-OD-2026-90813',
    displayName: 'Aarav Das (Child)',
    displayNameOdia: 'ଆରଭ ଦାସ (ଶିଶୁ)',
    gender: 'Male',
    dateOfBirth: '2024-11-10',
    ageYears: 1.8,
    lifeCycleStage: 'first_1000_days',
    verificationLevel: 'verified',
    householdId: 'HH-OD-MAY-40192',
    district: 'Mayurbhanj',
    block: 'Kaptipada',
    gp: 'Pedagadi',
    village: 'Nuagaon',
    awcId: 'AWC-MAY-KPT-02',
    awcName: 'Kaptipada Sector Anganwadi-II',
    identifiers: [
      { type: 'Aadhaar', maskedValue: 'Biometric / Parent Seeded', verified: true },
      { type: 'MCP_Card', maskedValue: 'MCP-OD-2025-0819-C1', verified: true }
    ],
    sourceReferences: [
      { system: 'Poshan Tracker', recordId: 'PT-CH-99214', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' }
    ],
    schemesEnrolled: ['snp', 'sampoorna-pushti', 'icds-support'],
    nutritionStatus: {
      heightCm: 81.2,
      weightKg: 9.8,
      muacMm: 124,
      zScoreWeightForAge: -1.9,
      category: 'MAM',
      lastMeasured: '2026-08-12'
    }
  },
  {
    id: 'NIR-OD-2026-90814',
    displayName: 'Lipika Das (Adolescent)',
    displayNameOdia: 'ଲିପିକା ଦାସ (କିଶୋରୀ)',
    gender: 'Female',
    dateOfBirth: '2010-06-22',
    ageYears: 16,
    lifeCycleStage: 'adolescence',
    verificationLevel: 'verified',
    householdId: 'HH-OD-MAY-40192',
    district: 'Mayurbhanj',
    block: 'Kaptipada',
    gp: 'Pedagadi',
    village: 'Nuagaon',
    awcId: 'AWC-MAY-KPT-02',
    awcName: 'Kaptipada Sector Anganwadi-II',
    identifiers: [
      { type: 'Aadhaar', maskedValue: 'XXXX XXXX 3390', verified: true }
    ],
    sourceReferences: [
      { system: 'Poshan Tracker', recordId: 'PT-ADO-40192', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' },
      { system: 'School Education Portal', recordId: 'SCH-OD-MAY-9012', retrievedAt: '2026-08-18 12:00', freshness: '2 days ago', status: 'replica' }
    ],
    schemesEnrolled: ['sampoorna-pushti', 'pm-poshan']
  }
];

export const SYNTHETIC_HOUSEHOLD: Household = {
  id: 'HH-OD-MAY-40192',
  headName: 'Smt. Binapani Das',
  rationCardNumber: 'RC-OD-MAY-99120',
  socialCategory: 'ST',
  address: {
    habitation: 'Munda Sahi',
    village: 'Nuagaon',
    gp: 'Pedagadi',
    block: 'Kaptipada',
    district: 'Mayurbhanj',
    pincode: '757040'
  },
  members: [
    { personId: 'NIR-OD-2026-90812', name: 'Smt. Binapani Das', relationship: 'Head', age: 31, gender: 'Female', schemesCount: 5 },
    { personId: 'NIR-OD-2026-90813', name: 'Aarav Das', relationship: 'Son', age: 2, gender: 'Male', schemesCount: 3 },
    { personId: 'NIR-OD-2026-90814', name: 'Lipika Das', relationship: 'Daughter', age: 16, gender: 'Female', schemesCount: 2 },
    { personId: 'NIR-OD-2026-90815', name: 'Ramesh Das', relationship: 'Husband', age: 35, gender: 'Male', schemesCount: 1 }
  ],
  verificationStatus: 'verified',
  totalAnnualBenefits: 17500,
  lastWorkerVisit: '2026-08-14'
};

export const MOCK_PAYMENTS: PaymentRecord[] = [
  {
    id: 'PAY-SUB-2026-01',
    beneficiaryName: 'Smt. Binapani Das',
    personId: 'NIR-OD-2026-90812',
    schemeId: 'subhadra',
    schemeName: 'Subhadra Yojana — Installment 1',
    amount: 5000,
    installmentNo: 1,
    financialYear: '2026-27',
    sanctionOrderNo: 'WCD/SUB/2026/08912',
    pfmsReference: 'C082690182901',
    bankUtr: 'SBIN0019283749',
    status: 'paid',
    paymentDate: '2026-08-15',
    bankName: 'State Bank of India',
    maskedAccount: 'SBI XXXXXXXX4910'
  },
  {
    id: 'PAY-MAM-2026-01',
    beneficiaryName: 'Smt. Binapani Das',
    personId: 'NIR-OD-2026-90812',
    schemeId: 'mamata',
    schemeName: 'MAMATA Yojana — ANC Completion Tranche',
    amount: 3000,
    installmentNo: 1,
    financialYear: '2026-27',
    sanctionOrderNo: 'MAMATA/MAY/2026/331',
    pfmsReference: 'C072688192002',
    bankUtr: 'SBIN0018827110',
    status: 'paid',
    paymentDate: '2026-07-28',
    bankName: 'State Bank of India',
    maskedAccount: 'SBI XXXXXXXX4910'
  },
  {
    id: 'PAY-SUB-2026-02',
    beneficiaryName: 'Smt. Saraswati Nayak',
    personId: 'NIR-OD-2026-90819',
    schemeId: 'subhadra',
    schemeName: 'Subhadra Yojana — Installment 1',
    amount: 5000,
    installmentNo: 1,
    financialYear: '2026-27',
    sanctionOrderNo: 'WCD/SUB/2026/08919',
    pfmsReference: 'C082690182988',
    status: 'npci_pending',
    failureReason: 'NPCI Aadhaar-Bank Mapping Inactive at Bank Level',
    bankName: 'Odisha Gramya Bank',
    maskedAccount: 'OGB XXXXXXXX1192'
  }
];

export const MOCK_RISK_ALERTS: RiskAlert[] = [
  {
    id: 'RSK-2026-001',
    childId: 'NIR-OD-2026-90813',
    childName: 'Aarav Das',
    ageMonths: 20,
    gender: 'Male',
    awcName: 'Kaptipada Sector Anganwadi-II',
    sectorName: 'Kaptipada-A',
    block: 'Kaptipada',
    district: 'Mayurbhanj',
    riskTier: 'HIGH',
    predictionConfidence: 93,
    detectionDate: '2026-08-16',
    projectedFalteringDays: 14,
    reasons: [
      'Growth velocity deceleration (-0.35 SD over last 60 days)',
      'Take Home Ration (THR) pickup gap detected in July',
      'Maternal anemia flagged in MCP records (Hb 9.1 g/dL)'
    ],
    historicalZScores: [
      { month: 'Apr 2026', zScore: -1.2, weight: 10.4 },
      { month: 'May 2026', zScore: -1.4, weight: 10.2 },
      { month: 'Jun 2026', zScore: -1.6, weight: 10.0 },
      { month: 'Jul 2026', zScore: -1.8, weight: 9.9 },
      { month: 'Aug 2026', zScore: -1.9, weight: 9.8 }
    ],
    recommendedAction: 'Schedule priority household visit within 7 days; dispense fortified MSPY energy laddus + 4 extra eggs/week.',
    assignedWorker: 'Smt. Arati Behera (AWW)',
    actionStatus: 'pending_visit'
  },
  {
    id: 'RSK-2026-002',
    childId: 'NIR-OD-2026-90822',
    childName: 'Priya Hansda',
    ageMonths: 14,
    gender: 'Female',
    awcName: 'Pedagadi Anganwadi-I',
    sectorName: 'Kaptipada-A',
    block: 'Kaptipada',
    district: 'Mayurbhanj',
    riskTier: 'HIGH',
    predictionConfidence: 91,
    detectionDate: '2026-08-18',
    projectedFalteringDays: 10,
    reasons: [
      'Weight static for 3 consecutive months',
      'Post-measles recovery faltering reported by ASHA worker'
    ],
    historicalZScores: [
      { month: 'Jun 2026', zScore: -2.1, weight: 7.8 },
      { month: 'Jul 2026', zScore: -2.4, weight: 7.8 },
      { month: 'Aug 2026', zScore: -2.8, weight: 7.7 }
    ],
    recommendedAction: 'Facilitator household intervention + clinical referral to Nutrition Rehabilitation Centre (NRC Baripada).',
    assignedWorker: 'Smt. Arati Behera (AWW)',
    actionStatus: 'visited_intervention_active'
  },
  {
    id: 'RSK-2026-003',
    childId: 'NIR-OD-2026-90831',
    childName: 'Subham Mohapatra',
    ageMonths: 32,
    gender: 'Male',
    awcName: 'Khallikote Main AWC',
    sectorName: 'Khallikote',
    block: 'Khallikote',
    district: 'Ganjam',
    riskTier: 'MEDIUM',
    predictionConfidence: 84,
    detectionDate: '2026-08-19',
    projectedFalteringDays: 28,
    reasons: [
      'Irregular AWC pre-school attendance',
      'Sub-optimal dietary diversity score in baseline survey'
    ],
    historicalZScores: [
      { month: 'Jun 2026', zScore: -1.0, weight: 12.8 },
      { month: 'Jul 2026', zScore: -1.3, weight: 12.6 },
      { month: 'Aug 2026', zScore: -1.5, weight: 12.5 }
    ],
    recommendedAction: 'Nutrition counseling during upcoming VHSND; monitor weight next month.',
    assignedWorker: 'Smt. Mamata Jena (AWW)',
    actionStatus: 'pending_visit'
  }
];

export const MOCK_PROTECTION_CASES: ProtectionCase[] = [
  {
    id: 'CAS-2026-001',
    caseRef: 'RAK-2026-MAY-0491',
    maskedChildId: 'CH-******4821',
    unmaskedChildName: 'Kumari Sonali Soren',
    ageYears: 15,
    gender: 'Female',
    incidentType: 'Child Marriage Prevention',
    statutoryAct: 'PCM Act 2006 §16',
    riskScore: 'CRITICAL',
    statutoryRecipient: 'CMPO / CDPO Kaptipada (Sri. B. K. Patra)',
    district: 'Mayurbhanj',
    block: 'Kaptipada',
    status: 'active_notice',
    isMasked: true,
    unmaskAuditLogs: [
      {
        unmaskedBy: 'Dr. Minati Mishra (CDPO)',
        role: 'Child Marriage Prohibition Officer',
        timestamp: '2026-08-17 11:20:14 IST',
        legalJustification: 'Statutory inquiry and issuing prohibition injunction notice under PCM Act §16.'
      }
    ],
    notes: 'Early warning triggered by school dropout signal (Class IX) coupled with community informant alert. Joint visit by Anganwadi Supervisor and Childline scheduled.'
  },
  {
    id: 'CAS-2026-002',
    caseRef: 'RAK-2026-KOR-0120',
    maskedChildId: 'CH-******9012',
    unmaskedChildName: 'Kumari Geeta Pangi',
    ageYears: 14,
    gender: 'Female',
    incidentType: 'School Drop-out Risk',
    statutoryAct: 'RTE Act 2009',
    riskScore: 'HIGH',
    statutoryRecipient: 'DCPU Koraput / Block Education Officer',
    district: 'Koraput',
    block: 'Pottangi',
    status: 'counseling_ongoing',
    isMasked: true,
    notes: 'Convergence alert from PM POSHAN / School portal: 28 days continuous absence. Community Resource Person engaging family for re-enrollment in Kasturba Gandhi Balika Vidyalaya.'
  }
];

export const MOCK_SYSTEM_INTEGRATIONS: SystemIntegration[] = [
  {
    id: 'poshan-tracker',
    name: 'Poshan Tracker',
    department: 'Union Ministry of WCD',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 10:30 IST',
    recordsIngestedToday: 412090,
    errorCount: 12,
    latencyMs: 140,
    dataSiloRisk: 'No direct reverse API from Union; SUCHETA maintaining State data replica.'
  },
  {
    id: 'subhadra-portal',
    name: 'Subhadra Portal',
    department: 'WCD Dept, Govt of Odisha',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 10:45 IST',
    recordsIngestedToday: 890400,
    errorCount: 4,
    latencyMs: 85,
    dataSiloRisk: 'Aadhaar and PFMS integration operational.'
  },
  {
    id: 'pmmvy-portal',
    name: 'PMMVY Portal',
    department: 'Union Ministry of WCD',
    mode: 'Scheduled Extract',
    status: 'Delayed',
    lastSyncTime: '2026-08-20 04:00 IST',
    recordsIngestedToday: 24500,
    errorCount: 38,
    latencyMs: 890,
    dataSiloRisk: 'Union batch extract delayed by 6 hours; retry queue active.'
  },
  {
    id: 'mission-shakti-blis',
    name: 'Mission Shakti BLIS',
    department: 'Mission Shakti Dept, Odisha',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 10:15 IST',
    recordsIngestedToday: 120500,
    errorCount: 0,
    latencyMs: 95,
    dataSiloRisk: 'SHG group profiles linked to NIRDHARA Golden Records.'
  },
  {
    id: 'mission-vatsalya',
    name: 'Mission Vatsalya Portal',
    department: 'Union Ministry of WCD',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 09:50 IST',
    recordsIngestedToday: 1420,
    errorCount: 1,
    latencyMs: 220,
    dataSiloRisk: 'Child protection case linkages fed into RAKHYA.'
  },
  {
    id: 'awesome-wcd',
    name: 'AWESOME Portal',
    department: 'WCD Dept, Odisha',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 10:00 IST',
    recordsIngestedToday: 71000,
    errorCount: 2,
    latencyMs: 110,
    dataSiloRisk: 'Anganwadi infrastructure and asset data synchronized.'
  },
  {
    id: 'pfms-treasury',
    name: 'PFMS / Odisha State Treasury (IFMS)',
    department: 'Finance Department, Odisha',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 10:40 IST',
    recordsIngestedToday: 650000,
    errorCount: 0,
    latencyMs: 70,
    dataSiloRisk: 'Real-time disbursement logs fed to PRAVAHA ledger.'
  },
  {
    id: 'health-rch',
    name: 'Health / RCH & Anmol',
    department: 'Health & Family Welfare Dept',
    mode: 'Scheduled Extract',
    status: 'Connected',
    lastSyncTime: '2026-08-20 08:00 IST',
    recordsIngestedToday: 85200,
    errorCount: 5,
    latencyMs: 310,
    dataSiloRisk: 'ANC, PNC, and immunization logs cross-linked.'
  },
  {
    id: 'school-education',
    name: 'School Education (PM POSHAN)',
    department: 'School & Mass Education Dept',
    mode: 'Scheduled Extract',
    status: 'Connected',
    lastSyncTime: '2026-08-20 07:30 IST',
    recordsIngestedToday: 198000,
    errorCount: 8,
    latencyMs: 280,
    dataSiloRisk: 'Transition tracking from AWC preschool to Class I.'
  },
  {
    id: 'nfsa-pds',
    name: 'NFSA / PDS Food Supplies',
    department: 'Food Supplies & Consumer Welfare',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 09:10 IST',
    recordsIngestedToday: 320000,
    errorCount: 3,
    latencyMs: 160,
    dataSiloRisk: 'Ration card & household composition verification.'
  },
  {
    id: 'birth-death-reg',
    name: 'Civil Registration System (CRS)',
    department: 'Directorate of Economics & Statistics',
    mode: 'API',
    status: 'Connected',
    lastSyncTime: '2026-08-20 10:20 IST',
    recordsIngestedToday: 18400,
    errorCount: 0,
    latencyMs: 130,
    dataSiloRisk: 'Instant Golden Record creation upon institutional birth.'
  }
];

export const MOCK_WORKER_TASKS: WorkerTask[] = [
  {
    id: 'TSK-01',
    type: 'priority_nutrition_visit',
    title: 'Priority Home Visit — Growth Faltering Risk',
    titleOdia: 'ପ୍ରାଥମିକତା ଗୃହ ପରିଦର୍ଶନ — ପୁଷ୍ଟିହୀନତା ସତର୍କତା',
    householdName: 'Smt. Binapani Das (Aarav Das, 20m)',
    beneficiaryName: 'Aarav Das',
    targetTime: 'Today, 10:30 AM',
    isUrgent: true,
    completed: false,
    address: 'Nuagaon, Munda Sahi',
    details: 'PRAHARI Alert: Growth trajectory declining (-0.35 SD). Check THR feeding and deliver fortified MSPY laddu package.'
  },
  {
    id: 'TSK-02',
    type: 'anc_followup',
    title: 'Maternal ANC-3 Follow-up & MCP Review',
    titleOdia: 'ଗର୍ଭବତୀ ମହିଳା ଏଏନସି-୩ ଯାଞ୍ଚ',
    householdName: 'Smt. Manasi Murmu (7th Month)',
    beneficiaryName: 'Manasi Murmu',
    targetTime: 'Today, 11:45 AM',
    isUrgent: true,
    completed: false,
    address: 'Nuagaon, Majhi Sahi',
    details: 'Verify TT booster vaccination and ensure MAMATA first installment sanction upload.'
  },
  {
    id: 'TSK-03',
    type: 'growth_measurement',
    title: 'Monthly Anthropometric Growth Measurement',
    titleOdia: 'ମାସିକ ଶିଶୁ ଓଜନ ଓ ଉଚ୍ଚତା ମାପ',
    householdName: '4 Children (Age 2-3 years)',
    beneficiaryName: 'Batch A Cohort',
    targetTime: 'Today, 02:00 PM',
    isUrgent: false,
    completed: true,
    address: 'Anganwadi Centre Kaptipada-II',
    details: 'Record weight, height, and MUAC directly into SATHI offline digital register.'
  },
  {
    id: 'TSK-04',
    type: 'thr_distribution',
    title: 'Take Home Ration (Chhatua) Distribution',
    titleOdia: 'ପୁଷ୍ଟିକର ଛତୁଆ ଓ ଅଣ୍ଡା ବଣ୍ଟନ',
    householdName: '18 Registered Mothers',
    beneficiaryName: 'SNP Beneficiaries',
    targetTime: 'Today, 03:30 PM',
    isUrgent: false,
    completed: false,
    address: 'Anganwadi Centre Kaptipada-II',
    details: 'Verify biometric/OTP confirmation and distribute 4.5kg fortified Chhatua + 12 eggs per beneficiary.'
  }
];

export const MOCK_GRIEVANCES: Grievance[] = [
  {
    id: 'GRV-2026-001',
    ticketNo: 'GRV-OD-SUB-9081',
    citizenName: 'Smt. Saraswati Nayak',
    maskedPhone: 'XXXXXX8912',
    district: 'Ganjam',
    schemeId: 'subhadra',
    schemeName: 'Subhadra Yojana',
    category: 'NPCI Seeding Issue',
    description: 'Subhadra First installment of ₹5,000 shows failed on portal due to NPCI bank mapper inactive status. Bank branch visited, requesting urgent re-push in next batch.',
    filedDate: '2026-08-16',
    slaTargetDays: 7,
    currentStatus: 'officer_assigned',
    assignedOfficer: 'Sri. Rajesh Tripathy (CDPO Khallikote)',
    resolutionNotes: 'Bank liaison officer contacted. NPCI re-validation scheduled in next PRAVAHA disbursement cycle.'
  },
  {
    id: 'GRV-2026-002',
    ticketNo: 'GRV-OD-MAM-8812',
    citizenName: 'Smt. Jyotsna Sethi',
    maskedPhone: 'XXXXXX4401',
    district: 'Balasore',
    schemeId: 'mamata',
    schemeName: 'MAMATA Yojana',
    category: 'Payment Delay / Failed DBT',
    description: 'ANC-4 checkup completed at CHC Jaleswar in June, but 2nd installment of ₹2,000 is still pending verification on portal.',
    filedDate: '2026-08-14',
    slaTargetDays: 7,
    currentStatus: 'under_inquiry',
    assignedOfficer: 'Smt. Priyambada Panda (Supervisor Jaleswar)'
  }
];

export const NIRDHARA_MATCH_CANDIDATES = [
  {
    id: 'MATCH-2026-001',
    confidence: 94,
    status: 'pending_review',
    reasonCodes: ['Exact Date of Birth match', 'High phonetic Odia name similarity', 'Identical Village and GP', 'Common Ration Card member'],
    recordA: {
      source: 'Poshan Tracker',
      personId: 'PT-BEN-884102',
      name: 'Binapani Das',
      dob: '1995-04-14',
      fatherSpouse: 'Ramesh Das',
      address: 'Nuagaon, Kaptipada, Mayurbhanj',
      maskedAadhaar: 'XXXX XXXX 7812',
      mobile: 'XXXXXX8812'
    },
    recordB: {
      source: 'Subhadra Portal',
      personId: 'SUB-2026-MAY-44910',
      name: 'Binapani Das',
      dob: '1995-04-14',
      fatherSpouse: 'Ramesh Chandra Das',
      address: 'Nuagaon, Pedagadi, Kaptipada, Mayurbhanj',
      maskedAadhaar: 'XXXX XXXX 7812',
      mobile: 'XXXXXX8812'
    }
  },
  {
    id: 'MATCH-2026-002',
    confidence: 88,
    status: 'pending_review',
    reasonCodes: ['Same Husband Name', 'Same Bank Account masked digits', 'DOB discrepancy of 1 year'],
    recordA: {
      source: 'Mission Shakti BLIS',
      personId: 'MS-BLIS-99120',
      name: 'Kuni Majhi',
      dob: '1992-08-10',
      fatherSpouse: 'Gopal Majhi',
      address: 'Badabazar, Koraput',
      maskedAadhaar: 'XXXX XXXX 1928',
      mobile: 'XXXXXX3310'
    },
    recordB: {
      source: 'Subhadra Portal',
      personId: 'SUB-2026-KOR-81920',
      name: 'Kuni Majhi',
      dob: '1993-08-10',
      fatherSpouse: 'Gopal Majhi',
      address: 'Ward 4, Badabazar, Koraput',
      maskedAadhaar: 'XXXX XXXX 1928',
      mobile: 'XXXXXX3310'
    }
  }
];
