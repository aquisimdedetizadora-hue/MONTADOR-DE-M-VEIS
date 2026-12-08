import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ShieldCheck, Ruler, Sparkles } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { WhatsAppIcon } from './WhatsAppIcon';
import { ImageWithFallback } from './ImageWithFallback';

const HERO_IMAGE = '/src/assets/images/hero_montador_moveis_1796718443204.jpg';

export const HeroSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="inicio"
      className="relative bg-white border-b border-[#E2E8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            {/* Clean unboxed commitment indicator */}
            <p className="text-xs sm:text-sm font-medium text-[#0F294A] tracking-tight mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{SITE_CONFIG.profession}</span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                ·
              </span>
              <span>{SITE_CONFIG.region}</span>
              <span aria-hidden="true" className="text-[#94A3B8]">
                ·
              </span>
              <span>Compromisso com a qualidade</span>
            </p>

            <h1 className="font-display text-[2.15rem] sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.08] text-[#0A0F1A] text-balance">
              Montagem de móveis com qualidade, precisão e profissionalismo.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
              Seu móvel montado com cuidado, segurança e acabamento impecável.
              Atendimento residencial e comercial.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-12 text-sm font-semibold text-white bg-[#0F294A] hover:bg-[#091B33] rounded-lg transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-12 text-sm font-semibold text-[#0A0F1A] bg-white border border-[#CBD5E1] hover:border-[#0F294A] hover:bg-[#F8FAFC] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] focus-visible:ring-offset-2"
              >
                <span>Conhecer meus serviços</span>
                <ArrowDownRight className="w-4 h-4 text-[#475569]" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet Professional Commitment Strip */}
            <div className="mt-10 pt-7 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-start gap-2.5">
                <Ruler className="w-4 h-4 text-[#0F294A] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-[#334155]">
                  Alinhamento e nivelamento técnico
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#0F294A] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-[#334155]">
                  Fixação segura para sua família
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#0F294A] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-medium text-[#334155]">
                  Cuidado com pisos e limpeza final
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Craftsmanship Photo */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9] aspect-[4/3] lg:aspect-auto lg:min-h-[480px]">
              <ImageWithFallback
                src={HERO_IMAGE}
                alt="Montador profissional ajustando dobradiça de guarda-roupa moderno com parafusadeira de precisão"
                loading="eager"
                className="w-full h-full object-cover object-center"
                fallbackLabel="Montagem profissional de móveis residenciais e comerciais"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0F1A]/65 via-[#0A0F1A]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div className="text-xs sm:text-sm font-medium tracking-tight">
                  <span>{SITE_CONFIG.professionalName}</span>
                  <span aria-hidden="true" className="mx-2 text-white/60">
                    ·
                  </span>
                  <span className="text-white/90">{SITE_CONFIG.region}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
