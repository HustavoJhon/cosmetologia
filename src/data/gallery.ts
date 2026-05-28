export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  before?: string;
  after?: string;
  description?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', src: 'https://picsum.photos/seed/gallery1/600/600', alt: 'Tratamiento facial en cabina premium', category: 'instalaciones' },
  { id: 'g2', src: 'https://picsum.photos/seed/gallery2/600/600', alt: 'Sala de espera con diseño minimalista', category: 'instalaciones' },
  { id: 'g3', src: 'https://picsum.photos/seed/gallery3/600/600', alt: 'Cabina de tratamiento individual', category: 'instalaciones' },
  { id: 'g4', src: 'https://picsum.photos/seed/gallery4/600/600', alt: 'Área de maquillaje profesional', category: 'instalaciones' },
  { id: 'g5', src: 'https://picsum.photos/seed/gallery5/600/600', alt: 'Equipo de última generación', category: 'equipo' },
  { id: 'g6', src: 'https://picsum.photos/seed/gallery6/600/600', alt: 'Aplicación de mascarilla facial', category: 'tratamientos' },
  { id: 'g7', src: 'https://picsum.photos/seed/gallery7/600/600', alt: 'Masaje facial con técnica japonesa', category: 'tratamientos' },
  { id: 'g8', src: 'https://picsum.photos/seed/gallery8/600/600', alt: 'Tratamiento de radiofrecuencia', category: 'tratamientos' },
  { id: 'g9', src: 'https://picsum.photos/seed/gallery9/600/600', alt: 'Aplicación de peeling químico', category: 'tratamientos' },
  { id: 'g10', src: 'https://picsum.photos/seed/gallery10/600/600', alt: 'Depilación láser con equipo Soprano', category: 'tratamientos' },
  { id: 'g11', src: 'https://picsum.photos/seed/gallery11/600/600', alt: 'Maquillaje social elegante', category: 'maquillaje' },
  { id: 'g12', src: 'https://picsum.photos/seed/gallery12/600/600', alt: 'Maquillaje de novia clásico', category: 'maquillaje' },
  { id: 'g13', src: 'https://picsum.photos/seed/gallery13/600/600', alt: 'Look editorial audaz', category: 'maquillaje' },
  { id: 'g14', src: 'https://picsum.photos/seed/gallery14/600/600', alt: 'Maquillaje natural para día', category: 'maquillaje' },
  { id: 'g15', src: 'https://picsum.photos/seed/gallery15/600/600', alt: 'Antes y después de limpieza facial', category: 'resultados' },
  { id: 'g16', src: 'https://picsum.photos/seed/gallery16/600/600', alt: 'Antes y después de peeling', category: 'resultados' },
  { id: 'g17', src: 'https://picsum.photos/seed/gallery17/600/600', alt: 'Antes y después de rejuvenecimiento', category: 'resultados' },
  { id: 'g18', src: 'https://picsum.photos/seed/gallery18/600/600', alt: 'Antes y después de tratamiento corporal', category: 'resultados' },
  { id: 'g19', src: 'https://picsum.photos/seed/gallery19/600/600', alt: 'Productos premium utilizados', category: 'productos' },
  { id: 'g20', src: 'https://picsum.photos/seed/gallery20/600/600', alt: 'Línea de cuidado facial', category: 'productos' },
  { id: 'g21', src: 'https://picsum.photos/seed/gallery21/600/600', alt: 'Equipo profesional en acción', category: 'equipo' },
  { id: 'g22', src: 'https://picsum.photos/seed/gallery22/600/600', alt: 'Fachada del centro', category: 'instalaciones' },
  { id: 'g23', src: 'https://picsum.photos/seed/gallery23/600/600', alt: 'Detalle arquitectónico interior', category: 'instalaciones' },
  { id: 'g24', src: 'https://picsum.photos/seed/gallery24/600/600', alt: 'Antes y después tratamiento corporal', category: 'resultados' },
  { id: 'g25', src: 'https://picsum.photos/seed/gallery25/600/600', alt: 'Maquillaje editorial vanguardista', category: 'maquillaje' },
  { id: 'g26', src: 'https://picsum.photos/seed/gallery26/600/600', alt: 'Aplicación de suero facial', category: 'tratamientos' },
  { id: 'g27', src: 'https://picsum.photos/seed/gallery27/600/600', alt: 'Masaje corporal relajante', category: 'tratamientos' },
  { id: 'g28', src: 'https://picsum.photos/seed/gallery28/600/600', alt: 'Antes y después maquillaje social', category: 'resultados' },
  { id: 'g29', src: 'https://picsum.photos/seed/gallery29/600/600', alt: 'Zona de relajación', category: 'instalaciones' },
  { id: 'g30', src: 'https://picsum.photos/seed/gallery30/600/600', alt: 'Iluminación ambiental', category: 'instalaciones' },
  { id: 'g31', src: 'https://picsum.photos/seed/gallery31/600/600', alt: 'Tratamiento de hidratación', category: 'tratamientos' },
  { id: 'g32', src: 'https://picsum.photos/seed/gallery32/600/600', alt: 'Aplicación de mascarilla de colágeno', category: 'tratamientos' },
  { id: 'g33', src: 'https://picsum.photos/seed/gallery33/600/600', alt: 'Detalle de maquillaje de ojos', category: 'maquillaje' },
  { id: 'g34', src: 'https://picsum.photos/seed/gallery34/600/600', alt: 'Antes y después depilación láser', category: 'resultados' },
  { id: 'g35', src: 'https://picsum.photos/seed/gallery35/600/600', alt: 'Estación de trabajo profesional', category: 'equipo' },
  { id: 'g36', src: 'https://picsum.photos/seed/gallery36/600/600', alt: 'Productos de lujo en exhibición', category: 'productos' },
  { id: 'g37', src: 'https://picsum.photos/seed/gallery37/600/600', alt: 'Maquillaje para evento de gala', category: 'maquillaje' },
  { id: 'g38', src: 'https://picsum.photos/seed/gallery38/600/600', alt: 'Sesión de fotos profesional', category: 'maquillaje' },
  { id: 'g39', src: 'https://picsum.photos/seed/gallery39/600/600', alt: 'Tratamiento de drenaje linfático', category: 'tratamientos' },
  { id: 'g40', src: 'https://picsum.photos/seed/gallery40/600/600', alt: 'Antes y después maquillaje novia', category: 'resultados' },
];

