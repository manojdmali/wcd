import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { OdishaLogo } from '../common/OdishaLogo';
import { AdminHomeDashboard } from './AdminHomeDashboard';
import { AdminCitizenList } from './AdminCitizenList';
import { AdminCitizenDetail } from './AdminCitizenDetail';
import { AdminAISearch } from './AdminAISearch';
import {
  Shield,
  Layers,
  Smartphone,
  Eye,
  Activity,
  CreditCard,
  Network,
  LayoutDashboard,
  MapPin,
  BarChart3,
  Users,
  LogOut,
  CheckCircle2,
  Clock,
  AlertTriangle,
  WifiOff,
  ChevronLeft,
  ChevronRight,
  Menu,
  Home,
  Bell,
  Settings,
  Sparkles,
} from 'lucide-react';

// ─── Per-role metadata ────────────────────────────────────────────────────────
interface RoleMeta {
  title: string;
  designation: string;
  jurisdiction: string;
  avatarBg: string;
  accentBg: string;       // header strip bg
  accentText: string;     // badge/accent text
  accentBorder: string;
  kpis: { label: string; value: string; sub: string; valueCls: string; icon: React.FC<{ className?: string }> }[];
  sidebarLinks: { label: string; module: string; icon: React.FC<{ className?: string }>; badge?: string }[];
}

const ROLE_META: Record<string, RoleMeta> = {
  state_officer: {
    title: 'State Secretary',
    designation: 'Principal Secretary, WCD & Mission Shakti',
    jurisdiction: 'All 30 Districts — Odisha',
    avatarBg: 'bg-amber-500',
    accentBg: 'bg-gradient-to-r from-slate-900 to-slate-800',
    accentText: 'text-amber-400',
    accentBorder: 'border-amber-500/30',
    kpis: [
      { label: 'Golden Records', value: '1.24 Cr', sub: '98.4% Aadhaar linked', valueCls: 'text-amber-600', icon: Layers },
      { label: 'DBT Disbursed', value: '₹18,957 Cr', sub: 'FY 2025-26 outlay', valueCls: 'text-emerald-600', icon: CreditCard },
      { label: 'Active AWCs', value: '70,812', sub: 'of 71,000 sanctioned', valueCls: 'text-blue-600', icon: Smartphone },
      { label: 'Protection Cases', value: '143', sub: '12 escalated', valueCls: 'text-rose-600', icon: Shield },
    ],
    sidebarLinks: [
      { label: 'Overview', module: 'dashboard', icon: Home },
      { label: 'Citizens', module: 'citizens', icon: Users, badge: 'Registry' },
      { label: 'Golden Record', module: 'nirdhara', icon: Layers, badge: 'MDM' },
      { label: 'GIS Command', module: 'drusti', icon: Eye, badge: '30 Dist' },
      { label: 'Predictive AI', module: 'prahari', icon: Activity, badge: 'Sentinel' },
      { label: 'SATHI Field', module: 'sathi', icon: Smartphone, badge: 'AWW' },
      { label: 'DBT Ledger', module: 'pravaha', icon: CreditCard, badge: 'PFMS' },
      { label: 'Child Shield', module: 'rakhya', icon: Shield, badge: 'DPDP' },
      { label: 'Integrations', module: 'integrations', icon: Network, badge: 'APIs' },
      { label: 'Maturity Index', module: 'transparency', icon: LayoutDashboard, badge: 'SROI' },
      { label: 'AI Search', module: 'ai-search', icon: Sparkles, badge: 'NEW' },
    ],
  },
  collector: {
    title: 'District Collector',
    designation: 'IAS, District Collector & DM',
    jurisdiction: 'Mayurbhanj — 26 Blocks, 3,892 AWCs',
    avatarBg: 'bg-blue-600',
    accentBg: 'bg-gradient-to-r from-blue-900 to-blue-800',
    accentText: 'text-blue-300',
    accentBorder: 'border-blue-500/30',
    kpis: [
      { label: 'AWCs in District', value: '3,892', sub: '97.2% operational', valueCls: 'text-blue-600', icon: MapPin },
      { label: 'SAM Children', value: '2,847', sub: '↓ 8.3% this quarter', valueCls: 'text-amber-600', icon: Activity },
      { label: 'DBT Pending', value: '₹4.2 Cr', sub: '892 cases in queue', valueCls: 'text-rose-600', icon: CreditCard },
      { label: 'Grievances Open', value: '74', sub: '18 breaching SLA', valueCls: 'text-orange-600', icon: AlertTriangle },
    ],
    sidebarLinks: [
      { label: 'Overview', module: 'dashboard', icon: Home },
      { label: 'Citizens', module: 'citizens', icon: Users, badge: 'Registry' },
      { label: 'GIS Map', module: 'drusti', icon: Eye, badge: 'GIS' },
      { label: 'Nutrition AI', module: 'prahari', icon: Activity, badge: 'Alerts' },
      { label: 'DBT Payments', module: 'pravaha', icon: CreditCard, badge: 'PFMS' },
      { label: 'Public Data', module: 'transparency', icon: LayoutDashboard },
      { label: 'AI Search', module: 'ai-search', icon: Sparkles, badge: 'NEW' },
    ],
  },
  supervisor: {
    title: 'CDPO / Supervisor',
    designation: 'Child Development Project Officer',
    jurisdiction: 'Baripada Block — 14 Sectors, 312 AWCs',
    avatarBg: 'bg-emerald-600',
    accentBg: 'bg-gradient-to-r from-emerald-900 to-emerald-800',
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-500/30',
    kpis: [
      { label: 'Block AWCs', value: '312', sub: '299 active today', valueCls: 'text-emerald-600', icon: Smartphone },
      { label: 'High-Risk Children', value: '47', sub: 'PRAHARI flags', valueCls: 'text-rose-600', icon: Activity },
      { label: 'Pending Visits', value: '23', sub: 'overdue home visits', valueCls: 'text-amber-600', icon: Clock },
      { label: 'THR Coverage', value: '94.7%', sub: 'this month', valueCls: 'text-blue-600', icon: CheckCircle2 },
    ],
    sidebarLinks: [
      { label: 'Overview', module: 'dashboard', icon: Home },
      { label: 'PRAHARI Sentinel', module: 'prahari', icon: Activity, badge: 'AI' },
      { label: 'SATHI Workers', module: 'sathi', icon: Smartphone, badge: 'Field' },
      { label: 'Child Protection', module: 'rakhya', icon: Shield, badge: 'DPDP' },
      { label: 'DBT Payments', module: 'pravaha', icon: CreditCard },
      { label: 'AI Search', module: 'ai-search', icon: Sparkles, badge: 'NEW' },
    ],
  },
  anganwadi_worker: {
    title: 'Anganwadi Worker',
    designation: 'Frontline AWW — SATHI App',
    jurisdiction: 'AWC #KB-2041, Kaptipada Block',
    avatarBg: 'bg-rose-500',
    accentBg: 'bg-gradient-to-r from-rose-900 to-rose-800',
    accentText: 'text-rose-300',
    accentBorder: 'border-rose-500/30',
    kpis: [
      { label: "Today's Tasks", value: '7', sub: '3 urgent visits', valueCls: 'text-rose-600', icon: Clock },
      { label: 'Children Enrolled', value: '62', sub: '8 need follow-up', valueCls: 'text-amber-600', icon: Users },
      { label: 'Pregnant Women', value: '11', sub: '4 ANC pending', valueCls: 'text-emerald-600', icon: Activity },
      { label: 'THR Packets', value: '48/62', sub: 'distributed', valueCls: 'text-blue-600', icon: CheckCircle2 },
    ],
    sidebarLinks: [
      { label: 'Overview', module: 'dashboard', icon: Home },
      { label: 'SATHI Tasks', module: 'sathi', icon: Smartphone, badge: 'Today' },
      { label: 'Nutrition AI', module: 'prahari', icon: Activity, badge: 'Alerts' },
      { label: 'AI Search', module: 'ai-search', icon: Sparkles, badge: 'NEW' },
    ],
  },
};

