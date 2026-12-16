import React from 'react';
import { publicUrl } from '../../lib/publicUrl';

interface LogoProps {
  name: string;
  tagline: string;
}

export const Logo: React.FC<LogoProps> = ({ name, tagline }) => (
  <a href="#top" className="flex items-center gap-3.5" aria-label={name}>
    <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-400/45 bg-white/[0.045] shadow-[0_0_24px_rgba(124,58,237,0.28)] backdrop-blur-xl">
      <img src={publicUrl('gabdev-logo-voltage.svg')} alt="" className="h-5 w-auto" />
    </span>
    <span className="hidden sm:block">
      <b className="block text-sm font-semibold uppercase tracking-logo">{name}</b>
      <small className="mt-1 block text-[0.625rem] font-medium uppercase tracking-[0.42em] text-text-muted">
        {tagline}
      </small>
    </span>
  </a>
);
