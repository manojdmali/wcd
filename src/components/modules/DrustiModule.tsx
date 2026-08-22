import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Eye,
  MapPin,
  TrendingDown,
  TrendingUp,
  Building2,
  Filter,
  Layers,
  Award,
  AlertOctagon,
  CheckCircle2,
  Search,
  Compass
} from 'lucide-react';
import { ODISHA_DISTRICTS } from '../../data/mockData';
import { OdishaLogo } from '../common/OdishaLogo';

export const DrustiModule: React.FC = () => {
  const { language, addToast } = useApp();
  const [selectedDistrict, setSelectedDistrict] = useState(ODISHA_DISTRICTS[0]);
  const [zoneFilter, setZoneFilter] = useState<string>('All');
  const [searchDistrict, setSearchDistrict] = useState('');

  const filteredDistricts = ODISHA_DISTRICTS.filter(d => {
    const matchesZone = zoneFilter === 'All' || d.zone === zoneFilter;
    const matchesSearch = d.name.toLowerCase().includes(searchDistrict.toLowerCase());
    return matchesZone && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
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
                <span className="bg-purple-100 text-purple-800 border border-purple-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  Executive Command View
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or'
                  ? '୩୦ଟି ଜିଲ୍ଲା ଏବଂ ୭୧,୦୦୦ ଅଙ୍ଗନୱାଡି କେନ୍ଦ୍ରର ଫଳାଫଳ ଭିତ୍ତିକ ସମୀକ୍ଷା।'
                  : 'Outcome-based monitoring across 30 Districts, 338 ICDS Projects, and ~71,000 Anganwadi Centres.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Total State Outlay</span>
              <strong className="text-orange-700 font-mono text-base font-black">₹18,957 Cr</strong>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Sanctioned AWCs</span>
              <strong className="text-slate-900 font-mono text-base font-black">~71,000 AWCs</strong>
            </div>
          </div>
        </div>
      </div>

      {/* State-Level NFHS-5 Benchmark Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold uppercase">Underweight Children (NFHS-5)</span>
            <TrendingDown className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">34.4%</div>
          <p className="text-xs text-emerald-700 mt-1 font-bold">
            Target M36: &le; 24.0% with PRAHARI
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold uppercase">Stunted Children (NFHS-5)</span>
            <TrendingDown className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">34.1%</div>
          <p className="text-xs text-amber-700 mt-1 font-bold">
            Critical in First 1,000 Days
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold uppercase">Wasted Children (NFHS-5)</span>
            <TrendingDown className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 font-mono mt-2">20.4%</div>
          <p className="text-xs text-emerald-700 mt-1 font-bold">
            Targeted via Sampoorna Pushti
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 font-semibold uppercase">Golden Record Resolution</span>
            <Award className="w-4 h-4 text-orange-600" />
          </div>
          <div className="text-2xl font-black text-emerald-700 font-mono mt-2">94.8%</div>
          <p className="text-xs text-slate-500 mt-1 font-bold">
            Target M24: 95% • M36: 99%
          </p>
        </div>
      </div>

      {/* Main District Explorer & Geospatial View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* District Selector & Filter List */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-purple-600" />
              <span>30 Districts Directory</span>
            </h4>
            <span className="text-xs text-slate-500 font-mono font-semibold">{filteredDistricts.length} Listed</span>
          </div>

          {/* Search & Zone Filter */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                placeholder="Search district..."
                value={searchDistrict}
                onChange={(e) => setSearchDistrict(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 font-medium"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
              {['All', 'Southern / Tribal', 'Coastal', 'Western'].map((z) => (
                <button
                  key={z}
                  onClick={() => setZoneFilter(z)}
                  className={`px-3 py-1 rounded-xl whitespace-nowrap transition-colors cursor-pointer text-xs font-semibold ${
                    zoneFilter === z
                      ? 'bg-purple-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          {/* Districts List */}
          <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
            {filteredDistricts.map((d) => {
              const isSelected = selectedDistrict.code === d.code;
              return (
                <div
                  key={d.code}
                  onClick={() => {
                    setSelectedDistrict(d);
                    addToast(`Selected district: ${d.name}`, 'info');
                  }}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-purple-50 border-purple-500 shadow-md ring-2 ring-purple-400/20'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-xs">{d.name}</span>
                      <span className="text-[10px] text-slate-600 font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                        {d.zone}
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold text-orange-700">
                      {d.goldenRecordCoveragePercent}% Resolved
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                    <span>AWCs: <strong className="text-slate-900">{d.operationalAWCs}</strong></span>
                    <span>Underweight: <strong className="text-rose-700 font-bold">{d.underweightNFHS5}%</strong></span>
                    <span>PRAHARI: <strong className="text-emerald-700 font-bold">{d.prahariAccuracyPercent}%</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected District Deep Dive */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <MapPin className="w-5 h-5 text-purple-600" />
                <h4 className="text-lg font-bold text-slate-900">{selectedDistrict.name} District Command Dossier</h4>
                <span className="bg-purple-100 text-purple-800 border border-purple-300 text-xs font-bold px-2.5 py-0.5 rounded-full">
                  Zone: {selectedDistrict.zone}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                Collectorate Decision Support Console • Population: {selectedDistrict.totalPopulation.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-xs">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase text-[10px]">Subhadra Beneficiaries</span>
              <div className="text-base font-black text-orange-700 font-mono mt-1">
                {selectedDistrict.subhadraBeneficiaries.toLocaleString()}
              </div>
              <span className="text-[11px] text-emerald-700 font-bold mt-0.5 block">~98.4% DBT Success</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase text-[10px]">Operational AWCs</span>
              <div className="text-base font-black text-slate-900 font-mono mt-1">
                {selectedDistrict.operationalAWCs} / {selectedDistrict.sanctionedAWCs}
              </div>
              <span className="text-[11px] text-slate-600 font-medium mt-0.5 block">99.4% Functional</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase text-[10px]">Annual Outlay</span>
              <div className="text-base font-black text-slate-900 font-mono mt-1">
                ₹{selectedDistrict.annualOutlayCr} Cr
              </div>
              <span className="text-[11px] text-orange-700 font-semibold mt-0.5 block">All 9 Scheme Lines</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase text-[10px]">PRAHARI Accuracy</span>
              <div className="text-base font-black text-emerald-700 font-mono mt-1">
                {selectedDistrict.prahariAccuracyPercent}%
              </div>
              <span className="text-[11px] text-slate-600 font-medium mt-0.5 block">Validated by CDPO</span>
            </div>
          </div>

          {/* Anganwadi Infrastructure Readiness (Samrudhha AWC Audit) */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3.5">
            <div className="flex items-center justify-between">
              <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-orange-600" />
                <span>Samrudhha Anganwadi Infrastructure Readiness ({selectedDistrict.name})</span>
              </h5>
              <span className="text-[11px] text-slate-500 font-mono font-semibold">AWESOME & Works Data</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-medium">Piped Water</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <strong className="text-slate-900 text-sm font-mono font-black mt-1 block">94.2%</strong>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-medium">Electricity</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <strong className="text-slate-900 text-sm font-mono font-black mt-1 block">91.8%</strong>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-medium">Child Toilets</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <strong className="text-slate-900 text-sm font-mono font-black mt-1 block">89.4%</strong>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-medium">Digital Scales</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <strong className="text-slate-900 text-sm font-mono font-black mt-1 block">97.6%</strong>
              </div>
            </div>
          </div>

          {/* Child Protection Hotspots in Selected District */}
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5 text-rose-900">
              <AlertOctagon className="w-4 h-4 text-rose-600 shrink-0" />
              <span>
                <strong>RAKHYA Early Warning:</strong> {selectedDistrict.activeProtectionCases} active child marriage / drop-out cases under statutory monitoring by CMPO.
              </span>
            </div>
            <span className="text-[10px] font-mono font-bold text-rose-800 bg-rose-100 px-2.5 py-1 rounded-md border border-rose-300 shrink-0">
              PCM Act §16 Active
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
