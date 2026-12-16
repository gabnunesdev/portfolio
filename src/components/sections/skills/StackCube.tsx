import React from 'react';
import { Zap } from 'lucide-react';
import type { StackFace } from '../../../types';

const faceColors = [
  { text: '#A78BFA', border: 'rgba(139,92,246,0.2)', glow: 'rgba(139,92,246,0.1)' },
  { text: '#E879F9', border: 'rgba(217,70,239,0.2)', glow: 'rgba(217,70,239,0.1)' },
  { text: '#C084FC', border: 'rgba(168,85,247,0.2)', glow: 'rgba(168,85,247,0.1)' },
  { text: '#C4B5FD', border: 'rgba(167,139,250,0.2)', glow: 'rgba(167,139,250,0.1)' },
];

interface StackCubeProps {
  faces: StackFace[];
}

/** Cubo de 4 faces girando 360° em 24s, levemente inclinado. Pausa no hover. */
export const StackCube: React.FC<StackCubeProps> = ({ faces }) => (
  <div className="cube-scene mx-auto flex shrink-0 justify-center py-6 lg:mx-0 lg:mr-16" aria-hidden="true">
    <div className="cube">
      {faces.slice(0, 4).map((face, index) => {
        const color = faceColors[index];
        return (
          <div
            key={face.title}
            className="cube-face"
            style={{ '--face-border': color.border, '--face-glow': color.glow } as React.CSSProperties}
          >
            <div className="flex items-center justify-between font-semibold tracking-[0.1em]" style={{ color: color.text }}>
              {String(index + 1).padStart(2, '0')}
              <Zap size={18} className="fill-current drop-shadow-[0_0_8px_currentColor]" />
            </div>
            <p className="mt-3.5 text-xl font-bold uppercase leading-[1.05] tracking-tight">{face.title}</p>
            <p className="mt-2 text-xs leading-relaxed text-text-muted">{face.text}</p>
            <div className="mt-auto flex flex-wrap gap-1.5">
              {face.tags.map((tag) => (
                <i key={tag} className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-1 text-[9px] not-italic uppercase tracking-[0.12em] text-text-soft">
                  {tag}
                </i>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
