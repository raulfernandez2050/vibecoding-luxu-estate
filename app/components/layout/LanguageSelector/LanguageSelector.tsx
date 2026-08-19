'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslation } from '@/lib/i18n/LanguageContext';
import { SUPPORTED_LOCALES, Locale } from '@/lib/i18n/types';

export default function LanguageSelector() {
  const { locale, setLocale } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLocale = SUPPORTED_LOCALES.find((l) => l.code === locale) || SUPPORTED_LOCALES[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: Locale) => {
    setLocale(code);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-nordic-dark/10 dark:border-white/10 bg-white/80 dark:bg-white/5 text-nordic-dark dark:text-white text-xs font-medium hover:border-mosque hover:text-mosque transition-all cursor-pointer shadow-xs"
        aria-label="Select language"
      >
        <span className="text-sm leading-none">{currentLocale.flag}</span>
        <span className="uppercase tracking-wider font-semibold">{currentLocale.code}</span>
        <span className="material-icons text-xs text-nordic-muted transition-transform duration-200">
          {isOpen ? 'expand_less' : 'expand_more'}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 rounded-xl bg-white dark:bg-[#152e29] shadow-xl border border-nordic-dark/10 dark:border-white/10 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-nordic-muted/70 dark:text-white/40 border-b border-nordic-dark/5 dark:border-white/5 mb-1">
            Language
          </div>
          {SUPPORTED_LOCALES.map((item) => {
            const isSelected = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => handleSelect(item.code)}
                className={`w-full flex items-center justify-between px-3 py-1.5 text-xs text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-mosque/10 dark:bg-mosque/20 text-mosque font-semibold'
                    : 'text-nordic-dark dark:text-white hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base leading-none">{item.flag}</span>
                  <span>{item.nativeLabel}</span>
                </div>
                {isSelected && (
                  <span className="material-icons text-xs text-mosque">check</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
