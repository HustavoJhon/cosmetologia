export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  experience: string;
  certifications: string[];
  social?: { instagram?: string; linkedin?: string; twitter?: string };
}

export const TEAM: TeamMember[] = [
  {
    id: 'dra-carmen',
    name: 'Dra. Carmen Valenzuela',
    role: 'Directora Médica',
    specialty: 'Medicina Estética',
    bio: 'Médica cirujana especializada en medicina estética con más de 15 años de experiencia. Diplomada en dermatología cosmética por la Universidad de Harvard y miembro de la Sociedad Internacional de Cirugía Dermatológica. Su visión combina la ciencia más avanzada con un enfoque humano y personalizado.',
    image: 'https://picsum.photos/seed/doctor1/400/500',
    experience: '15+ años',
    certifications: ['Especialista en Medicina Estética', 'Diplomado Harvard en Dermatología Cosmética', 'Certificación Internacional en Láser', 'Miembro ASDS'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    id: 'maria',
    name: 'María Fernanda López',
    role: 'Cosmetóloga Senior',
    specialty: 'Tratamientos Faciales Avanzados',
    bio: 'Cosmetóloga profesional con formación internacional en París y Nueva York. Experta en tratamientos faciales avanzados, peelings químicos y rejuvenecimiento con tecnología de punta. Su técnica meticulosa y su ojo para el detalle la convierten en la favorita de nuestras clientas.',
    image: 'https://picsum.photos/seed/therapist1/400/500',
    experience: '10+ años',
    certifications: ['Cosmetóloga Profesional', 'Especialista en Peelings Químicos', 'Certificación Internacional CIDESCO', 'Experta en Dermocosmética'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    id: 'andrea',
    name: 'Andrea Castellanos',
    role: 'Maquilladora Profesional',
    specialty: 'Maquillaje Social y Novias',
    bio: 'Maquilladora profesional certificada con experiencia en pasarela, editorial y eventos sociales. Ha trabajado con revistas como Vogue y Harper\'s Bazaar. Su especialidad son los maquillajes de novia y los looks editoriales de alta moda. Combina técnicas clásicas con las tendencias más actuales.',
    image: 'https://picsum.photos/seed/makeup-artist1/400/500',
    experience: '8+ años',
    certifications: ['Maquilladora Profesional Internacional', 'Certificación Charlotte Tilbury', 'Especialista en Maquillaje para Cámara', 'Experta en Colorimetría'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    id: 'laura',
    name: 'Laura Jiménez',
    role: 'Terapeuta Corporal',
    specialty: 'Tratamientos Corporales y Drenaje Linfático',
    bio: 'Terapeuta corporal especializada en drenaje linfático manual método Vodder y tratamientos de reducción corporal. Con formación en fisioterapia y masoterapia, combina conocimientos anatómicos con técnicas manuales avanzadas para resultados excepcionales en remodelación corporal.',
    image: 'https://picsum.photos/seed/therapist2/400/500',
    experience: '12+ años',
    certifications: ['Terapeuta Corporal Profesional', 'Especialista en Drenaje Linfático Vodder', 'Certificación en Cavitación y Radiofrecuencia', 'Experta en Masoterapia'],
    social: { instagram: '#', linkedin: '#' },
  },
  {
    id: 'sofia',
    name: 'Sofía Mendoza',
    role: 'Especialista en Depilación Láser',
    specialty: 'Depilación Láser Avanzada',
    bio: 'Especialista en depilación láser con amplia experiencia en el manejo de equipos de última generación. Certificada en el uso del sistema Soprano ICE y técnica combinada de tres longitudes de onda. Su enfoque personalizado garantiza resultados óptimos para cada tipo de piel y vello.',
    image: 'https://picsum.photos/seed/laser-specialist/400/500',
    experience: '7+ años',
    certifications: ['Especialista en Láser Diodo', 'Certificación Soprano ICE', 'Experta en Fotodepilación', 'Diplomado en Seguridad Láser'],
    social: { instagram: '#' },
  },
  {
    id: 'valeria',
    name: 'Valeria Rivas',
    role: 'Recepcionista y Concierge',
    specialty: 'Atención al Cliente Premium',
    bio: 'El primer rostro que verás al llegar a Cosmetología Premium. Experta en hospitalidad y servicio al cliente de lujo, Valeria se asegura de que cada visita sea una experiencia memorable desde el momento en que cruzas la puerta. Habla inglés y francés con fluidez.',
    image: 'https://picsum.photos/seed/receptionist/400/500',
    experience: '5+ años',
    certifications: ['Certificación en Servicio al Cliente de Lujo', 'Hospitalidad Internacional', 'Idiomas: Inglés, Francés, Español'],
  },
];

export const CERTIFICATIONS = [
  { name: 'CIDESCO Internacional', description: 'Certificación internacional de cosmetología más prestigiosa del mundo' },
  { name: 'Sociedad Española de Medicina Estética', description: 'Miembros activos y certificados por la SEME' },
  { name: 'FDA Approved Equipment', description: 'Todos nuestros equipos cuentan con aprobación FDA' },
  { name: 'ISO 9001:2024', description: 'Sistema de gestión de calidad certificado' },
  { name: 'Sanidad Local', description: 'Registro sanitario y licencias vigentes' },
];
