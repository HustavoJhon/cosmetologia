export interface Package {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  services: string[];
  savings: string;
  featured?: boolean;
}

export interface Membership {
  id: string;
  name: string;
  price: number;
  period: string;
  benefits: string[];
  featured?: boolean;
}

export interface Promotion {
  id: string;
  name: string;
  description: string;
  discount: string;
  validUntil: string;
  image: string;
}

export const PACKAGES: Package[] = [
  {
    id: 'paquete-facial',
    name: 'Paquete Facial Premium',
    description: 'Transforma tu piel con nuestro programa completo de tratamientos faciales',
    price: 4500,
    originalPrice: 5600,
    services: ['Limpieza Facial Profunda', 'Hidratación Profunda', 'Peeling Químico Suave', 'Mascarilla de Colágeno'],
    savings: 'Ahorras $1,100',
  },
  {
    id: 'paquete-corporal',
    name: 'Paquete Corporal Integral',
    description: 'Programa completo de reducción y reafirmación corporal',
    price: 7500,
    originalPrice: 9800,
    services: ['Reducción de Medidas', 'Radiofrecuencia Corporal', 'Drenaje Linfático', 'Masaje Modelador'],
    savings: 'Ahorras $2,300',
    featured: true,
  },
  {
    id: 'paquete-novias',
    name: 'Paquete Novia Completa',
    description: 'Todo lo que necesitas para brillar en tu gran día',
    price: 12000,
    originalPrice: 15600,
    services: ['6 Limpiezas Faciales', '3 Hidrataciones Profundas', 'Maquillaje de Novia + Prueba', 'Depilación Completa', 'Drenaje Linfático'],
    savings: 'Ahorras $3,600',
    featured: true,
  },
  {
    id: 'paquete-bienestar',
    name: 'Paquete Bienestar Total',
    description: 'Equilibrio y renovación para cuerpo y mente',
    price: 3200,
    originalPrice: 4200,
    services: ['Drenaje Linfático', 'Radiofrecuencia Facial', 'Masaje Descontracturante'],
    savings: 'Ahorras $1,000',
  },
];

export const MEMBERSHIPS: Membership[] = [
  {
    id: 'basica',
    name: 'Essential',
    price: 899,
    period: 'mes',
    benefits: ['15% descuento en todos los servicios', '1 limpieza facial gratis al mes', 'Acceso a eventos exclusivos', 'Newsletter premium', 'App de membresía'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 1599,
    period: 'mes',
    benefits: ['25% descuento en todos los servicios', '2 tratamientos faciales al mes', '1 tratamiento corporal al mes', 'Prioridad en agenda', 'Regalo de cumpleaños', 'Eventos VIP', 'App de membresía'],
    featured: true,
  },
  {
    id: 'vip',
    name: 'VIP Diamond',
    price: 3500,
    period: 'mes',
    benefits: ['35% descuento en todos los servicios', 'Tratamientos ilimitados faciales', '2 tratamientos corporales al mes', 'Acceso prioritario 24/7', 'Regalo mensual exclusivo', 'Eventos VIP + invitado', 'Servicio a domicilio', 'App de membresía + soporte'],
    featured: true,
  },
];

export const PROMOTIONS: Promotion[] = [
  {
    id: 'promo-primavera',
    name: 'Renovación Primaveral',
    description: 'Limpieza facial profunda + hidratación con ácido hialurónico con 30% de descuento',
    discount: '30%',
    validUntil: '30 de Junio, 2026',
    image: 'https://picsum.photos/seed/promo1/600/400',
  },
  {
    id: 'promo-duo',
    name: 'Duo de Amigas',
    description: 'Trae a una amiga y ambas reciben 20% de descuento en cualquier tratamiento',
    discount: '20%',
    validUntil: '31 de Julio, 2026',
    image: 'https://picsum.photos/seed/promo2/600/400',
  },
  {
    id: 'promo-novias',
    name: 'Temporada de Bodas',
    description: 'Paquete Novia con sesión de prueba gratis y 15% de descuento en acompañantes',
    discount: '15%',
    validUntil: '30 de Septiembre, 2026',
    image: 'https://picsum.photos/seed/promo3/600/400',
  },
];
