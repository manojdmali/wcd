import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OdishaLogo } from '../common/OdishaLogo';
import { Role } from '../../types';
import {
  Shield,
  Layers,
  Smartphone,
  Eye,
  Activity,
  Lock,
  LogIn,
  ShieldCheck,
  AlertTriangle,
  Users,
  BarChart3,
  MapPin,
  Wifi,
  Star,
  CheckCircle2,
} from 'lucide-react';

interface RoleCard {
  role: Role;
  title: string;
  subtitle: string;
  designation: string;
  jurisdiction: string;
  password: string;
  icon: React.FC<{ className?: string }>;
  accent: string;        // Tailwind bg for avatar/header strip
  accentLight: string;   // light bg for card selected state
  accentBorder: string;  // border colour
  accentText: string;    // text colour on white bg
  badge: string;
  modules: string[];
  defaultModule: string;
}

const ROLE_CARDS: RoleCard[] = [
  {
    role: 'state_officer',
    title: 'State Secretary',
    subtitle: 'WCD & Mission Shakti Odisha',
    designation: 'Principal Secretary / Commissioner',
    jurisdiction: 'All 30 Districts — State HQ',
    password: 'state123',
    icon: Layers,
    accent: 'bg-amber-500',
    accentLight: 'bg-amber-50',
    accentBorder: 'border-amber-400',
    accentText: 'text-amber-700',
    badge: 'FULL ACCESS',
    modules: ['NIRDHARA', 'DRUSTI', 'PRAHARI', 'PRAVAHA', 'RAKHYA', 'Integrations'],
    defaultModule: 'nirdhara',
  },
  {
    role: 'collector',
    title: 'District Collector',
    subtitle: 'Mayurbhanj District Command',
    designation: 'IAS / District Collector & DM',
    jurisdiction: 'Mayurbhanj — 26 Blocks, 3,892 AWCs',
    password: 'collector123',
    icon: MapPin,
    accent: 'bg-blue-600',
    accentLight: 'bg-blue-50',
    accentBorder: 'border-blue-400',
    accentText: 'text-blue-700',
    badge: 'DISTRICT',
    modules: ['DRUSTI GIS', 'PRAHARI Alerts', 'Grievance SLA', 'Payments'],
    defaultModule: 'drusti',
  },
  {
    role: 'supervisor',
    title: 'CDPO / Supervisor',
    subtitle: 'Baripada Block Sector',
    designation: 'Child Development Project Officer',
    jurisdiction: 'Baripada Block — 14 Sectors, 312 AWCs',
    password: 'super123',
    icon: BarChart3,
    accent: 'bg-emerald-600',
    accentLight: 'bg-emerald-50',
    accentBorder: 'border-emerald-400',
    accentText: 'text-emerald-700',
    badge: 'BLOCK',
    modules: ['PRAHARI Sentinel', 'Worker Attendance', 'Nutrition', 'SNP'],
    defaultModule: 'prahari',
  },
  {
    role: 'anganwadi_worker',
    title: 'Anganwadi Worker',
    subtitle: 'SATHI Field Application',
    designation: 'Frontline AWW / ASHA',
    jurisdiction: 'AWC #KB-2041 — Kaptipada Block',
    password: 'sathi123',
    icon: Smartphone,
    accent: 'bg-rose-500',
    accentLight: 'bg-rose-50',
    accentBorder: 'border-rose-400',
    accentText: 'text-rose-700',
    badge: 'FIELD',
    modules: ['Daily Tasks', 'Growth Measurement', 'ANC Follow-up', 'THR'],
    defaultModule: 'sathi',
  },
];

