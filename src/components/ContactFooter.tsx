import React, { useState } from 'react';
import { MapPin, Phone, Instagram, Check } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/site';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ContactFooter: React.FC = () => {
  const [copiedInstagram, setCopiedInstagram] = useState(false);
  const whatsappUrl = getWhatsAppUrl();
  const hasInstagramUrl = SITE_CONFIG.instagram.url.trim().length > 0;

  const handleInstagramFallbackClick = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE_CONFIG.instagram.handle).catch(() => {});
    }
    setCopiedInstagram(true);
    window.setTimeout(() => setCopiedInstagram(false), 2400);
  };

  return (
    <footer id="contato" className="bg-white border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0F1A]">
              {SITE_CONFIG.professionalName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#0F294A]">
              {SITE_CONFIG.profession}
            </p>
            <p className="mt-4 text-sm text-[#475569] leading-relaxed max-w-sm">
              Montagem, desmontagem e instalação de móveis residenciais e
              comerciais com precisão, cuidado e pontualidade.
            </p>

            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 text-sm font-semibold text-white bg-[#0F294A] hover:bg-[#091B33] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] focus-visible:ring-offset-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Solicitar orçamento pelo WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {/* WhatsApp Card */}
            <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC]">
              <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] text-[#0F294A] flex items-center justify-center mb-4">
                <Phone className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-sm font-semibold text-[#0A0F1A]">
                WhatsApp
              </h3>
              <p className="mt-1 text-sm font-medium text-[#334155] tabular-nums">
                {SITE_CONFIG.whatsappDisplay}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs font-semibold text-[#0F294A] hover:underline"
              >
                Iniciar conversa agora
              </a>
            </div>

            {/* Region Card */}
            <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC]">
              <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] text-[#0F294A] flex items-center justify-center mb-4">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-sm font-semibold text-[#0A0F1A]">
                Região de atendimento
              </h3>
              <p className="mt-1 text-sm font-medium text-[#334155]">
                {SITE_CONFIG.region}
              </p>
              <p className="mt-3 text-xs text-[#64748B]">
                Atendimento residencial e comercial
              </p>
            </div>

            {/* Instagram Card (Prepared for configuration) */}
            <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC]">
              <div className="w-9 h-9 rounded-lg bg-white border border-[#E2E8F0] text-[#0F294A] flex items-center justify-center mb-4">
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-sm font-semibold text-[#0A0F1A]">
                Instagram
              </h3>
              <p className="mt-1 text-sm font-medium text-[#334155]">
                {SITE_CONFIG.instagram.handle}
              </p>
              {hasInstagramUrl ? (
                <a
                  href={SITE_CONFIG.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-xs font-semibold text-[#0F294A] hover:underline"
                >
                  Acessar perfil
                </a>
              ) : (
                <button
                  type="button"
                  onClick={handleInstagramFallbackClick}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F294A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] rounded-sm"
                >
                  {copiedInstagram ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Usuário copiado</span>
                    </>
                  ) : (
                    <span>Perfil em configuração</span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Footer Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.professionalName} ·{' '}
            {SITE_CONFIG.profession} · {SITE_CONFIG.region}
          </p>
          <nav aria-label="Links do rodapé" className="flex flex-wrap items-center gap-5">
            <a href="#inicio" className="hover:text-[#0A0F1A] transition-colors">
              Início
            </a>
            <a href="#servicos" className="hover:text-[#0A0F1A] transition-colors">
              Serviços
            </a>
            <a href="#diferenciais" className="hover:text-[#0A0F1A] transition-colors">
              Diferenciais
            </a>
            <a href="#trabalhos" className="hover:text-[#0A0F1A] transition-colors">
              Trabalhos
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
