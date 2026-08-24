import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Role, SupportedLanguage, Person, Household } from '../types';
import { SYNTHETIC_CITIZENS, SYNTHETIC_HOUSEHOLD } from '../data/mockData';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  role: Role;
  setRole: (role: Role) => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  portalSection: 'citizen' | 'admin';
  setPortalSection: (sec: 'citizen' | 'admin') => void;
  fontSize: 'sm' | 'md' | 'lg';
  setFontSize: (size: 'sm' | 'md' | 'lg') => void;
  highContrast: boolean;
  setHighContrast: (hc: boolean | ((prev: boolean) => boolean)) => void;
  activeModule: string;
  setActiveModule: (module: string) => void;
  isAssistantOpen: boolean;
  setIsAssistantOpen: (open: boolean) => void;
  isOffline: boolean;
  setIsOffline: (offline: boolean) => void;
  currentCitizen: Person;
  setCurrentCitizen: (citizen: Person) => void;
  currentHousehold: Household;
  citizenActiveTab: 'profile' | 'details' | 'dbt' | 'schemes' | 'grievances' | 'faqs';
  setCitizenActiveTab: (tab: 'profile' | 'details' | 'dbt' | 'schemes' | 'grievances' | 'faqs') => void;
  isAdminAuthenticated: boolean;
  setIsAdminAuthenticated: (v: boolean) => void;
  isCitizenAuthenticated: boolean;
  setIsCitizenAuthenticated: (v: boolean) => void;
  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('citizen');
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [portalSection, setPortalSection] = useState<'citizen' | 'admin'>('citizen');
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [activeModule, setActiveModule] = useState<string>('citizen');
  const [isAssistantOpen, setIsAssistantOpen] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [currentCitizen, setCurrentCitizen] = useState<Person>(SYNTHETIC_CITIZENS[0]);
  const [currentHousehold] = useState<Household>(SYNTHETIC_HOUSEHOLD);
  const [citizenActiveTab, setCitizenActiveTab] = useState<'profile' | 'details' | 'dbt' | 'schemes' | 'grievances' | 'faqs'>('schemes');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isCitizenAuthenticated, setIsCitizenAuthenticated] = useState<boolean>(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (
    message: string,
    type: 'success' | 'info' | 'warning' | 'error' = 'info'
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        role,
        setRole,
        language,
        setLanguage,
        portalSection,
        setPortalSection,
        fontSize,
        setFontSize,
        highContrast,
        setHighContrast,
        activeModule,
        setActiveModule,
        isAssistantOpen,
        setIsAssistantOpen,
        isOffline,
        setIsOffline,
        currentCitizen,
        setCurrentCitizen,
        currentHousehold,
        citizenActiveTab,
        setCitizenActiveTab,
        isAdminAuthenticated,
        setIsAdminAuthenticated,
        isCitizenAuthenticated,
        setIsCitizenAuthenticated,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
