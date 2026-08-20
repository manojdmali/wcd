import React from 'react';
import { useApp } from '../../context/AppContext';
import { LayoutDashboard, Award, TrendingUp, Users, ShieldCheck, CheckCircle2, FileCheck } from 'lucide-react';

export const PublicDashboard: React.FC = () => {
  const { language } = useApp();

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 shadow-sm shrink-0">
            <LayoutDashboard className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Odisha WCD & Mission Shakti Public Transparency Portal
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              Real-time macro outcomes, digital maturity transformation, and social return on investment (SROI).
            </p>
          </div>
        </div>
      </div>

      {/* Digital Maturity Movement Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-1">Digital Maturity Index Progression</h3>
        <p className="text-xs text-slate-500 mb-5 font-medium">
          Transformation from fragmented legacy silos to an integrated predictive intelligence ecosystem.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase">Pre-SUCHETA Baseline (2024)</span>
              <span className="text-base font-black text-rose-700 font-mono">3.75 / 10</span>
            </div>
            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-rose-500 h-full rounded-full" style={{ width: '37.5%' }}></div>
            </div>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              11 disconnected portals, duplicated beneficiary records, reactive crisis response, manual paperwork.
            </p>
          </div>

          <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 uppercase">SUCHETA Unified State Architecture</span>
              <span className="text-base font-black text-emerald-700 font-mono">7.60 / 10</span>
            </div>
            <div className="w-full bg-emerald-200 h-2.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-500 to-orange-500 h-full rounded-full" style={{ width: '76%' }}></div>
            </div>
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              NIRDHARA Golden Record, SATHI field companion, PRAHARI early warning, RAKHYA privacy shield, PRAVAHA DBT ledger.
            </p>
          </div>
        </div>
      </div>

      {/* Macro Impact Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
          <span className="text-slate-500 font-semibold uppercase text-[10px]">Women & Children Covered</span>
          <div className="text-2xl font-black text-slate-900 font-mono mt-1">1.25 Crore</div>
          <span className="text-[11px] text-emerald-700 font-bold mt-1 block">Full Odisha Golden Record graph</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
          <span className="text-slate-500 font-semibold uppercase text-[10px]">Total DBT Disbursed</span>
          <div className="text-2xl font-black text-orange-700 font-mono mt-1">₹18,957 Cr</div>
          <span className="text-[11px] text-slate-600 font-medium mt-1 block">Across 9 Departmental Lines</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
          <span className="text-slate-500 font-semibold uppercase text-[10px]">De-duplication Resolution</span>
          <div className="text-2xl font-black text-emerald-700 font-mono mt-1">94.8%</div>
          <span className="text-[11px] text-emerald-700 font-bold mt-1 block">Target: 99% in Year 3</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-xs">
          <span className="text-slate-500 font-semibold uppercase text-[10px]">Net Fiscal Value Recovery</span>
          <div className="text-2xl font-black text-emerald-700 font-mono mt-1">₹126 Cr/Yr</div>
          <span className="text-[11px] text-orange-700 font-bold mt-1 block">Payback period: 6.4 months</span>
        </div>
      </div>
    </div>
  );
};
