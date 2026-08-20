import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ODISHA_DISTRICTS } from '../../data/mockData';
import {
  Users, Smartphone, Shield, CreditCard, Activity, TrendingUp,
  TrendingDown, AlertTriangle, CheckCircle2, Clock, MapPin,
  Building, BarChart3, Filter, ChevronDown, Eye, ArrowUpRight,
  Layers, Baby, HeartHandshake, Star, Calendar
} from 'lucide-react';

// ── Synthetic user counts (state-wide) ──────────────────────────────────────
const STATE_USER_COUNTS = {
  registeredCitizens: 12480000,
  aadhaarLinked: 12267520,
  awwUsers: 70812,
  awwActive30Days: 68941,
  supervisors: 8420,
  collectors: 30,
  stateOfficers: 142,
  shgMembers: 7020000,
  pregnantWomen: 284000,
  lactatingMothers: 312000,
  childrenU6: 3820000,
  adolescentGirls: 1240000,
};

// ── Block-wise data for supervisor view ─────────────────────────────────────
const BLOCK_DATA = [
  { name: 'Baripada', awcs: 48, children: 2840, highRisk: 12, thrCoverage: 96.2, workers: 48, activeWorkers: 46 },
  { name: 'Kaptipada', awcs: 38, children: 2210, highRisk: 9, thrCoverage: 93.4, workers: 38, activeWorkers: 35 },
  { name: 'Betanati', awcs: 32, children: 1890, highRisk: 7, thrCoverage: 91.8, workers: 32, activeWorkers: 31 },
  { name: 'Rairangpur', awcs: 44, children: 2580, highRisk: 14, thrCoverage: 88.7, workers: 44, activeWorkers: 40 },
  { name: 'Karanjia', awcs: 36, children: 2120, highRisk: 8, thrCoverage: 94.5, workers: 36, activeWorkers: 35 },
  { name: 'Udala', awcs: 28, children: 1640, highRisk: 5, thrCoverage: 97.1, workers: 28, activeWorkers: 28 },
  { name: 'Shamakhunta', awcs: 30, children: 1760, highRisk: 11, thrCoverage: 86.3, workers: 30, activeWorkers: 27 },
  { name: 'Joshipur', awcs: 26, children: 1520, highRisk: 6, thrCoverage: 92.8, workers: 26, activeWorkers: 25 },
];

// ── AWW beneficiary summary for worker view ─────────────────────────────────
const AWW_BENEFICIARIES = [
  { name: 'Smt. Binapani Das', age: 31, type: 'Adult Woman', schemes: 5, status: 'Active', lastVisit: '14 Aug' },
  { name: 'Aarav Das', age: 2, type: 'Child (20 mo)', schemes: 3, status: 'MAM Alert', lastVisit: '12 Aug' },
  { name: 'Priya Hansda', age: 1, type: 'Infant (14 mo)', schemes: 3, status: 'HIGH Risk', lastVisit: '18 Aug' },
  { name: 'Lipika Das', age: 16, type: 'Adolescent Girl', schemes: 2, status: 'Active', lastVisit: '10 Aug' },
  { name: 'Saraswati Nayak', age: 28, type: 'Pregnant', schemes: 4, status: 'ANC Pending', lastVisit: '8 Aug' },
  { name: 'Kumari Lakshmi', age: 24, type: 'Lactating', schemes: 4, status: 'Active', lastVisit: '15 Aug' },
  { name: 'Droupadi Majhi', age: 19, type: 'Adolescent Girl', schemes: 2, status: 'Active', lastVisit: '11 Aug' },
  { name: 'Ramen Hansda', age: 3, type: 'Child (36 mo)', schemes: 2, status: 'Normal', lastVisit: '13 Aug' },
];

