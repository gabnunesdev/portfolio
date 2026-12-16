import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { profile } = t.data;

  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="container-v flex flex-col items-center justify-between gap-4 py-8 text-xs text-text-faint md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t.footer.rights}
        </p>
        <p className="uppercase tracking-nav text-text-subtle">{t.footer.tagline}</p>
        <a href="#top" className="inline-flex items-center gap-2 uppercase tracking-nav transition-colors hover:text-white">
          {t.footer.backToTop}
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
