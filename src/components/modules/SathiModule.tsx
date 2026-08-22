import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Smartphone,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Mic,
  WifiOff,
  Wifi,
  Scale,
  Sparkles,
  Calendar,
  User,
  Heart,
  Baby,
  RefreshCw,
  PlusCircle,
  FileCheck
} from 'lucide-react';
import { MOCK_WORKER_TASKS } from '../../data/mockData';
import { OdishaLogo } from '../common/OdishaLogo';

export const SathiModule: React.FC = () => {
  const { language, isOffline, setIsOffline, addToast } = useApp();
  const [tasks, setTasks] = useState(MOCK_WORKER_TASKS);
  const [activeTab, setActiveTab] = useState<'today' | 'growth' | 'sync' | 'voicenotes'>('today');

  // Growth Entry State
  const [childName, setChildName] = useState('Aarav Das (20m)');
  const [weightKg, setWeightKg] = useState('9.8');
  const [heightCm, setHeightCm] = useState('81.2');
  const [muacMm, setMuacMm] = useState('124');
  const [growthResult, setGrowthResult] = useState<any>(null);

  // Voice note state
  const [voiceNoteText, setVoiceNoteText] = useState('');
  const [isRecordingNote, setIsRecordingNote] = useState(false);

  const toggleTask = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
    addToast('Task status updated in local offline ledger', 'info');
  };

  const handleComputeGrowth = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm);
    const m = parseInt(muacMm);

    // Simple WHO Z-Score Estimation
    let zScore = -1.9;
    let category = 'MAM (Moderate Acute Malnutrition)';
    let color = 'text-amber-800 bg-amber-50 border-amber-300';
    let intervention = 'Dispense 4 extra eggs/week + fortified Chhatua under Mukhyamantri Sampoorna Pushti Yojana.';

    if (w < 8.5) {
      zScore = -3.2;
      category = 'SAM (Severe Acute Malnutrition)';
      color = 'text-rose-800 bg-rose-50 border-rose-300';
      intervention = 'Urgent Clinical Referral to Nutrition Rehabilitation Centre (NRC Baripada) + High Energy Feed.';
    } else if (w >= 10.5) {
      zScore = 0.2;
      category = 'Normal Nutritional Status';
      color = 'text-emerald-800 bg-emerald-50 border-emerald-300';
      intervention = 'Continue standard Supplementary Nutrition Programme (SNP) meals.';
    }

    setGrowthResult({
      childName,
      weightKg: w,
      heightCm: h,
      muacMm: m,
      zScore,
      category,
      color,
      intervention,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    addToast('Growth measurement logged and Z-score computed.', 'success');
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-md text-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center shadow-sm shrink-0 relative">
              <OdishaLogo size="md" className="w-10 h-10" />
              <span className="absolute -bottom-1 -right-1 bg-orange-600 rounded-full p-0.5"><Smartphone className="w-3 h-3 text-white" /></span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  SATHI (ସାଥୀ) — Anganwadi Frontline Companion
                </h2>
                <span className="bg-orange-100 text-orange-800 border border-orange-300 text-xs font-bold px-3 py-0.5 rounded-full">
                  One App in Odia
                </span>
                <span className={`text-xs font-bold px-3 py-0.5 rounded-full flex items-center gap-1.5 ${isOffline ? 'bg-amber-100 text-amber-800 border border-amber-300' : 'bg-emerald-100 text-emerald-800 border border-emerald-300'}`}>
                  {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
                  {isOffline ? 'Offline Queue: 2 Pending' : 'Live State Sync: 100%'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
                {language === 'or'
                  ? 'ଗୋଟିଏ ସରଳ ଆପ୍ — ଅଙ୍ଗନୱାଡି କର୍ମୀଙ୍କ ସମୟ ସଞ୍ଚୟ ଏବଂ ପରିବାର ସହିତ ସମୟ ବିତାଇବାର ସୁଯୋଗ।'
                  : 'Target is reduced screen time, not more logins. Replaces 5 separate apps for 71,000 workers.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[11px] font-semibold uppercase">Today’s Tasks Done</span>
              <strong className="text-emerald-700 font-mono text-base font-black">{completedCount} / {tasks.length} Completed</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 space-x-2 overflow-x-auto scrollbar-none">
        {[
          { id: 'today', label: language === 'or' ? 'ଆଜିର କାର୍ଯ୍ୟସୂଚୀ (Today)' : "Today's Worklist", icon: Calendar },
          { id: 'growth', label: language === 'or' ? 'ଶିଶୁ ଓଜନ ମାପ (Growth)' : 'Child Anthropometry Logger', icon: Scale },
          { id: 'voicenotes', label: language === 'or' ? 'ଭଏସ ନୋଟ୍ (Voice Notes)' : 'Voice Field Notes', icon: Mic },
          { id: 'sync', label: language === 'or' ? 'ଅଫଲାଇନ୍ ସିଙ୍କ୍ (Sync)' : 'Offline Sync & Diagnostics', icon: RefreshCw },
        ].map(tab => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'border-orange-600 text-orange-700 bg-orange-50/50 rounded-t-xl'
                  : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-orange-600' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: Today's Worklist */}
      {activeTab === 'today' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-600" />
              <span>Priority Visits & Daily Schedule for Smt. Arati Behera (AWC Kaptipada-II)</span>
            </h3>
            <span className="text-xs text-slate-500 font-mono font-semibold">{tasks.length} Assigned Actions</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map(t => (
              <div
                key={t.id}
                className={`p-5 rounded-2xl border transition-all ${
                  t.completed
                    ? 'bg-slate-50 border-slate-200 opacity-70'
                    : t.isUrgent
                    ? 'bg-white border-rose-300 shadow-md ring-1 ring-rose-200'
                    : 'bg-white border-slate-200 shadow-xs hover:shadow-md'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3.5">
                    <button
                      onClick={() => toggleTask(t.id)}
                      className={`p-2 rounded-xl border transition-colors shrink-0 mt-0.5 cursor-pointer ${
                        t.completed
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                          : 'bg-slate-100 border-slate-300 text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className={`text-sm font-bold ${t.completed ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                          {language === 'or' ? t.titleOdia : t.title}
                        </h4>
                        {t.isUrgent && (
                          <span className="bg-rose-100 text-rose-800 border border-rose-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            PRAHARI Priority
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-orange-700 font-bold mt-1">
                        Household: {t.householdName}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{t.address}</p>
                    </div>
                  </div>

                  <span className="text-[11px] text-slate-500 font-mono font-semibold shrink-0">{t.targetTime}</span>
                </div>

                <p className="text-xs text-slate-600 mt-3.5 bg-slate-50 p-3 rounded-xl border border-slate-100 leading-relaxed font-medium">
                  {t.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Growth Logger */}
      {activeTab === 'growth' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Scale className="w-5 h-5 text-orange-600" />
              <span>Digital Anthropometric Growth Entry</span>
            </h4>
            <p className="text-xs text-slate-500">
              Instant offline calculation of WHO Growth Standards (Weight-for-Age, Stunting, Wasting) without mental math.
            </p>

            <form onSubmit={handleComputeGrowth} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Select Child</label>
                <select
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-bold focus:outline-none focus:border-orange-500"
                >
                  <option value="Aarav Das (20m)">Aarav Das (Age: 20 Months, Munda Sahi)</option>
                  <option value="Priya Hansda (14m)">Priya Hansda (Age: 14 Months, Pedagadi-I)</option>
                  <option value="Subham Mohapatra (32m)">Subham Mohapatra (Age: 32 Months)</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Weight (Kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Height (Cm)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">MUAC (Mm)</label>
                  <input
                    type="number"
                    value={muacMm}
                    onChange={(e) => setMuacMm(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 font-mono font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-3 cursor-pointer"
              >
                <Scale className="w-4 h-4" />
                <span>Compute Z-Score & Log Record</span>
              </button>
            </form>
          </div>

          {/* Growth Result Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Baby className="w-5 h-5 text-emerald-600" />
              <span>Real-Time WHO Assessment</span>
            </h4>

            {growthResult ? (
              <div className={`p-5 rounded-2xl border space-y-3.5 ${growthResult.color}`}>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 text-sm">{growthResult.childName}</span>
                  <span className="text-xs font-mono font-bold text-slate-700">{growthResult.timestamp}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[10px] font-semibold">Weight</span>
                    <strong className="text-slate-900 font-mono font-black">{growthResult.weightKg} kg</strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[10px] font-semibold">Z-Score</span>
                    <strong className="text-orange-700 font-mono font-black">{growthResult.zScore} SD</strong>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-slate-500 block text-[10px] font-semibold">Category</span>
                    <strong className="text-slate-900 font-bold">{growthResult.category}</strong>
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-xl text-xs border border-slate-200">
                  <strong className="text-slate-900 block mb-1 font-bold">Immediate SATHI Protocol:</strong>
                  <span className="text-slate-700 font-medium">{growthResult.intervention}</span>
                </div>
              </div>
            ) : (
              <div className="p-10 text-center text-slate-500 border border-dashed border-slate-300 rounded-2xl">
                Enter child weight and height on the left to calculate instant WHO Z-scores.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Voice Notes */}
      {activeTab === 'voicenotes' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Mic className="w-5 h-5 text-orange-600" />
                <span>Field Voice-to-Text Note Taker (Odia / English)</span>
              </h4>
              <p className="text-xs text-slate-500">Speak observations during home visits; SATHI auto-transcribes and tags the Golden Record.</p>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 border border-emerald-300 px-3 py-1 rounded-full font-bold">
              Odia Voice NLP Model
            </span>
          </div>

          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3.5">
            <textarea
              rows={4}
              value={voiceNoteText}
              onChange={(e) => setVoiceNoteText(e.target.value)}
              placeholder="e.g. 'Visited Smt. Binapani Das. Child Aarav has mild fever, mother received 4 eggs and Chhatua package. Advised boiling drinking water.'"
              className="w-full bg-white border border-slate-300 rounded-xl p-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 font-medium"
            />

            <div className="flex items-center justify-between flex-wrap gap-2">
              <button
                onClick={() => {
                  setVoiceNoteText(
                    'ମୁଁ ବିଣାପାଣି ଦାସଙ୍କ ଘରକୁ ଯାଇଥିଲି। ପିଲା ଆରଭକୁ ୪ଟି ଅଣ୍ଡା ଓ ଛତୁଆ ଦିଆଗଲା। ଆସନ୍ତା ସପ୍ତାହରେ ପୁଣି ଓଜନ ମାପ କରାଯିବ।'
                  );
                  addToast('Simulated Odia speech transcription captured', 'info');
                }}
                className="px-3.5 py-2 bg-orange-50 hover:bg-orange-100 text-orange-800 rounded-xl text-xs font-bold border border-orange-200 cursor-pointer"
              >
                Sample Odia Voice Note (ଓଡ଼ିଆରେ ନମୁନା)
              </button>

              <button
                onClick={() => {
                  if (!voiceNoteText.trim()) return;
                  setVoiceNoteText('');
                  addToast('Voice observation saved to NIR-OD-2026-90813 Golden Record audit log', 'success');
                }}
                className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md cursor-pointer"
              >
                <FileCheck className="w-4 h-4" />
                <span>Save to Golden Record</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: Sync & Diagnostics */}
      {activeTab === 'sync' && (
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-orange-600" />
              <span>Offline Queue & Sync Diagnostics</span>
            </h4>
            <button
              onClick={() => {
                setIsOffline(false);
                addToast('Forced synchronization with State Data Lake completed (2 records synced)', 'success');
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold shadow-md cursor-pointer"
            >
              Force Sync Now
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase">Local Storage Queue</span>
              <div className="text-lg font-bold text-slate-900 font-mono mt-1">2 Pending Records</div>
              <span className="text-[11px] text-amber-700 font-semibold mt-0.5 block">Stored in encrypted browser IndexedDB</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase">Last Successful Sync</span>
              <div className="text-lg font-bold text-emerald-700 font-mono mt-1">Today, 10:45 AM</div>
              <span className="text-[11px] text-slate-600 font-medium mt-0.5 block">14 records committed to State Lake</span>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <span className="text-slate-500 font-semibold uppercase">Conflict Resolution Policy</span>
              <div className="text-lg font-bold text-slate-900 font-mono mt-1">Server-Authoritative</div>
              <span className="text-[11px] text-slate-600 font-medium mt-0.5 block">Timestamp-based merging</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
