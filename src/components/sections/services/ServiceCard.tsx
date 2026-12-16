import React from 'react';
import { ArrowUpRight, Check, Code2, LayoutTemplate, MonitorSmartphone } from 'lucide-react';
import { StatusBadge } from '../../ui/StatusBadge';
import type { Service } from '../../../types';

const icons: Record<Service['icon'], React.FC<{ size?: number }>> = {
  landing: LayoutTemplate,
  institutional: MonitorSmartphone,
  system: Code2,
};

interface ServiceCardLabels {
  idealFor: string;
  priceFrom: string;
  priceOnRequest: string;
  popular: string;
  cta: string;
}

interface ServiceCardProps {
  service: Service;
  labels: ServiceCardLabels;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, labels }) => {
  const Icon = icons[service.icon];
  const highlightStyle = service.highlight
    ? 'border-violet-400/30! shadow-[0_0_40px_rgba(139,92,246,0.18),inset_0_1px_0_rgba(255,255,255,0.1)]!'
    : '';

  return (
    <article className={`glass-card glass-card-hover flex h-full flex-col p-7 md:p-8 ${highlightStyle}`}>
      <div className="flex items-start justify-between gap-4">
        <span className="icon-tile" aria-hidden="true">
          <Icon size={20} />
        </span>
        {service.highlight && <StatusBadge tone="blue">{labels.popular}</StatusBadge>}
      </div>

      <h3 className="mt-6 text-xl font-semibold tracking-tight">{service.title}</h3>
      <p className="mt-3 text-sm leading-7 text-text-muted">{service.description}</p>

      <p className="mt-5 text-xs leading-6 text-text-subtle">
        <span className="font-semibold uppercase tracking-label text-violet-300">{labels.idealFor}: </span>
        {service.idealFor}
      </p>

      <ul className="mt-6 grid gap-3 border-t border-white/5 pt-6">
        {service.deliverables.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
            <Check size={16} className="mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
        {service.priceFrom ? (
          <p>
            <span className="micro-v block">{labels.priceFrom}</span>
            <span className="mt-1 block bg-linear-to-b from-white to-blue-200 bg-clip-text text-2xl font-semibold tracking-tight text-transparent">
              {service.priceFrom}
            </span>
          </p>
        ) : (
          <p className="micro-v">{labels.priceOnRequest}</p>
        )}
        <a href="#contact" className="btn btn-outline">
          {labels.cta}
          <ArrowUpRight size={14} className="arrow" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};
