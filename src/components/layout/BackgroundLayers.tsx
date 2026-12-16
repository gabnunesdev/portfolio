import React from 'react';

/** Camadas fixas do Voltage: orbs de luz, grid sutil, vinheta e fade no topo. */
export const BackgroundLayers: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
    <div className="absolute -left-32 -top-24 h-136 w-136 rounded-full bg-violet-500/16 blur-[130px]" />
    <div className="absolute -right-32 top-[40%] h-120 w-120 rounded-full bg-cyan-400/8 blur-[130px]" />
    <div
      className="absolute inset-0 opacity-[0.045] mix-blend-screen"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)',
        backgroundSize: '4rem 4rem',
      }}
    />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.74)_100%)]" />
    <div className="absolute inset-x-0 top-0 h-48 bg-linear-to-b from-white/[0.035] to-transparent" />
  </div>
);
