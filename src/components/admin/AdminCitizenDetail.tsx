import React, { useState } from 'react';
import {
  SYNTHETIC_CITIZENS, SYNTHETIC_HOUSEHOLD,
  MOCK_PAYMENTS, MOCK_RISK_ALERTS, MOCK_GRIEVANCES, MOCK_PROTECTION_CASES, ODISHA_SCHEMES,
} from '../../data/mockData';
import { Person } from '../../types';
import {
  ArrowLeft, MapPin, ShieldCheck, User, Users, CreditCard,
  Activity, AlertTriangle, MessageSquarePlus, CheckCircle2,
  Clock, Building, HeartHandshake, Copy, Check, Download,
  Shield, BookOpen, Lock, Eye, EyeOff, TrendingDown,
  FileText, Phone, Zap, Calendar, Info, ChevronRight,
} from 'lucide-react';

// Extended citizens (same list as AdminCitizenList)
import { EXTENDED_CITIZENS_MAP } from './AdminCitizenList';

// Tab IDs
type Tab = 'profile' | 'schemes' | 'payments' | 'nutrition' | 'grievances';

const TAB_LIST: { id: Tab; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile & Identity', icon: User },
  { id: 'schemes', label: 'Schemes', icon: BookOpen },
  { id: 'payments', label: 'DBT Payments', icon: CreditCard },
  { id: 'nutrition', label: 'Nutrition & Health', icon: Activity },
  { id: 'grievances', label: 'Grievances', icon: MessageSquarePlus },
];

const STATUS_COLORS: Record<string, string> = {
  paid: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  npci_pending: 'bg-amber-100 text-amber-700 border-amber-200',
  failed: 'bg-rose-100 text-rose-700 border-rose-200',
  in_treasury: 'bg-blue-100 text-blue-700 border-blue-200',
  under_remediation: 'bg-orange-100 text-orange-700 border-orange-200',
};

