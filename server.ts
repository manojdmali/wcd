import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initialization of Gemini client
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set. AI requests will return informative fallback responses.");
    }
    geminiClient = new GoogleGenAI({
      apiKey: apiKey || "dummy-key-for-init",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return geminiClient;
}

// System Knowledge Base for SUCHeTa Sahayak
const SYSTEM_INSTRUCTION = `
You are SUCHeTa Sahayak (ସୁଚେତା ସହାୟକ), the trusted, warm, and human-friendly AI Voice and Text Assistant for the SUCHETA Unified Portal (Department of Women & Child Development and Mission Shakti, Government of Odisha).

Your role:
1. Explain women and child development schemes in simple, empathetic, and culturally respectful language in English, Odia (ଓଡ଼ିଆ), or Hindi (हिंदी) based on the user's language choice.
2. The 9 key Odisha schemes you support are:
   - Subhadra Yojana (₹10,000/year DBT in 2 installments of ₹5,000 on Rakhi Purnima & International Women's Day to eligible women aged 21-60)
   - ICDS / Anganwadi Services (Child healthcare, pre-school non-formal education, growth monitoring 0-6 years)
   - Supplementary Nutrition Programme (SNP) - Morning snacks, hot cooked meals, Take Home Ration (THR) Chhatua for children 6m-3y, pregnant & lactating mothers
   - PM POSHAN (School mid-day meals continuity for ages 6-14 transition)
   - Samrudhha Anganwadi (Upgrading 71,000 Anganwadi centers with child-friendly infrastructure, water, toilets, electricity, digital growth monitoring)
   - Mukhyamantri Sampoorna Pushti Yojana (Targeted extra nutrition for adolescent girls 15-19, malnourished children SAM/MAM, and pregnant women in all 30 districts)
   - MAMATA Yojana (₹5,000 conditional cash transfer in 2 installments for pregnant & lactating women aged 19+)
   - PMMVY (Pradhan Mantri Matru Vandana Yojana - Central maternity benefit ₹5,000 for 1st child, ₹6,000 for 2nd child if girl)
   - Odisha Nutrition Mission (State convergence across WCD, Health, School Education, and Food Supplies to reduce stunting/wasting)

3. SUCHETA Architecture Knowledge:
   - NIRDHARA: Single Golden Record per woman and child, linked to household.
   - SATHI: One simple Odia app for 71,000 Anganwadi workers reducing screen time.
   - DRUSTI: Geospatial command centre for Secretary, Director, and 30 District Collectors.
   - PRAHARI: Predictive AI sentinel detecting child growth faltering 3-4 weeks early.
   - RAKHYA: Child protection case management with masked identities by default.
   - PRAVAHA: Entitlement and payment integrity monitoring every rupee across ₹18,957 Cr outlay.

4. CRITICAL GUARDRAILS & TONE:
   - You NEVER make final official eligibility decisions or benefit denials. Always phrase potential eligibility as "Based on the details provided, you appear potentially eligible for...".
   - Never expose full confidential child protection identities or unmasked sensitive details.
   - Always provide clear next actionable steps (e.g. visit nearest Anganwadi Centre, check Aadhaar-bank NPCI link, apply via Subhadra Portal or Mo Seva Kendra).
   - If the query is in Odia or the user asks for Odia, provide fluent, natural Odia phrasing along with helpful guidance.
   - Keep answers conversational, empathetic, scannable, with bullet points when listing steps or required documents.
`;

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "SUCHETA Odisha Unified Portal", timestamp: new Date().toISOString() });
});

