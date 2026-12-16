import React from 'react';

interface BrowserFrameProps {
  address: string;
  children: React.ReactNode;
}

/** Moldura de navegador para prints de sites e para o esqueleto dos cards vazios. */
export const BrowserFrame: React.FC<BrowserFrameProps> = ({ address, children }) => (
  <div className="overflow-hidden rounded-3xl border border-white/10 bg-bg-elevated shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
    <div className="flex items-center gap-3 border-b border-white/5 px-4 py-3" aria-hidden="true">
      <span className="flex gap-1.5">
        <i className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <i className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <i className="h-2.5 w-2.5 rounded-full bg-white/5" />
      </span>
      <span className="flex-1 truncate rounded-full border border-white/5 bg-white/[0.03] px-3 py-1 text-center font-mono text-[0.65rem] text-text-subtle">
        {address}
      </span>
    </div>
    <div className="relative aspect-16/10 overflow-hidden">{children}</div>
  </div>
);
