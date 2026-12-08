export const SITE_CONFIG = {
  professionalName: 'Gabriel Henrique',
  profession: 'Montador de Móveis',
  region: 'Matupá - MT e região',
  whatsappNumber: '5566992557597',
  whatsappDisplay: '(66) 99255-7597',
  whatsappDefaultMessage:
    'Olá! Encontrei seu site e gostaria de solicitar um orçamento para montagem de móveis.',
  /**
   * Configuração do Instagram:
   * Quando o perfil estiver pronto para divulgação, preencha `url` com o link completo
   * (ex: 'https://www.instagram.com/gabrielhenrique.montagem') e ajuste `handle`.
   */
  instagram: {
    handle: '@gabrielhenrique.moveis',
    url: '',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.whatsappDefaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