// ─── Component ────────────────────────────────────────────────────────────────
export const AdminDashboard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { role, isOffline, setPortalSection, setRole, setActiveModule, setIsAdminAuthenticated, activeModule, addToast } = useApp();
  const meta = ROLE_META[role] ?? ROLE_META['state_officer'];

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedCitizenId, setSelectedCitizenId] = useState<string | null>(null);

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setPortalSection('citizen');
    setRole('citizen');
    setActiveModule('citizen');
    addToast('Logged out of Admin Portal', 'info');
  };

  const handleModuleClick = (module: string) => {
    setActiveModule(module);
    setSelectedCitizenId(null);
    setMobileSidebarOpen(false);
  };

  // ── Sidebar content (shared between desktop + mobile drawer) ─────────────
  const SidebarContent = ({ collapsed }: { collapsed: boolean }) => (
    <div className="flex flex-col h-full">

      {/* Logo */}
      <div className={`flex items-center gap-2.5 px-4 py-4 border-b border-slate-200 ${collapsed ? 'justify-center' : ''}`}>
        <div className="p-1.5 bg-white rounded-xl border border-slate-200 shadow-xs shrink-0">
          <OdishaLogo size="sm" className="w-6 h-6" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-xs font-black text-slate-900 leading-tight">SUCHETA</p>
            <p className="text-[9px] font-bold text-orange-600 uppercase tracking-wider">Admin Portal</p>
          </div>
        )}
      </div>

      {/* Role chip */}
      {!collapsed && (
        <div className="px-3 py-3 border-b border-slate-100">
          <div className={`flex items-center gap-2 ${meta.avatarBg} rounded-xl px-3 py-2`}>
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-white font-black text-xs shrink-0">
              {meta.title.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold text-white truncate">{meta.title}</p>
              <p className="text-[9px] text-white/70 truncate">{meta.jurisdiction.split('—')[0].trim()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {!collapsed && (
          <p className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 px-2 pb-2">
            Modules
          </p>
        )}
        {meta.sidebarLinks.map(({ label, module, icon: Icon, badge }) => {
          const isActive = activeModule === module;
          return (
            <button
              key={label + module}
              onClick={() => handleModuleClick(module)}
              title={collapsed ? label : undefined}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl text-left transition-all cursor-pointer group ${
                isActive
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-700'}`} />
              {!collapsed && (
                <>
                  <span className="text-xs font-semibold flex-1 truncate">{label}</span>
                  {badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className={`px-2 py-3 border-t border-slate-200 space-y-1 ${collapsed ? 'flex flex-col items-center' : ''}`}>
        {!collapsed && (
          <button
            className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 text-xs font-semibold transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4 shrink-0" />
            <span>Notifications</span>
            <span className="ml-auto bg-rose-100 text-rose-600 text-[9px] font-bold px-1.5 py-0.5 rounded-full">3</span>
          </button>
        )}
        {!collapsed && (
          <button className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 text-xs font-semibold transition-all cursor-pointer">
            <Settings className="w-4 h-4 shrink-0" />
            <span>Settings</span>
          </button>
        )}
        <button
          onClick={handleLogout}
          title={collapsed ? 'Log Out' : undefined}
          className={`${collapsed ? '' : 'w-full'} flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-bold transition-all cursor-pointer`}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* ── Desktop Sidebar ──────────────────────────────────────────────── */}
      <aside className={`hidden md:flex flex-col shrink-0 bg-white border-r border-slate-200 shadow-sm transition-all duration-300 ${
        sidebarOpen ? 'w-56' : 'w-16'
      }`}>
        <SidebarContent collapsed={!sidebarOpen} />
      </aside>

      {/* ── Mobile Sidebar Overlay ───────────────────────────────────────── */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs" onClick={() => setMobileSidebarOpen(false)} />
          <aside className="relative z-10 w-64 bg-white h-full shadow-2xl flex flex-col">
            <SidebarContent collapsed={false} />
          </aside>
        </div>
      )}

      {/* ── Main content area ────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top header bar */}
        <header className={`sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs`}>
          {/* Role accent strip */}
          <div className={`${meta.accentBg} px-4 py-2 flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="md:hidden p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>

              {/* Desktop sidebar toggle */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="hidden md:flex p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
              >
                {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </button>

              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-xl ${meta.avatarBg} flex items-center justify-center text-white font-black text-sm shrink-0`}>
                  {meta.title.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-extrabold text-white leading-tight">{meta.title}</p>
                  <p className="text-[10px] text-white/60 leading-tight hidden sm:block">{meta.designation}</p>
                </div>
              </div>

              {/* Jurisdiction */}
              <div className="hidden lg:flex items-center gap-1 text-[11px] text-white/60 font-medium">
                <MapPin className="w-3 h-3 shrink-0" />
                {meta.jurisdiction}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isOffline && (
                <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 bg-amber-500/20 border border-amber-500/40 text-amber-300 rounded-lg">
                  <WifiOff className="w-3 h-3" /> OFFLINE
                </span>
              )}
              <span className={`text-[10px] font-bold px-2 py-1 rounded-lg bg-white/10 border border-white/20 ${meta.accentText}`}>
                {role.replace('_', ' ').toUpperCase()}
              </span>
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Log Out
              </button>
            </div>
          </div>

          {/* KPI strip */}
          <div className="px-4 py-3 bg-white grid grid-cols-2 lg:grid-cols-4 gap-3">
            {meta.kpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5">
                  <div className="p-1.5 rounded-lg bg-white border border-slate-200 shadow-xs shrink-0">
                    <Icon className={`w-4 h-4 ${kpi.valueCls}`} />
                  </div>
                  <div className="min-w-0">
                    <div className={`text-sm font-black leading-tight ${kpi.valueCls}`}>{kpi.value}</div>
                    <div className="text-[10px] font-semibold text-slate-600 truncate">{kpi.label}</div>
                    <div className="text-[9px] text-slate-400 truncate">{kpi.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </header>

        {/* Module content */}
        <main className="flex-1 p-4 sm:p-6 overflow-auto">
          {activeModule === 'dashboard' ? (
            <AdminHomeDashboard />
          ) : activeModule === 'citizens' ? (
            selectedCitizenId ? (
              <AdminCitizenDetail
                citizenId={selectedCitizenId}
                onBack={() => setSelectedCitizenId(null)}
              />
            ) : (
              <AdminCitizenList onSelectCitizen={(id) => setSelectedCitizenId(id)} />
            )
          ) : activeModule === 'ai-search' ? (
            <AdminAISearch />
          ) : (
            children
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 px-4 py-3 text-[11px] text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-1">
          <span>© 2026 Government of Odisha · SUCHETA Admin Portal · Authorised Personnel Only</span>
          <div className="flex items-center gap-2 text-slate-500 font-medium">
            <span className="text-amber-600 font-bold">DPDP Act §9</span>
            <span>·</span>
            <span>Helpline: 181</span>
            <span>·</span>
            <span>Childline: 1098</span>
          </div>
        </footer>
      </div>

    </div>
  );
};
