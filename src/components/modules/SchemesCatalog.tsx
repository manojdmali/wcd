import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, ExternalLink, Sparkles, CheckCircle2, Search, ArrowRight, ShieldCheck } from 'lucide-react';
import { OdishaLogo } from '../common/OdishaLogo';
import { ODISHA_SCHEMES } from '../../data/mockData';

export const SchemesCatalog: React.FC = () => {
  const { language, setIsAssistantOpen, addToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredSchemes = ODISHA_SCHEMES.filter(s => {
    const matchesCategory = selectedCategory === 'all' || s.category === selectedCategory;
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nameOdia.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-orange-600 rounded-full p-0.5"><BookOpen className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                9 Women, Child & Nutrition Schemes Catalog
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                Authoritative reference of entitlements, eligibility criteria, and departmental SOPs in Odisha.
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAssistantOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md transition-all text-xs cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask SUCHeTa AI (Voice/Chat)</span>
          </button>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-slate-200 p-4 rounded-2xl shadow-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto scrollbar-none">
          {['all', 'women', 'nutrition', 'child'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-80">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search scheme by name, benefit..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 text-slate-900 rounded-xl pl-9 pr-3.5 py-2 text-xs focus:outline-none focus:border-orange-500 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map(sch => (
          <div
            key={sch.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-md transition-all shadow-xs"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-800 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200">
                  {sch.category.toUpperCase()}
                </span>
                <span className="text-[10px] font-mono font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                  {sch.authoritativeSystem}
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 mt-3">{sch.name}</h3>
              <p className="text-xs text-orange-700 font-bold mt-0.5">{sch.nameOdia}</p>

              <p className="text-xs text-slate-600 mt-2.5 leading-relaxed font-medium">
                {sch.description}
              </p>

              <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs space-y-1">
                <strong className="text-orange-800 block font-bold">Financial / Nutrition Entitlement:</strong>
                <span className="text-slate-800 font-semibold">{sch.benefitDetails}</span>
              </div>

              <div className="mt-3.5 space-y-1.5 text-xs">
                <span className="text-slate-500 block font-semibold text-[11px] uppercase">Primary Eligibility:</span>
                <ul className="space-y-1.5 text-slate-700">
                  {sch.eligibilitySummary.map((el, idx) => (
                    <li key={idx} className="flex items-start gap-2 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px] font-medium">Govt of Odisha</span>
              <a
                href={sch.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="text-orange-700 hover:text-orange-800 font-bold flex items-center gap-1 hover:underline"
              >
                <span>Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
