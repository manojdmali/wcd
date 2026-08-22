import React from 'react';
import { useApp } from '../../context/AppContext';
import { Network, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';
import { MOCK_SYSTEM_INTEGRATIONS } from '../../data/mockData';
import { SystemIntegration } from '../../types';
import { OdishaLogo } from '../common/OdishaLogo';

export const IntegrationTower: React.FC = () => {
  const { language, addToast } = useApp();

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-cyan-700 rounded-full p-0.5"><Network className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  11 Legacy Systems Integration Gateway
                </h2>
                <span className="bg-cyan-100 text-cyan-800 border border-cyan-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  Zero Silos • No Rebuilding Required
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or'
                  ? '୧୧ଟି ପୃଥକ ପୋର୍ଟାଲର ତଥ୍ୟକୁ ସଂଯୋଗ କରି ନିର୍ଦ୍ଧାରା ଗୋଲଡେନ୍ ରେକର୍ଡ ଗଠନ।'
                  : 'Real-time bidirectional data synchronizer across State, Union, and Banking platforms.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => addToast('Health check complete. All 11 connectors responding normally.', 'success')}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-2xs"
            >
              <RefreshCw className="w-4 h-4 text-cyan-700" />
              <span>Run Diagnostics</span>
            </button>
          </div>
        </div>
      </div>

      {/* Systems Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_SYSTEM_INTEGRATIONS.map((sys: SystemIntegration) => {
          const isConnected = sys.status === 'Connected';
          return (
            <div
              key={sys.id}
              className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col justify-between hover:shadow-md transition-all shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold bg-cyan-50 text-cyan-800 px-2.5 py-1 rounded-md border border-cyan-200">
                      {sys.mode}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 mt-2.5">{sys.name}</h4>
                    <span className="text-xs text-slate-500 font-medium">{sys.department}</span>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                      isConnected
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-amber-100 text-amber-800 border border-amber-300'
                    }`}
                  >
                    {isConnected ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <AlertCircle className="w-3 h-3 text-amber-600" />}
                    {sys.status.toUpperCase()}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Records Ingested</span>
                    <strong className="text-slate-900 font-mono font-bold">{sys.recordsIngestedToday.toLocaleString()}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">API Latency</span>
                    <strong className="text-emerald-700 font-mono font-bold">{sys.latencyMs} ms</strong>
                  </div>
                </div>

                <div className="mt-3.5 text-xs text-slate-700">
                  <span className="text-slate-500 block text-[10px] font-semibold uppercase">Integration Strategy:</span>
                  <span className="text-slate-700 text-xs font-medium">{sys.dataSiloRisk}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>Last Sync: {sys.lastSyncTime}</span>
                <span className="font-mono font-bold text-cyan-800">Errors: {sys.errorCount}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
