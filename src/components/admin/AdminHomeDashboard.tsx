import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ODISHA_DISTRICTS } from '../../data/mockData';
import {
  Users, Smartphone, Shield, Activity,
  CheckCircle2, Clock, MapPin,
  BarChart3, Eye,
  Layers, Baby, HeartHandshake, Star
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  RadialBarChart, RadialBar,
  LineChart, Line, Area, AreaChart,
} from 'recharts';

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

  const [selectedDistrictCode, setSelectedDistrictCode] = useState<string>('all');

  const isStateOrCollector = role === 'state_officer' || role === 'collector';
  const isSupervisor = role === 'supervisor';
  const isWorker = role === 'anganwadi_worker';

  const selectedDistrict = ODISHA_DISTRICTS.find(d => d.code === selectedDistrictCode) ?? null;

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
    // Chart data
    const distAZ = [...ODISHA_DISTRICTS].sort((a,b) => a.name.localeCompare(b.name));
    const barUW = distAZ.map(d => ({ name: d.name, uw: d.underweightNFHS5, stunted: d.stuntedNFHS5, wasted: d.wastedNFHS5 }));
    const barDBT = distAZ.map(d => ({ name: d.name, rate: d.paymentSuccessRate, prahari: d.prahariAccuracyPercent }));
    const barAWC = distAZ.map(d => ({ name: d.name, op: d.operationalAWCs, sanc: d.sanctionedAWCs }));
    const pieZone = [
      { name: 'Coastal', value: ODISHA_DISTRICTS.filter(d=>d.zone==='Coastal').length, color: '#3b82f6' },
      { name: 'S/Tribal', value: ODISHA_DISTRICTS.filter(d=>d.zone==='Southern / Tribal').length, color: '#f97316' },
      { name: 'Western', value: ODISHA_DISTRICTS.filter(d=>d.zone==='Western').length, color: '#8b5cf6' },
    ];
    const pieNutrition = [
      { name: 'Critical ≥40%', value: ODISHA_DISTRICTS.filter(d=>d.underweightNFHS5>=40).length, color: '#e11d48' },
      { name: 'High 35-40%', value: ODISHA_DISTRICTS.filter(d=>d.underweightNFHS5>=35&&d.underweightNFHS5<40).length, color: '#fb923c' },
      { name: 'Moderate', value: ODISHA_DISTRICTS.filter(d=>d.underweightNFHS5>=30&&d.underweightNFHS5<35).length, color: '#fbbf24' },
      { name: 'Low <30%', value: ODISHA_DISTRICTS.filter(d=>d.underweightNFHS5<30).length, color: '#10b981' },
    ];
    const pieSchemes = [
      { name: 'Subhadra', value: 10145, color: '#f97316' },
      { name: 'ICDS', value: 1280, color: '#3b82f6' },
      { name: 'SNP', value: 850, color: '#10b981' },
      { name: 'MAMATA', value: 320, color: '#e11d48' },
      { name: 'Others', value: 2362, color: '#8b5cf6' },
    ];
    const radialData = [
      { name: 'Golden Record', value: 94.8, fill: '#10b981' },
      { name: 'DBT Success', value: 98.4, fill: '#3b82f6' },
      { name: 'PRAHARI AI', value: 92.4, fill: '#8b5cf6' },
      { name: 'AWC Functional', value: 99.4, fill: '#f97316' },
    ];
    const areaMonths = [
      { m: 'Mar', subhadra: 420, mamata: 180, snp: 310 },
      { m: 'Apr', subhadra: 580, mamata: 210, snp: 340 },
      { m: 'May', subhadra: 720, mamata: 240, snp: 380 },
      { m: 'Jun', subhadra: 890, mamata: 280, snp: 420 },
      { m: 'Jul', subhadra: 1040, mamata: 310, snp: 460 },
      { m: 'Aug', subhadra: 1240, mamata: 340, snp: 510 },
    ];

    return (
      <div className="space-y-6">

        {/* Title + live badge */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              {role === 'state_officer' ? 'Odisha State Command Dashboard' : 'District Command — Mayurbhanj'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">Live · 12/12 systems synced · Updated 2 mins ago</p>
          </div>
          <span className="flex items-center gap-1.5 text-[11px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-1.5 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />Live
          </span>
        </div>

        {/* ── BIG NUMBER KPIs ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'Registered Citizens', value: '1.25 Cr', sub: '98.3% Aadhaar-linked', icon: Users, color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
            { label: 'Anganwadi Workers', value: '70,812', sub: '68,941 active (30d)', icon: Smartphone, color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200' },
            { label: 'SHG Members', value: '70.2L', sub: 'Mission Shakti', icon: HeartHandshake, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
            { label: 'Pregnant Women', value: '2.84L', sub: 'Registered in AWC', icon: Baby, color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
            { label: 'Children U-6', value: '38.2L', sub: 'Enrolled in ICDS', icon: Star, color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200' },
            { label: 'Total DBT Outlay', value: '₹18,957 Cr', sub: 'All 9 scheme lines', icon: Shield, color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200' },
          ].map(({ label, value, sub, icon: Icon, color, bg }) => (
            <div key={label} className={`border rounded-2xl p-3.5 ${bg}`}>
              <Icon className={`w-4 h-4 ${color} mb-1.5`} />
              <div className={`text-xl font-black font-mono ${color}`}>{value}</div>
              <div className="text-[11px] font-bold text-slate-700 leading-tight mt-0.5">{label}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{sub}</div>
            </div>
          ))}
        </div>

        {/* ── ODISHA STATE OVERVIEW + RADIAL GAUGES ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* State Overview card — clean white */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <img src="/wcd/logo-odisha.png" className="w-9 h-9 object-contain" alt="Odisha" />
                <div>
                  <h3 className="text-base font-black text-slate-900 leading-tight">Odisha State Overview</h3>
                  <p className="text-[11px] text-slate-500">30 Districts · 338 ICDS Projects · 71,000 AWCs</p>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full ml-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />Live
                </span>
              </div>
              {/* District dropdown filter */}
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <select
                  value={selectedDistrictCode}
                  onChange={e => setSelectedDistrictCode(e.target.value)}
                  className="text-xs font-semibold border border-slate-200 bg-slate-50 rounded-xl px-3 py-2 text-slate-700 outline-none focus:border-orange-400 cursor-pointer"
                >
                  <option value="all">All Districts (State)</option>
                  {[...ODISHA_DISTRICTS].sort((a,b)=>a.name.localeCompare(b.name)).map(d => (
                    <option key={d.code} value={d.code}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* KPI grid — state totals or selected district */}
            {selectedDistrict ? (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-extrabold text-orange-700 bg-orange-50 border border-orange-200 px-2.5 py-1 rounded-lg">{selectedDistrict.name} District</span>
                  <span className="text-[10px] text-slate-500">{selectedDistrict.zone}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Population', value: (selectedDistrict.totalPopulation/100000).toFixed(1)+'L', sub: selectedDistrict.zone, color: 'text-blue-700', bg: 'bg-blue-50 border-blue-100' },
                    { label: 'Subhadra Beneficiaries', value: (selectedDistrict.subhadraBeneficiaries/100000).toFixed(1)+'L', sub: selectedDistrict.paymentSuccessRate+'% DBT success', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-100' },
                    { label: 'Operational AWCs', value: selectedDistrict.operationalAWCs.toLocaleString(), sub: selectedDistrict.sanctionedAWCs+' sanctioned', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-100' },
                    { label: 'Protection Cases', value: selectedDistrict.activeProtectionCases.toString(), sub: 'Active monitoring', color: 'text-rose-700', bg: 'bg-rose-50 border-rose-100' },
                    { label: 'Golden Record Coverage', value: selectedDistrict.goldenRecordCoveragePercent+'%', sub: 'NIRDHARA linked', color: 'text-violet-700', bg: 'bg-violet-50 border-violet-100' },
                    { label: 'Underweight (NFHS-5)', value: selectedDistrict.underweightNFHS5+'%', sub: 'Children U-5', color: selectedDistrict.underweightNFHS5>=40?'text-rose-700':selectedDistrict.underweightNFHS5>=35?'text-orange-700':'text-amber-700', bg: 'bg-slate-50 border-slate-100' },
                    { label: 'PRAHARI AI Accuracy', value: selectedDistrict.prahariAccuracyPercent+'%', sub: 'Predictive sentinel', color: 'text-purple-700', bg: 'bg-purple-50 border-purple-100' },
                    { label: 'Annual Outlay', value: '₹'+selectedDistrict.annualOutlayCr+' Cr', sub: 'All schemes', color: 'text-teal-700', bg: 'bg-teal-50 border-teal-100' },
                  ].map(({ label, value, sub, color, bg }) => (
                    <div key={label} className={`border rounded-2xl p-3 ${bg}`}>
                      <div className={`text-lg font-black font-mono ${color}`}>{value}</div>
                      <div className="text-[11px] font-bold text-slate-700 leading-tight mt-0.5">{label}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{sub}</div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Total Population', value: '4.19 Cr', sub: 'Women & Children', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-100' },
                    { label: 'Subhadra Beneficiaries', value: '47.2L', sub: '98.4% DBT Success', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-100' },
                    { label: 'Operational AWCs', value: '70,504', sub: '99.3% functional', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-100' },
                    { label: 'Protection Cases', value: '138', sub: 'Active monitoring', color: 'text-rose-700', bg: 'bg-rose-50 border-rose-100' },
                  ].map(({ label, value, sub, color, bg }) => (
                    <div key={label} className={`border rounded-2xl p-3 ${bg}`}>
                      <div className={`text-2xl font-black font-mono ${color}`}>{value}</div>
                      <div className="text-[11px] font-bold text-slate-700 mt-0.5">{label}</div>
                      <div className="text-[10px] text-slate-400">{sub}</div>
                    </div>
                  ))}
                </div>
                {/* District coverage heatmap dots */}
                <div>
                  <p className="text-[10px] text-slate-400 mb-2 font-semibold uppercase tracking-wider">District Coverage Heatmap (A–Z) — click to filter</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[...ODISHA_DISTRICTS].sort((a,b)=>a.name.localeCompare(b.name)).map(d => (
                      <button key={d.code} onClick={() => setSelectedDistrictCode(d.code)}
                        title={`${d.name}: ${d.goldenRecordCoveragePercent}%`}
                        className="flex flex-col items-center gap-0.5 cursor-pointer hover:scale-110 transition-transform">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[8px] font-black text-white"
                          style={{ background: d.goldenRecordCoveragePercent>=97?'#059669':d.goldenRecordCoveragePercent>=93?'#34d399':d.goldenRecordCoveragePercent>=90?'#fbbf24':'#f43f5e' }}>
                          {d.name.substring(0,3)}
                        </div>
                        <span className="text-[7px] text-slate-400">{d.goldenRecordCoveragePercent}%</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Radial gauges */}
          <div className="space-y-3">
            <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
              <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3">Platform Health Gauges</h4>
              <ResponsiveContainer width="100%" height={180}>
                <RadialBarChart cx="50%" cy="50%" innerRadius={20} outerRadius={80} data={radialData} startAngle={180} endAngle={0}>
                  <RadialBar dataKey="value" cornerRadius={4} label={{ position: 'insideStart', fill: '#fff', fontSize: 8, fontWeight: 700 }} />
                  <Tooltip formatter={(v: any) => `${v}%`} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 9, paddingTop: 4 }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
              <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">Budget by Scheme (₹ Cr)</h4>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={pieSchemes} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value" paddingAngle={2}>
                    {pieSchemes.map((s,i) => <Cell key={i} fill={s.color} />)}
                  </Pie>
                  <Tooltip formatter={(v:any) => `₹${v} Cr`} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* ── CHARTS ROW 1: Nutrition bar + Zone pie ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-extrabold text-slate-900">Nutrition Indicators by District (A–Z)</h4>
              <div className="flex gap-3 text-[9px] font-bold">
                {[['#e11d48','Underweight'],['#f97316','Stunted'],['#fbbf24','Wasted']].map(([c,l])=>(
                  <span key={l} className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm" style={{background:c}}/>{l}</span>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barUW} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#94a3b8' }} interval={0} angle={-60} textAnchor="end" height={80} />
                <YAxis tick={{ fontSize: 8, fill: '#94a3b8' }} domain={[0, 50]} />
                <Tooltip contentStyle={{ fontSize: 10 }} />
                <Bar dataKey="uw" fill="#e11d48" radius={[2,2,0,0]} name="Underweight %" />
                <Bar dataKey="stunted" fill="#f97316" radius={[2,2,0,0]} name="Stunted %" />
                <Bar dataKey="wasted" fill="#fbbf24" radius={[2,2,0,0]} name="Wasted %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-slate-900 mb-1">Districts by Zone</h4>
            <p className="text-[10px] text-slate-400 mb-3">30 districts across 3 zones</p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieZone} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({name,value})=>`${name}: ${value}`} labelLine={false}>
                  {pieZone.map((s,i) => <Cell key={i} fill={s.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {pieZone.map(s => (
                <div key={s.name} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full" style={{background:s.color}}/><span className="text-slate-600 font-medium">{s.name}</span></span>
                  <span className="font-black text-slate-900">{s.value} districts</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CHARTS ROW 2: DBT trend area + AWC bar + nutrition pie ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-slate-900 mb-1">DBT Disbursement Trend (Mar–Aug 2026, ₹ Cr)</h4>
            <p className="text-[10px] text-slate-400 mb-3">Subhadra, MAMATA, SNP monthly outflow</p>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={areaMonths} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gSub" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/><stop offset="95%" stopColor="#f97316" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gMam" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#e11d48" stopOpacity={0.3}/><stop offset="95%" stopColor="#e11d48" stopOpacity={0}/></linearGradient>
                  <linearGradient id="gSnp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="m" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ fontSize: 10 }} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                <Area type="monotone" dataKey="subhadra" stroke="#f97316" fill="url(#gSub)" strokeWidth={2} name="Subhadra" />
                <Area type="monotone" dataKey="mamata" stroke="#e11d48" fill="url(#gMam)" strokeWidth={2} name="MAMATA" />
                <Area type="monotone" dataKey="snp" stroke="#10b981" fill="url(#gSnp)" strokeWidth={2} name="SNP" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-slate-900 mb-1">Nutrition Risk Distribution</h4>
            <p className="text-[10px] text-slate-400 mb-2">Districts by underweight severity</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={pieNutrition} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>
                  {pieNutrition.map((s,i) => <Cell key={i} fill={s.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-1">
              {pieNutrition.map(s => (
                <div key={s.name} className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{background:s.color}}/><span className="text-slate-600">{s.name}</span></span>
                  <span className="font-black text-slate-900">{s.value}d</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CHARTS ROW 3: PRAHARI+DBT bar + AWC bar ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-slate-900 mb-3">PRAHARI Accuracy & DBT Success % (A–Z)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barDBT} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={7}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#94a3b8' }} interval={0} angle={-60} textAnchor="end" height={80} />
                <YAxis tick={{ fontSize: 8, fill: '#94a3b8' }} domain={[85, 100]} />
                <Tooltip contentStyle={{ fontSize: 10 }} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                <Bar dataKey="prahari" fill="#8b5cf6" radius={[2,2,0,0]} name="PRAHARI %" />
                <Bar dataKey="rate" fill="#10b981" radius={[2,2,0,0]} name="DBT Success %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
            <h4 className="text-sm font-extrabold text-slate-900 mb-3">Operational vs Sanctioned AWCs (A–Z)</h4>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barAWC} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={7}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#94a3b8' }} interval={0} angle={-60} textAnchor="end" height={80} />
                <YAxis tick={{ fontSize: 8, fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ fontSize: 10 }} />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                <Bar dataKey="sanc" fill="#cbd5e1" radius={[2,2,0,0]} name="Sanctioned" />
                <Bar dataKey="op" fill="#3b82f6" radius={[2,2,0,0]} name="Operational" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── District table (compact) ── */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-sm font-extrabold text-slate-900">District Performance Table (A–Z)</p>
              <p className="text-[11px] text-slate-500">{ODISHA_DISTRICTS.length} districts · sorted A–Z</p>
            </div>
            <button className="flex items-center gap-1.5 text-xs text-orange-600 font-bold hover:underline cursor-pointer">
              <Eye className="w-3.5 h-3.5" /> Open DRUSTI GIS
            </button>
          </div>
          <div className="grid grid-cols-[1.4fr_70px_70px_70px_70px_70px] text-[10px] font-extrabold uppercase tracking-wider text-slate-400 px-4 py-2 bg-slate-50 border-b border-slate-100">
            <span>District</span>
            <span className="text-right">Subhadra</span>
            <span className="text-right">Coverage</span>
            <span className="text-right">Underweight</span>
            <span className="text-right">DBT Rate</span>
            <span className="text-right">Cases</span>
          </div>
          {[...ODISHA_DISTRICTS].sort((a,b)=>a.name.localeCompare(b.name)).map(d => (
            <div key={d.code} className="grid grid-cols-[1.4fr_70px_70px_70px_70px_70px] px-4 py-2 border-b border-slate-50 hover:bg-slate-50 text-xs items-center">
              <div>
                <span className="font-semibold text-slate-800">{d.name}</span>
                <span className="text-[9px] text-slate-400 ml-1.5">{d.zone.split(' ')[0]}</span>
              </div>
              <span className="text-right text-slate-600 font-mono">{(d.subhadraBeneficiaries/100000).toFixed(1)}L</span>
              <span className={`text-right font-bold ${d.goldenRecordCoveragePercent>=97?'text-emerald-700':d.goldenRecordCoveragePercent>=93?'text-amber-700':'text-rose-700'}`}>{d.goldenRecordCoveragePercent}%</span>
              <span className={`text-right font-bold ${d.underweightNFHS5>=40?'text-rose-700':d.underweightNFHS5>=35?'text-orange-600':'text-amber-600'}`}>{d.underweightNFHS5}%</span>
              <span className={`text-right font-bold ${d.paymentSuccessRate>=99?'text-emerald-700':'text-amber-700'}`}>{d.paymentSuccessRate}%</span>
              <span className={`text-right font-bold ${d.activeProtectionCases>15?'text-rose-600':d.activeProtectionCases>8?'text-amber-600':'text-slate-500'}`}>{d.activeProtectionCases}</span>
            </div>
          ))}
        </div>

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