// ── Colour helpers ───────────────────────────────────────────────────────────
function coverageColor(val: number) {
  if (val >= 96) return 'bg-emerald-500';
  if (val >= 90) return 'bg-amber-400';
  return 'bg-rose-500';
}
function coverageTextColor(val: number) {
  if (val >= 96) return 'text-emerald-700';
  if (val >= 90) return 'text-amber-700';
  return 'text-rose-700';
}
function malnutritionColor(val: number) {
  if (val <= 28) return 'bg-emerald-500';
  if (val <= 36) return 'bg-amber-400';
  return 'bg-rose-500';
}
function statusBadge(status: string) {
  if (status === 'HIGH Risk') return 'bg-rose-100 text-rose-700 border-rose-200';
  if (status === 'MAM Alert') return 'bg-amber-100 text-amber-700 border-amber-200';
  if (status === 'ANC Pending') return 'bg-orange-100 text-orange-700 border-orange-200';
  if (status === 'Active') return 'bg-emerald-100 text-emerald-700 border-emerald-200';
  return 'bg-slate-100 text-slate-600 border-slate-200';
}
function fmt(n: number) {
  if (n >= 10000000) return (n / 10000000).toFixed(2) + ' Cr';
  if (n >= 100000) return (n / 100000).toFixed(1) + ' L';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
}

