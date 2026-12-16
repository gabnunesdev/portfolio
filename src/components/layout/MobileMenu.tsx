import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';

interface NavLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  id: string;
  links: NavLink[];
  ctaLabel: string;
  resumeLabel: string;
  resumeUrl: string;
  onNavigate: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ id, links, ctaLabel, resumeLabel, resumeUrl, onNavigate }) => (
  <div id={id} className="border-t border-white/5 bg-black/90 backdrop-blur-xl lg:hidden">
    <nav className="container-v flex flex-col gap-1 py-6">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          className="rounded-2xl px-4 py-3 text-sm font-medium uppercase tracking-nav text-text-soft transition-colors hover:bg-white/5 hover:text-white"
        >
          {link.label}
        </a>
      ))}
      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/5 pt-6">
        <a href="#contact" onClick={onNavigate} className="btn btn-sm">
          {ctaLabel}
          <ArrowUpRight size={16} className="arrow" aria-hidden="true" />
        </a>
        <a href={resumeUrl} download className="btn btn-outline">
          <Download size={14} aria-hidden="true" />
          {resumeLabel}
        </a>
        <LanguageToggle />
      </div>
    </nav>
  </div>
);
