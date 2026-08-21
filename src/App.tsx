import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { CitizenPortal } from './components/modules/CitizenPortal';
import { NirdharaModule } from './components/modules/NirdharaModule';
import { SathiModule } from './components/modules/SathiModule';
import { DrustiModule } from './components/modules/DrustiModule';
import { PrahariModule } from './components/modules/PrahariModule';
import { RakhyaModule } from './components/modules/RakhyaModule';
import { PravahaModule } from './components/modules/PravahaModule';
import { IntegrationTower } from './components/modules/IntegrationTower';
import { SchemesCatalog } from './components/modules/SchemesCatalog';
import { PublicDashboard } from './components/modules/PublicDashboard';
import { SuchetaSahayakModal } from './components/ai/SuchetaSahayakModal';
import { AdminLoginScreen } from './components/admin/AdminLoginScreen';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { OdishaLogo } from './components/common/OdishaLogo';
import { Sparkles, Mic, X } from 'lucide-react';

function MainContent() {
  const {
    activeModule,
    portalSection,
    isAdminAuthenticated,
    setIsAssistantOpen,
    toasts,
    removeToast,
    language,
    fontSize,
    highContrast,
  } = useApp();

  // Apply font size and high-contrast to document root
  React.useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('font-sm', 'font-md', 'font-lg');
    root.classList.add(`font-${fontSize}`);
  }, [fontSize]);

  React.useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'citizen':    return <CitizenPortal />;
      case 'dashboard':  return null;
      case 'citizens':   return null;
      case 'nirdhara':   return <NirdharaModule />;
      case 'sathi':      return <SathiModule />;
      case 'drusti':     return <DrustiModule />;
      case 'prahari':    return <PrahariModule />;
      case 'rakhya':     return <RakhyaModule />;
      case 'pravaha':    return <PravahaModule />;
      case 'schemes':    return <SchemesCatalog />;
      case 'integrations': return <IntegrationTower />;
      case 'transparency': return <PublicDashboard />;
      default:           return <CitizenPortal />;
    }
  };

  // ── Admin: show login screen if not yet authenticated ─────────────────────
  if (portalSection === 'admin' && !isAdminAuthenticated) {
    return (
      <>
        <AdminLoginScreen />
        {/* Toasts still work on the login screen */}
        <div className="fixed bottom-6 left-6 z-50 space-y-2 max-w-sm pointer-events-none">
          {toasts.map(toast => (
            <div
              key={toast.id}
              className={`pointer-events-auto p-3.5 rounded-2xl text-xs font-semibold shadow-lg border flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-200 ${
                toast.type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : toast.type === 'warning' ? 'bg-amber-50 border-amber-300 text-amber-900'
                : toast.type === 'error' ? 'bg-rose-50 border-rose-300 text-rose-900'
                : 'bg-white border-slate-300 text-slate-800'
              }`}
            >
              <span>{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </>
    );
  }

  // ── Admin: authenticated — light shell with sidebar dashboard ────────────
  if (portalSection === 'admin' && isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500 selection:text-white antialiased">
        <AdminDashboard>
          {renderActiveModule()}
        </AdminDashboard>

        <SuchetaSahayakModal />

        {/* Toasts — light style for admin */}
        <div className="fixed bottom-6 left-6 z-50 space-y-2 max-w-sm pointer-events-none">
          {toasts.map(toast => (
            <div
              key={toast.id}
              className={`pointer-events-auto p-3.5 rounded-2xl text-xs font-semibold shadow-lg border flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-200 ${
                toast.type === 'success' ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : toast.type === 'warning' ? 'bg-amber-50 border-amber-300 text-amber-900'
                : toast.type === 'error' ? 'bg-rose-50 border-rose-300 text-rose-900'
                : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <span>{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── Citizen portal ─────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-800 flex flex-col selection:bg-orange-500 selection:text-white antialiased">
      <Navbar />

      <main id="main-content" className="flex-1 px-3 sm:px-6 py-6 max-w-7xl mx-auto w-full">
        {renderActiveModule()}
      </main>

      {/* Floating AI Voice Assistant Quick Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAssistantOpen(true)}
          className="group relative flex items-center gap-2.5 bg-gradient-to-r from-orange-700 via-amber-700 to-orange-800 hover:from-orange-600 hover:to-amber-600 text-white font-bold px-4 py-3 rounded-full shadow-xl hover:shadow-orange-700/25 transition-all transform hover:-translate-y-0.5 active:scale-95 border border-white/20 cursor-pointer"
          title="Open SUCHeTa Sahayak Voice AI Assistant"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white"></span>
          </span>
          <Sparkles className="w-5 h-5 text-amber-200 animate-spin" style={{ animationDuration: '8s' }} />
          <span className="text-sm font-black hidden sm:inline tracking-wide">
            {language === 'or' ? 'ସୁଚେତା ସହାୟକ (AI Voice)' : 'SUCHeTa Sahayak AI'}
          </span>
          <Mic className="w-4 h-4 text-amber-200" />
        </button>
      </div>

      {/* SUCHeTa Sahayak Voice Assistant Modal */}
      <SuchetaSahayakModal />

      {/* Toast Notifications */}
      <div className="fixed bottom-6 left-6 z-50 space-y-2 max-w-sm pointer-events-none">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-2xl text-xs font-semibold shadow-lg border flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-200 ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-emerald-700/5'
                : toast.type === 'warning'
                ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-amber-700/5'
                : toast.type === 'error'
                ? 'bg-rose-50 border-rose-300 text-rose-900 shadow-rose-700/5'
                : 'bg-white border-slate-300 text-slate-800 shadow-slate-700/5'
            }`}
          >
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Official Odisha WCD Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-xs py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-white rounded-xl shadow-md border border-slate-700">
                <OdishaLogo size="sm" className="w-9 h-9" />
              </div>
              <div>
                <span className="font-extrabold text-amber-400 text-sm tracking-wide block">SUCHETA ODISHA</span>
                <span className="text-slate-400 text-xs font-medium">Department of Women & Child Development and Mission Shakti, Govt of Odisha</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-semibold text-slate-300">
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">DPDP Act §9 Compliant</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">Juvenile Justice Act §74</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">GIGW 3.0 Standard</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-lg border border-slate-700">WCD Odisha 2026</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
            <p>
              © 2026 Government of Odisha. Designed & architected for 1.25 Crore Women, Children & Frontline Workers across all 30 Districts.
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-amber-400 font-bold">Women Helpline: 181</span>
              <span>•</span>
              <span className="text-emerald-400 font-bold">Childline: 1098</span>
              <span>•</span>
              <span className="text-sky-400 font-bold">Subhadra: 155335</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
