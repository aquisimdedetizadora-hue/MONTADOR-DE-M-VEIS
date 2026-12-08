import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { Expand, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GALLERY_FILTERS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/gallery';
import { getWhatsAppUrl } from '../config/site';
import { ImageWithFallback } from './ImageWithFallback';
import { WhatsAppIcon } from './WhatsAppIcon';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('todos');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  const filteredItems =
    activeCategory === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="trabalhos"
      className="bg-[#F8FAFC] py-20 lg:py-28 border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F294A] mb-3">
              Galeria de trabalhos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0F1A] text-balance">
              Acabamento limpo e alinhamento em cada ambiente.
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              Exemplos ilustrativos dos padrões de montagem residencial e
              corporativa realizados em quartos, salas, cozinhas e escritórios.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar galeria por ambiente"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E2E8F0] rounded-lg self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveCategory(filter.id)}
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

        {/* Responsive Architectural Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isFeaturedSpan =
              activeCategory === 'todos' && item.featured;
            return (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col ${
                  isFeaturedSpan ? 'md:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Ampliar imagem: ${item.title}`}
                  className={`relative w-full overflow-hidden bg-[#F1F5F9] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F294A] ${
                    isFeaturedSpan
                      ? 'aspect-[4/3] md:aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <ImageWithFallback
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    fallbackLabel={item.title}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0A0F1A]/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-[#0F294A] mb-1.5">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">
                        ·
                      </span>
                      <span className="text-[#64748B]">Padrão de acabamento</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#0A0F1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-[#0A0F1A]/80 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white rounded-xl overflow-hidden border border-[#E2E8F0]"
            >
              <div className="relative aspect-[4/3] bg-[#F1F5F9]">
                <ImageWithFallback
                  src={selectedItem.imageSrc}
                  alt={selectedItem.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackLabel={selectedItem.title}
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Fechar visualização"
                  className="absolute top-3 right-3 w-11 h-11 rounded-lg bg-[#0A0F1A]/80 hover:bg-[#0A0F1A] text-white flex items-center justify-center transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#0F294A] mb-1">
                    {selectedItem.categoryLabel}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#0A0F1A]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#475569]">
                    {selectedItem.description}
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 text-sm font-semibold text-white bg-[#0F294A] hover:bg-[#091B33] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Solicitar orçamento</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
