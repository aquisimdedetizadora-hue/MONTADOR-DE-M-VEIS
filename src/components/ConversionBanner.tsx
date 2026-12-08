import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { getWhatsAppUrl, SITE_CONFIG } from '../config/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ConversionBanner: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="bg-[#081221] text-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-xl border border-white/15 bg-[#0C1B31] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#93C5FD] mb-3">
              {SITE_CONFIG.region}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white text-balance">
              Precisando montar seus móveis?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
              Entre em contato agora e solicite seu orçamento. Atendimento
              rápido e personalizado pelo WhatsApp.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 min-h-12 text-sm sm:text-base font-semibold text-[#081221] bg-white hover:bg-[#F1F5F9] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C1B31]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Falar com o montador agora</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
