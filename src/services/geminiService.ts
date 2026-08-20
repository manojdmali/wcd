import { SCHEME_KNOWLEDGE_BASE } from '../data/schemeKnowledge';

export interface ChatResponse {
  reply: string;
  citations?: { title: string; source: string }[];
  suggestedActions?: string[];
}

export async function askSuchetaAssistant(
  message: string,
  language: 'en' | 'or' | 'hi' = 'en',
  citizenContext?: any
): Promise<ChatResponse> {
  try {
    const response = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        language,
        citizenContext,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.warn('Backend chat API failed, using client RAG knowledge base fallback:', error);
    return fallbackLocalRAG(message, language, citizenContext);
  }
}

export async function screenPotentialEligibility(profile: {
  age: number;
  isPregnant: boolean;
  lactating: boolean;
  hasChildUnder6: boolean;
  annualIncome: number;
  district: string;
  shgMember: boolean;
  hasLandlessStatus: boolean;
}) {
  try {
    const response = await fetch('/api/gemini/potential-eligibility', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn('API fallback for eligibility screening:', error);
    return {
      success: true,
      timestamp: new Date().toISOString(),
      evaluationSummary: 'Evaluated core schemes with local logic.',
      schemes: [
        {
          schemeId: 'subhadra',
          schemeName: 'Subhadra Yojana',
          status: profile.age >= 21 && profile.age <= 60 ? 'potentially_eligible' : 'possibly_not_eligible',
          annualBenefit: '₹10,000 / year (in 2 installments of ₹5,000)',
          reasons: profile.age >= 21 && profile.age <= 60
            ? ['Age within 21-60 eligibility window', 'Aadhaar-seeded bank DBT route applicable']
            : ['Age must be between 21 and 60'],
          missingInformation: ['Aadhaar NPCI active mapping at bank branch'],
          nextStep: 'Check NPCI status on Subhadra Portal or visit Mo Seva Kendra.'
        },
        {
          schemeId: 'mamata',
          schemeName: 'MAMATA Maternity Support',
          status: profile.isPregnant || profile.lactating ? 'potentially_eligible' : 'possibly_not_eligible',
          annualBenefit: '₹5,000 cash incentive in 2 installments',
          reasons: profile.isPregnant || profile.lactating ? ['Active pregnancy or nursing mother status recorded'] : ['Applicable for expectant and nursing mothers'],
          missingInformation: ['MCP card registration number from local AWC'],
          nextStep: 'Register with Anganwadi Worker (SATHI) for ANC milestones.'
        }
      ]
    };
  }
}

function fallbackLocalRAG(query: string, language: string, context?: any): ChatResponse {
  const q = query.toLowerCase();
  
  // Search knowledge base
  const match = SCHEME_KNOWLEDGE_BASE.find(item =>
    item.keywords.some(k => q.includes(k.toLowerCase())) ||
    item.questionEn.toLowerCase().includes(q) ||
    item.topic.toLowerCase().includes(q)
  );

  if (match) {
    let answer = match.answerEn;
    if (language === 'or') answer = match.answerOr;
    if (language === 'hi') answer = match.answerHi;

    return {
      reply: answer,
      citations: match.citations.map(c => ({ title: c, source: 'Department of WCD & Mission Shakti' })),
      suggestedActions: [
        'Check Potential Eligibility',
        'Explore All 9 Schemes',
        'Find Nearest Anganwadi Centre'
      ]
    };
  }

  // Generic fallback
  if (language === 'or') {
    return {
      reply: 'ନମସ୍କାର! ମୁଁ ସୁଚେତା ସହାୟକ। ଆପଣ ସୁଭଦ୍ରା ଯୋଜନା, ମମତା ଯୋଜନା, ପୂରକ ପୋଷଣ, ନିର୍ଦ୍ଧାରା ଗୋଲ୍ଡେନ ରେକର୍ଡ ଏବଂ ଅଙ୍ଗନୱାଡି ସେବା ବିଷୟରେ ଯେକୌଣସି ପ୍ରଶ୍ନ ପଚାରିପାରିବେ।',
      citations: [{ title: 'ଓଡ଼ିଶା ମହିଳା ଓ ଶିଶୁ ବିକାଶ ବିଭାଗ', source: 'wcd.odisha.gov.in' }],
      suggestedActions: ['ସୁଭଦ୍ରା କିସ୍ତି ଯାଞ୍ଚ', 'ମମତା ଯୋଜନା ନିୟମ', 'ଅଙ୍ଗନୱାଡି ସେବା']
    };
  }

  if (language === 'hi') {
    return {
      reply: 'नमस्ते! मैं सुचेता सहायक हूँ। आप सुभद्रा योजना, ममता योजना, पूरक पोषण (SNP), निर्धार गोल्डन रिकॉर्ड और आंगनवाड़ी सेवाओं के बारे में प्रश्न पूछ सकते हैं।',
      citations: [{ title: 'महिला एवं बाल विकास विभाग, ओडिशा', source: 'wcd.odisha.gov.in' }],
      suggestedActions: ['सुभद्रा योजना पात्रता', 'ममता योजना लाभ', 'नजदीकी आंगनवाड़ी केंद्र']
    };
  }

  return {
    reply: 'Welcome to SUCHETA! I am SUCHeTa Sahayak, your AI assistant for Odisha’s 9 Women, Child, and Nutrition schemes. You can ask me about Subhadra installments, MAMATA benefits, child nutrition monitoring (PRAHARI), Golden Records (NIRDHARA), or finding your Anganwadi center.',
    citations: [{ title: 'Odisha WCD & Mission Shakti Advisory Assessment', source: 'Govt of Odisha e-Governance' }],
    suggestedActions: ['Check Subhadra Eligibility', 'Track Payment Status', 'Explore NIRDHARA Record']
  };
}
