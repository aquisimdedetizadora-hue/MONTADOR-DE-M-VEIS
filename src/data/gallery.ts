export type GalleryCategory =
  | 'todos'
  | 'quartos'
  | 'salas'
  | 'cozinhas'
  | 'escritorios';

export interface GalleryItem {
  id: string;
  title: string;
  categoryLabel: string;
  category: Exclude<GalleryCategory, 'todos'>;
  description: string;
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
}

export const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os ambientes' },
  { id: 'quartos', label: 'Quartos' },
  { id: 'salas', label: 'Salas e painéis' },
  { id: 'cozinhas', label: 'Cozinhas' },
  { id: 'escritorios', label: 'Escritórios' },
];

/**
 * Estrutura preparada para substituição por fotografias reais dos trabalhos.
 * Para atualizar uma foto, basta colocar o arquivo em `public/images/` (ou `src/assets/images/`)
 * e alterar a propriedade `imageSrc` correspondente abaixo.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'cozinha-planejada',
    title: 'Cozinha planejada e módulos superiores',
    categoryLabel: 'Cozinhas',
    category: 'cozinhas',
    description:
      'Montagem completa de armários superiores, torre de eletros e balcão inferior com alinhamento fino de frentes e gavetas.',
    imageSrc: '/src/assets/images/galeria_cozinha_planejada_1796718444066.jpg',
    imageAlt:
      'Cozinha moderna com armários grafite e madeira montados com alinhamento preciso',
    featured: true,
  },
  {
    id: 'guarda-roupa-moderno',
    title: 'Guarda-roupa de piso ao teto',
    categoryLabel: 'Quartos',
    category: 'quartos',
    description:
      'Estruturação completa com nivelamento de base, regulagem de dobradiças e alinhamento simétrico das portas.',
    imageSrc: '/src/assets/images/galeria_guarda_roupa_1796718444091.jpg',
    imageAlt:
      'Guarda-roupa moderno cinza claro e madeira instalado em quarto residencial',
  },
  {
    id: 'painel-rack-sala',
    title: 'Painel ripado e rack suspenso',
    categoryLabel: 'Salas e painéis',
    category: 'salas',
    description:
      'Fixação nivelada em parede de alvenaria com suporte reforçado, passagem limpa de cabos e rack suspenso centralizado.',
    imageSrc: '/src/assets/images/galeria_painel_rack_1796718444393.jpg',
    imageAlt:
      'Sala moderna com painel ripado de madeira para TV e rack suspenso branco e preto',
  },
  {
    id: 'cama-cabeceira',
    title: 'Cama, cabeceira e mesas de apoio',
    categoryLabel: 'Quartos',
    category: 'quartos',
    description:
      'Montagem firme de estrutura de cama de madeira, fixação de painel de cabeceira e alinhamento das mesas laterais.',
    imageSrc: '/src/assets/images/galeria_cama_cabeceira_1796718445611.jpg',
    imageAlt:
      'Quarto de casal moderno com cama de madeira, cabeceira estofada e criados-mudos montados',
  },
  {
    id: 'escritorio-corporativo',
    title: 'Estação de trabalho e prateleiras',
    categoryLabel: 'Escritórios',
    category: 'escritorios',
    description:
      'Montagem de mesa executiva, balcão credenza com portas alinhadas e instalação nivelada de prateleiras em parede.',
    imageSrc: '/src/assets/images/galeria_escritorio_1796718444635.jpg',
    imageAlt:
      'Escritório moderno com mesa de madeira e aço, armário baixo e prateleiras instaladas',
  },
];
