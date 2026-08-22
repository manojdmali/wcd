import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Activity,
  AlertTriangle,
  BrainCircuit,
  CheckCircle2,
  UserCheck,
  Sparkles,
  Info
} from 'lucide-react';
import { MOCK_RISK_ALERTS } from '../../data/mockData';
import { RiskAlert } from '../../types';
import { OdishaLogo } from '../common/OdishaLogo';

export const PrahariModule: React.FC = () => {
  const { language, addToast } = useApp();
  const [alerts, setAlerts] = useState<RiskAlert[]>(MOCK_RISK_ALERTS);
  const [selectedAlert, setSelectedAlert] = useState<RiskAlert>(MOCK_RISK_ALERTS[0]);

  const handleAssignIntervention = () => {
    addToast(
      `Supportive intervention assigned to Sector Supervisor for child ${selectedAlert.childName}. Visit scheduled within 48 hours.`,
      'success'
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-amber-600 rounded-full p-0.5"><Activity className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  PRAHARI (ପ୍ରହରୀ) — Predictive Nutrition Sentinel
                </h2>
                <span className="bg-amber-100 text-amber-800 border border-amber-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  Phase 3 AI Sentinel
                </span>
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  92.4% Pilot Accuracy
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or'
                  ? 'ପୂର୍ବାନୁମାନ ଭିତ୍ତିକ ପୋଷଣ ସୁରକ୍ଷା — ଶିଶୁ କୁପୋଷଣରେ ପଡ଼ିବାର ୩ ରୁ ୪ ସପ୍ତାହ ପୂର୍ବରୁ ସତର୍କ ସୂଚନା।'
                  : 'Early Warning Engine: Predicts growth faltering 3–4 weeks before clinical MAM/SAM onset. Non-punitive decision support for Sector Supervisors.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Active Faltering Alerts</span>
              <strong className="text-rose-700 font-mono text-base font-black">{alerts.length} High Priority</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Main Alert List & Explainable AI Decomposition */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alerts Queue */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
              <span>Prioritized Sentinel Alerts</span>
            </h4>
            <span className="text-xs font-mono font-semibold text-slate-500">By Risk Score</span>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Ranked by longitudinal growth deceleration rate, maternal anemia indicators, and missed THR distributions.
          </p>

          <div className="space-y-3">
            {alerts.map((al) => {
              const isSelected = selectedAlert.id === al.id;
              const isHigh = al.riskTier === 'HIGH' || al.riskTier === 'CRITICAL';
              return (
                <div
                  key={al.id}
                  onClick={() => setSelectedAlert(al)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-amber-50/70 border-amber-500 shadow-md ring-2 ring-amber-400/20'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-slate-900 text-xs">{al.childName}</span>
                      <span className="text-[11px] text-slate-500 font-mono font-semibold ml-2">({al.ageMonths}m)</span>
                    </div>
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                        isHigh ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      {al.riskTier} RISK ({al.predictionConfidence}%)
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 mt-1 font-medium">
                    {al.district} • {al.awcName}
                  </p>

                  <div className="mt-2.5 text-[11px] text-slate-500 flex items-center justify-between">
                    <span>Current: <strong className="text-slate-900">{al.historicalZScores[al.historicalZScores.length - 1]?.weight || 9.8} kg</strong></span>
                    <span>Window: <strong className="text-rose-700 font-bold">{al.projectedFalteringDays} Days</strong></span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deep Dive & Explainable AI Trajectory */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-amber-600" />
                <h4 className="text-lg font-bold text-slate-900">
                  Trajectory & Risk Factor Breakdown: {selectedAlert.childName}
                </h4>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Golden Record ID: <span className="font-mono font-bold text-slate-700">{selectedAlert.childId}</span> • Assigned: <strong className="text-slate-900">{selectedAlert.assignedWorker}</strong>
              </p>
            </div>

            <button
              onClick={handleAssignIntervention}
              className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md cursor-pointer transition-all"
            >
              <UserCheck className="w-4 h-4" />
              <span>Assign Supportive Home Visit</span>
            </button>
          </div>

          {/* Growth Trajectory Visual Simulation Card */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Longitudinal Growth Trajectory (WHO -2 SD Boundary)
              </span>
              <span className="text-[11px] font-mono text-orange-700 font-bold">Early Intervention Window: ~{selectedAlert.projectedFalteringDays} Days</span>
            </div>

            <div className="grid grid-cols-3 gap-3.5 text-xs">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-center shadow-2xs">
                <span className="text-slate-500 block text-[10px] font-semibold">Historical (T-2)</span>
                <strong className="text-slate-900 font-mono text-sm font-black">
                  {selectedAlert.historicalZScores[0]?.weight || 10.2} kg
                </strong>
                <span className="text-[10px] text-slate-500 block mt-0.5 font-medium">
                  Z: {selectedAlert.historicalZScores[0]?.zScore || -1.2} SD
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-center shadow-2xs">
                <span className="text-slate-500 block text-[10px] font-semibold">Current Weight</span>
                <strong className="text-orange-700 font-mono text-sm font-black">
                  {selectedAlert.historicalZScores[selectedAlert.historicalZScores.length - 1]?.weight || 9.8} kg
                </strong>
                <span className="text-[10px] text-orange-700 block mt-0.5 font-bold">Velocity slowdown</span>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-center shadow-2xs">
                <span className="text-slate-500 block text-[10px] font-semibold">PRAHARI Forecast</span>
                <strong className="text-rose-700 font-mono text-sm font-black">9.4 kg (M+1)</strong>
                <span className="text-[10px] text-rose-700 block mt-0.5 font-bold">Faltering into SAM</span>
              </div>
            </div>
          </div>

          {/* Explainable AI: Contributing Causal Factors */}
          <div className="space-y-2.5">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Explainable AI Decomposition (Why is this child at risk?)</span>
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {selectedAlert.reasons.map((f: string, idx: number) => (
                <div key={idx} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-2.5 shadow-2xs">
                  <div className="w-2 h-2 rounded-full bg-orange-600 shrink-0 mt-1.5" />
                  <span className="text-slate-800 font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Non-Punitive Clinical & Nutrition Protocol */}
          <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-800 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Recommended Action Plan (Mukhyamantri Sampoorna Pushti Protocol):</span>
            </div>
            <p className="text-slate-800 leading-relaxed font-medium">
              {selectedAlert.recommendedAction}
            </p>
          </div>

          {/* Non-Punitive Policy Note */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <span>
              <strong>Non-Punitive Design Principle:</strong> PRAHARI predictions are generated solely to direct supportive departmental resources and supervision, never to penalize frontline Anganwadi workers.
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
