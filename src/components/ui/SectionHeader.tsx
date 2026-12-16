import React from 'react';
import { Reveal } from './Reveal';

interface SectionHeaderProps {
  number: string;
  title: string;
  description?: string;
  aside?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ number, title, description, aside }) => (
  <Reveal className="mb-12 flex flex-col gap-6 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <p className="label-v">{number}</p>
      <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.15] tracking-tight md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-[1.85] text-text-muted">{description}</p>
      )}
    </div>
    {aside}
  </Reveal>
);
