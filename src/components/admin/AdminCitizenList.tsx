import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { SYNTHETIC_CITIZENS } from '../../data/mockData';
import { Person } from '../../types';
import {
  Search, Filter, Users, MapPin, ChevronRight,
  X, LayoutGrid, List, Eye,
} from 'lucide-react';

// ─── Extended synthetic citizen roster ──────────────────────────────────────
// We pad SYNTHETIC_CITIZENS with several more synthetic records for a richer list
const EXTENDED_CITIZENS: Person[] = [
  ...SYNTHETIC_CITIZENS,
  {
    id: 'NIR-OD-2026-90820',
    displayName: 'Smt. Manasi Murmu',
    displayNameOdia: 'ଶ୍ରୀମତୀ ମାନସୀ ମୁର୍ମୁ',
    gender: 'Female',
    dateOfBirth: '1999-03-12',
    ageYears: 27,
    lifeCycleStage: 'pregnancy',
    verificationLevel: 'verified',
    householdId: 'HH-OD-MAY-40210',
    district: 'Mayurbhanj', block: 'Kaptipada', gp: 'Nuagaon', village: 'Majhi Sahi',
    awcId: 'AWC-MAY-KPT-02', awcName: 'Kaptipada Sector Anganwadi-II',
    identifiers: [
      { type: 'Aadhaar', maskedValue: 'XXXX XXXX 4401', verified: true },
      { type: 'MCP_Card', maskedValue: 'MCP-OD-2026-1102', verified: true },
    ],
    sourceReferences: [{ system: 'Poshan Tracker', recordId: 'PT-BEN-884210', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' }],
    schemesEnrolled: ['mamata', 'pmmvy', 'snp'],
    maternalStatus: { isPregnant: true, gestationalWeeks: 28, lactating: false, ancVisitsCompleted: 3 },
  },
  {
    id: 'NIR-OD-2026-90821',
    displayName: 'Smt. Saraswati Nayak',
    displayNameOdia: 'ଶ୍ରୀମତୀ ସରସ୍ୱତୀ ନାୟକ',
    gender: 'Female',
    dateOfBirth: '1990-07-19',
    ageYears: 36,
    lifeCycleStage: 'adult_woman',
    verificationLevel: 'partial',
    householdId: 'HH-OD-GNJ-91202',
    district: 'Ganjam', block: 'Khallikote', gp: 'Khallikote', village: 'Bhadra Nagar',
    awcId: 'AWC-GNJ-KHK-01', awcName: 'Khallikote Main AWC',
    identifiers: [
      { type: 'Aadhaar', maskedValue: 'XXXX XXXX 8912', verified: false },
      { type: 'BankAcc', maskedValue: 'OGB XXXXXXXX1192', verified: true },
    ],
    sourceReferences: [{ system: 'Subhadra Portal', recordId: 'SUB-2026-GNJ-81290', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' }],
    schemesEnrolled: ['subhadra'],
  },
  {
    id: 'NIR-OD-2026-90830',
    displayName: 'Kumari Geeta Pangi',
    displayNameOdia: 'କୁମାରୀ ଗୀତା ପଙ୍ଗି',
    gender: 'Female',
    dateOfBirth: '2012-05-08',
    ageYears: 14,
    lifeCycleStage: 'adolescence',
    verificationLevel: 'verified',
    householdId: 'HH-OD-KOR-50120',
    district: 'Koraput', block: 'Pottangi', gp: 'Pottangi', village: 'Badapadar',
    awcId: 'AWC-KOR-PTG-03', awcName: 'Pottangi Block AWC-3',
    identifiers: [{ type: 'Aadhaar', maskedValue: 'XXXX XXXX 9012', verified: true }],
    sourceReferences: [{ system: 'Poshan Tracker', recordId: 'PT-ADO-50120', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' }],
    schemesEnrolled: ['sampoorna-pushti', 'pm-poshan'],
  },
  {
    id: 'NIR-OD-2026-90840',
    displayName: 'Smt. Subhalaxmi Biswal',
    displayNameOdia: 'ଶ୍ରୀମତୀ ଶୁଭଲକ୍ଷ୍ମୀ ବିଶ୍ୱାଳ',
    gender: 'Female',
    dateOfBirth: '1988-11-22',
    ageYears: 37,
    lifeCycleStage: 'adult_woman',
    verificationLevel: 'verified',
    householdId: 'HH-OD-CTC-20834',
    district: 'Cuttack', block: 'Salepur', gp: 'Salepur', village: 'Narasinghpur',
    awcId: 'AWC-CTC-SLP-04', awcName: 'Salepur Anganwadi-4',
    identifiers: [
      { type: 'Aadhaar', maskedValue: 'XXXX XXXX 5522', verified: true },
      { type: 'BankAcc', maskedValue: 'SBI XXXXXXXX2240', verified: true },
      { type: 'SHG_ID', maskedValue: 'SHG-MS-SLP-0911', verified: true },
    ],
    sourceReferences: [{ system: 'Subhadra Portal', recordId: 'SUB-2026-CTC-20834', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' }],
    schemesEnrolled: ['subhadra', 'odisha-nutrition-mission'],
    shgMembership: { shgName: 'Maa Durga SHG', shgCode: 'SHG-MS-SLP-0911', role: 'Member', bankLinked: true },
  },
  {
    id: 'NIR-OD-2026-90850',
    displayName: 'Priya Hansda (Infant)',
    gender: 'Female',
    dateOfBirth: '2025-06-14',
    ageYears: 1,
    lifeCycleStage: 'first_1000_days',
    verificationLevel: 'verified',
    householdId: 'HH-OD-MAY-40211',
    district: 'Mayurbhanj', block: 'Kaptipada', gp: 'Pedagadi', village: 'Nuagaon',
    awcId: 'AWC-MAY-KPT-01', awcName: 'Pedagadi Anganwadi-I',
    identifiers: [{ type: 'MCP_Card', maskedValue: 'MCP-OD-2025-0901', verified: true }],
    sourceReferences: [{ system: 'Poshan Tracker', recordId: 'PT-CH-99215', retrievedAt: '2026-08-20 09:30', freshness: '30 mins ago', status: 'authoritative' }],
    schemesEnrolled: ['snp', 'icds-support'],
    nutritionStatus: { heightCm: 72.4, weightKg: 7.7, muacMm: 116, zScoreWeightForAge: -2.8, category: 'SAM', lastMeasured: '2026-08-18' },
  },
];

// ─── Life-cycle stage label + colour helpers ─────────────────────────────────
const STAGE_LABEL: Record<string, string> = {
  pregnancy: 'Pregnant',
  first_1000_days: 'Infant (0–2y)',
  preschool: 'Pre-school (2–5y)',
  school_years: 'School Age',
  adolescence: 'Adolescent Girl',
  adult_woman: 'Adult Woman',
};

const STAGE_COLOR: Record<string, string> = {
  pregnancy: 'bg-rose-100 text-rose-700 border-rose-200',
  first_1000_days: 'bg-amber-100 text-amber-700 border-amber-200',
  preschool: 'bg-orange-100 text-orange-700 border-orange-200',
  school_years: 'bg-sky-100 text-sky-700 border-sky-200',
  adolescence: 'bg-violet-100 text-violet-700 border-violet-200',
  adult_woman: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

const VERIF_COLOR: Record<string, string> = {
  verified: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  partial: 'text-amber-600 bg-amber-50 border-amber-200',
  unverified: 'text-rose-600 bg-rose-50 border-rose-200',
};

interface Props {
  onSelectCitizen: (id: string) => void;
}

// Exported map for detail page lookups
export const EXTENDED_CITIZENS_MAP: Record<string, Person> = Object.fromEntries(
  EXTENDED_CITIZENS.map(c => [c.id, c])
);

export const AdminCitizenList: React.FC<Props> = ({ onSelectCitizen }) => {
  const { role } = useApp();

  const [search, setSearch] = useState('');
  const [filterStage, setFilterStage] = useState<string>('all');
  const [filterDistrict, setFilterDistrict] = useState<string>('all');
  const [filterVerif, setFilterVerif] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('list');

  const districts = useMemo(() => [...new Set(EXTENDED_CITIZENS.map(c => c.district))].sort(), []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return EXTENDED_CITIZENS.filter(c => {
      const matchQ = !q || c.displayName.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.district.toLowerCase().includes(q) || c.block.toLowerCase().includes(q) || c.village.toLowerCase().includes(q);
      const matchStage = filterStage === 'all' || c.lifeCycleStage === filterStage;
      const matchDist = filterDistrict === 'all' || c.district === filterDistrict;
      const matchVerif = filterVerif === 'all' || c.verificationLevel === filterVerif;
      return matchQ && matchStage && matchDist && matchVerif;
    });
  }, [search, filterStage, filterDistrict, filterVerif]);

  const anyFilter = filterStage !== 'all' || filterDistrict !== 'all' || filterVerif !== 'all';

  return (
    <div className="space-y-5">

      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black text-slate-900">Citizen Registry</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            NIRDHARA Golden Records
          </p>
        </div>
        <span className="flex items-center gap-1.5 text-[11px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700 px-2.5 py-1.5 rounded-xl w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Live Registry
        </span>
      </div>

      {/* Search + filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
        {/* Search bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, ID, district, block, village…"
            className="w-full pl-9 pr-9 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 outline-none transition-all"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter row */}
        <div className="flex flex-wrap gap-2 items-center">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />

          <select value={filterStage} onChange={e => setFilterStage(e.target.value)}
            className="text-xs border border-slate-200 bg-white rounded-xl px-2.5 py-1.5 font-semibold text-slate-700 outline-none cursor-pointer">
            <option value="all">All Life Stages</option>
            {Object.entries(STAGE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>

          <select value={filterDistrict} onChange={e => setFilterDistrict(e.target.value)}
            className="text-xs border border-slate-200 bg-white rounded-xl px-2.5 py-1.5 font-semibold text-slate-700 outline-none cursor-pointer">
            <option value="all">All Districts</option>
            {districts.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          <select value={filterVerif} onChange={e => setFilterVerif(e.target.value)}
            className="text-xs border border-slate-200 bg-white rounded-xl px-2.5 py-1.5 font-semibold text-slate-700 outline-none cursor-pointer">
            <option value="all">All Verification</option>
            <option value="verified">Verified</option>
            <option value="partial">Partial</option>
            <option value="unverified">Unverified</option>
          </select>

          {anyFilter && (
            <button onClick={() => { setFilterStage('all'); setFilterDistrict('all'); setFilterVerif('all'); }}
              className="text-xs text-rose-600 font-bold flex items-center gap-1 hover:underline cursor-pointer ml-auto">
              <X className="w-3 h-3" /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* View toggle */}
      <div className="flex items-center justify-end gap-2">
        <span className="text-xs text-slate-400 font-medium">{filtered.length} records</span>
        <div className="flex items-center bg-white border border-slate-200 rounded-xl p-0.5 shadow-xs">
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'list' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>List</span>
          </button>
          <button
            onClick={() => setViewMode('card')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              viewMode === 'card' ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Cards</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p className="text-sm font-semibold">No citizens match your search</p>
        </div>
      ) : viewMode === 'list' ? (

        /* ── LIST VIEW ── */
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
          {/* Table header */}
          <div className="hidden sm:grid grid-cols-[2fr_1fr_1.2fr_1fr_1fr_auto] gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            <span>Beneficiary</span>
            <span>Life Stage</span>
            <span>Location</span>
            <span>Schemes</span>
            <span>Verification</span>
            <span></span>
          </div>

          <div className="divide-y divide-slate-100">
            {filtered.map(c => {
              const stageColor = STAGE_COLOR[c.lifeCycleStage] ?? 'bg-slate-100 text-slate-600 border-slate-200';
              const verifColor = VERIF_COLOR[c.verificationLevel] ?? '';
              const nutritionFlag = c.nutritionStatus?.category === 'SAM' || c.nutritionStatus?.category === 'MAM';

              return (
                <div
                  key={c.id}
                  className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1.2fr_1fr_1fr_auto] gap-2 sm:gap-3 items-center px-4 py-3 hover:bg-orange-50/40 transition-colors"
                >
                  {/* Name + ID */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-sm shrink-0">
                      {c.displayName.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold text-slate-900 truncate">{c.displayName}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{c.id}</p>
                    </div>
                  </div>

                  {/* Life stage */}
                  <div className="flex flex-wrap gap-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stageColor}`}>
                      {STAGE_LABEL[c.lifeCycleStage]}
                    </span>
                    {c.maternalStatus?.isPregnant && (
                      <span className="text-[10px] font-bold bg-rose-50 border border-rose-200 text-rose-700 px-1.5 py-0.5 rounded-full">
                        {c.maternalStatus.gestationalWeeks}w
                      </span>
                    )}
                    {nutritionFlag && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${
                        c.nutritionStatus!.category === 'SAM' ? 'bg-rose-100 border-rose-200 text-rose-700' : 'bg-amber-100 border-amber-200 text-amber-700'
                      }`}>{c.nutritionStatus!.category}</span>
                    )}
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-xs text-slate-500 min-w-0">
                    <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
                    <span className="truncate">{c.district}, {c.block}</span>
                  </div>

                  {/* Schemes count */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded-lg">
                      {c.schemesEnrolled.length} scheme{c.schemesEnrolled.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  {/* Verification */}
                  <div>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${verifColor}`}>
                      {c.verificationLevel === 'verified' ? '✓ Verified' : c.verificationLevel === 'partial' ? '⚡ Partial' : '✗ Unverified'}
                    </span>
                  </div>

                  {/* View button */}
                  <button
                    onClick={() => onSelectCitizen(c.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      ) : (

        /* ── CARD VIEW ── */
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(c => {
            const stageColor = STAGE_COLOR[c.lifeCycleStage] ?? 'bg-slate-100 text-slate-600 border-slate-200';
            const verifColor = VERIF_COLOR[c.verificationLevel] ?? '';
            const nutritionFlag = c.nutritionStatus?.category === 'SAM' || c.nutritionStatus?.category === 'MAM';

            return (
              <div
                key={c.id}
                className="group text-left bg-white border border-slate-200 rounded-2xl p-4 shadow-xs hover:shadow-md hover:border-orange-300 transition-all"
              >
                {/* Top row */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-base shrink-0 shadow-sm">
                    {c.displayName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1.5">
                      <h3 className="text-sm font-extrabold text-slate-900 leading-tight truncate pr-1">{c.displayName}</h3>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md border shrink-0 ${verifColor}`}>
                        {c.verificationLevel === 'verified' ? '✓' : c.verificationLevel === 'partial' ? '⚡' : '✗'}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{c.id}</p>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-400">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{c.village}, {c.district}</span>
                    </div>
                  </div>
                </div>

                {/* Stage + flags */}
                <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${stageColor}`}>
                    {STAGE_LABEL[c.lifeCycleStage]}
                  </span>
                  <span className="text-[10px] text-slate-400">{c.ageYears}y</span>
                  {c.maternalStatus?.isPregnant && (
                    <span className="text-[10px] font-bold bg-rose-50 border border-rose-200 text-rose-700 px-1.5 py-0.5 rounded-full">
                      {c.maternalStatus.gestationalWeeks}w
                    </span>
                  )}
                  {nutritionFlag && (
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full border ${
                      c.nutritionStatus!.category === 'SAM' ? 'bg-rose-100 border-rose-200 text-rose-700' : 'bg-amber-100 border-amber-200 text-amber-700'
                    }`}>{c.nutritionStatus!.category}</span>
                  )}
                </div>

                {/* Scheme pills */}
                <div className="flex items-center gap-1 flex-wrap mb-3">
                  {c.schemesEnrolled.slice(0, 2).map(s => (
                    <span key={s} className="text-[9px] font-bold bg-slate-100 border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded-md">
                      {s.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()).substring(0, 10)}
                    </span>
                  ))}
                  {c.schemesEnrolled.length > 2 && (
                    <span className="text-[9px] font-bold bg-orange-100 border border-orange-200 text-orange-700 px-1.5 py-0.5 rounded-md">
                      +{c.schemesEnrolled.length - 2}
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
                  <span className="text-[10px] text-slate-400 truncate pr-2">{c.block}, {c.district}</span>
                  <button
                    onClick={() => onSelectCitizen(c.id)}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-orange-600 hover:bg-orange-500 text-white text-[10px] font-bold rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    <Eye className="w-3 h-3" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
