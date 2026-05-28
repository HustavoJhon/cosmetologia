export interface Testimonial {
  id: string;
  name: string;
  age: string;
  location: string;
  service: string;
  rating: number;
  content: string;
  image?: string;
  video?: string;
  date: string;
  resultImage?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Gabriela Torres',
    age: '34',
    location: 'Polanco, CDMX',
    service: 'Limpieza Facial Profunda',
    rating: 5,
    content: 'Descubrí Cosmetología Premium por recomendación de una amiga y fue la mejor decisión para mi piel. La limpieza facial fue una experiencia transformadora. Mi piel nunca había lucido tan radiante y uniforme. El equipo es increíblemente profesional y el ambiente es de otro nivel. Definitivamente mi lugar de confianza para el cuidado de mi piel.',
    date: 'Mayo 2026',
    resultImage: 'https://picsum.photos/seed/result1/600/600',
  },
  {
    id: 'test-2',
    name: 'Ana Sofía Martínez',
    age: '28',
    location: 'Condesa, CDMX',
    service: 'Rejuvenecimiento Facial Integral',
    rating: 5,
    content: 'Llegué buscando soluciones para las primeras líneas de expresión y me llevé mucho más que eso. Después de 4 sesiones de rejuvenecimiento facial, mi piel luce 10 años más joven. La dra. Carmen es una verdadera artista. Los resultados son tan naturales que todos me preguntan qué me hago. ¡100% recomendado!',
    date: 'Abril 2026',
    resultImage: 'https://picsum.photos/seed/result2/600/600',
  },
  {
    id: 'test-3',
    name: 'Carolina Ruiz',
    age: '42',
    location: 'Santa Fe, CDMX',
    service: 'Radiofrecuencia Corporal',
    rating: 5,
    content: 'Después de mi segundo embarazo, la flacidez era mi mayor preocupación. El tratamiento de radiofrecuencia corporal fue exactamente lo que necesitaba. Los resultados han sido increíbles, mi piel está mucho más firme y tonificada. Laura es una profesional excepcional y el seguimiento ha sido maravilloso.',
    date: 'Marzo 2026',
    resultImage: 'https://picsum.photos/seed/result3/600/600',
  },
  {
    id: 'test-4',
    name: 'Mariana Herrera',
    age: '31',
    location: 'Lomas, CDMX',
    service: 'Maquillaje de Novia',
    rating: 5,
    content: 'El día de mi boda fue perfecto, y mi maquillaje fue una parte fundamental. Andrea entendió exactamente lo que quería desde la primera prueba. El maquillaje duró impecable desde las 8 de la mañana hasta la 1 de la madrugada, pasando por lágrimas de felicidad, abrazos y mucha emoción. ¡Fue mágico!',
    date: 'Febrero 2026',
  },
  {
    id: 'test-5',
    name: 'Patricia Vega',
    age: '39',
    location: 'Interlomas, CDMX',
    service: 'Paquete Corporal Integral',
    rating: 5,
    content: 'Invertir en el paquete corporal integral fue la mejor decisión para mi salud y autoestima. En 3 meses transformé mi silueta y aprendí a querer mi cuerpo. El enfoque integral, combinando tecnologías con el drenaje linfático, hizo una diferencia enorme. El equipo es cálido, profesional y siempre atento.',
    date: 'Enero 2026',
    resultImage: 'https://picsum.photos/seed/result4/600/600',
  },
  {
    id: 'test-6',
    name: 'Diana Flores',
    age: '26',
    location: 'Roma, CDMX',
    service: 'Depilación Láser',
    rating: 5,
    content: 'Siempre tuve miedo a la depilación láser por el dolor, pero la tecnología que usan aquí cambió mi perspectiva por completo. Es prácticamente indoloro y los resultados son visibles desde la primera sesión. Sofía es muy profesional y paciente. Después de 6 sesiones, mi vello se redujo en un 90%. ¡Libertad total!',
    date: 'Diciembre 2025',
  },
  {
    id: 'test-7',
    name: 'Regina Ortega',
    age: '45',
    location: 'San Ángel, CDMX',
    service: 'Peeling Químico',
    rating: 5,
    content: 'Llegué con manchas solares que me acomplejaban desde hace años. El peeling químico profesional fue un antes y después en mi piel. María Fernanda diseñó un protocolo personalizado y los resultados superaron mis expectativas. Mi piel no solo perdió las manchas, sino que ganó luminosidad y firmeza.',
    date: 'Noviembre 2025',
    resultImage: 'https://picsum.photos/seed/result5/600/600',
  },
  {
    id: 'test-8',
    name: 'Ximena Ibáñez',
    age: '33',
    location: 'Coyoacán, CDMX',
    service: 'Drenaje Linfático',
    rating: 5,
    content: 'Descubrí el drenaje linfático manual por推荐ación de mi nutrióloga para complementar mi plan de alimentación. Los resultados han sido sorprendentes. Bajé la inflamación, mis piernas dejaron de cansarse y perdí centímetros sin esfuerzo. Laura tiene unas manos mágicas. Ahora voy dos veces al mes sin falta.',
    date: 'Octubre 2025',
  },
  {
    id: 'test-9',
    name: 'Fernanda Ríos',
    age: '30',
    location: 'Nápoles, CDMX',
    service: 'Membresía Premium',
    rating: 5,
    content: 'La membresía Premium fue una inversión que cambió mi rutina de autocuidado. Con los descuentos y los tratamientos incluidos, voy dos veces por semana y mi piel nunca había estado tan saludable. Además, los eventos exclusivos para miembros son un plus increíble. Me siento parte de una comunidad exclusiva.',
    date: 'Septiembre 2025',
  },
  {
    id: 'test-10',
    name: 'Alejandra Valencia',
    age: '37',
    location: 'Del Valle, CDMX',
    service: 'Maquillaje Profesional',
    rating: 5,
    content: 'Contraté a Andrea para el maquillaje de mi sesión de fotos profesionales y fue una experiencia maravillosa. No solo hizo un maquillaje perfecto para cámara, sino que también me dio tips increíbles para mi rutina diaria. Los productos que usó son de altísima calidad y el resultado en las fotos fue espectacular.',
    date: 'Agosto 2025',
  },
];