export const AdminLoginScreen: React.FC = () => {
  const { setRole, setPortalSection, setActiveModule, setIsAdminAuthenticated, addToast } = useApp();

  const [selectedCard, setSelectedCard] = useState<RoleCard | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleCardSelect = (card: RoleCard) => {
    setSelectedCard(card);
    setPassword('');
    setError('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard) return;
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 800));
    if (password === selectedCard.password) {
      setRole(selectedCard.role);
      setPortalSection('admin');
      setActiveModule(selectedCard.defaultModule);
      setIsAdminAuthenticated(true);
      addToast(`Welcome, ${selectedCard.title} — ${selectedCard.jurisdiction}`, 'success');
    } else {
      setError('Incorrect password. Please try again.');
      addToast('Login failed — incorrect password.', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">

      {/* ── Top Gov Bar ──────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <OdishaLogo size="sm" className="w-8 h-8" />
          <div className="h-7 w-px bg-slate-200 hidden sm:block" />
          <div>
            <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-widest block">
              Government of Odisha
            </span>
            <span className="text-xs font-semibold text-slate-600">
              Women & Child Development — SUCHETA Admin Portal
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
            <Wifi className="w-3 h-3" /> Secure NIC Gateway
          </span>
          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg border border-slate-200">
            GIGW 3.0
          </span>
        </div>
      </div>

      {/* ── Main ─────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col lg:flex-row">

        {/* Left branding panel */}
        <div className="lg:w-[380px] xl:w-[420px] shrink-0 bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col justify-between p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -left-10 bottom-10 w-56 h-56 rounded-full bg-amber-500/8 blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white rounded-2xl shadow-md">
                <OdishaLogo size="md" className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-xl font-black text-white">SUCHETA</h1>
                <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Admin Command Portal</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-black leading-tight">
                Officer &<br />
                <span className="text-amber-400">Admin Login</span>
              </h2>
              <p className="text-sm text-slate-400 mt-3 leading-relaxed max-w-xs">
                Secure access for State Officers, District Collectors, CDPOs, and Frontline Anganwadi Workers across Odisha.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Districts', value: '30', icon: MapPin },
                { label: 'AWC Centres', value: '71,000+', icon: Smartphone },
                { label: 'Beneficiaries', value: '1.25 Cr', icon: Users },
                { label: 'Active Schemes', value: '9', icon: Star },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="bg-white/8 border border-white/10 rounded-2xl p-3.5">
                  <Icon className="w-4 h-4 text-amber-400 mb-1.5" />
                  <div className="text-lg font-black">{value}</div>
                  <div className="text-[11px] text-slate-400">{label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {['DPDP Act §9', 'JJ Act §74', 'NPCI DBT', 'ISO 27001'].map((b) => (
                <span key={b} className="text-[10px] font-bold bg-white/8 border border-white/10 text-slate-400 px-2.5 py-1 rounded-lg">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-[11px] text-slate-600 mt-8">
            © 2026 Govt. of Odisha · Authorised personnel only
          </p>
        </div>

        {/* Right login panel */}
        <div className="flex-1 flex items-start lg:items-center justify-center p-6 sm:p-10 overflow-y-auto">
          <div className="w-full max-w-2xl space-y-6">

            <div>
              <h3 className="text-xl font-black text-slate-900 mb-1">Select your role</h3>
              <p className="text-sm text-slate-500">Choose the role that matches your designation to continue.</p>
            </div>

            {/* Role cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ROLE_CARDS.map((card) => {
                const Icon = card.icon;
                const isSelected = selectedCard?.role === card.role;
                return (
                  <button
                    key={card.role}
                    onClick={() => handleCardSelect(card)}
                    className={`relative text-left rounded-2xl border-2 p-4 transition-all cursor-pointer ${
                      isSelected
                        ? `${card.accentLight} ${card.accentBorder} shadow-md`
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-xl shrink-0 ${isSelected ? `${card.accent} text-white` : 'bg-slate-100 border border-slate-200'}`}>
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900">{card.title}</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">{card.subtitle}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{card.jurisdiction}</p>
                        </div>
                      </div>
                      <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-md border whitespace-nowrap shrink-0 ${
                        isSelected ? `${card.accentLight} ${card.accentBorder} ${card.accentText}` : 'bg-slate-100 border-slate-200 text-slate-500'
                      }`}>
                        {card.badge}
                      </span>
                    </div>

                    {/* Module pills */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {card.modules.slice(0, 3).map((m) => (
                        <span key={m} className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${
                          isSelected ? `${card.accentLight} ${card.accentBorder} ${card.accentText}` : 'bg-slate-50 border-slate-200 text-slate-500'
                        }`}>{m}</span>
                      ))}
                      {card.modules.length > 3 && (
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${
                          isSelected ? `${card.accentLight} ${card.accentBorder} ${card.accentText}` : 'bg-slate-50 border-slate-200 text-slate-500'
                        }`}>+{card.modules.length - 3}</span>
                      )}
                    </div>

                    {isSelected && (
                      <CheckCircle2 className={`absolute top-3 right-3 w-4 h-4 ${card.accentText}`} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Credentials */}
            {selectedCard && (
              <div className="animate-in slide-in-from-bottom duration-300 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-5">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-1">Enter credentials</h3>
                  {/* Selected role chip */}
                  <div className={`flex items-center gap-2.5 ${selectedCard.accentLight} border ${selectedCard.accentBorder} rounded-xl px-3 py-2.5`}>
                    <div className={`p-1.5 rounded-lg ${selectedCard.accent}`}>
                      <selectedCard.icon className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs font-extrabold ${selectedCard.accentText}`}>{selectedCard.title}</p>
                      <p className="text-[10px] text-slate-500">{selectedCard.designation} · {selectedCard.jurisdiction}</p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  {/* Username */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                      Officer ID / Username
                    </label>
                    <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-mono text-slate-600">
                      <Users className="w-4 h-4 text-slate-400 shrink-0" />
                      {selectedCard.role.replace('_', '.') + '@wcd.odisha.gov.in'}
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(''); }}
                        placeholder={`Demo: ${selectedCard.password}`}
                        className="w-full bg-white border border-slate-300 focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-500" />
                      Demo password shown in placeholder. Production uses NIC SSO.
                    </p>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold px-3.5 py-2.5 rounded-xl">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading || !password}
                    className={`w-full flex items-center justify-center gap-2 ${selectedCard.accent} hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed text-white font-extrabold text-sm py-3 rounded-xl transition-all cursor-pointer shadow-md`}
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Authenticating…
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        Login as {selectedCard.title}
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}

            {!selectedCard && (
              <p className="text-center text-slate-400 text-sm py-4">
                ↑ Select a role card above to continue
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};
