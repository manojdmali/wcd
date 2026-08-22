import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Layers,
  Search,
  CheckCircle2,
  AlertTriangle,
  GitMerge,
  GitPullRequest,
  Split,
  History,
  ShieldCheck,
  UserCheck,
  Building,
  ArrowRight,
  Database,
  Lock,
  Eye,
  FileSpreadsheet
} from 'lucide-react';
import { NIRDHARA_MATCH_CANDIDATES, SYNTHETIC_CITIZENS } from '../../data/mockData';
import { OdishaLogo } from '../common/OdishaLogo';

export const NirdharaModule: React.FC = () => {
  const { language, addToast } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [matchQueue, setMatchQueue] = useState(NIRDHARA_MATCH_CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState<any>(NIRDHARA_MATCH_CANDIDATES[0]);
  const [isMergeModalOpen, setIsMergeModalOpen] = useState(false);
  const [mergeAuditReason, setMergeAuditReason] = useState('Confirmed identical citizen via ASHA physical cross-check and matched Aadhaar token.');

  const handleExecuteMerge = () => {
    if (!selectedCandidate) return;
    setMatchQueue(prev => prev.filter(m => m.id !== selectedCandidate.id));
    setIsMergeModalOpen(false);
    addToast(`Successfully merged ${selectedCandidate.recordA.name} into Golden Record NIR-OD-2026-90812`, 'success');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-blue-600 rounded-full p-0.5"><Layers className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  NIRDHARA (ନିର୍ଦ୍ଧାରା) — The State Golden Record
                </h2>
                <span className="bg-blue-100 text-blue-800 border border-blue-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  Phase 1 Foundation
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                One permanent Golden Record for every woman & child in Odisha. Unites 11 legacy silos without rebuilding them.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Pilot Resolution Rate</span>
              <strong className="text-emerald-700 font-mono text-base font-black">96.4% Verified</strong>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Pending Deduplication</span>
              <strong className="text-orange-700 font-mono text-base font-black">{matchQueue.length} Cases</strong>
            </div>
          </div>
        </div>
      </div>

      {/* 25-Year Life Cycle Coverage Diagram */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Following One Girl Child Over 25 Years</h3>
            <p className="text-xs text-slate-500">
              Transforming 5 unconnected entries into ONE continuous Golden Record from pregnancy to SHG adulthood.
            </p>
          </div>
          <span className="text-xs text-orange-700 font-bold bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            No Loss of History • Zero Silos
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {[
            { stage: '1. Pregnancy', time: '-9 to 0 months', system: 'Poshan Tracker / MAMATA', status: 'Maternal history & ANC' },
            { stage: '2. First 1,000 Days', time: '0 to 2 years', system: 'Poshan Tracker / Sampoorna Pushti', status: 'Growth trajectory locked' },
            { stage: '3. Pre-school', time: '3 to 6 years', system: 'AWC Attendance / ICDS', status: 'Early childhood education' },
            { stage: '4. School Years', time: '6 to 14 years', system: 'PM POSHAN / School Portal', status: 'Nutrition continuity preserved' },
            { stage: '5. Adolescence', time: '14 to 18 years', system: 'Sampoorna Pushti (Kishori)', status: 'Drop-out & marriage shield' },
            { stage: '6. Adult Woman', time: '18+ years', system: 'Subhadra / Mission Shakti BLIS', status: 'SHG livelihood & ₹10,000 DBT' },
          ].map((step, idx) => (
            <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col justify-between relative overflow-hidden hover:bg-white hover:shadow-md transition-all">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-emerald-600" />
              <div>
                <span className="text-[11px] font-mono text-blue-700 block font-bold">{step.time}</span>
                <h4 className="text-xs font-bold text-slate-900 mt-1">{step.stage}</h4>
                <p className="text-[11px] text-slate-600 mt-2 font-medium bg-white p-2 rounded-xl border border-slate-200">
                  {step.system}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-200 text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{step.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* De-Duplication & Match Comparison Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Match Candidate Queue */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <GitPullRequest className="w-5 h-5 text-orange-600" />
              <span>De-duplication Queue</span>
            </h4>
            <span className="text-xs font-mono font-bold bg-orange-100 text-orange-800 border border-orange-200 px-2.5 py-0.5 rounded-full">
              {matchQueue.length} Active
            </span>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            Fuzzy matching engine compares biometric tokens, name phonetics in Odia/English, DOB, and ration card linkage.
          </p>

          <div className="space-y-3">
            {matchQueue.map((cand) => {
              const isSelected = selectedCandidate?.id === cand.id;
              return (
                <div
                  key={cand.id}
                  onClick={() => setSelectedCandidate(cand)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-50/70 border-blue-500 shadow-md ring-2 ring-blue-400/20'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs">{cand.recordA.name}</span>
                    <span className="text-xs font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-md">
                      {cand.confidence}% Match
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 mt-1 font-medium">
                    {cand.recordA.source} ↔ {cand.recordB.source}
                  </p>

                  <div className="mt-2.5 text-[11px] text-slate-600 space-y-1">
                    {cand.reasonCodes.slice(0, 2).map((rc: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                        <span>{rc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side-by-Side Record Comparison Card */}
        {selectedCandidate ? (
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <GitMerge className="w-5 h-5 text-blue-600" />
                  <span>Side-by-Side Record Comparison</span>
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">Match ID: {selectedCandidate.id} (Confidence Score: {selectedCandidate.confidence}%)</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMergeModalOpen(true)}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md cursor-pointer transition-all"
                >
                  <GitMerge className="w-4 h-4" />
                  <span>Preview & Merge Records</span>
                </button>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* SOURCE A */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-orange-700 uppercase tracking-wider">SOURCE A: {selectedCandidate.recordA.source}</span>
                  <span className="text-[10px] text-slate-500 font-mono font-bold">{selectedCandidate.recordA.personId}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Beneficiary Name</span>
                    <strong className="text-slate-900 text-sm">{selectedCandidate.recordA.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Date of Birth</span>
                    <strong className="text-slate-800 font-mono">{selectedCandidate.recordA.dob}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Father / Husband Name</span>
                    <strong className="text-slate-800">{selectedCandidate.recordA.fatherSpouse}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Address</span>
                    <strong className="text-slate-700">{selectedCandidate.recordA.address}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Aadhaar Masked</span>
                    <strong className="text-emerald-700 font-mono font-bold">{selectedCandidate.recordA.maskedAadhaar}</strong>
                  </div>
                </div>
              </div>

              {/* SOURCE B */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">SOURCE B: {selectedCandidate.recordB.source}</span>
                  <span className="text-[10px] text-slate-500 font-mono font-bold">{selectedCandidate.recordB.personId}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Beneficiary Name</span>
                    <strong className="text-slate-900 text-sm">{selectedCandidate.recordB.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Date of Birth</span>
                    <strong className="text-slate-800 font-mono">{selectedCandidate.recordB.dob}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Father / Husband Name</span>
                    <strong className="text-slate-800">{selectedCandidate.recordB.fatherSpouse}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Address</span>
                    <strong className="text-slate-700">{selectedCandidate.recordB.address}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Aadhaar Masked</span>
                    <strong className="text-emerald-700 font-mono font-bold">{selectedCandidate.recordB.maskedAadhaar}</strong>
                  </div>
                </div>
              </div>

            </div>

            {/* Match Reason Signals */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
              <span className="font-bold text-slate-900 block mb-2">Automated Match Validation Signals:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedCandidate.reasonCodes.map((r: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 text-slate-700 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-2xs font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}

      </div>

      {/* Merge Confirmation Modal */}
      {isMergeModalOpen && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-blue-600">
              <GitMerge className="w-7 h-7" />
              <h3 className="text-lg font-bold text-slate-900">Confirm Golden Record Merge</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              You are resolving two entries into one authoritative Golden Record. This will consolidate scheme eligibility, payment ledgers, and growth histories.
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-1.5 text-slate-700">
              <div>Primary Record: <strong className="text-slate-900">{selectedCandidate.recordA.name}</strong> ({selectedCandidate.recordA.source})</div>
              <div>Secondary Record: <strong className="text-slate-900">{selectedCandidate.recordB.name}</strong> ({selectedCandidate.recordB.source})</div>
              <div>Assigned Golden Record ID: <strong className="text-orange-700 font-mono font-bold">NIR-OD-2026-90812</strong></div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mandatory Legal & Audit Justification (DPDP Compliance):
              </label>
              <textarea
                rows={2}
                value={mergeAuditReason}
                onChange={(e) => setMergeAuditReason(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-xs text-slate-900 font-medium focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setIsMergeModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleExecuteMerge}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Execute & Record in Audit Log</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