// ─────────────────────────────────────────────────────────────────────────────
export const AdminHomeDashboard: React.FC = () => {
  const { role } = useApp();
  const [districtSort, setDistrictSort] = useState<'name' | 'coverage' | 'malnutrition' | 'cases'>('coverage');
  const [districtFilter, setDistrictFilter] = useState<'all' | 'Coastal' | 'Western' | 'Southern / Tribal' | 'Northern'>('all');
  const [userTab, setUserTab] = useState<'citizens' | 'workers' | 'officers'>('citizens');

  const isStateOrCollector = role === 'state_officer' || role === 'collector';
  const isSupervisor = role === 'supervisor';
  const isWorker = role === 'anganwadi_worker';

  // Filtered + sorted districts
  const filteredDistricts = ODISHA_DISTRICTS
    .filter(d => districtFilter === 'all' || d.zone === districtFilter)
    .sort((a, b) => {
      if (districtSort === 'coverage') return a.goldenRecordCoveragePercent - b.goldenRecordCoveragePercent;
      if (districtSort === 'malnutrition') return b.underweightNFHS5 - a.underweightNFHS5;
      if (districtSort === 'cases') return b.activeProtectionCases - a.activeProtectionCases;
      return a.name.localeCompare(b.name);
    });

  // ── STATE OFFICER & COLLECTOR VIEW ────────────────────────────────────────
  if (isStateOrCollector) {
    return (
      <div className="space-y-6">

        {/* ── Page title ── */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              {role === 'state_officer' ? 'State Command Dashboard' : 'District Command — Mayurbhanj'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {role === 'state_officer'
                ? 'Live data across all 30 districts · 12 of 12 systems synced · Last updated 2 mins ago'
                : 'District data — 26 blocks · 3,892 AWCs · Last updated 4 mins ago'}
            </p>
          </div>
          <span className="flex items-center gap-1.5 text-[11px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-1.5 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
        </div>

        {/* ── User Count Cards ── */}
        {role === 'state_officer' && (
          <div>
            <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-3">
              Platform User Counts — State Wide
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
              {[
                { label: 'Registered Citizens', value: fmt(STATE_USER_COUNTS.registeredCitizens), sub: `${fmt(STATE_USER_COUNTS.aadhaarLinked)} Aadhaar-linked`, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
                { label: 'Anganwadi Workers', value: fmt(STATE_USER_COUNTS.awwUsers), sub: `${fmt(STATE_USER_COUNTS.awwActive30Days)} active (30d)`, icon: Smartphone, color: 'text-rose-600', bg: 'bg-rose-50 border-rose-200' },
                { label: 'Supervisors / CDPOs', value: STATE_USER_COUNTS.supervisors.toLocaleString(), sub: '338 ICDS projects', icon: Shield, color: 'text-purple-600', bg: 'bg-purple-50 border-purple-200' },
                { label: 'SHG Members', value: fmt(STATE_USER_COUNTS.shgMembers), sub: 'Mission Shakti', icon: HeartHandshake, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
                { label: 'Pregnant Women', value: fmt(STATE_USER_COUNTS.pregnantWomen), sub: 'Registered in AWC', icon: Baby, color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200' },
                { label: 'Children U-6', value: fmt(STATE_USER_COUNTS.childrenU6), sub: 'Enrolled in ICDS', icon: Star, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-200' },
              ].map(({ label, value, sub, icon: Icon, color, bg }) => (
                <div key={label} className={`border rounded-2xl p-3.5 ${bg}`}>
                  <Icon className={`w-4 h-4 ${color} mb-2`} />
                  <div className={`text-lg font-black ${color}`}>{value}</div>
                  <div className="text-[11px] font-bold text-slate-700 leading-tight mt-0.5">{label}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── District Heatmap Cards ── */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div>
              <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                District-wise Heatmap — {role === 'state_officer' ? 'All 30 Districts (Sample 12)' : 'Mayurbhanj Block View'}
              </h3>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Avg coverage: {(filteredDistricts.reduce((s, d) => s + d.goldenRecordCoveragePercent, 0) / Math.max(filteredDistricts.length, 1)).toFixed(1)}%
                &nbsp;·&nbsp; {filteredDistricts.length} districts shown
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Legend pills */}
              <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-slate-500 mr-1">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> ≥96%</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> 90–96%</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> &lt;90%</span>
              </div>
              <select
                value={districtFilter}
                onChange={e => setDistrictFilter(e.target.value as any)}
                className="text-xs border border-slate-200 bg-white rounded-xl px-2.5 py-1.5 text-slate-700 font-semibold outline-none cursor-pointer"
              >
                <option value="all">All Zones</option>
                <option value="Coastal">Coastal</option>
                <option value="Western">Western</option>
                <option value="Southern / Tribal">Southern / Tribal</option>
                <option value="Northern">Northern</option>
              </select>
              <select
                value={districtSort}
                onChange={e => setDistrictSort(e.target.value as any)}
                className="text-xs border border-slate-200 bg-white rounded-xl px-2.5 py-1.5 text-slate-700 font-semibold outline-none cursor-pointer"
              >
                <option value="coverage">Coverage ↑</option>
                <option value="malnutrition">Malnutrition ↓</option>
                <option value="cases">Cases ↓</option>
                <option value="name">A–Z</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {filteredDistricts.map((d) => {
              const cPct = d.goldenRecordCoveragePercent;
              const borderTop = cPct >= 96 ? 'border-t-emerald-500' : cPct >= 90 ? 'border-t-amber-400' : 'border-t-rose-500';
              const mColor = malnutritionColor(d.underweightNFHS5);
              const mText = mColor === 'bg-emerald-500' ? 'text-emerald-700' : mColor === 'bg-amber-400' ? 'text-amber-700' : 'text-rose-700';
              return (
                <div
                  key={d.code}
                  className={`bg-white border border-slate-200 border-t-4 ${borderTop} rounded-2xl p-4 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all`}
                >
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="text-sm font-extrabold text-slate-900">{d.name}</span>
                      </div>
                      <span className="text-[10px] font-medium text-slate-400 ml-5">{d.zone}</span>
                    </div>
                    <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full border ${
                      d.activeProtectionCases > 15
                        ? 'bg-rose-50 border-rose-200 text-rose-700'
                        : d.activeProtectionCases > 8
                        ? 'bg-amber-50 border-amber-200 text-amber-700'
                        : 'bg-slate-50 border-slate-200 text-slate-500'
                    }`}>
                      {d.activeProtectionCases} cases
                    </span>
                  </div>

                  {/* Coverage bar */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-slate-500">Coverage</span>
                      <span className={`text-xs font-black ${coverageTextColor(cPct)}`}>{cPct}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${coverageColor(cPct)}`}
                        style={{ width: `${Math.min(cPct, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Underweight bar */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-slate-500">Underweight</span>
                      <span className={`text-xs font-black ${mText}`}>{d.underweightNFHS5}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${mColor}`}
                        style={{ width: `${d.underweightNFHS5}%` }}
                      />
                    </div>
                  </div>

                  {/* Metric grid */}
                  <div className="grid grid-cols-3 gap-1.5 pt-2.5 border-t border-slate-100">
                    <div className="text-center">
                      <div className="text-[11px] font-black text-slate-700">{d.operationalAWCs.toLocaleString()}</div>
                      <div className="text-[9px] text-slate-400 leading-tight">AWCs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-[11px] font-black text-blue-600">{fmt(d.subhadraBeneficiaries)}</div>
                      <div className="text-[9px] text-slate-400 leading-tight">Subhadra</div>
                    </div>
                    <div className="text-center">
                      <div className={`text-[11px] font-black ${d.paymentSuccessRate >= 99 ? 'text-emerald-600' : d.paymentSuccessRate >= 97 ? 'text-amber-600' : 'text-rose-600'}`}>
                        {d.paymentSuccessRate}%
                      </div>
                      <div className="text-[9px] text-slate-400 leading-tight">Pay Rate</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-end mt-2">
            <button className="flex items-center gap-1.5 text-xs text-orange-600 font-bold hover:underline cursor-pointer">
              <Eye className="w-3.5 h-3.5" /> View Full GIS Map (DRUSTI)
            </button>
          </div>
        </div>

        {/* ── User Listings (State Officer only) ── */}
        {role === 'state_officer' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-widest">
                User Listings & Registrations
              </h3>
              <div className="flex rounded-xl border border-slate-200 overflow-hidden">
                {(['citizens', 'workers', 'officers'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setUserTab(tab)}
                    className={`px-3 py-1.5 text-xs font-bold transition-all cursor-pointer capitalize ${
                      userTab === tab ? 'bg-orange-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Citizens tab */}
            {userTab === 'citizens' && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">Registered Citizen Beneficiaries</p>
                    <p className="text-[11px] text-slate-500">Total: {fmt(STATE_USER_COUNTS.registeredCitizens)} · Aadhaar-linked: {((STATE_USER_COUNTS.aadhaarLinked / STATE_USER_COUNTS.registeredCitizens) * 100).toFixed(1)}%</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y divide-slate-100">
                  {[
                    { label: 'Pregnant Women', value: fmt(STATE_USER_COUNTS.pregnantWomen), icon: Baby, color: 'text-rose-600 bg-rose-50' },
                    { label: 'Lactating Mothers', value: fmt(STATE_USER_COUNTS.lactatingMothers), icon: HeartHandshake, color: 'text-pink-600 bg-pink-50' },
                    { label: 'Children (0–6 yrs)', value: fmt(STATE_USER_COUNTS.childrenU6), icon: Star, color: 'text-amber-600 bg-amber-50' },
                    { label: 'Adolescent Girls', value: fmt(STATE_USER_COUNTS.adolescentGirls), icon: Users, color: 'text-violet-600 bg-violet-50' },
                  ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="p-4 flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${color.split(' ')[1]}`}>
                        <Icon className={`w-4 h-4 ${color.split(' ')[0]}`} />
                      </div>
                      <div>
                        <div className={`text-base font-black ${color.split(' ')[0]}`}>{value}</div>
                        <div className="text-[10px] text-slate-500 font-medium">{label}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {/* District-wise citizen counts mini-table */}
                <div className="border-t border-slate-100">
                  <div className="grid grid-cols-[1fr_80px_80px_80px] text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-4 py-2 border-b border-slate-100 bg-slate-50">
                    <span>District</span>
                    <span className="text-right">Subhadra Beneficiaries</span>
                    <span className="text-right">Coverage %</span>
                    <span className="text-right">Payment Rate</span>
                  </div>
                  {filteredDistricts.slice(0, 8).map(d => (
                    <div key={d.code} className="grid grid-cols-[1fr_80px_80px_80px] px-4 py-2 border-b border-slate-50 hover:bg-slate-50 text-xs">
                      <span className="font-semibold text-slate-800">{d.name}</span>
                      <span className="text-right text-slate-600 font-mono">{fmt(d.subhadraBeneficiaries)}</span>
                      <span className={`text-right font-bold ${coverageTextColor(d.goldenRecordCoveragePercent)}`}>{d.goldenRecordCoveragePercent}%</span>
                      <span className={`text-right font-bold ${d.paymentSuccessRate >= 99 ? 'text-emerald-700' : 'text-amber-700'}`}>{d.paymentSuccessRate}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Workers tab */}
            {userTab === 'workers' && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-extrabold text-slate-900">Anganwadi Worker (AWW) User Listings</p>
                  <p className="text-[11px] text-slate-500">Total: {fmt(STATE_USER_COUNTS.awwUsers)} registered · {fmt(STATE_USER_COUNTS.awwActive30Days)} active in last 30 days</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y divide-slate-100">
                  {[
                    { label: 'Total AWWs Registered', value: fmt(STATE_USER_COUNTS.awwUsers), sub: 'on SATHI App', cls: 'text-blue-600' },
                    { label: 'Active (30 days)', value: fmt(STATE_USER_COUNTS.awwActive30Days), sub: `${((STATE_USER_COUNTS.awwActive30Days / STATE_USER_COUNTS.awwUsers) * 100).toFixed(1)}% of total`, cls: 'text-emerald-600' },
                    { label: 'App Login Today', value: '58,412', sub: '82.4% daily active', cls: 'text-amber-600' },
                    { label: 'Offline / Sync Pending', value: '2,847', sub: 'will sync on connectivity', cls: 'text-rose-600' },
                  ].map(({ label, value, sub, cls }) => (
                    <div key={label} className="p-4">
                      <div className={`text-lg font-black ${cls}`}>{value}</div>
                      <div className="text-[11px] font-bold text-slate-700 mt-0.5">{label}</div>
                      <div className="text-[10px] text-slate-400">{sub}</div>
                    </div>
                  ))}
                </div>
                {/* AWC utilisation per district */}
                <div className="border-t border-slate-100">
                  <div className="grid grid-cols-[1fr_80px_80px_100px] text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-4 py-2 border-b border-slate-100 bg-slate-50">
                    <span>District</span>
                    <span className="text-right">Sanctioned AWCs</span>
                    <span className="text-right">Operational</span>
                    <span className="text-right">PRAHARI Accuracy</span>
                  </div>
                  {filteredDistricts.slice(0, 8).map(d => (
                    <div key={d.code} className="grid grid-cols-[1fr_80px_80px_100px] px-4 py-2 border-b border-slate-50 hover:bg-slate-50 text-xs">
                      <span className="font-semibold text-slate-800">{d.name}</span>
                      <span className="text-right text-slate-600 font-mono">{d.sanctionedAWCs.toLocaleString()}</span>
                      <span className="text-right text-slate-600 font-mono">{d.operationalAWCs.toLocaleString()}</span>
                      <span className={`text-right font-bold ${d.prahariAccuracyPercent >= 93 ? 'text-emerald-700' : 'text-amber-700'}`}>{d.prahariAccuracyPercent}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Officers tab */}
            {userTab === 'officers' && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="text-sm font-extrabold text-slate-900">Officer & Administrative User Accounts</p>
                  <p className="text-[11px] text-slate-500">Role-based access across 30 districts and 338 ICDS projects</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y divide-slate-100">
                  {[
                    { label: 'State Officers', value: STATE_USER_COUNTS.stateOfficers, icon: Layers, color: 'text-amber-600 bg-amber-50', sub: 'Full access' },
                    { label: 'District Collectors', value: STATE_USER_COUNTS.collectors, icon: MapPin, color: 'text-blue-600 bg-blue-50', sub: '30 districts' },
                    { label: 'CDPOs / Supervisors', value: STATE_USER_COUNTS.supervisors, icon: BarChart3, color: 'text-emerald-600 bg-emerald-50', sub: '338 projects' },
                    { label: 'System Integrators', value: 18, icon: Shield, color: 'text-purple-600 bg-purple-50', sub: 'NIC / IT Dept' },
                  ].map(({ label, value, icon: Icon, color, sub }) => (
                    <div key={label} className="p-4 flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${color.split(' ')[1]}`}>
                        <Icon className={`w-4 h-4 ${color.split(' ')[0]}`} />
                      </div>
                      <div>
                        <div className={`text-lg font-black ${color.split(' ')[0]}`}>{value}</div>
                        <div className="text-[11px] font-bold text-slate-700">{label}</div>
                        <div className="text-[10px] text-slate-400">{sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── District Collector: block heatmap ── */}
        {role === 'collector' && (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="px-4 py-3 border-b border-slate-100">
              <p className="text-sm font-extrabold text-slate-900">Block-wise Performance — Mayurbhanj</p>
              <p className="text-[11px] text-slate-500">26 blocks · showing top 8</p>
            </div>
            <div className="grid grid-cols-[1fr_60px_70px_80px_60px] text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-4 py-2 border-b border-slate-100 bg-slate-50">
              <span>Block</span>
              <span className="text-right">AWCs</span>
              <span className="text-right">Children</span>
              <span className="text-right">THR Coverage</span>
              <span className="text-right">High-Risk</span>
            </div>
            {BLOCK_DATA.map(b => (
              <div key={b.name} className="grid grid-cols-[1fr_60px_70px_80px_60px] px-4 py-2.5 border-b border-slate-50 hover:bg-slate-50 items-center text-xs">
                <span className="font-semibold text-slate-800">{b.name}</span>
                <span className="text-right text-slate-600">{b.awcs}</span>
                <span className="text-right text-slate-600">{b.children.toLocaleString()}</span>
                <div className="flex flex-col items-end gap-1">
                  <span className={`font-bold ${coverageTextColor(b.thrCoverage)}`}>{b.thrCoverage}%</span>
                  <div className="h-1.5 bg-slate-100 rounded-full w-12 overflow-hidden">
                    <div className={`h-full rounded-full ${coverageColor(b.thrCoverage)}`} style={{ width: `${b.thrCoverage}%` }} />
                  </div>
                </div>
                <span className={`text-right font-bold ${b.highRisk > 10 ? 'text-rose-600' : b.highRisk > 6 ? 'text-amber-600' : 'text-emerald-600'}`}>
                  {b.highRisk}
                </span>
              </div>
            ))}
          </div>
        )}

      </div>
    );
  }

  // ── SUPERVISOR VIEW ────────────────────────────────────────────────────────
  if (isSupervisor) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-black text-slate-900">Block Command — Baripada</h2>
          <p className="text-xs text-slate-500 mt-0.5">14 sectors · 312 AWCs · Updated 5 mins ago</p>
        </div>

        {/* KPI tiles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total AWWs in Block', value: '312', sub: '299 active today', icon: Smartphone, cls: 'text-blue-600 bg-blue-50 border-blue-200' },
            { label: 'High-Risk Children', value: '47', sub: 'PRAHARI sentinel', icon: Activity, cls: 'text-rose-600 bg-rose-50 border-rose-200' },
            { label: 'Overdue Visits', value: '23', sub: '> 7 days', icon: Clock, cls: 'text-amber-600 bg-amber-50 border-amber-200' },
            { label: 'THR Coverage', value: '94.7%', sub: 'this month', icon: CheckCircle2, cls: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
          ].map(({ label, value, sub, icon: Icon, cls }) => {
            const [textCls, bgCls, borderCls] = cls.split(' ');
            return (
              <div key={label} className={`border ${borderCls} ${bgCls} rounded-2xl p-4`}>
                <Icon className={`w-4 h-4 ${textCls} mb-2`} />
                <div className={`text-xl font-black ${textCls}`}>{value}</div>
                <div className="text-[11px] font-bold text-slate-700">{label}</div>
                <div className="text-[10px] text-slate-400">{sub}</div>
              </div>
            );
          })}
        </div>

        {/* Block heatmap */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-extrabold text-slate-900">Sector / Block-wise Heatmap</p>
            <p className="text-[11px] text-slate-500">THR coverage, worker activity, and risk flags per sector</p>
          </div>
          <div className="grid grid-cols-[1fr_60px_70px_80px_70px_60px] text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-4 py-2 bg-slate-50 border-b border-slate-100">
            <span>Block / Sector</span>
            <span className="text-right">AWCs</span>
            <span className="text-right">Children</span>
            <span className="text-right">THR Coverage</span>
            <span className="text-right">Workers Active</span>
            <span className="text-right">High Risk</span>
          </div>
          {BLOCK_DATA.map(b => (
            <div key={b.name} className="grid grid-cols-[1fr_60px_70px_80px_70px_60px] px-4 py-2.5 border-b border-slate-50 hover:bg-slate-50 items-center text-xs">
              <span className="font-semibold text-slate-800">{b.name}</span>
              <span className="text-right text-slate-600">{b.awcs}</span>
              <span className="text-right text-slate-600">{b.children.toLocaleString()}</span>
              <div className="flex flex-col items-end gap-1">
                <span className={`font-bold ${coverageTextColor(b.thrCoverage)}`}>{b.thrCoverage}%</span>
                <div className="h-1.5 bg-slate-100 rounded-full w-10 overflow-hidden">
                  <div className={`h-full rounded-full ${coverageColor(b.thrCoverage)}`} style={{ width: `${b.thrCoverage}%` }} />
                </div>
              </div>
              <div className="text-right">
                <span className={`font-bold ${b.activeWorkers / b.workers >= 0.95 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {b.activeWorkers}/{b.workers}
                </span>
              </div>
              <span className={`text-right font-bold ${b.highRisk > 10 ? 'text-rose-600' : b.highRisk > 6 ? 'text-amber-600' : 'text-emerald-600'}`}>
                {b.highRisk}
              </span>
            </div>
          ))}
        </div>

        {/* Worker listing summary */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-extrabold text-slate-900">AWW Activity Summary — Baripada Block</p>
            <p className="text-[11px] text-slate-500">312 workers · 299 active today · 13 login pending</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x divide-y divide-slate-100">
            {[
              { label: 'Logged in Today', value: '299', cls: 'text-emerald-600' },
              { label: 'Home Visits Done', value: '187', cls: 'text-blue-600' },
              { label: 'Growth Measurements', value: '412', cls: 'text-amber-600' },
              { label: 'THR Distributed', value: '238', cls: 'text-purple-600' },
            ].map(({ label, value, cls }) => (
              <div key={label} className="p-4">
                <div className={`text-xl font-black ${cls}`}>{value}</div>
                <div className="text-[11px] font-semibold text-slate-600 mt-0.5">{label}</div>
                <div className="text-[10px] text-slate-400">Today · {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── ANGANWADI WORKER VIEW ─────────────────────────────────────────────────
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-black text-slate-900">My AWC Dashboard — KB-2041</h2>
        <p className="text-xs text-slate-500 mt-0.5">Kaptipada Block · 62 enrolled · Today: {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>

      {/* Today's task summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Today's Tasks", value: '7', sub: '3 urgent', icon: Clock, cls: 'text-rose-600 bg-rose-50 border-rose-200' },
          { label: 'Home Visits Due', value: '4', sub: '1 overdue', icon: MapPin, cls: 'text-amber-600 bg-amber-50 border-amber-200' },
          { label: 'Growth Measurements', value: '8', sub: 'pending this week', icon: Activity, cls: 'text-blue-600 bg-blue-50 border-blue-200' },
          { label: 'THR to Distribute', value: '14', sub: 'packets ready', icon: CheckCircle2, cls: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
        ].map(({ label, value, sub, icon: Icon, cls }) => {
          const [tc, bc, bdc] = cls.split(' ');
          return (
            <div key={label} className={`border ${bdc} ${bc} rounded-2xl p-4`}>
              <Icon className={`w-4 h-4 ${tc} mb-2`} />
              <div className={`text-xl font-black ${tc}`}>{value}</div>
              <div className="text-[11px] font-bold text-slate-700">{label}</div>
              <div className="text-[10px] text-slate-400">{sub}</div>
            </div>
          );
        })}
      </div>

      {/* Beneficiary listing */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-sm font-extrabold text-slate-900">My Beneficiary List</p>
            <p className="text-[11px] text-slate-500">62 enrolled · 8 need immediate follow-up</p>
          </div>
          <span className="text-[10px] font-bold bg-rose-50 border border-rose-200 text-rose-700 px-2 py-1 rounded-lg">
            2 HIGH RISK
          </span>
        </div>
        <div className="grid grid-cols-[1fr_80px_80px_80px_80px] text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-4 py-2 bg-slate-50 border-b border-slate-100">
          <span>Name</span>
          <span className="text-center">Age / Type</span>
          <span className="text-center">Schemes</span>
          <span className="text-center">Status</span>
          <span className="text-right">Last Visit</span>
        </div>
        {AWW_BENEFICIARIES.map(b => (
          <div key={b.name} className="grid grid-cols-[1fr_80px_80px_80px_80px] px-4 py-2.5 border-b border-slate-50 hover:bg-slate-50 items-center text-xs">
            <span className="font-semibold text-slate-800">{b.name}</span>
            <div className="text-center">
              <div className="text-slate-600 font-medium">{b.age}y</div>
              <div className="text-[9px] text-slate-400">{b.type}</div>
            </div>
            <span className="text-center text-slate-600 font-mono">{b.schemes}</span>
            <div className="text-center">
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${statusBadge(b.status)}`}>
                {b.status}
              </span>
            </div>
            <span className="text-right text-slate-500 text-[10px]">{b.lastVisit}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
