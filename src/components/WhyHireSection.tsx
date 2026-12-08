import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { DIFFERENTIALS } from '../data/differentials';
import { getWhatsAppUrl } from '../config/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WhyHireSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section id="diferenciais" className="bg-white py-20 lg:py-28 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F294A] mb-3">
              Padrão de atendimento
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1A] text-balance">
              Por que me contratar?
            </h2>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Uma montagem mal executada compromete portas, gavetas e a vida
              útil do móvel. Meu trabalho une técnica, cuidado com o seu imóvel
              e respeito ao combinado do primeiro contato até a entrega final.
            </p>

            <div className="mt-8">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-11 text-sm font-semibold text-white bg-[#0A0F1A] hover:bg-[#0F294A] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Tirar dúvidas pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Numbered Architectural List */}
          <div className="lg:col-span-7 border-b border-[#E2E8F0]">
            {DIFFERENTIALS.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-7 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-sm font-bold text-[#0F294A] tabular-nums">
                    {item.index}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0A0F1A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
