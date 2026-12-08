export type ServiceCategory = 'todos' | 'residencial' | 'comercial';

export type ServiceIconKey =
  | 'wrench'
  | 'wardrobe'
  | 'bed'
  | 'tv'
  | 'kitchen'
  | 'office'
  | 'repeat'
  | 'layers';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  category: Exclude<ServiceCategory, 'todos'>;
  icon: ServiceIconKey;
}

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'todos', label: 'Todos os serviços' },
  { id: 'residencial', label: 'Residencial' },
  { id: 'comercial', label: 'Comercial e ajustes' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'moveis-geral',
    index: '01',
    title: 'Montagem de móveis em geral',
    description:
      'Montagem completa de móveis comprados em lojas físicas ou pela internet, seguindo rigorosamente o projeto do fabricante.',
    category: 'residencial',
    icon: 'wrench',
  },
  {
    id: 'guarda-roupas',
    index: '02',
    title: 'Montagem de guarda-roupas',
    description:
      'Alinhamento preciso de portas de correr ou convencionais, regulagem de dobradiças, trilhos e gavetas com acabamento firme.',
    category: 'residencial',
    icon: 'wardrobe',
  },
  {
    id: 'camas-cabeceiras',
    index: '03',
    title: 'Montagem de camas e cabeceiras',
    description:
      'Estruturação segura de camas de casal, solteiro, baú, beliches e fixação nivelada de cabeceiras e mesas de cabeceira.',
    category: 'residencial',
    icon: 'bed',
  },
  {
    id: 'paineis-racks',
    index: '04',
    title: 'Montagem de painéis e racks',
    description:
      'Fixação nivelada na parede com buchas e parafusos adequados ao tipo de alvenaria, garantindo segurança e visual limpo.',
    category: 'residencial',
    icon: 'tv',
  },
  {
    id: 'armarios-cozinhas',
    index: '05',
    title: 'Montagem de armários e cozinhas',
    description:
      'Instalação de módulos aéreos, balcões, paneleiros e regulagem fina de portas e corrediças para uso diário sem folgas.',
    category: 'residencial',
    icon: 'kitchen',
  },
  {
    id: 'moveis-escritorio',
    index: '06',
    title: 'Montagem de móveis de escritório',
    description:
      'Estações de trabalho, mesas em L, arquivos, armários corporativos e cadeiras ergonômicas para empresas e home office.',
    category: 'comercial',
    icon: 'office',
  },
  {
    id: 'desmontagem-remontagem',
    index: '07',
    title: 'Desmontagem e remontagem de móveis',
    description:
      'Desmontagem cuidadosa para mudanças ou reformas com identificação de ferragens e remontagem fiel no novo local.',
    category: 'comercial',
    icon: 'repeat',
  },
  {
    id: 'prateleiras-acessorios',
    index: '08',
    title: 'Instalação de prateleiras e acessórios',
    description:
      'Nivelamento a laser e fixação firme de nichos, prateleiras, suportes e acessórios decorativos em ambientes internos.',
    category: 'comercial',
    icon: 'layers',
  },
];