export const GALLERY_CATEGORIES = [
  { id: 'all', name: 'Todas' },
  { id: 'instalaciones', name: 'Instalaciones' },
  { id: 'tratamientos', name: 'Tratamientos' },
  { id: 'maquillaje', name: 'Maquillaje' },
  { id: 'resultados', name: 'Resultados' },
  { id: 'equipo', name: 'Equipo' },
  { id: 'productos', name: 'Productos' },
];

export const BEFORE_AFTER_ITEMS = [
  {
    id: 'ba-1',
    title: 'Limpieza Facial Profunda',
    description: 'Resultado después de 3 sesiones mensuales de limpieza facial profunda con hidratación intensiva.',
    before: 'https://picsum.photos/seed/gallery15/600/600',
    after: 'https://picsum.photos/seed/gallery16/600/600',
    category: 'faciales',
  },
  {
    id: 'ba-2',
    title: 'Rejuvenecimiento Facial',
    description: 'Resultado después de 6 sesiones de rejuvenecimiento facial integral con radiofrecuencia.',
    before: 'https://picsum.photos/seed/gallery17/600/600',
    after: 'https://picsum.photos/seed/gallery18/600/600',
    category: 'faciales',
  },
  {
    id: 'ba-3',
    title: 'Reducción de Medidas Corporal',
    description: 'Resultado después de 10 sesiones de cavitación y radiofrecuencia corporal.',
    before: 'https://picsum.photos/seed/gallery24/600/600',
    after: 'https://picsum.photos/seed/gallery26/600/600',
    category: 'corporales',
  },
  {
    id: 'ba-4',
    title: 'Depilación Láser',
    description: 'Resultado después de 8 sesiones de depilación láser de diodo en piernas completas.',
    before: 'https://picsum.photos/seed/gallery34/600/600',
    after: 'https://picsum.photos/seed/gallery35/600/600',
    category: 'depilacion',
  },
  {
    id: 'ba-5',
    title: 'Maquillaje Social',
    description: 'Transformación completa con maquillaje profesional para evento de gala.',
    before: 'https://picsum.photos/seed/gallery28/600/600',
    after: 'https://picsum.photos/seed/gallery37/600/600',
    category: 'maquillaje',
  },
];
