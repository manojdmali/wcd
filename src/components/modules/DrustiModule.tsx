import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Eye, MapPin, TrendingDown, Building2,
  Award, AlertOctagon, CheckCircle2, Search, Compass, BarChart2
} from 'lucide-react';
import { ODISHA_DISTRICTS } from '../../data/mockData';
import { OdishaLogo } from '../common/OdishaLogo';
import {
  BarChart as RBarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

// ── Inline SVG Bar Chart ─────────────────────────────────────────────────────
const BarChart: React.FC<{
  data: { label: string; value: number; max: number; color: string }[];
  height?: number;
}> = ({ data, height = 120 }) => {
  const gap = 6;
  const longestLabel = data.length ? Math.max(...data.map(d => d.label.length)) : 8;
  const barW = Math.max(14, Math.ceil(longestLabel * 4.4) + 4);
  return (
    <svg width="100%" viewBox={`0 0 ${data.length * (barW + gap) + 4} ${height + 32}`} className="w-full">
      {data.map((d, i) => {
        const barH = Math.round((d.value / d.max) * height);
        const x = i * (barW + gap) + 2;
        const y = height - barH;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={barH} rx={3} fill={d.color} opacity={0.85} />
            <text x={x + barW / 2} y={y - 3} textAnchor="middle" fontSize={8} fill="#475569" fontWeight="700">
              {d.value}
            </text>
            <text x={x + barW / 2} y={height + 18} textAnchor="middle" fontSize={8} fill="#94a3b8">
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// ── Inline SVG Doughnut Chart ────────────────────────────────────────────────
const Doughnut: React.FC<{
  segments: { value: number; color: string; label: string }[];
  size?: number;
  centerLabel?: string;
  centerSub?: string;
}> = ({ segments, size = 110, centerLabel, centerSub }) => {
  const r = 38; const cx = size / 2; const cy = size / 2;
  const total = segments.reduce((s, d) => s + d.value, 0);
  let angle = -Math.PI / 2;
  const paths = segments.map((seg) => {
    const sweep = (seg.value / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(angle);
    const y1 = cy + r * Math.sin(angle);
    angle += sweep;
    const x2 = cx + r * Math.cos(angle);
    const y2 = cy + r * Math.sin(angle);
    const large = sweep > Math.PI ? 1 : 0;
    return { d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`, color: seg.color, label: seg.label, value: seg.value };
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {paths.map((p, i) => <path key={i} d={p.d} fill={p.color} opacity={0.88} />)}
      <circle cx={cx} cy={cy} r={22} fill="white" />
      {centerLabel && <text x={cx} y={cy - 2} textAnchor="middle" fontSize={10} fontWeight="800" fill="#1e293b">{centerLabel}</text>}
      {centerSub && <text x={cx} y={cy + 10} textAnchor="middle" fontSize={7} fill="#64748b">{centerSub}</text>}
    </svg>
  );
};

export const DrustiModule: React.FC = () => {
  const { language, addToast } = useApp();
  const [selectedDistrict, setSelectedDistrict] = useState(ODISHA_DISTRICTS[0]);
  const [zoneFilter, setZoneFilter] = useState<string>('All');
  const [searchDistrict, setSearchDistrict] = useState('');
  const [heatMetric, setHeatMetric] = useState<'underweight' | 'golden' | 'payment'>('underweight');

  // A-Z sorted + filtered
  const filteredDistricts = ODISHA_DISTRICTS
    .filter(d => {
      const matchesZone = zoneFilter === 'All' || d.zone === zoneFilter;
      const matchesSearch = d.name.toLowerCase().includes(searchDistrict.toLowerCase());
      return matchesZone && matchesSearch;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  // Heatmap colour helpers
  const heatColor = (d: typeof ODISHA_DISTRICTS[0]) => {
    if (heatMetric === 'underweight') {
      if (d.underweightNFHS5 >= 40) return { bg: 'bg-rose-600', text: 'text-white', bar: '#e11d48' };
      if (d.underweightNFHS5 >= 35) return { bg: 'bg-rose-400', text: 'text-white', bar: '#fb7185' };
      if (d.underweightNFHS5 >= 30) return { bg: 'bg-amber-400', text: 'text-white', bar: '#fbbf24' };
      return { bg: 'bg-emerald-500', text: 'text-white', bar: '#10b981' };
    }
    if (heatMetric === 'golden') {
      if (d.goldenRecordCoveragePercent >= 97) return { bg: 'bg-emerald-600', text: 'text-white', bar: '#059669' };
      if (d.goldenRecordCoveragePercent >= 93) return { bg: 'bg-emerald-400', text: 'text-white', bar: '#34d399' };
      if (d.goldenRecordCoveragePercent >= 90) return { bg: 'bg-amber-400', text: 'text-white', bar: '#fbbf24' };
      return { bg: 'bg-rose-500', text: 'text-white', bar: '#f43f5e' };
    }
    // payment
    if (d.paymentSuccessRate >= 99) return { bg: 'bg-emerald-600', text: 'text-white', bar: '#059669' };
    if (d.paymentSuccessRate >= 98) return { bg: 'bg-emerald-400', text: 'text-white', bar: '#34d399' };
    if (d.paymentSuccessRate >= 97) return { bg: 'bg-amber-400', text: 'text-white', bar: '#fbbf24' };
    return { bg: 'bg-rose-500', text: 'text-white', bar: '#f43f5e' };
  };

  const heatValue = (d: typeof ODISHA_DISTRICTS[0]) =>
    heatMetric === 'underweight' ? `${d.underweightNFHS5}%`
    : heatMetric === 'golden' ? `${d.goldenRecordCoveragePercent}%`
    : `${d.paymentSuccessRate}%`;

  // Chart data — top 8 A-Z for bar charts
  const top8 = [...ODISHA_DISTRICTS].sort((a, b) => a.name.localeCompare(b.name)).slice(0, 8);

  // All 30 districts A-Z for full-count charts
  const distAZ = [...ODISHA_DISTRICTS].sort((a, b) => a.name.localeCompare(b.name));
  const prahariData = distAZ.map(d => ({ name: d.name, value: d.prahariAccuracyPercent, color: d.prahariAccuracyPercent >= 94 ? '#7c3aed' : d.prahariAccuracyPercent >= 91 ? '#a78bfa' : '#c4b5fd' }));
  const dbtData = distAZ.map(d => ({ name: d.name, value: d.paymentSuccessRate, color: d.paymentSuccessRate >= 99 ? '#059669' : d.paymentSuccessRate >= 98 ? '#34d399' : '#fbbf24' }));

  // Doughnut: zone distribution
  const zoneCounts = ODISHA_DISTRICTS.reduce((acc, d) => {
    acc[d.zone] = (acc[d.zone] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  const doughnutSegments = [
    { label: 'Coastal', value: zoneCounts['Coastal'] || 0, color: '#3b82f6' },
    { label: 'Southern/Tribal', value: zoneCounts['Southern / Tribal'] || 0, color: '#f97316' },
    { label: 'Western', value: zoneCounts['Western'] || 0, color: '#8b5cf6' },
  ];

  // Doughnut: nutrition status across districts
  const avgUnderweight = Math.round(ODISHA_DISTRICTS.reduce((s, d) => s + d.underweightNFHS5, 0) / ODISHA_DISTRICTS.length);
  const nutritionSegments = [
    { label: 'Critical (≥40%)', value: ODISHA_DISTRICTS.filter(d => d.underweightNFHS5 >= 40).length, color: '#e11d48' },
    { label: 'High (35-40%)', value: ODISHA_DISTRICTS.filter(d => d.underweightNFHS5 >= 35 && d.underweightNFHS5 < 40).length, color: '#fb923c' },
    { label: 'Moderate (30-35%)', value: ODISHA_DISTRICTS.filter(d => d.underweightNFHS5 >= 30 && d.underweightNFHS5 < 35).length, color: '#fbbf24' },
    { label: 'Low (<30%)', value: ODISHA_DISTRICTS.filter(d => d.underweightNFHS5 < 30).length, color: '#10b981' },
  ];

  const totalBeneficiaries = ODISHA_DISTRICTS.reduce((s, d) => s + d.subhadraBeneficiaries, 0);
  const totalAWCs = ODISHA_DISTRICTS.reduce((s, d) => s + d.operationalAWCs, 0);
  const totalOutlay = ODISHA_DISTRICTS.reduce((s, d) => s + d.annualOutlayCr, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">

      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-purple-600 rounded-full p-0.5"><Eye className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  DRUSTI (ଦୃଷ୍ଟି) — Geospatial Command Centre
                </h2>
                <span className="bg-purple-100 text-purple-800 border border-purple-300 text-xs font-bold px-3 py-0.5 rounded-full">Executive View</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or' ? '୩୦ଟି ଜିଲ୍ଲା ଏବଂ ୭୧,୦୦୦ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରର ଫଳାଫଳ ଭିତ୍ତିକ ସମୀକ୍ଷା।' : 'Outcome-based monitoring across 30 Districts, 338 ICDS Projects, and ~71,000 Anganwadi Centres.'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs text-center">
              <span className="text-slate-500 block text-[10px] font-semibold uppercase">State Outlay</span>
              <strong className="text-orange-700 font-mono text-base font-black">₹18,957 Cr</strong>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs text-center">
              <span className="text-slate-500 block text-[10px] font-semibold uppercase">AWCs Active</span>
              <strong className="text-slate-900 font-mono text-base font-black">{totalAWCs.toLocaleString()}</strong>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs text-center">
              <span className="text-slate-500 block text-[10px] font-semibold uppercase">Subhadra Beneficiaries</span>
              <strong className="text-emerald-700 font-mono text-base font-black">{(totalBeneficiaries / 100000).toFixed(1)}L</strong>
            </div>
          </div>
        </div>
      </div>

      {/* State KPI Numbers Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Underweight (NFHS-5)', value: '34.4%', sub: 'Target ≤24% by M36', color: 'text-rose-700', bg: 'bg-rose-50 border-rose-200', icon: TrendingDown },
          { label: 'Stunted Children', value: '34.1%', sub: 'Critical: First 1,000 Days', color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200', icon: TrendingDown },
          { label: 'Wasted Children', value: '20.4%', sub: 'Via Sampoorna Pushti', color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200', icon: TrendingDown },
          { label: 'Golden Record Resolution', value: '94.8%', sub: 'Target M36: 99%', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200', icon: Award },
        ].map(({ label, value, sub, color, bg, icon: Icon }) => (
          <div key={label} className={`border rounded-3xl p-5 shadow-sm ${bg}`}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-slate-500 font-semibold uppercase leading-tight">{label}</span>
              <Icon className={`w-4 h-4 ${color} shrink-0`} />
            </div>
            <div className={`text-3xl font-black font-mono ${color}`}>{value}</div>
            <p className="text-[11px] font-bold text-slate-600 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Charts Row: Bar + Doughnuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Bar Chart: Underweight % by district A-Z */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-rose-500" />
                Underweight % by District (A–Z, NFHS-5)
              </h4>
              <p className="text-[10px] text-slate-400 mt-0.5">National target: ≤20% by 2030</p>
            </div>
            <span className="text-[10px] font-bold bg-rose-50 border border-rose-200 text-rose-700 px-2 py-0.5 rounded-lg">State Avg: 34.4%</span>
          </div>
          <BarChart
            height={100}
            data={top8.map(d => ({ label: d.name, value: d.underweightNFHS5, max: 50, color: d.underweightNFHS5 >= 40 ? '#e11d48' : d.underweightNFHS5 >= 35 ? '#fb923c' : d.underweightNFHS5 >= 30 ? '#fbbf24' : '#10b981' }))}
          />
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            {[{ c: '#e11d48', l: '≥40% Critical' }, { c: '#fb923c', l: '35-40% High' }, { c: '#fbbf24', l: '30-35% Moderate' }, { c: '#10b981', l: '<30% Low' }].map(x => (
              <span key={x.l} className="flex items-center gap-1 text-[9px] font-bold text-slate-500">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: x.c }} />{x.l}
              </span>
            ))}
          </div>
        </div>

        {/* Doughnuts column */}
        <div className="space-y-4">

          {/* Zone distribution doughnut */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
            <h4 className="text-xs font-extrabold text-slate-900 mb-3">Districts by Zone</h4>
            <div className="flex items-center gap-4">
              <Doughnut segments={doughnutSegments} size={100} centerLabel={`${ODISHA_DISTRICTS.length}`} centerSub="Districts" />
              <div className="space-y-1.5">
                {doughnutSegments.map(s => (
                  <div key={s.label} className="flex items-center gap-2 text-[10px]">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                    <span className="text-slate-600 font-medium">{s.label}</span>
                    <span className="font-black text-slate-900 ml-auto">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Nutrition risk doughnut */}
          <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-sm">
            <h4 className="text-xs font-extrabold text-slate-900 mb-3">Nutrition Risk Tiers</h4>
            <div className="flex items-center gap-4">
              <Doughnut segments={nutritionSegments} size={100} centerLabel={`${avgUnderweight}%`} centerSub="Avg UW" />
              <div className="space-y-1.5">
                {nutritionSegments.map(s => (
                  <div key={s.label} className="flex items-center gap-2 text-[10px]">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                    <span className="text-slate-600 font-medium truncate">{s.label}</span>
                    <span className="font-black text-slate-900 ml-auto">{s.value}d</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart: PRAHARI Accuracy + DBT Success */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-purple-500" />
              PRAHARI AI Accuracy % (A–Z)
            </h4>
            <span className="text-[10px] font-bold bg-purple-50 border border-purple-200 text-purple-700 px-2 py-0.5 rounded-lg">Target: 95%</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RBarChart data={prahariData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#94a3b8' }} interval={0} angle={-60} textAnchor="end" height={80} />
              <YAxis tick={{ fontSize: 8, fill: '#94a3b8' }} domain={[85, 100]} />
              <Tooltip contentStyle={{ fontSize: 10 }} formatter={(v: any) => [`${v}%`, 'Accuracy']} />
              <Bar dataKey="value" radius={[2, 2, 0, 0]} name="Accuracy %">
                {prahariData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </RBarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-emerald-500" />
              DBT Payment Success % (A–Z)
            </h4>
            <span className="text-[10px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-lg">Target: 99.5%</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <RBarChart data={dbtData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 8, fill: '#94a3b8' }} interval={0} angle={-60} textAnchor="end" height={80} />
              <YAxis tick={{ fontSize: 8, fill: '#94a3b8' }} domain={[95, 100]} />
              <Tooltip contentStyle={{ fontSize: 10 }} formatter={(v: any) => [`${v}%`, 'Success Rate']} />
              <Bar dataKey="value" radius={[2, 2, 0, 0]} name="Success %">
                {dbtData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Bar>
            </RBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* District Heatmap + Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* District Selector & Filter List */}
        <div className="bg-white border border-slate-200 rounded-3xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-purple-600" />
              District Heatmap
            </h4>
            <span className="text-[10px] text-slate-500 font-mono font-semibold">{filteredDistricts.length} / 30 A–Z</span>
          </div>

          {/* Heatmap metric toggle */}
          <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
            {([['underweight', 'Underweight'], ['golden', 'Golden Rec.'], ['payment', 'DBT Success']] as const).map(([k, l]) => (
              <button key={k} onClick={() => setHeatMetric(k)}
                className={`flex-1 text-[10px] font-bold py-1.5 rounded-lg transition-all cursor-pointer ${
                  heatMetric === k ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}>{l}</button>
            ))}
          </div>

          {/* Search & Zone Filter */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input type="text" placeholder="Search district..." value={searchDistrict}
                onChange={e => setSearchDistrict(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-purple-400 font-medium" />
            </div>
            <div className="flex gap-1 flex-wrap">
              {['All', 'Coastal', 'Southern / Tribal', 'Western'].map(z => (
                <button key={z} onClick={() => setZoneFilter(z)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                    zoneFilter === z ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}>{z === 'Southern / Tribal' ? 'Tribal' : z}</button>
              ))}
            </div>
          </div>

          {/* Heatmap grid A-Z */}
          <div className="grid grid-cols-2 gap-1.5 max-h-[420px] overflow-y-auto pr-0.5">
            {filteredDistricts.map(d => {
              const { bg, text } = heatColor(d);
              const isSelected = selectedDistrict.code === d.code;
              return (
                <button key={d.code} onClick={() => { setSelectedDistrict(d); addToast(`${d.name} selected`, 'info'); }}
                  className={`${bg} ${text} rounded-xl p-2.5 text-left transition-all cursor-pointer border-2 ${
                    isSelected ? 'border-white ring-2 ring-purple-400 scale-[1.02]' : 'border-transparent'
                  }`}>
                  <p className="text-[11px] font-extrabold leading-tight">{d.name}</p>
                  <p className="text-[13px] font-black font-mono mt-0.5">{heatValue(d)}</p>
                  <p className="text-[9px] opacity-80 mt-0.5">{d.zone.split(' ')[0]}</p>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-100">
            {heatMetric === 'underweight' && [
              { c: '#e11d48', l: '≥40% Critical' }, { c: '#fb7185', l: '35-40%' },
              { c: '#fbbf24', l: '30-35%' }, { c: '#10b981', l: '<30% Good' }
            ].map(x => (
              <span key={x.l} className="flex items-center gap-1 text-[9px] font-bold text-slate-500">
                <span className="w-2 h-2 rounded-sm" style={{ background: x.c }} />{x.l}
              </span>
            ))}
            {heatMetric === 'golden' && [
              { c: '#059669', l: '≥97% Excellent' }, { c: '#34d399', l: '93-97%' },
              { c: '#fbbf24', l: '90-93%' }, { c: '#f43f5e', l: '<90% Low' }
            ].map(x => (
              <span key={x.l} className="flex items-center gap-1 text-[9px] font-bold text-slate-500">
                <span className="w-2 h-2 rounded-sm" style={{ background: x.c }} />{x.l}
              </span>
            ))}
            {heatMetric === 'payment' && [
              { c: '#059669', l: '≥99% Excellent' }, { c: '#34d399', l: '98-99%' },
              { c: '#fbbf24', l: '97-98%' }, { c: '#f43f5e', l: '<97% Low' }
            ].map(x => (
              <span key={x.l} className="flex items-center gap-1 text-[9px] font-bold text-slate-500">
                <span className="w-2 h-2 rounded-sm" style={{ background: x.c }} />{x.l}
              </span>
            ))}
          </div>
        </div>

        {/* Selected District Deep Dive */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <MapPin className="w-5 h-5 text-purple-600" />
                <h4 className="text-lg font-bold text-slate-900">{selectedDistrict.name}</h4>
                <span className="bg-purple-100 text-purple-800 border border-purple-300 text-xs font-bold px-2.5 py-0.5 rounded-full">{selectedDistrict.zone}</span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">Population: <strong className="text-slate-800">{selectedDistrict.totalPopulation.toLocaleString()}</strong></p>
            </div>
          </div>

          {/* Big number KPIs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Subhadra Beneficiaries', value: selectedDistrict.subhadraBeneficiaries.toLocaleString(), sub: `${selectedDistrict.paymentSuccessRate}% DBT Success`, color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200' },
              { label: 'Operational AWCs', value: `${selectedDistrict.operationalAWCs.toLocaleString()}`, sub: `of ${selectedDistrict.sanctionedAWCs} sanctioned`, color: 'text-slate-900', bg: 'bg-slate-50 border-slate-200' },
              { label: 'Annual Outlay', value: `₹${selectedDistrict.annualOutlayCr} Cr`, sub: 'All 9 scheme lines', color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
              { label: 'PRAHARI Accuracy', value: `${selectedDistrict.prahariAccuracyPercent}%`, sub: 'AI sentinel validated', color: 'text-emerald-700', bg: 'bg-emerald-50 border-emerald-200' },
            ].map(({ label, value, sub, color, bg }) => (
              <div key={label} className={`border rounded-2xl p-4 ${bg}`}>
                <p className="text-[10px] text-slate-500 font-semibold uppercase leading-tight">{label}</p>
                <div className={`text-xl font-black font-mono mt-1 ${color}`}>{value}</div>
                <p className="text-[10px] text-slate-500 font-medium mt-0.5">{sub}</p>
              </div>
            ))}
          </div>

          {/* Nutrition numbers */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <h5 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3">Nutrition Indicators (NFHS-5)</h5>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Underweight', value: `${selectedDistrict.underweightNFHS5}%`, color: selectedDistrict.underweightNFHS5 >= 40 ? 'text-rose-700' : selectedDistrict.underweightNFHS5 >= 35 ? 'text-orange-600' : 'text-amber-600', bar: selectedDistrict.underweightNFHS5, barColor: '#e11d48' },
                { label: 'Stunted', value: `${selectedDistrict.stuntedNFHS5}%`, color: selectedDistrict.stuntedNFHS5 >= 40 ? 'text-rose-700' : 'text-amber-600', bar: selectedDistrict.stuntedNFHS5, barColor: '#f97316' },
                { label: 'Wasted', value: `${selectedDistrict.wastedNFHS5}%`, color: selectedDistrict.wastedNFHS5 >= 22 ? 'text-rose-700' : 'text-amber-600', bar: selectedDistrict.wastedNFHS5, barColor: '#fbbf24' },
              ].map(({ label, value, color, bar, barColor }) => (
                <div key={label} className="bg-white border border-slate-200 rounded-xl p-3">
                  <p className="text-[10px] text-slate-500 font-semibold">{label}</p>
                  <p className={`text-2xl font-black font-mono ${color}`}>{value}</p>
                  <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(bar / 50) * 100}%`, background: barColor }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Golden Record + AWC infra */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
              <h5 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3">Golden Record Coverage</h5>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-black font-mono text-emerald-700">{selectedDistrict.goldenRecordCoveragePercent}%</div>
                <div className="flex-1">
                  <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${selectedDistrict.goldenRecordCoveragePercent}%` }} />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">Target: 99% by M36</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
              <h5 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-3">Samrudhha AWC Infra</h5>
              <div className="grid grid-cols-2 gap-2">
                {[['Piped Water', '94.2%'], ['Electricity', '91.8%'], ['Child Toilets', '89.4%'], ['Digital Scales', '97.6%']].map(([l, v]) => (
                  <div key={l} className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
                    <span className="text-[10px] text-slate-600 font-medium">{l}</span>
                    <span className="text-[11px] font-black text-emerald-700 font-mono">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RAKHYA alert */}
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5 text-rose-900">
              <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0" />
              <span><strong>RAKHYA:</strong> <span className="text-2xl font-black font-mono text-rose-700">{selectedDistrict.activeProtectionCases}</span> active child protection cases under CMPO monitoring.</span>
            </div>
            <span className="text-[10px] font-mono font-bold text-rose-800 bg-rose-100 px-2.5 py-1 rounded-md border border-rose-300 shrink-0">PCM Act §16</span>
          </div>
        </div>

      </div>
    </div>
  );
};
