import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export const LanguageToggle: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t.nav.language}
      className="glass flex items-center gap-2 rounded-full px-3.5 py-2.5 text-xs font-semibold tracking-label transition-colors hover:border-white/20"
    >
      <span className={language === 'pt' ? 'text-white' : 'text-text-subtle'}>PT</span>
      <span className="h-3 w-px bg-white/15" aria-hidden="true" />
      <span className={language === 'en' ? 'text-white' : 'text-text-subtle'}>EN</span>
    </button>
  );
};
