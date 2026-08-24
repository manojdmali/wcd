import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles, Send, Maximize2, Minimize2, X, Search,
  BarChart3, Users, MapPin, CreditCard, AlertTriangle,
  TrendingDown, CheckCircle2, Clock, ChevronRight, Mic
} from 'lucide-react';
import { ODISHA_DISTRICTS, ODISHA_SCHEMES, MOCK_PAYMENTS, MOCK_RISK_ALERTS, SYNTHETIC_CITIZENS } from '../../data/mockData';

// ── Types ────────────────────────────────────────────────────────────────────
interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  result?: QueryResult;
}

interface QueryResult {
  type: 'districts' | 'schemes' | 'payments' | 'risks' | 'citizens' | 'summary' | 'kpi';
  title: string;
  rows?: Record<string, string | number>[];
  columns?: string[];
  kpis?: { label: string; value: string; color: string }[];
  insight?: string;
}

// ── Static query engine ──────────────────────────────────────────────────────
function processQuery(q: string): { text: string; result?: QueryResult } {
  const lq = q.toLowerCase();

  // ── Malnutrition / underweight queries ──
  if (lq.match(/underweight|malnutri|stunted|wasted|nutrition risk|worst district/)) {
    const sorted = [...ODISHA_DISTRICTS].sort((a, b) => b.underweightNFHS5 - a.underweightNFHS5);
    const worst = sorted.slice(0, 5);
    return {
      text: `Found **${ODISHA_DISTRICTS.filter(d => d.underweightNFHS5 >= 40).length} critical districts** (≥40% underweight). Top 5 highest-risk districts shown below. Kandhamal and Rayagada need immediate PRAHARI intervention escalation.`,
      result: {
        type: 'districts',
        title: 'Districts by Underweight % (Highest First)',
        columns: ['District', 'Zone', 'Underweight%', 'Stunted%', 'Wasted%', 'PRAHARI%'],
        rows: worst.map(d => ({
          District: d.name,
          Zone: d.zone.split(' ')[0],
          'Underweight%': d.underweightNFHS5 + '%',
          'Stunted%': d.stuntedNFHS5 + '%',
          'Wasted%': d.wastedNFHS5 + '%',
          'PRAHARI%': d.prahariAccuracyPercent + '%',
        })),
        insight: `State average underweight: ${(ODISHA_DISTRICTS.reduce((s, d) => s + d.underweightNFHS5, 0) / ODISHA_DISTRICTS.length).toFixed(1)}%`,
      },
    };
  }

  // ── DBT / payment queries ──
  if (lq.match(/dbt|payment|disburs|pfms|failed|npci|success rate/)) {
    const low = ODISHA_DISTRICTS.filter(d => d.paymentSuccessRate < 98).sort((a, b) => a.paymentSuccessRate - b.paymentSuccessRate);
    const avgRate = (ODISHA_DISTRICTS.reduce((s, d) => s + d.paymentSuccessRate, 0) / ODISHA_DISTRICTS.length).toFixed(1);
    return {
      text: `**${low.length} districts** have DBT success rate below 98%. State average is **${avgRate}%**. ${MOCK_PAYMENTS.filter(p => p.status !== 'paid').length} payments currently in failed/pending state.`,
      result: {
        type: 'payments',
        title: 'Districts with DBT Success Rate < 98%',
        columns: ['District', 'Zone', 'DBT Rate', 'Subhadra Beneficiaries', 'Outlay (Cr)'],
        rows: low.map(d => ({
          District: d.name,
          Zone: d.zone.split(' ')[0],
          'DBT Rate': d.paymentSuccessRate + '%',
          'Subhadra Beneficiaries': (d.subhadraBeneficiaries / 100000).toFixed(1) + 'L',
          'Outlay (Cr)': '₹' + d.annualOutlayCr,
        })),
        insight: `Total pending/failed payments in mock data: ${MOCK_PAYMENTS.filter(p => p.status !== 'paid').length}`,
      },
    };
  }

  // ── AWC / anganwadi queries ──
  if (lq.match(/awc|anganwadi|operational|sanctioned|functional/)) {
    const total = ODISHA_DISTRICTS.reduce((s, d) => s + d.sanctionedAWCs, 0);
    const operational = ODISHA_DISTRICTS.reduce((s, d) => s + d.operationalAWCs, 0);
    const gap = total - operational;
    const distWithGap = ODISHA_DISTRICTS.filter(d => d.sanctionedAWCs - d.operationalAWCs > 20)
      .sort((a, b) => (b.sanctionedAWCs - b.operationalAWCs) - (a.sanctionedAWCs - a.operationalAWCs));
    return {
      text: `**${operational.toLocaleString()} of ${total.toLocaleString()}** AWCs are operational (${((operational / total) * 100).toFixed(1)}%). **${gap} AWCs** are non-functional across the state. ${distWithGap.length} districts have gaps > 20 AWCs.`,
      result: {
        type: 'districts',
        title: 'AWC Operational Gap by District',
        columns: ['District', 'Sanctioned', 'Operational', 'Gap', 'Coverage%'],
        rows: distWithGap.map(d => ({
          District: d.name,
          Sanctioned: d.sanctionedAWCs,
          Operational: d.operationalAWCs,
          Gap: d.sanctionedAWCs - d.operationalAWCs,
          'Coverage%': ((d.operationalAWCs / d.sanctionedAWCs) * 100).toFixed(1) + '%',
        })),
        insight: `State-wide AWC functional rate: ${((operational / total) * 100).toFixed(1)}%`,
      },
    };
  }

  // ── Scheme / eligibility queries ──
  if (lq.match(/scheme|subhadra|mamata|pmmvy|snp|icds|pushti|poshan|budget/)) {
    const matched = ODISHA_SCHEMES.filter(s =>
      s.name.toLowerCase().includes(lq.split(' ').find(w => w.length > 4) || '') ||
      lq.includes(s.shortName.toLowerCase()) ||
      lq.includes(s.id)
    );
    const schemes = matched.length > 0 ? matched : ODISHA_SCHEMES;
    return {
      text: `Showing **${schemes.length} scheme(s)** from the SUCHETA catalog. Total combined budget: **₹${schemes.reduce((s, sc) => s + sc.budgetCr, 0).toLocaleString()} Cr**.`,
      result: {
        type: 'schemes',
        title: 'Scheme Catalog Summary',
        columns: ['Scheme', 'Category', 'Budget (Cr)', 'Target Group'],
        rows: schemes.map(s => ({
          Scheme: s.shortName,
          Category: s.category,
          'Budget (Cr)': '₹' + s.budgetCr,
          'Target Group': s.targetGroup.substring(0, 40) + (s.targetGroup.length > 40 ? '…' : ''),
        })),
        insight: `Helplines: Subhadra 14678 · MAMATA 1800-345-6770 · Women 181`,
      },
    };
  }

  // ── Risk / PRAHARI / protection queries ──
  if (lq.match(/risk|prahari|alert|child|protect|sam|mam|falter/)) {
    return {
      text: `**${MOCK_RISK_ALERTS.length} active PRAHARI alerts** in the system. ${MOCK_RISK_ALERTS.filter(r => r.riskTier === 'HIGH').length} are HIGH tier requiring immediate intervention within 7 days.`,
      result: {
        type: 'risks',
        title: 'Active PRAHARI Risk Alerts',
        columns: ['Child', 'Age (mo)', 'District', 'Risk Tier', 'Confidence', 'Action Status'],
        rows: MOCK_RISK_ALERTS.map(r => ({
          Child: r.childName,
          'Age (mo)': r.ageMonths,
          District: r.district,
          'Risk Tier': r.riskTier,
          Confidence: r.predictionConfidence + '%',
          'Action Status': r.actionStatus.replace(/_/g, ' '),
        })),
        insight: `Recommended: Priority home visits within 7 days for all HIGH tier cases`,
      },
    };
  }

  // ── Coverage / golden record queries ──
  if (lq.match(/coverage|golden record|nirdhara|aadhaar|linked|registry/)) {
    const low = ODISHA_DISTRICTS.filter(d => d.goldenRecordCoveragePercent < 94)
      .sort((a, b) => a.goldenRecordCoveragePercent - b.goldenRecordCoveragePercent);
    const avg = (ODISHA_DISTRICTS.reduce((s, d) => s + d.goldenRecordCoveragePercent, 0) / ODISHA_DISTRICTS.length).toFixed(1);
    return {
      text: `State average Golden Record coverage is **${avg}%**. **${low.length} districts** are below 94% — these need NIRDHARA deduplication drives.`,
      result: {
        type: 'districts',
        title: 'Districts Below 94% Golden Record Coverage',
        columns: ['District', 'Zone', 'Coverage%', 'Population', 'Protection Cases'],
        rows: low.map(d => ({
          District: d.name,
          Zone: d.zone.split(' ')[0],
          'Coverage%': d.goldenRecordCoveragePercent + '%',
          Population: (d.totalPopulation / 100000).toFixed(1) + 'L',
          'Protection Cases': d.activeProtectionCases,
        })),
        insight: `Target: 98% coverage by Q4 FY2026-27`,
      },
    };
  }

  // ── Citizens / beneficiary queries ──
  if (lq.match(/citizen|beneficiar|person|household|woman|women|pregnant|lactating/)) {
    return {
      text: `Found **${SYNTHETIC_CITIZENS.length} citizens** in the demo registry. Showing enrolled beneficiaries with scheme and nutrition details.`,
      result: {
        type: 'citizens',
        title: 'Citizen Registry Sample',
        columns: ['Name', 'Age', 'Life Stage', 'District', 'Schemes', 'Status'],
        rows: SYNTHETIC_CITIZENS.map(c => ({
          Name: c.displayName,
          Age: c.ageYears + 'y',
          'Life Stage': c.lifeCycleStage.replace(/_/g, ' '),
          District: c.district,
          Schemes: c.schemesEnrolled.length,
          Status: c.verificationLevel,
        })),
        insight: `Full registry: 1.25 Cr registered citizens state-wide`,
      },
    };
  }

  // ── Summary / overview / KPI queries ──
  if (lq.match(/summary|overview|kpi|state|total|how many|count|all district/)) {
    const totalPop = ODISHA_DISTRICTS.reduce((s, d) => s + d.totalPopulation, 0);
    const totalAWC = ODISHA_DISTRICTS.reduce((s, d) => s + d.operationalAWCs, 0);
    const totalSubhadra = ODISHA_DISTRICTS.reduce((s, d) => s + d.subhadraBeneficiaries, 0);
    const totalOutlay = ODISHA_DISTRICTS.reduce((s, d) => s + d.annualOutlayCr, 0);
    const avgUW = (ODISHA_DISTRICTS.reduce((s, d) => s + d.underweightNFHS5, 0) / ODISHA_DISTRICTS.length).toFixed(1);
    const avgDBT = (ODISHA_DISTRICTS.reduce((s, d) => s + d.paymentSuccessRate, 0) / ODISHA_DISTRICTS.length).toFixed(1);
    return {
      text: `Here is the **state-wide summary** across ${ODISHA_DISTRICTS.length} districts in the dataset. Total population covered: **${(totalPop / 10000000).toFixed(2)} Cr**.`,
      result: {
        type: 'kpi',
        title: 'Odisha State — Key Performance Indicators',
        kpis: [
          { label: 'Total Population (sample)', value: (totalPop / 10000000).toFixed(2) + ' Cr', color: 'text-blue-700' },
          { label: 'Operational AWCs', value: totalAWC.toLocaleString(), color: 'text-emerald-700' },
          { label: 'Subhadra Beneficiaries', value: (totalSubhadra / 100000).toFixed(1) + 'L', color: 'text-amber-700' },
          { label: 'Annual Outlay', value: '₹' + totalOutlay.toFixed(0) + ' Cr', color: 'text-purple-700' },
          { label: 'Avg Underweight %', value: avgUW + '%', color: 'text-rose-700' },
          { label: 'Avg DBT Success', value: avgDBT + '%', color: 'text-teal-700' },
          { label: 'Active Risk Alerts', value: MOCK_RISK_ALERTS.length.toString(), color: 'text-orange-700' },
          { label: 'Districts in Dataset', value: ODISHA_DISTRICTS.length.toString(), color: 'text-slate-700' },
        ],
        insight: `Data covers ${ODISHA_DISTRICTS.length} of 30 Odisha districts (POC dataset)`,
      },
    };
  }

  // ── Fallback ──
  return {
    text: `I can answer questions about **districts**, **nutrition indicators**, **DBT payments**, **AWC status**, **schemes**, **PRAHARI risk alerts**, **citizen registry**, and **state KPIs**. Try asking:\n- "Which districts have highest underweight?"\n- "Show DBT payment failures"\n- "Summarize state KPIs"\n- "List all schemes and budgets"`,
  };
}