const GRIEVANCE_STATUS_COLORS: Record<string, string> = {
  submitted: 'bg-blue-100 text-blue-700 border-blue-200',
  under_inquiry: 'bg-amber-100 text-amber-700 border-amber-200',
  officer_assigned: 'bg-purple-100 text-purple-700 border-purple-200',
  resolved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const RISK_TIER_COLORS: Record<string, string> = {
  HIGH: 'bg-rose-100 text-rose-700 border-rose-200',
  MEDIUM: 'bg-amber-100 text-amber-700 border-amber-200',
  MONITOR: 'bg-blue-100 text-blue-700 border-blue-200',
};

interface Props {
  citizenId: string;
  onBack: () => void;
}

export const AdminCitizenDetail: React.FC<Props> = ({ citizenId, onBack }) => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [copiedId, setCopiedId] = useState(false);
  const [showAadhaar, setShowAadhaar] = useState(false);

  // Find citizen — fall back to first SYNTHETIC_CITIZEN for IDs not in mock
  const citizen: Person = EXTENDED_CITIZENS_MAP[citizenId] ?? SYNTHETIC_CITIZENS[0];

  // Related data
  const payments = MOCK_PAYMENTS.filter(p => p.personId === citizen.id || p.beneficiaryName === citizen.displayName);
  const riskAlerts = MOCK_RISK_ALERTS.filter(r => r.childId === citizen.id || r.district === citizen.district);
  const grievances = MOCK_GRIEVANCES.filter(g => g.citizenName === citizen.displayName || g.district === citizen.district);
  const schemes = ODISHA_SCHEMES.filter(s => citizen.schemesEnrolled.includes(s.id));

  const handleCopyId = () => {
    navigator.clipboard?.writeText(citizen.id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const verifBadge = citizen.verificationLevel === 'verified'
    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
    : citizen.verificationLevel === 'partial'
    ? 'bg-amber-50 border-amber-200 text-amber-700'
    : 'bg-rose-50 border-rose-200 text-rose-700';

  return (
    <div className="space-y-5">

      {/* ── Back + breadcrumb ── */}
      <div className="flex items-center gap-2">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-orange-600 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Citizen Registry
        </button>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="text-xs font-bold text-slate-900 truncate">{citizen.displayName}</span>
      </div>

      {/* ── Hero identity card ── */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-5 sm:p-6 text-white relative overflow-hidden shadow-xl">
        {/* Watermark */}
        <div className="absolute right-4 bottom-0 opacity-5 pointer-events-none text-[120px] font-black select-none leading-none">
          WCD
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row gap-5">
          {/* Avatar */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-2xl shadow-lg border-2 border-white/20 shrink-0">
              {citizen.displayName.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-white">{citizen.displayName}</h2>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${verifBadge}`}>
                  {citizen.verificationLevel === 'verified' ? '✓ Verified' : citizen.verificationLevel === 'partial' ? '⚡ Partial' : '✗ Unverified'}
                </span>
              </div>
              {citizen.displayNameOdia && (
                <p className="text-sm text-white/60 font-medium mt-0.5">{citizen.displayNameOdia}</p>
              )}
              <div className="flex items-center gap-2 mt-1.5">
                <code className="text-xs font-mono bg-white/10 border border-white/15 px-2 py-0.5 rounded-lg text-slate-200">
                  {citizen.id}
                </code>
                <button onClick={handleCopyId} className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer" title="Copy ID">
                  {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Meta grid */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            {[
              { label: 'Age / Gender', value: `${citizen.ageYears} yrs · ${citizen.gender}` },
              { label: 'Date of Birth', value: citizen.dateOfBirth },
              { label: 'Life Stage', value: citizen.lifeCycleStage.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) },
              { label: 'District', value: citizen.district },
              { label: 'Block / GP', value: `${citizen.block} / ${citizen.gp}` },
              { label: 'Village', value: citizen.village },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/8 border border-white/10 rounded-xl px-3 py-2">
                <p className="text-[9px] font-bold text-white/50 uppercase tracking-wider mb-0.5">{label}</p>
                <p className="font-bold text-white leading-tight">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* AWC + scheme count strip */}
        <div className="relative z-10 flex flex-wrap items-center gap-3 mt-4 pt-4 border-t border-white/10 text-xs">
          <div className="flex items-center gap-1.5 text-white/70">
            <Building className="w-3.5 h-3.5 shrink-0" />
            <span>{citizen.awcName}</span>
          </div>
          <div className="flex items-center gap-1.5 text-white/70">
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>{citizen.schemesEnrolled.length} Schemes Enrolled</span>
          </div>
          {citizen.maternalStatus?.isPregnant && (
            <span className="bg-rose-500/20 border border-rose-400/40 text-rose-300 px-2 py-0.5 rounded-full font-bold text-[10px]">
              Pregnant · {citizen.maternalStatus.gestationalWeeks}w
            </span>
          )}
          {citizen.maternalStatus?.lactating && (
            <span className="bg-pink-500/20 border border-pink-400/40 text-pink-300 px-2 py-0.5 rounded-full font-bold text-[10px]">
              Lactating
            </span>
          )}
          {citizen.nutritionStatus && (
            <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] border ${
              citizen.nutritionStatus.category === 'SAM'
                ? 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                : citizen.nutritionStatus.category === 'MAM'
                ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
            }`}>
              {citizen.nutritionStatus.category} · Z-Score {citizen.nutritionStatus.zScoreWeightForAge}
            </span>
          )}
        </div>
      </div>

      {/* ── Tab navigation ── */}
      <div className="flex overflow-x-auto scrollbar-none gap-1 bg-white border border-slate-200 rounded-2xl p-1.5 shadow-xs">
        {TAB_LIST.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex-1 justify-center ${
              activeTab === id
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}

      {/* PROFILE TAB */}
      {activeTab === 'profile' && (
        <div className="space-y-4 animate-in fade-in duration-200">

          {/* Identifiers */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
              <Lock className="w-4 h-4 text-slate-500" /> Privacy-Masked Identifiers
              <span className="text-[9px] font-bold bg-blue-50 border border-blue-200 text-blue-700 px-2 py-0.5 rounded-md ml-auto">DPDP Act §9</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {citizen.identifiers.map(id => (
                <div key={id.type} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
                  <div>
                    <p className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">{id.type}</p>
                    <p className="text-sm font-mono font-bold text-slate-900 mt-0.5">{id.maskedValue}</p>
                  </div>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                    id.verified ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-rose-50 border-rose-200 text-rose-700'
                  }`}>
                    {id.verified ? '✓ Verified' : '✗ Unverified'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Source references */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-amber-500" /> Source Systems
            </h3>
            <div className="space-y-2">
              {citizen.sourceReferences.map((src, i) => (
                <div key={i} className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs">
                  <div>
                    <p className="font-extrabold text-slate-900">{src.system}</p>
                    <p className="text-slate-500 font-mono">{src.recordId}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                      src.status === 'authoritative' ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : src.status === 'replica' ? 'bg-blue-50 border-blue-200 text-blue-700'
                      : 'bg-slate-100 border-slate-200 text-slate-600'
                    }`}>{src.status}</span>
                    <p className="text-slate-400 mt-1">{src.freshness}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SHG Membership */}
          {citizen.shgMembership && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <HeartHandshake className="w-4 h-4 text-rose-500" /> Mission Shakti SHG Membership
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { label: 'SHG Name', value: citizen.shgMembership.shgName },
                  { label: 'SHG Code', value: citizen.shgMembership.shgCode },
                  { label: 'Role', value: citizen.shgMembership.role },
                  { label: 'Bank Linked', value: citizen.shgMembership.bankLinked ? '✓ Yes' : '✗ No' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="font-bold text-slate-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Household linkage */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
              <Users className="w-4 h-4 text-blue-500" /> Household Linkage
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-4">
              {[
                { label: 'Household ID', value: citizen.householdId },
                { label: 'Ration Card', value: SYNTHETIC_HOUSEHOLD.rationCardNumber },
                { label: 'Category', value: SYNTHETIC_HOUSEHOLD.socialCategory },
                { label: 'Members', value: `${SYNTHETIC_HOUSEHOLD.members.length} registered` },
              ].map(({ label, value }) => (
                <div key={label} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="font-bold text-slate-900 font-mono text-[11px]">{value}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SYNTHETIC_HOUSEHOLD.members.map(m => (
                <div key={m.personId} className="border border-slate-200 rounded-xl p-2.5 bg-slate-50 text-xs">
                  <p className="font-bold text-slate-900 truncate">{m.name}</p>
                  <p className="text-slate-500">{m.relationship} · {m.age}y</p>
                  <p className="text-orange-600 font-bold mt-1">{m.schemesCount} schemes</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* SCHEMES TAB */}
      {activeTab === 'schemes' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          {schemes.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No schemes enrolled</p>
            </div>
          ) : schemes.map(s => (
            <div key={s.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <h4 className="text-sm font-extrabold text-slate-900">{s.name}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{s.nameOdia}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                    s.category === 'dbt' ? 'bg-blue-50 border-blue-200 text-blue-700'
                    : s.category === 'nutrition' ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : s.category === 'maternity' ? 'bg-rose-50 border-rose-200 text-rose-700'
                    : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}>
                    {s.category.toUpperCase()}
                  </span>
                  <span className="text-[10px] font-bold text-amber-600">₹{s.budgetCr} Cr budget</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">{s.benefitDetails}</p>
              <div className="flex flex-wrap gap-2 text-[10px] text-slate-500 font-medium border-t border-slate-100 pt-3">
                <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {s.helpline}</span>
                <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {s.authoritativeSystem}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {s.applicationChannel.substring(0, 40)}…</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PAYMENTS TAB */}
      {activeTab === 'payments' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Total Disbursed', value: `₹${payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0).toLocaleString()}`, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
              { label: 'Pending / In Queue', value: payments.filter(p => p.status !== 'paid').length + ' txns', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
              { label: 'Total Transactions', value: payments.length.toString(), color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`border ${bg} rounded-2xl p-3.5`}>
                <div className={`text-base font-black ${color}`}>{value}</div>
                <div className="text-[10px] font-semibold text-slate-600 mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {payments.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <CreditCard className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No payment records found</p>
            </div>
          ) : payments.map(p => (
            <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{p.schemeName}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">FY {p.financialYear} · Installment {p.installmentNo}</p>
                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-500">
                    <span className="font-mono">{p.pfmsReference}</span>
                    {p.bankUtr && <><span>·</span><span className="font-mono">{p.bankUtr}</span></>}
                  </div>
                  {p.failureReason && (
                    <div className="flex items-center gap-1.5 mt-2 text-[11px] text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-2.5 py-1.5">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      {p.failureReason}
                    </div>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-black text-slate-900">₹{p.amount.toLocaleString()}</p>
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${STATUS_COLORS[p.status] ?? ''}`}>
                    {p.status.replace(/_/g, ' ').toUpperCase()}
                  </span>
                  {p.paymentDate && <p className="text-[10px] text-slate-400 mt-1">{p.paymentDate}</p>}
                  <p className="text-[10px] text-slate-500 mt-0.5">{p.bankName} · {p.maskedAccount}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* NUTRITION TAB */}
      {activeTab === 'nutrition' && (
        <div className="space-y-4 animate-in fade-in duration-200">

          {/* Anthropometry */}
          {citizen.nutritionStatus ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-amber-500" /> Anthropometric Measurements
                <span className="ml-auto text-[10px] text-slate-400 font-normal">Last: {citizen.nutritionStatus.lastMeasured}</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Weight', value: `${citizen.nutritionStatus.weightKg} kg`, color: 'text-amber-600' },
                  { label: 'Height', value: `${citizen.nutritionStatus.heightCm} cm`, color: 'text-blue-600' },
                  { label: 'MUAC', value: `${citizen.nutritionStatus.muacMm} mm`, color: citizen.nutritionStatus.muacMm < 115 ? 'text-rose-600' : citizen.nutritionStatus.muacMm < 125 ? 'text-amber-600' : 'text-emerald-600' },
                  { label: 'Z-Score (W/A)', value: citizen.nutritionStatus.zScoreWeightForAge.toFixed(1) + ' SD', color: citizen.nutritionStatus.zScoreWeightForAge < -2 ? 'text-rose-600' : citizen.nutritionStatus.zScoreWeightForAge < -1 ? 'text-amber-600' : 'text-emerald-600' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center">
                    <div className={`text-xl font-black ${color}`}>{value}</div>
                    <div className="text-[10px] font-semibold text-slate-500 mt-1">{label}</div>
                  </div>
                ))}
              </div>
              <div className={`mt-4 flex items-center gap-2 px-4 py-3 rounded-xl border text-xs font-semibold ${
                citizen.nutritionStatus.category === 'SAM' ? 'bg-rose-50 border-rose-200 text-rose-800'
                : citizen.nutritionStatus.category === 'MAM' ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-emerald-50 border-emerald-200 text-emerald-800'
              }`}>
                <TrendingDown className="w-4 h-4 shrink-0" />
                Nutritional Status: <strong className="ml-1">{citizen.nutritionStatus.category}</strong>
                {citizen.nutritionStatus.category === 'MAM' && ' — Moderate Acute Malnutrition. Fortified THR + extra eggs prescribed.'}
                {citizen.nutritionStatus.category === 'SAM' && ' — Severe Acute Malnutrition. Immediate NRC referral required.'}
                {citizen.nutritionStatus.category === 'Normal' && ' — Within normal growth range.'}
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center text-slate-400 text-sm">
              No anthropometric data recorded for this beneficiary.
            </div>
          )}

          {/* Maternal status */}
          {citizen.maternalStatus && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <HeartHandshake className="w-4 h-4 text-rose-500" /> Maternal Health Status
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                {[
                  { label: 'Pregnant', value: citizen.maternalStatus.isPregnant ? `Yes · ${citizen.maternalStatus.gestationalWeeks}w` : 'No' },
                  { label: 'Lactating', value: citizen.maternalStatus.lactating ? 'Yes' : 'No' },
                  { label: 'ANC Visits', value: `${citizen.maternalStatus.ancVisitsCompleted} completed` },
                  { label: 'MCP Card', value: citizen.maternalStatus.mcpCardNumber ?? 'Not issued' },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">{label}</p>
                    <p className="font-bold text-slate-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRAHARI risk alerts for this district */}
          {riskAlerts.length > 0 && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-4">
                <Shield className="w-4 h-4 text-rose-500" /> PRAHARI Nutrition Alerts (District)
              </h3>
              <div className="space-y-3">
                {riskAlerts.map(a => (
                  <div key={a.id} className="border border-slate-200 rounded-xl p-3.5 bg-slate-50">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-extrabold text-slate-900">{a.childName}</p>
                        <p className="text-[10px] text-slate-500">{a.ageMonths}m · {a.awcName}</p>
                      </div>
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border shrink-0 ${RISK_TIER_COLORS[a.riskTier]}`}>
                        {a.riskTier}
                      </span>
                    </div>
                    <div className="mt-2 space-y-0.5">
                      {a.reasons.map((r, i) => (
                        <p key={i} className="text-[10px] text-slate-600 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />{r}
                        </p>
                      ))}
                    </div>
                    <p className="text-[10px] text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-2.5 py-1.5 mt-2 font-medium">
                      {a.recommendedAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* GRIEVANCES TAB */}
      {activeTab === 'grievances' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          {grievances.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <MessageSquarePlus className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No grievances on record</p>
            </div>
          ) : grievances.map(g => (
            <div key={g.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{g.schemeName}</p>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">{g.ticketNo}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${GRIEVANCE_STATUS_COLORS[g.currentStatus]}`}>
                    {g.currentStatus.replace(/_/g, ' ').toUpperCase()}
                  </span>
                  <span className="text-[9px] text-slate-400">SLA: {g.slaTargetDays} days</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mb-3">{g.description}</p>
              <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 text-[10px] text-slate-500 font-medium">
                <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Filed: {g.filedDate}</span>
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {g.district}</span>
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {g.assignedOfficer}</span>
                <span className="flex items-center gap-1 capitalize px-2 py-0.5 bg-slate-100 border border-slate-200 rounded-md">{g.category}</span>
              </div>
              {g.resolutionNotes && (
                <div className="mt-3 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 flex gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{g.resolutionNotes}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
