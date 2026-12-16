import React from 'react';
import { useReveal } from '../../hooks/useReveal';

interface SectionHeaderProps {
  number: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}

/** Cabeçalho de seção com o efeito "mask slide-up" do Voltage. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({ number, title, description, aside }) => {
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`mb-12 flex flex-col gap-10 md:mb-16 lg:flex-row lg:items-end lg:justify-between ${isVisible ? 'is-visible' : ''}`}
    >
      <div>
        <p className="label-v mask-label">{number}</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight md:text-5xl">
          <span className="mask-line">
            <span className="mask-inner" style={{ transitionDelay: '120ms' }}>{title}</span>
          </span>
        </h2>
        {description && (
          <p className="mask-label mt-4 max-w-2xl leading-[1.85] text-text-muted" style={{ transitionDelay: '240ms' }}>
            {description}
          </p>
        )}
      </div>
      {aside}
    </div>
  );
};