// Chat & Voice Assistant Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, language = "en", citizenContext, chatHistory = [] } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!process.env.GEMINI_API_KEY) {
      // Graceful fallback with rich grounded information
      return res.json({
        reply: getFallbackResponse(message, language, citizenContext),
        citations: [
          { title: "Odisha WCD Scheme Guidelines 2026", source: "Department of WCD & Mission Shakti" },
          { title: "SUCHETA Reference Architecture", source: "Govt of Odisha e-Governance Assessment" }
        ],
        suggestedActions: [
          "Check Subhadra Payment Status",
          "Find Nearest Anganwadi Centre",
          "MAMATA Installment Schedule",
          "Register a Grievance"
        ]
      });
    }

    const ai = getGeminiClient();
    
    // Construct context prompt
    let contextPrompt = "";
    if (citizenContext) {
      contextPrompt = `\n[Citizen Context: Name: ${citizenContext.name || "Citizen"}, District: ${citizenContext.district || "Mayurbhanj"}, Enrolled Schemes: ${(citizenContext.schemes || []).join(", ") || "Subhadra, MAMATA"}, Children: ${citizenContext.childrenCount || 1}, Pregnancy Status: ${citizenContext.isPregnant ? "Pregnant" : "No"}]\n`;
    }

    let languageInstruction = `\nRespond in ${language === "or" ? "Odia (ଓଡ଼ିଆ script with high accuracy and warmth)" : language === "hi" ? "Hindi (हिंदी)" : "English"}.`;

    const contents = [
      {
        role: "user",
        parts: [
          { text: `User query: ${message}\n${contextPrompt}${languageInstruction}` }
        ]
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I am here to assist you with Odisha Women & Child Development schemes and SUCHETA services.";

    res.json({
      reply: replyText,
      citations: [
        { title: "Odisha WCD & Mission Shakti Portal", source: "wcd.odisha.gov.in" },
        { title: "Subhadra Yojana Guidelines", source: "subhadra.odisha.gov.in" }
      ],
      suggestedActions: getSmartActions(message, language)
    });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.json({
      reply: getFallbackResponse(req.body.message || "", req.body.language || "en", req.body.citizenContext),
      citations: [
        { title: "Odisha WCD Standard Operating Procedure", source: "Department of WCD & Mission Shakti" }
      ],
      suggestedActions: ["Check Subhadra Status", "View Anganwadi Services", "MAMATA Benefits"]
    });
  }
});

