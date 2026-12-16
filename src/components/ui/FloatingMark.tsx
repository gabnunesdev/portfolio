import React from 'react';
import { publicUrl } from '../../lib/publicUrl';

/** Logo flutuando sobre um pedestal de luz pulsante (micro-animação do DS). */
export const FloatingMark: React.FC = () => (
  <div className="mx-auto mb-10 flex w-fit flex-col items-center" aria-hidden="true">
    <img src={publicUrl('gabdev-logo-voltage.svg')} alt="" className="bolt-float h-16 w-auto md:h-20" />
    <div className="pedestal-pulse mt-5 h-[18px] w-[120px]" />
  </div>
);
