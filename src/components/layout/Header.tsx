import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Logo } from './Logo';
import { LanguageToggle } from './LanguageToggle';
import { MobileMenu } from './MobileMenu';

const MENU_ID = 'mobile-menu';

export const Header: React.FC = () => {
  const { t } = useLanguage();
  const { profile } = t.data;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.websites, href: '#websites' },
    { label: t.nav.projects, href: '#projects' },
    { label: t.nav.about, href: '#about' },
    { label: t.nav.experience, href: '#experience' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 animate-nav-drop transition-colors duration-500 ${
        isScrolled || isMenuOpen ? 'border-b border-white/5 bg-black/55 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="container-v flex h-20 items-center justify-between gap-6">
        <Logo name={profile.name.split(' ').slice(0, 2).join(' ')} tagline={profile.role} />

        <nav className="glass hidden items-center gap-1 rounded-full px-3 py-2 lg:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-nav text-text-soft transition-all duration-500 hover:bg-violet-500/10 hover:text-white hover:shadow-[0_0_28px_rgba(139,92,246,0.22)]"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 h-px w-0 -translate-x-1/2 bg-linear-to-r from-transparent via-violet-300 to-transparent transition-all duration-500 group-hover:w-3/4" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle />
          <a href={profile.resumeUrl} download aria-label={t.hero.resume} title={t.hero.resume} className="glass grid h-10 w-10 place-items-center rounded-full text-text-soft transition-colors hover:text-white">
            <Download size={16} aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-sm">
            {t.nav.cta}
            <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="glass grid h-11 w-11 place-items-center rounded-full lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls={MENU_ID}
          aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.menu}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMenuOpen && (
        <MobileMenu
          id={MENU_ID}
          links={links}
          ctaLabel={t.nav.cta}
          resumeLabel={t.hero.resume}
          resumeUrl={profile.resumeUrl}
          onNavigate={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};