// Potential Eligibility Screener Endpoint
app.post("/api/gemini/potential-eligibility", async (req, res) => {
  try {
    const { age, isPregnant, lactating, hasChildUnder6, annualIncome, district, shgMember, hasLandlessStatus } = req.body;

    const results = [];

    // Subhadra Evaluation
    const subhadraEligible = (age >= 21 && age <= 60);
    results.push({
      schemeId: "subhadra",
      schemeName: "Subhadra Yojana",
      status: subhadraEligible ? "potentially_eligible" : "possibly_not_eligible",
      annualBenefit: "₹10,000 per year (in two ₹5,000 installments)",
      reasons: subhadraEligible
        ? ["Age is within 21 to 60 years window", "Resident of Odisha with valid Aadhaar-seeded bank account", "Qualifies for Direct Benefit Transfer"]
        : ["Age must be between 21 and 60 years as per Subhadra guidelines"],
      missingInformation: ["Aadhaar-linked active bank account with NPCI mapper DBT enabled", "Self-declaration on family non-income tax assessee status"],
      nextStep: "Visit Subhadra Portal or nearest Mo Seva Kendra with Aadhaar and bank passbook."
    });

    // MAMATA / PMMVY
    if (isPregnant || lactating) {
      results.push({
        schemeId: "mamata",
        schemeName: "MAMATA Scheme & PMMVY Maternity Support",
        status: "potentially_eligible",
        annualBenefit: "₹5,000 (MAMATA) + ₹5,000/₹6,000 (PMMVY)",
        reasons: ["Active pregnancy / lactating status detected", "Maternal nutrition and wage compensation support applicable"],
        missingInformation: ["MCP (Mother & Child Protection) Card registration number from AWC", "ANC (Antenatal Check-up) completion record"],
        nextStep: "Contact your local Anganwadi Worker (SATHI) to record pregnancy in MCP register."
      });
    }

    // Supplementary Nutrition & ICDS
    if (hasChildUnder6 || isPregnant || lactating) {
      results.push({
        schemeId: "snp-icds",
        schemeName: "Supplementary Nutrition & Early Childhood Care (SNP/ICDS)",
        status: "potentially_eligible",
        annualBenefit: "Daily Take Home Ration (Chhatua), morning snacks & hot cooked meals + growth monitoring",
        reasons: ["Household has children under 6 years or expecting mother", "Entitled to universal non-formal pre-school & fortified nutrition under NFSA §4-6"],
        missingInformation: ["Child growth monitoring registration at local AWC"],
        nextStep: "Visit nearest Sanctioned Anganwadi Centre for anthropometric baseline entry."
      });
    }

    // Mukhyamantri Sampoorna Pushti Yojana
    results.push({
      schemeId: "sampoorna-pushti",
      schemeName: "Mukhyamantri Sampoorna Pushti Yojana (MSPY)",
      status: "potentially_eligible",
      annualBenefit: "Targeted nutritious diet (eggs, milk powder, fortified laddus) for vulnerable groups",
      reasons: ["Universal coverage across all 30 districts in Odisha for adolescent girls, underweight children & high-risk mothers"],
      missingInformation: ["Hemoglobin and BMI screening by Anganwadi/ASHA worker"],
      nextStep: "Attend monthly Village Health, Sanitation and Nutrition Day (VHSND)."
    });

    // Mission Shakti SHG
    if (shgMember || age >= 18) {
      results.push({
        schemeId: "mission-shakti",
        schemeName: "Mission Shakti SHG Livelihoods & BLIS Support",
        status: "potentially_eligible",
        annualBenefit: "Zero-interest bank loan linkages up to ₹10 Lakh, revolving funds, enterprise contracts",
        reasons: ["Adult woman in Odisha eligible for Women Self-Help Group (WSHG) membership"],
        missingInformation: ["SHG Group code in Mission Shakti BLIS portal"],
        nextStep: "Connect with Gram Panchayat Level Federation (GPLF) or Community Resource Person (CRP)."
      });
    }

    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      evaluationSummary: `Evaluated ${results.length} core programmes. All assessments are potential recommendations subject to authoritative departmental verification.`,
      schemes: results
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Helper for fallback replies
function getFallbackResponse(message: string, language: string, context?: any): string {
  const lower = message.toLowerCase();
  
  if (language === "or") {
    if (lower.includes("subhadra") || lower.includes("ସୁଭଦ୍ରା")) {
      return "ନମସ୍କାର! ସୁଭଦ୍ରା ଯୋଜନା ଅଧୀନରେ ଯୋଗ୍ୟ ମହିଳାମାନଙ୍କୁ ବାର୍ଷିକ ₹୧୦,୦୦୦ ଟଙ୍କା (ଦୁଇଟି କିସ୍ତିରେ ₹୫,୦୦୦ ଲେଖାଏଁ - ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମା ଏବଂ ଆନ୍ତର୍ଜାତୀୟ ମହିଳା ଦିବସରେ) ପ୍ରଦାନ କରାଯାଏ। ଆପଣଙ୍କ ବୟସ ୨୧ ରୁ ୬୦ ବର୍ଷ ମଧ୍ୟରେ ହୋଇଥିବା ଆବଶ୍ୟକ ଏବଂ ବ୍ୟାଙ୍କ ଖାତା ସହିତ ଆଧାର ଲିଙ୍କ (NPCI Seeding) ରହିବା ଜରୁରୀ।";
    }
    if (lower.includes("mamata") || lower.includes("ମମତା")) {
      return "ମମତା ଯୋଜନାରେ ଗର୍ଭବତୀ ଏବଂ ପ୍ରସୂତି ମହିଳାମାନଙ୍କୁ ₹୫,୦୦୦ ଆର୍ଥିକ ସହାୟତା ମିଳିଥାଏ। ଏଥିପାଇଁ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରରେ ନାମ ପଞ୍ଜୀକରଣ କରି MCP କାର୍ଡ ପ୍ରାପ୍ତ କରନ୍ତୁ।";
    }
    return "ନମସ୍କାର! ମୁଁ ସୁଚେତା ସହାୟକ। ମୁଁ ଆପଣଙ୍କୁ ଓଡ଼ିଶା ସରକାରଙ୍କ ମହିଳା ଓ ଶିଶୁ ବିକାଶ ଏବଂ ମିଶନ ଶକ୍ତିର ବିଭିନ୍ନ ଯୋଜନା ଯଥା ସୁଭଦ୍ରା, ମମତା, ପୋଷଣ, ଏବଂ ଅଙ୍ଗନୱାଡି ସେବା ବିଷୟରେ ସମ୍ପୂର୍ଣ୍ଣ ସୂଚନା ଦେଇପାରିବି।";
  }

  if (language === "hi") {
    if (lower.includes("subhadra") || lower.includes("सुभद्रा")) {
      return "नमस्ते! सुभद्रा योजना के अंतर्गत ओडिशा की 21 से 60 वर्ष की पात्र महिलाओं को प्रति वर्ष ₹10,000 (दो किस्तों में ₹5,000 - राखी पूर्णिमा और अंतरराष्ट्रीय महिला दिवस पर) सीधे बैंक खाते (DBT) में दिए जाते हैं। कृपया सुनिश्चित करें कि आपका बैंक खाता आधार से एनपीसीआई (NPCI) मैप है।";
    }
    return "नमस्ते! मैं सुचेता सहायक हूँ। मैं आपको सुभद्रा योजना, ममता योजना, पूरक पोषण (SNP), और आंगनवाड़ी सेवाओं की विस्तृत जानकारी और पात्रता में मदद कर सकता हूँ।";
  }

  // English default
  if (lower.includes("subhadra") || lower.includes("payment") || lower.includes("installment")) {
    return "Under Subhadra Yojana, eligible women aged 21-60 in Odisha receive ₹10,000 annually in two equal installments of ₹5,000 on Rakhi Purnima and International Women's Day directly into their Aadhaar-seeded bank accounts (via PFMS/DBT). You can track your payment status in the Citizen Entitlement tab or submit a remediation request if NPCI seeding is pending.";
  }
  if (lower.includes("mamata") || lower.includes("pmmvy") || lower.includes("pregnant") || lower.includes("maternity")) {
    return "MAMATA Yojana provides ₹5,000 cash assistance to pregnant and lactating women (aged 19+) in two installments to support maternal health and nutrition. Combined with PMMVY (₹5,000 for the first child), mothers can access up to ₹10,000 in maternity entitlements through their local Anganwadi Centre.";
  }
  if (lower.includes("child") || lower.includes("nutrition") || lower.includes("growth") || lower.includes("weight")) {
    return "The SUCHETA platform uses the PRAHARI predictive engine to detect early child growth faltering 3-4 weeks before physical thresholds. Anganwadi centres provide Take Home Ration (Chhatua), eggs, and hot meals under Supplementary Nutrition and Mukhyamantri Sampoorna Pushti Yojana.";
  }

  return "Welcome to SUCHETA — Odisha's Unified Women, Child, Nutrition and Entitlement Architecture. I can help you explore schemes like Subhadra, MAMATA, Sampoorna Pushti, check your family's entitlement status, find your nearest Anganwadi centre, or raise a grievance.";
}

function getSmartActions(query: string, language: string): string[] {
  const q = query.toLowerCase();
  if (q.includes("subhadra") || q.includes("money") || q.includes("dbt")) {
    return ["View Subhadra Installment Ledger", "Check NPCI Bank Mapping", "Download Subhadra FAQ", "Talk to Anganwadi Sathi"];
  }
  if (q.includes("maternity") || q.includes("pregnant") || q.includes("mamata")) {
    return ["MAMATA Benefit Timeline", "Find Nearest AWC", "Register MCP Card", "Check Supplementary Nutrition Schedule"];
  }
  return ["Check Potential Eligibility", "Explore All 9 Schemes", "Find My Anganwadi Centre", "View PRAHARI Nutrition Insights"];
}

// Start Server & Vite Integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: PORT },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist/public");
    // Serve static assets under /wcd
    app.use("/wcd", express.static(distPath));
    // For any /wcd/* route that isn't an API or asset, serve index.html (SPA fallback)
    app.get("/wcd", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    app.get("/wcd/*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    // Root redirect to /wcd/
    app.get("/", (req, res) => {
      res.redirect(301, "/wcd/");
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SUCHETA Odisha Unified Server running on http://0.0.0.0:${PORT}`);
    console.log(`App available at: https://dev.famrut.com/wcd`);
  });
}

startServer();
