import React from 'react';
import { MapPin } from 'lucide-react';
import { publicUrl } from '../../../lib/publicUrl';
import type { Profile } from '../../../types';

interface CurrentRoleCardProps {
  profile: Profile;
}

export const CurrentRoleCard: React.FC<CurrentRoleCardProps> = ({ profile }) => (
  <aside
    aria-label={profile.current.heading}
    className="gradient-border relative overflow-hidden rounded-[1.75rem] p-7 shadow-[0_24px_64px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out hover:-translate-y-2 md:p-8"
  >
    <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-violet-500 opacity-[0.13] blur-[85px]" />

    <div className="relative flex items-center gap-4">
      <img
        src={publicUrl('about-pic.png')}
        alt={profile.name}
        width={64}
        height={64}
        className="h-16 w-16 rounded-2xl border border-violet-400/40 object-cover object-top shadow-[0_0_24px_rgba(124,58,237,0.28)]"
      />
      <div>
        <p className="micro-v text-violet-300!">{profile.current.heading}</p>
        <p className="mt-1 text-xl font-semibold tracking-tight">{profile.current.company}</p>
        <p className="text-sm text-text-muted">
          {profile.current.role} · {profile.current.period}
        </p>
      </div>
    </div>

    <ul className="relative mt-7 grid gap-4 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-0.5 before:bg-linear-to-b before:from-blue-500/50 before:to-transparent">
      {profile.current.items.map((item) => (
        <li key={item} className="relative pl-8 text-sm font-medium text-slate-200">
          <span className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-blue-400 bg-surface-blue shadow-[0_0_12px_rgba(96,165,250,0.6)]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>

    {profile.location && (
      <p className="relative mt-7 flex items-center gap-2 border-t border-white/5 pt-5 text-xs uppercase tracking-nav text-text-subtle">
        <MapPin size={14} aria-hidden="true" />
        {profile.location}
      </p>
    )}
  </aside>
);
