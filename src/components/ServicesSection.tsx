import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Wrench,
  DoorClosed,
  BedDouble,
  Tv,
  UtensilsCrossed,
  Briefcase,
  RefreshCw,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import {
  SERVICES,
  SERVICE_FILTERS,
  type ServiceCategory,
  type ServiceIconKey,
} from '../data/services';
import { getWhatsAppUrl } from '../config/site';

const ICON_MAP: Record<ServiceIconKey, React.FC<{ className?: string }>> = {
  wrench: Wrench,
  wardrobe: DoorClosed,
  bed: BedDouble,
  tv: Tv,
  kitchen: UtensilsCrossed,
  office: Briefcase,
  repeat: RefreshCw,
  layers: Layers,
};

export const ServicesSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('todos');
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  const filteredServices =
    activeFilter === 'todos'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="servicos" className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F294A] mb-3">
              Serviços especializados
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1A] text-balance">
              Soluções completas para cada ambiente da sua casa ou empresa.
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Do móvel novo comprado pela loja à desmontagem cuidadosa para
              mudanças, com ferramental adequado para cada material.
            </p>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="group"
            aria-label="Filtrar serviços por categoria"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg self-start lg:self-auto"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-2 min-h-10 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] ${
                    isActive
                      ? 'bg-[#0F294A] text-white'
                      : 'text-[#475569] hover:text-[#0A0F1A] hover:bg-[#F8FAFC]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredServices.map((service, idx) => {
            const IconComponent = ICON_MAP[service.icon];
            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group bg-white border border-[#E2E8F0] hover:border-[#0F294A]/40 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] text-[#0F294A] flex items-center justify-center">
                      <IconComponent className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-semibold text-[#64748B] tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#0A0F1A] mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F5F9]">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F294A] hover:text-[#0A0F1A] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] rounded-sm"
                  >
                    <span>Solicitar orçamento</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
