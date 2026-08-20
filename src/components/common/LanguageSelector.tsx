import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Globe, Check, ChevronDown, Languages, Sparkles } from 'lucide-react';
import { SUPPORTED_LANGUAGES, LanguageOption, TRANSLATIONS, getTranslation } from '../../data/translations';
import { SupportedLanguage } from '../../types';

interface LanguageSelectorProps {
  variant?: 'compact' | 'full' | 'navbar-pill' | 'mobile';
  className?: string;
  onLanguageChange?: (lang: SupportedLanguage) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'compact',
  className = '',
  onLanguageChange
}) => {
  const { language, setLanguage, addToast } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentOption = SUPPORTED_LANGUAGES.find(l => l.code === language) || SUPPORTED_LANGUAGES[0];

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSelectLanguage = (option: LanguageOption) => {
    if (option.code === language) {
      setIsOpen(false);
      return;
    }

    setLanguage(option.code);
    const toastMessage = TRANSLATIONS[option.code]?.langChangedToast || `Language set to ${option.name}`;
    addToast(toastMessage, 'success');

    if (onLanguageChange) {
      onLanguageChange(option.code);
    }
    setIsOpen(false);
  };

  // 1. MOBILE DRAWER VARIANT
  if (variant === 'mobile') {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 px-1 py-1">
          <span className="flex items-center gap-1.5">
            <Languages className="w-3.5 h-3.5 text-amber-500" />
            <span>{getTranslation(language, 'selectLanguage')}</span>
          </span>
          <span className="text-[10px] font-mono text-slate-500 uppercase">{language.toUpperCase()}</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {SUPPORTED_LANGUAGES.map((opt) => {
            const isSelected = opt.code === language;
            return (
              <button
                key={opt.code}
                onClick={() => handleSelectLanguage(opt)}
                className={`py-2 px-2 rounded-xl text-center flex flex-col items-center justify-center gap-0.5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-extrabold shadow-xs'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80 hover:text-white font-medium'
                }`}
              >
                <span className="text-xs font-bold">{opt.nativeName}</span>
                <span className={`text-[9px] ${isSelected ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                  {opt.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. NAVBAR PROMINENT PILL VARIANT (Directly in main navbar)
  if (variant === 'navbar-pill') {
    return (
      <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
        <button
          type="button"
          id="language-dropdown-toggle-navbar"
          onClick={() => setIsOpen(!isOpen)}
          aria-haspopup="true"
          aria-expanded={isOpen}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer shadow-2xs ${
            isOpen
              ? 'bg-amber-50 border-amber-300 text-amber-900 ring-2 ring-amber-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 border-slate-300/80 text-slate-800'
          }`}
          title="Switch Portal Language (English / ଓଡ଼ିଆ / हिन्दी)"
        >
          <Languages className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          <span className="font-extrabold text-slate-900">{currentOption.nativeName}</span>
          <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full mt-1.5 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150 divide-y divide-slate-100">
            <div className="px-3.5 py-1.5 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>{getTranslation(language, 'selectLanguage')}</span>
              <Sparkles className="w-3 h-3 text-amber-500" />
            </div>

            <div className="py-1 space-y-0.5 px-1.5">
              {SUPPORTED_LANGUAGES.map((opt) => {
                const isSelected = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    onClick={() => handleSelectLanguage(opt)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left transition-all cursor-pointer group ${
                      isSelected
                        ? 'bg-amber-50 text-amber-950 font-bold border border-amber-200'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{opt.flagSymbol}</span>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 group-hover:text-amber-700">
                            {opt.nativeName}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">({opt.name})</span>
                        </div>
                        <span className="text-[10px] text-slate-500 block leading-tight">
                          {opt.scriptLabel}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="p-1 rounded-full bg-amber-500 text-slate-950">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="px-3.5 pt-2 text-[10px] text-slate-400 leading-tight">
              Switching translates all headers, schemes, forms, and search indexes.
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. COMPACT UTILITY BAR DROPDOWN VARIANT (Default)
  return (
    <div ref={dropdownRef} className={`relative inline-block text-left ${className}`}>
      <button
        type="button"
        id="language-dropdown-toggle-topbar"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className={`flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-bold border transition-colors cursor-pointer ${
          isOpen
            ? 'bg-amber-500 text-slate-950 border-amber-400'
            : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 hover:text-white'
        }`}
        title="Select Language (English / ଓଡ଼ିଆ / हिन्दी)"
      >
        <Globe className="w-3 h-3 text-amber-400 shrink-0" />
        <span>{currentOption.nativeName}</span>
        <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-60 bg-slate-900 rounded-xl shadow-2xl border border-slate-700 py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100 divide-y divide-slate-800">
          <div className="px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
            {getTranslation(language, 'selectLanguage')}
          </div>

          <div className="py-1 space-y-0.5 px-1">
            {SUPPORTED_LANGUAGES.map((opt) => {
              const isSelected = opt.code === language;
              return (
                <button
                  key={opt.code}
                  onClick={() => handleSelectLanguage(opt)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'text-slate-200 hover:bg-slate-800 hover:text-white font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{opt.flagSymbol}</span>
                    <div>
                      <span className="text-xs font-bold block">{opt.nativeName}</span>
                      <span className={`text-[10px] block ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                        {opt.name} &bull; {opt.scriptLabel}
                      </span>
                    </div>
                  </div>

                  {isSelected && <Check className="w-3.5 h-3.5 text-slate-950 font-black shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
