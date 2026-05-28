export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const FAQ_CATEGORIES = [
  { id: 'general', name: 'General' },
  { id: 'faciales', name: 'Tratamientos Faciales' },
  { id: 'corporales', name: 'Tratamientos Corporales' },
  { id: 'depilacion', name: 'Depilación' },
  { id: 'maquillaje', name: 'Maquillaje' },
  { id: 'membresias', name: 'Membresías y Pagos' },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿Cuál es la diferencia entre una cosmetóloga y una dermatóloga?',
    answer: 'Mientras que la dermatóloga es una médica especializada en enfermedades de la piel, nuestra cosmetóloga se enfoca en el cuidado estético y preventivo de la piel. Trabajamos en conjunto con dermatólogos para ofrecer un enfoque integral. Si tienes una condición médica de la piel, te recomendamos visitar primero a un dermatólogo.',
    category: 'general',
  },
  {
    id: 'faq-2',
    question: '¿Necesito una consulta antes de mi primer tratamiento?',
    answer: 'Sí, para todos los primeros tratamientos realizamos una consulta gratuita de valoración de 20 minutos. En esta sesión evaluamos tu tipo de piel o las necesidades específicas, revisamos tu historial médico y diseñamos un plan personalizado. Es fundamental para garantizar la seguridad y efectividad del tratamiento.',
    category: 'general',
  },
  {
    id: 'faq-3',
    question: '¿Cuáles son los métodos de pago aceptados?',
    answer: 'Aceptamos tarjetas de crédito y débito (Visa, MasterCard, Amex), transferencias bancarias, efectivo y pagos a través de plataformas digitales como PayPal y Mercado Pago. Para membresías, ofrecemos domiciliación mensual automática con descuento adicional del 5%.',
    category: 'membresias',
  },
  {
    id: 'faq-4',
    question: '¿Puedo cancelar o reagendar mi cita?',
    answer: 'Entendemos que los planes cambian. Puedes cancelar o reagendar sin costo hasta 24 horas antes de tu cita. Cancelaciones con menos de 24 horas de anticipación tendrán un cargo del 50% del valor del servicio. Agradecemos tu comprensión, ya que este tiempo es reservado exclusivamente para ti.',
    category: 'general',
  },
  {
    id: 'faq-5',
    question: '¿Cada cuánto debo hacerme una limpieza facial?',
    answer: 'Recomendamos una limpieza facial profunda cada 4 a 6 semanas, que es el ciclo de renovación celular de la piel. Sin embargo, la frecuencia ideal depende de tu tipo de piel, estilo de vida y objetivos. Durante tu consulta de valoración, determinaremos la periodicidad óptima para ti. Algunas clientas prefieren sesiones mensuales como parte de su rutina de autocuidado.',
    category: 'faciales',
  },
  {
    id: 'faq-6',
    question: '¿Los tratamientos faciales duelen?',
    answer: 'La mayoría de nuestros tratamientos faciales son indoloros y relajantes. La limpieza facial profunda puede generar una ligera molestia durante la extracción de comedones, pero utilizamos técnicas y productos que minimizan cualquier incomodidad. Los peelings químicos pueden producir una sensación de hormigueo o calor leve que es completamente manejable.',
    category: 'faciales',
  },
  {
    id: 'faq-7',
    question: '¿Cuántas sesiones de radiofrecuencia necesito para ver resultados?',
    answer: 'Los primeros resultados suelen notarse después de 3 a 4 sesiones. Recomendamos un mínimo de 8 a 10 sesiones para resultados óptimos y duraderos. Las sesiones se realizan una vez por semana. Después del tratamiento inicial, recomendamos sesiones de mantenimiento cada 2-3 meses para prolongar los resultados.',
    category: 'corporales',
  },
  {
    id: 'faq-8',
    question: '¿La depilación láser funciona en todo tipo de piel?',
    answer: 'Sí, nuestro equipo de láser de diodo Soprano ICE con triple longitud de onda está diseñado para tratar todos los tipos de piel, incluyendo pieles bronceadas y oscuras. La tecnología combina tres longitudes de onda (755nm, 810nm y 1064nm) que se adaptan automáticamente a tu fototipo para máxima seguridad y efectividad.',
    category: 'depilacion',
  },
  {
    id: 'faq-9',
    question: '¿Cuánto tiempo dura una sesión de maquillaje de novia?',
    answer: 'La sesión de maquillaje de novia tiene una duración aproximada de 2 horas. Incluye preparación completa de la piel, aplicación de maquillaje profesional y sellado para máxima duración. Recomendamos agendar la sesión de prueba 2-3 semanas antes de la boda para definir el look perfecto con tiempo.',
    category: 'maquillaje',
  },
  {
    id: 'faq-10',
    question: '¿Ofrecen servicios a domicilio?',
    answer: 'Sí, ofrecemos servicio a domicilio para maquillaje de novias y eventos especiales dentro de la Ciudad de México y zona metropolitana. El servicio tiene un costo adicional que varía según la ubicación. Para tratamientos faciales y corporales, el servicio a domicilio está disponible para miembros de la membresía VIP Diamond.',
    category: 'general',
  },
  {
    id: 'faq-11',
    question: '¿Puedo combinar varios tratamientos en una misma visita?',
    answer: 'Sí, ofrecemos paquetes combinados que son más eficientes y económicos. Por ejemplo, puedes combinar una limpieza facial con un drenaje linfático, o radiofrecuencia facial con un maquillaje profesional. Durante tu consulta, te recomendaremos las mejores combinaciones según tus objetivos y disponibilidad de tiempo.',
    category: 'general',
  },
  {
    id: 'faq-12',
    question: '¿Qué cuidados debo tener después de un peeling químico?',
    answer: 'Después de un peeling químico es fundamental: usar protector solar mineral SPF 50+ diariamente, no exponerse al sol directo, no realizar actividad física intensa durante 48 horas, no usar retinol ni ácidos durante una semana, hidratar la piel abundantemente y no tocarse ni pelarse la piel de forma manual. Te entregaremos un kit post-tratamiento con todos los productos necesarios.',
    category: 'faciales',
  },
  {
    id: 'faq-13',
    question: '¿Tienen estacionamiento?',
    answer: 'Sí, contamos con estacionamiento privado y gratuito para nuestras clientas con 10 lugares disponibles. También estamos cerca de estaciones de metro y metrobús, y tenemos fácil acceso para transporte por aplicación.',
    category: 'general',
  },
  {
    id: 'faq-14',
    question: '¿La membresía tiene algún período mínimo de contratación?',
    answer: 'Nuestras membresías Essential y Premium tienen un período mínimo de 3 meses. La membresía VIP Diamond requiere un compromiso mínimo de 6 meses. Todas las membresías se renuevan automáticamente a menos que canceles con 15 días de anticipación al término del período mínimo.',
    category: 'membresias',
  },
  {
    id: 'faq-15',
    question: '¿Ofrecen tratamientos para hombres?',
    answer: 'Sí, todos nuestros tratamientos están diseñados para todo tipo de piel, incluyendo la piel masculina. Ofrecemos limpiezas faciales adaptadas a las necesidades específicas de la piel del hombre (que suele ser más gruesa y propensa a irritación por el afeitado), depilación láser para zonas masculinas, y tratamientos de rejuvenecimiento. La experiencia es exactamente la misma: profesional, personalizada y de lujo.',
    category: 'general',
  },
];
