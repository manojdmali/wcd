import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Shield,
  Lock,
  Unlock,
  AlertOctagon,
  EyeOff,
  Scale,
  AlertTriangle
} from 'lucide-react';
import { MOCK_PROTECTION_CASES } from '../../data/mockData';
import { ProtectionCase } from '../../types';
import { OdishaLogo } from '../common/OdishaLogo';

export const RakhyaModule: React.FC = () => {
  const { language, role, addToast } = useApp();
  const [cases] = useState<ProtectionCase[]>(MOCK_PROTECTION_CASES);
  const [selectedCase, setSelectedCase] = useState<ProtectionCase>(MOCK_PROTECTION_CASES[0]);
  const [isUnmaskModalOpen, setIsUnmaskModalOpen] = useState(false);
  const [unmaskReason, setUnmaskReason] = useState('');
  const [unmaskedCaseIds, setUnmaskedCaseIds] = useState<string[]>([]);

  const handleControlledUnmask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!unmaskReason.trim()) {
      addToast('Mandatory legal justification required for unmasking', 'error');
      return;
    }

    if (!unmaskedCaseIds.includes(selectedCase.id)) {
      setUnmaskedCaseIds([...unmaskedCaseIds, selectedCase.id]);
    }

    setIsUnmaskModalOpen(false);
    setUnmaskReason('');
    addToast(
      `Identity unmasked for ${selectedCase.caseRef}. Recorded in State Audit Log under DPDP Act §9.`,
      'warning'
    );
  };

  const isCurrentUnmasked = unmaskedCaseIds.includes(selectedCase?.id);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-rose-600 rounded-full p-0.5"><Shield className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  RAKHYA (ରକ୍ଷା) — Child Protection & Vulnerability Sentinel
                </h2>
                <span className="bg-rose-100 text-rose-800 border border-rose-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  Phase 3 Shield
                </span>
                <span className="bg-slate-100 text-slate-700 text-xs font-bold border border-slate-300 px-3 py-0.5 rounded-full flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-orange-600" />
                  DPDP Act §9 & JJ Act §74 Protected
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or'
                  ? 'ବାଲ୍ୟବିବାହ ପ୍ରତିରୋଧ (PCM Act) ଏବଂ ବିଦ୍ୟାଳୟ ଛାଡ଼ିଥିବା ଶିଶୁମାନଙ୍କ ସୁରକ୍ଷା ନିରୀକ୍ଷଣ।'
                  : 'Vulnerability early detection for children at risk of child marriage, school drop-out, or institutional care.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Statutory Cases</span>
              <strong className="text-rose-700 font-mono text-base font-black">{cases.length} Active CMPO Cases</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Notice Banner */}
      <div className="p-4 sm:p-5 bg-orange-50/60 border border-orange-200 rounded-3xl flex items-start gap-3.5 text-xs">
        <EyeOff className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong className="text-slate-900 text-sm font-bold">Strict Default Masking Policy (Privacy by Design):</strong>
          <p className="text-slate-600 leading-relaxed font-medium">
            All child and minor identities are irreversibly masked by default in the system. Full unmasking is restricted to verified Child Marriage Prohibition Officers (CMPO) and District Child Protection Units (DCPU) with mandatory recorded legal justification.
          </p>
        </div>
      </div>

      {/* Cases Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cases List */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <AlertOctagon className="w-5 h-5 text-rose-600" />
              <span>Vulnerability Sentinel Queue</span>
            </h4>
            <span className="text-xs font-semibold text-slate-500">By Priority</span>
          </div>

          <div className="space-y-3">
            {cases.map((c) => {
              const isSelected = selectedCase?.id === c.id;
              const isUnmasked = unmaskedCaseIds.includes(c.id);
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedCase(c)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-rose-50 border-rose-500 shadow-md ring-2 ring-rose-400/20'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs font-mono">{c.caseRef}</span>
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
                      {c.riskScore}
                    </span>
                  </div>

                  <div className="mt-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500 font-semibold">Child:</span>
                      <strong className="text-orange-700">
                        {isUnmasked ? c.unmaskedChildName : c.maskedChildId}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600 mt-1">
                      <span>Location:</span>
                      <span className="font-medium">{c.district} ({c.block})</span>
                    </div>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-200 text-[10px] text-slate-500 flex items-center justify-between">
                    <span>Officer: {c.statutoryRecipient.split('(')[0]}</span>
                    <span className="font-mono font-bold text-slate-700">{c.status.toUpperCase()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Case Dossier & Action Console */}
        {selectedCase ? (
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-lg font-bold text-slate-900 font-mono">{selectedCase.caseRef}</h4>
                  <span className="bg-rose-100 text-rose-800 border border-rose-300 text-xs font-bold px-3 py-0.5 rounded-full">
                    {selectedCase.incidentType}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Statutory Case Lead: <strong className="text-slate-900">{selectedCase.statutoryRecipient}</strong>
                </p>
              </div>

              <div>
                {isCurrentUnmasked ? (
                  <span className="px-3.5 py-1.5 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-1.5">
                    <Unlock className="w-4 h-4 text-emerald-600" />
                    <span>Identity Unmasked for Audit Session</span>
                  </span>
                ) : (
                  <button
                    onClick={() => setIsUnmaskModalOpen(true)}
                    className="px-4 py-2 bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-300 font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
                  >
                    <Unlock className="w-4 h-4 text-orange-600" />
                    <span>Request Controlled Unmasking</span>
                  </button>
                )}
              </div>
            </div>

            {/* Case Particulars */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-xs">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-500 font-semibold uppercase text-[10px]">Beneficiary / Child</span>
                <div className="text-sm font-bold text-slate-900 mt-1">
                  {isCurrentUnmasked ? selectedCase.unmaskedChildName : selectedCase.maskedChildId}
                </div>
                <span className="text-[11px] text-slate-500 block mt-0.5">Age: {selectedCase.ageYears} Years ({selectedCase.gender})</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-500 font-semibold uppercase text-[10px]">Statutory Framework</span>
                <div className="text-sm font-bold text-orange-700 mt-1 font-mono">
                  {selectedCase.statutoryAct}
                </div>
                <span className="text-[11px] text-slate-500 block mt-0.5">Child Protection Shield</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <span className="text-slate-500 font-semibold uppercase text-[10px]">Case Status</span>
                <div className="text-sm font-bold text-emerald-700 mt-1 font-mono">
                  {selectedCase.status.toUpperCase()}
                </div>
                <span className="text-[11px] text-slate-500 block mt-0.5">Active Notice</span>
              </div>
            </div>

            {/* Risk Signals */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
              <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                <span>Multi-Source Case Observations</span>
              </h5>

              <p className="text-xs text-slate-700 leading-relaxed bg-white p-4 rounded-xl border border-slate-200 font-medium">
                {selectedCase.notes}
              </p>
            </div>

            {/* Unmask Audit History */}
            {selectedCase.unmaskAuditLogs && selectedCase.unmaskAuditLogs.length > 0 && (
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <span className="font-bold text-slate-900 block text-xs">Immutable Unmask Audit Footprint:</span>
                {selectedCase.unmaskAuditLogs.map((log, idx) => (
                  <div key={idx} className="text-slate-600 bg-white p-3 rounded-xl border border-slate-200 text-xs">
                    <span className="text-orange-700 font-bold">{log.unmaskedBy}</span> ({log.role}) at {log.timestamp}
                    <div className="text-slate-700 mt-1 font-medium">Justification: {log.legalJustification}</div>
                  </div>
                ))}
              </div>
            )}

          </div>
        ) : null}

      </div>

      {/* Controlled Unmasking Modal */}
      {isUnmaskModalOpen && selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-orange-600">
              <Scale className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">Controlled Identity Unmasking Request</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Pursuant to the <strong>Digital Personal Data Protection (DPDP) Act §9</strong> and <strong>Juvenile Justice Act §74</strong>, unmasking minor identities requires recorded official justification and leaves an immutable audit footprint.
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-1.5 text-slate-700">
              <div>Case Reference: <strong className="text-slate-900 font-mono">{selectedCase.caseRef}</strong></div>
              <div>Authorized Session: <strong className="text-slate-900">{role.toUpperCase()} (Audit Token: SEC-OD-892)</strong></div>
            </div>

            <form onSubmit={handleControlledUnmask} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mandatory Legal Case Justification:
                </label>
                <textarea
                  rows={3}
                  required
                  value={unmaskReason}
                  onChange={(e) => setUnmaskReason(e.target.value)}
                  placeholder="e.g. 'Required for joint village inspection with Sub-Collector under Section 16 of Prohibition of Child Marriage Act.'"
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUnmaskModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Unlock className="w-4 h-4" />
                  <span>Unmask & Log in State Audit Trail</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
