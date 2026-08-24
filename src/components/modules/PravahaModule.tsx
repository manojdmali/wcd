import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
  Building,
  DollarSign,
  FileSpreadsheet,
} from 'lucide-react';
import { MOCK_PAYMENTS } from '../../data/mockData';
import { OdishaLogo } from '../common/OdishaLogo';

export const PravahaModule: React.FC = () => {
  const { language, addToast } = useApp();
  const [payments, setPayments] = useState(MOCK_PAYMENTS);
  const [activeTab, setActiveTab] = useState<'lifecycle'>('lifecycle');

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-emerald-600 rounded-full p-0.5"><CreditCard className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  PRAVAHA (ପ୍ରବାହ) — Entitlement & Payment Integrity Ledger
                </h2>
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  Phase 4 Ledger
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or'
                  ? 'ପ୍ରତ୍ୟେକ ଟଙ୍କାର ସମ୍ପୂର୍ଣ୍ଣ ହିସାବ — ମଞ୍ଜୁରୀଠାରୁ ହିତାଧିକାରୀଙ୍କ ବ୍ୟାଙ୍କ ଖାତା ପର୍ଯ୍ୟନ୍ତ।'
                  : 'Tracks the full lifecycle of every rupee across the ₹18,957 Cr Odisha Women & Child Outlay.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Annual Value Recovery</span>
              <strong className="text-emerald-700 font-mono text-base font-black">₹126.00 Cr / Year</strong>
            </div>
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Payback Period</span>
              <strong className="text-orange-700 font-mono text-base font-black">6.4 Months</strong>
            </div>
          </div>
        </div>
      </div>



      {/* TAB CONTENT: Lifecycle & State Machine */}
      {activeTab === 'lifecycle' && (
        <div className="space-y-6">
          
          {/* 5-Step Payment Pipeline Diagram */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-4">Five-Stage DBT Verification Pipeline</h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5 text-xs">
              {[
                { stage: '1. Sanction Order', desc: 'Departmental eligibility cleared', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
                { stage: '2. Odisha Treasury', desc: 'iFMS token generated', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
                { stage: '3. PFMS Push', desc: 'Public Financial Management gateway', color: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
                { stage: '4. NPCI Aadhaar Switch', desc: 'Aadhaar Payment Bridge check', color: 'bg-amber-50 text-amber-900 border-amber-200' },
                { stage: '5. Citizen Account Credit', desc: 'SMS confirmation & passbook', color: 'bg-blue-50 text-blue-900 border-blue-200' },
              ].map((s, idx) => (
                <div key={idx} className={`p-4 rounded-2xl border ${s.color} flex flex-col justify-between shadow-2xs`}>
                  <div className="font-bold text-slate-900">{s.stage}</div>
                  <div className="text-[11px] text-slate-600 mt-2 font-medium">{s.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Ledger Table */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-slate-900">Live Disbursal Audit Stream</h4>
              <span className="text-xs text-slate-500 font-mono font-semibold">Real-time DBT transactions</span>
            </div>

            <div className="space-y-3">
              {payments.map(p => {
                const isPaid = p.status === 'paid';
                return (
                  <div key={p.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white hover:shadow-xs transition-all">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">{p.schemeName}</span>
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${isPaid ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}`}>
                          {p.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Sanction: <span className="font-mono text-slate-700 font-bold">{p.sanctionOrderNo}</span> • PFMS: <span className="font-mono text-slate-700 font-bold">{p.pfmsReference}</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        Account: <strong className="text-slate-900">{p.maskedAccount}</strong> ({p.bankName})
                      </p>
                    </div>

                    <div className="text-left md:text-right shrink-0">
                      <div className="text-xl font-black text-orange-700 font-mono">₹{p.amount.toLocaleString()}</div>
                      <span className="text-[11px] text-slate-500 font-mono font-semibold">{p.paymentDate || 'Under NPCI Queue'}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}



    </div>
  );
};