// ── Suggested prompts ────────────────────────────────────────────────────────
const SUGGESTIONS = [
  { icon: TrendingDown, label: 'Worst malnutrition districts', q: 'Which districts have highest underweight?' },
  { icon: CreditCard, label: 'DBT failure analysis', q: 'Show districts with low DBT payment success rate' },
  { icon: AlertTriangle, label: 'PRAHARI risk alerts', q: 'Show all active child risk alerts' },
  { icon: BarChart3, label: 'State KPI summary', q: 'Give me a full state overview summary' },
  { icon: MapPin, label: 'AWC operational gaps', q: 'Which districts have AWC operational gaps?' },
  { icon: Users, label: 'Citizen registry', q: 'Show citizen beneficiary list' },
];

// ── Result renderer ──────────────────────────────────────────────────────────
function ResultCard({ result }: { result: QueryResult }) {
  if (result.type === 'kpi' && result.kpis) {
    return (
      <div className="mt-3 space-y-2">
        {result.insight && (
          <p className="text-[10px] text-slate-500 italic">{result.insight}</p>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {result.kpis.map(k => (
            <div key={k.label} className="bg-white border border-slate-200 rounded-xl p-2.5">
              <div className={`text-base font-black font-mono ${k.color}`}>{k.value}</div>
              <div className="text-[10px] text-slate-500 mt-0.5 leading-tight">{k.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (result.rows && result.columns) {
    return (
      <div className="mt-3 space-y-1.5">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{result.title}</p>
        {result.insight && (
          <p className="text-[10px] text-slate-400 italic">{result.insight}</p>
        )}
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {result.columns.map(col => (
                  <th key={col} className="px-3 py-2 text-left text-[10px] font-extrabold uppercase tracking-wider text-slate-400 whitespace-nowrap">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50">
                  {result.columns!.map(col => {
                    const val = String(row[col] ?? '');
                    const isRisk = val === 'HIGH' || val === 'CRITICAL';
                    const isGood = val.includes('99') || val === 'verified';
                    return (
                      <td key={col} className={`px-3 py-2 whitespace-nowrap font-medium ${
                        isRisk ? 'text-rose-600 font-bold' : isGood ? 'text-emerald-600' : 'text-slate-700'
                      }`}>{val}</td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
}

// ── Main component ───────────────────────────────────────────────────────────
export const AdminAISearch: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I am **SUCHETA Intelligence** — your AI-powered data assistant for the Odisha WCD platform. Ask me anything about districts, nutrition, payments, schemes, or risk alerts.',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text?: string) => {
    const q = (text ?? input).trim();
    if (!q) return;
    setInput('');

    const userMsg: ChatMessage = {
      id: Date.now() + '-u',
      role: 'user',
      text: q,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    setTimeout(() => {
      const { text: responseText, result } = processQuery(q);
      const aiMsg: ChatMessage = {
        id: Date.now() + '-a',
        role: 'assistant',
        text: responseText,
        timestamp: new Date(),
        result,
      };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
    }, 600);
  };

  // ── Render text with **bold** markdown ──
  const renderText = (text: string) =>
    text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
      part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
    );

  const containerCls = expanded
    ? 'fixed inset-4 z-50 flex flex-col bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden'
    : 'flex flex-col bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden';

  return (
    <div className={containerCls} style={expanded ? {} : { height: '600px' }}>

      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-slate-900 to-slate-800 shrink-0">
        <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-black text-white leading-tight">SUCHETA Intelligence</p>
          <p className="text-[10px] text-slate-400">AI-powered search & report · Static POC data</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 px-2 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Live
          </span>
          <button
            onClick={() => setExpanded(e => !e)}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title={expanded ? 'Minimize' : 'Expand full screen'}
          >
            {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          {expanded && (
            <button
              onClick={() => setExpanded(false)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-rose-500/30 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Suggestions bar */}
      <div className="flex gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-100 overflow-x-auto shrink-0 scrollbar-hide">
        {SUGGESTIONS.map(({ icon: Icon, label, q }) => (
          <button
            key={label}
            onClick={() => send(q)}
            className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-600 bg-white border border-slate-200 hover:border-orange-300 hover:text-orange-700 px-2.5 py-1.5 rounded-lg whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            <Icon className="w-3 h-3 shrink-0" />
            {label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map(msg => (
          <div key={msg.id} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`w-7 h-7 rounded-xl shrink-0 flex items-center justify-center text-white text-[10px] font-black ${
              msg.role === 'assistant' ? 'bg-gradient-to-br from-amber-500 to-orange-600' : 'bg-slate-700'
            }`}>
              {msg.role === 'assistant' ? <Sparkles className="w-3.5 h-3.5" /> : 'U'}
            </div>

            {/* Bubble */}
            <div className={`max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
              <div className={`px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-slate-800 text-white rounded-tr-sm'
                  : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-tl-sm'
              }`}>
                {renderText(msg.text)}
              </div>
              {msg.result && <ResultCard result={msg.result} />}
              <span className="text-[9px] text-slate-400 px-1">
                {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              {[0, 1, 2].map(i => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 bg-white border-t border-slate-100 shrink-0">
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition-all">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder="Ask about districts, nutrition, payments, schemes, risks…"
            className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none"
          />
          <button
            onClick={() => send()}
            disabled={!input.trim() || loading}
            className="p-1.5 rounded-xl bg-orange-600 hover:bg-orange-700 disabled:opacity-40 text-white transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
        <p className="text-[9px] text-slate-400 mt-1.5 text-center">
          POC · Static data only · 12 districts · {ODISHA_SCHEMES.length} schemes · {MOCK_RISK_ALERTS.length} risk alerts
        </p>
      </div>
    </div>
  );
};
