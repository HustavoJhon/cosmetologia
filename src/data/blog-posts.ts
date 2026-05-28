export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  image: string;
  date: string;
  readTime: string;
  featured?: boolean;
  relatedPosts?: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Rutina Coreana vs. Occidental: ¿Cuál es mejor para tu tipo de piel?',
    slug: 'rutina-coreana-vs-occidental',
    excerpt: 'Analizamos las diferencias entre ambas filosofías de cuidado facial y te ayudamos a crear la rutina perfecta combinando lo mejor de cada una.',
    content: `La industria del cuidado de la piel ha vivido una revolución en los últimos años, y gran parte de esta transformación viene de Corea del Sur. Pero, ¿significa esto que la rutina coreana es superior a la occidental? La respuesta, como casi siempre en el mundo de la cosmética, es: depende.

## La filosofía coreana

La rutina coreana se basa en la prevención y la hidratación. Con 10 pasos que incluyen doble limpieza, esencia, serum, mascarillas y múltiples capas de hidratación, busca mantener la piel saludable desde edades tempranas.

## La filosofía occidental

La rutina occidental tradicional tiende a ser más minimalista (limpiar, tonificar, hidratar) pero con un enfoque más reactivo: tratar problemas específicos cuando aparecen.

## ¿Cuál elegir?

En Cosmetología Premium creemos en un enfoque híbrido. La clave está en entender tu tipo de piel y sus necesidades reales, no en seguir una rutina de moda.

Para pieles jóvenes sin problemas específicos, una rutina simplificada con buenos principios activos puede ser suficiente. Para pieles maduras o con necesidades específicas, incorporar pasos adicionales como los serums y las mascarillas puede marcar una gran diferencia.

Nuestro consejo: comienza con lo básico y ve añadiendo pasos según lo que tu piel realmente necesite. Y, por supuesto, la constancia es más importante que la cantidad de productos.`,
    author: 'María Fernanda López',
    category: 'cuidado-de-la-piel',
    tags: ['Rutina facial', 'Cuidado coreano', 'Hidratación', 'Tipos de piel'],
    image: 'https://picsum.photos/seed/skincare1/800/500',
    date: '28 Mayo 2026',
    readTime: '8 min',
    featured: true,
    relatedPosts: ['blog-2', 'blog-5'],
  },
  {
    id: 'blog-2',
    title: 'Ácido Hialurónico: El ingrediente estrella que tu piel necesita',
    slug: 'acido-hialuronico-guia-completa',
    excerpt: 'Todo lo que debes saber sobre el ácido hialurónico: cómo funciona, sus beneficios y por qué debería estar en tu rutina de cuidado facial.',
    content: `El ácido hialurónico se ha convertido en uno de los ingredientes más populares en el mundo de la cosmética, y por buenas razones. Pero, ¿qué es exactamente y cómo funciona?

## ¿Qué es el ácido hialurónico?

Es una molécula que nuestro cuerpo produce de forma natural y que tiene la capacidad de retener hasta 1000 veces su peso en agua. Actúa como una esponja que mantiene nuestra piel hidratada, tersa y voluminosa.

## ¿Por qué es importante?

A partir de los 25 años, la producción natural de ácido hialurónico comienza a disminuir. Esto se traduce en pérdida de volumen, aparición de líneas finas y deshidratación.

## Beneficios principales

- Hidratación profunda e inmediata
- Relleno de líneas de deshidratación
- Efecto relleno natural
- Mejora de la elasticidad
- Compatible con todo tipo de piel

## ¿Cómo incorporarlo?

Lo encontramos en serums, cremas hidratantes y mascarillas. En nuestra clínica, ofrecemos tratamientos profesionales que combinan ácido hialurónico de alto y bajo peso molecular para una hidratación en todas las capas de la piel.`,
    author: 'Dra. Carmen Valenzuela',
    category: 'ingredientes',
    tags: ['Ácido hialurónico', 'Hidratación', 'Ingredientes', 'Antiedad'],
    image: 'https://picsum.photos/seed/skincare2/800/500',
    date: '20 Mayo 2026',
    readTime: '6 min',
    featured: true,
    relatedPosts: ['blog-1', 'blog-3'],
  },
  {
    id: 'blog-3',
    title: 'Protección Solar en Interiores: ¿Mito o Necesidad?',
    slug: 'proteccion-solar-interiores',
    excerpt: 'Descubre por qué los dermatólogos recomiendan usar protector solar incluso cuando trabajas desde casa o pasas todo el día en interiores.',
    content: `Existe la creencia popular de que el protector solar solo es necesario cuando vamos a la playa o pasamos tiempo al aire libre. La realidad es muy diferente.

## La luz azul y la radiación

Las pantallas de nuestros dispositivos electrónicos emiten luz azul (HEV) que, aunque menos intensa que la radiación UV, también puede dañar la piel y acelerar el envejecimiento.

## Los rayos UVA atraviesan ventanas

Los rayos UVA, responsables del envejecimiento prematuro, atraviesan fácilmente las ventanas de cristal. Si trabajas cerca de una ventana, estás expuesta a estos rayos durante horas.

## Nuestra recomendación

Usa protector solar de amplio espectro (SPF 30-50) todos los días, incluso en interiores. En Cosmetología Premium recomendamos protectores solares minerales con óxido de zinc que además protegen contra la luz azul.

Recuerda: el protector solar no solo previene quemaduras, también previene manchas, arrugas prematuras y, lo más importante, el cáncer de piel.`,
    author: 'María Fernanda López',
    category: 'proteccion-solar',
    tags: ['Protector solar', 'Prevención', 'Cuidado diario', 'Radiación'],
    image: 'https://picsum.photos/seed/sunscreen/800/500',
    date: '15 Mayo 2026',
    readTime: '5 min',
    relatedPosts: ['blog-2', 'blog-5'],
  },
  {
    id: 'blog-4',
    title: 'Maquillaje para Bodas 2026: Tendencias que Serán Tendencia',
    slug: 'tendencias-maquillaje-bodas-2026',
    excerpt: 'Las tendencias de maquillaje para novias este año apuestan por la naturalidad potenciada, los ojos ahumados suaves y los labios nude con acabado velvet.',
    content: `La temporada de bodas está aquí y con ella las nuevas tendencias en maquillaje nupcial. Este 2026, las novias apuestan por looks que combinan la naturalidad con detalles sofisticados.

## Piel glowy pero natural

La base de maquillaje más buscada es aquella que logra un efecto "tu piel pero mejorada". Texturas ligeras, iluminadores sutiles y mucho trabajo de preparación de la piel.

## Ojos: menos es más

Las sombras neutras con destellos sutiles dominan las pasarelas nupciales. Los tonos champán, rosados suaves y marrones cálidos son los favoritos. Las pestañas postizas individuales para un efecto natural pero impactante.

## Labios velvet

Los labios nude con acabado aterciopelado reemplazan a los brillos intensos. Los tonos rosados naturales y los melocotón son los más solicitados.

## La importancia de la prueba

Siempre recomendamos realizar una prueba de maquillaje al menos 2-3 semanas antes de la boda. Esto permite ajustar colores, probar duración y asegurarse de que el look sea exactamente lo que soñaste.

En Cosmetología Premium, nuestro servicio de maquillaje para novias incluye sesión de prueba, maquillaje el día del evento y retoque para que luzcas perfecta durante toda la celebración.`,
    author: 'Andrea Castellanos',
    category: 'maquillaje-profesional',
    tags: ['Maquillaje novias', 'Bodas 2026', 'Tendencias', 'Maquillaje profesional'],
    image: 'https://picsum.photos/seed/wedding-makeup/800/500',
    date: '10 Mayo 2026',
    readTime: '7 min',
    featured: true,
    relatedPosts: ['blog-8', 'blog-9'],
  },
  {
    id: 'blog-5',
    title: 'Retinol: La Guía Definitiva para Principiantes',
    slug: 'retinol-guia-principiantes',
    excerpt: 'Si estás considerando incorporar retinol a tu rutina, esta guía te ayudará a empezar con el pie derecho y evitar los efectos secundarios más comunes.',
    content: `El retinol es uno de los ingredientes más estudiados y efectivos en el cuidado de la piel antiedad. Sin embargo, su uso incorrecto puede causar irritación, descamación y enrojecimiento.

## ¿Qué es el retinol?

Es un derivado de la vitamina A que acelera la renovación celular y estimula la producción de colágeno. Sus beneficios incluyen reducción de arrugas, mejora de la textura y unificación del tono.

## Cómo empezar

1. **Baja concentración**: Comienza con 0.25% o 0.3%, máximo 2 veces por semana.
2. **Sandwich method**: Aplica hidratante antes y después del retinol para minimizar la irritación.
3. **Solo de noche**: El retinol se degrada con la luz solar.
4. **Protector solar**: Obligatorio al día siguiente.

## Errores comunes

- Usar demasiada cantidad
- Aumentar la frecuencia muy rápido
- Combinar con otros activos fuertes (ácidos, vitamina C en la misma rutina)
- Olvidar el protector solar

## Nuestro consejo

La paciencia es clave. Los resultados del retinol tardan de 3 a 6 meses en ser visibles. Si tu piel es sensible, considera alternativas más suaves como el bakuchiol (alternativa natural al retinol).

En nuestra clínica, ofrecemos tratamientos profesionales que combinan retinol con otros activos para maximizar resultados minimizando la irritación.`,
    author: 'Dra. Carmen Valenzuela',
    category: 'ingredientes',
    tags: ['Retinol', 'Antiedad', 'Ingredientes', 'Rutina facial'],
    image: 'https://picsum.photos/seed/retinol/800/500',
    date: '5 Mayo 2026',
    readTime: '9 min',
    featured: true,
    relatedPosts: ['blog-2', 'blog-3'],
  },
  {
    id: 'blog-6',
    title: 'Drenaje Linfático Manual: Beneficios que Van Más Allá de la Estética',
    slug: 'drenaje-linfatico-beneficios',
    excerpt: 'Conoce cómo esta técnica manual puede transformar tu salud y tu silueta, más allá de los beneficios estéticos tradicionales.',
    content: `El drenaje linfático manual (DLM) es una técnica de masaje terapéutico que cada vez gana más popularidad, y no solo por sus beneficios estéticos.

## ¿Cómo funciona?

El sistema linfático es una red de vasos y ganglios que transporta la linfa, un líquido que contiene glóbulos blancos y desechos metabólicos. El DLM estimula el flujo de la linfa, ayudando al cuerpo a eliminar toxinas de forma más eficiente.

## Beneficios principales

- **Desintoxicación natural**: Ayuda al cuerpo a eliminar toxinas y desechos metabólicos.
- **Reducción de inflamación**: Ideal para personas con retención de líquidos o edemas.
- **Fortalecimiento del sistema inmune**: Al estimular los ganglios linfáticos, mejora las defensas.
- **Mejora de la circulación**: Favorece el retorno venoso y linfático.
- **Relajación profunda**: La técnica es extremadamente suave y relajante.

## ¿Para quién es recomendado?

- Personas con piernas cansadas o retención de líquidos
- Como complemento en tratamientos de reducción de medidas
- Post-operatorio de cirugías estéticas (con autorización médica)
- Personas con sistema inmune debilitado
- Estrés y fatiga crónica

## ¿Qué esperar en una sesión?

Una sesión de DLM dura aproximadamente 60 minutos. La terapeuta realiza movimientos suaves, rítmicos y direccionales siguiendo la ruta del sistema linfático. No duele, al contrario, la mayoría de las personas encuentran la experiencia extremadamente relajante.`,
    author: 'Laura Jiménez',
    category: 'tratamientos-corporales',
    tags: ['Drenaje linfático', 'Salud', 'Bienestar', 'Tratamientos corporales'],
    image: 'https://picsum.photos/seed/lymphatic/800/500',
    date: '28 Abril 2026',
    readTime: '7 min',
    relatedPosts: ['blog-7', 'blog-10'],
  },
  {
    id: 'blog-7',
    title: 'Radiofrecuencia Facial vs. Corporal: ¿Cuál es la Diferencia?',
    slug: 'radiofrecuencia-facial-vs-corporal',
    excerpt: 'Aunque comparten el mismo principio tecnológico, la radiofrecuencia facial y corporal tienen aplicaciones y resultados muy diferentes.',
    content: `La radiofrecuencia es una de las tecnologías más versátiles en el mundo de la estética. Pero, ¿sabías que su aplicación facial y corporal son muy diferentes?

## El principio básico

En ambos casos, la radiofrecuencia utiliza energía electromagnética para calentar las capas profundas de la piel, estimulando la producción de colágeno y elastina.

## Radiofrecuencia Facial

Se utiliza principalmente para combatir la flacidez facial, redefinir el óvalo facial y reducir arrugas. Las cánulas o electrodos son más pequeños y precisos para adaptarse a la anatomía del rostro.

**Resultados**: Mejora visible después de 4-6 sesiones. Ideal para personas a partir de los 30 años que notan pérdida de firmeza.

## Radiofrecuencia Corporal

Se aplica en zonas como abdomen, muslos, brazos y glúteos. Las cánulas son más grandes para cubrir áreas extensas. Además del efecto reafirmante, ayuda a reducir la apariencia de la celulitis.

**Resultados**: Después de 8-10 sesiones se observa una mejora significativa en la firmeza y textura de la piel.

## ¿Duele?

Ambos tratamientos son indoloros. Se siente un calor agradable y profundo. Algunas zonas pueden ser más sensibles que otras.

En Cosmetología Premium, recomendamos combinar ambos tratamientos para un resultado integral de reafirmación y rejuvenecimiento.`,
    author: 'Laura Jiménez',
    category: 'tratamientos-corporales',
    tags: ['Radiofrecuencia', 'Reafirmación', 'Tecnología estética', 'Colágeno'],
    image: 'https://picsum.photos/seed/radiofrequency/800/500',
    date: '20 Abril 2026',
    readTime: '6 min',
    relatedPosts: ['blog-6', 'blog-5'],
  },
  {
    id: 'blog-8',
    title: 'Look Editorial vs. Look Social: Las Claves del Maquillaje Profesional',
    slug: 'look-editorial-vs-social',
    excerpt: 'Descubre las diferencias técnicas entre el maquillaje para cámara y el maquillaje para eventos sociales.',
    content: `El maquillaje profesional abarca diferentes especialidades, y dos de las más demandadas son el maquillaje editorial y el maquillaje social. Aunque comparten el mismo nivel de exigencia técnica, sus objetivos y técnicas son muy diferentes.

## Maquillaje Editorial

Es el maquillaje que vemos en revistas, campañas publicitarias y pasarelas. Se caracteriza por ser audaz, creativo y pensado para ser fotografiado.

**Características**:
- Productos sin flashback (sin SPF)
- Colores más intensos y saturados
- Técnicas de contouring más marcadas
- Mayor libertad creativa
- Texturas mate que no reflejan la luz del flash

## Maquillaje Social

Es el maquillaje para bodas, graduaciones y eventos. Busca realzar la belleza natural y perdurar durante horas.

**Características**:
- Acabado más natural y luminoso
- Colores que armonizan con el tono de piel
- Productos de larga duración (hasta 16 horas)
- Resistente al agua y las emociones
- Adaptado al código del evento y la hora del día

## ¿Cuál elegir?

Depende de la ocasión. Si vas a una sesión de fotos profesional, el maquillaje editorial te dará mejores resultados en cámara. Si vas a una boda o evento social, el maquillaje social es la opción correcta.

En Cosmetología Premium ofrecemos ambos servicios con los más altos estándares de calidad y productos de lujo.`,
    author: 'Andrea Castellanos',
    category: 'maquillaje-profesional',
    tags: ['Maquillaje editorial', 'Maquillaje social', 'Maquillaje profesional', 'Técnicas'],
    image: 'https://picsum.photos/seed/editorial/800/500',
    date: '15 Abril 2026',
    readTime: '7 min',
    relatedPosts: ['blog-4', 'blog-9'],
  },
  {
    id: 'blog-9',
    title: 'Cómo Preparar tu Piel para el Maquillaje de tu Boda',
    slug: 'preparar-piel-maquillaje-boda',
    excerpt: 'Los cuidados que debes seguir las semanas previas a tu boda para que el maquillaje luzca perfecto y dure todo el evento.',
    content: `El maquillaje de novia perfecto comienza mucho antes del día de la boda. La preparación de la piel es clave para lograr un acabado impecable y duradero.

## Un mes antes

- **Consulta profesional**: Agenda una valoración de la piel con nuestra cosmetóloga.
- **Inicia una rutina**: Limpieza, hidratación y protección solar diaria.
- **Tratamientos**: Programa una limpieza facial profunda y un peeling suave (con al menos 2 semanas de anticipación).

## Dos semanas antes

- **Hidratación intensiva**: Incorpora serum de ácido hialurónico y mascarillas hidratantes.
- **No experimentes**: Este no es momento de probar productos nuevos.
- **Prueba de maquillaje**: Agenda tu sesión de prueba con nuestra maquilladora.

## Una semana antes

- **Evita tratamientos agresivos**: No hagas peelings fuertes ni uses retinol.
- **Bebe agua**: Mantén una hidratación óptima desde el interior.
- **Descansa**: Duerme al menos 8 horas diarias.

## El día antes

- **Mascarilla hidratante**: Aplica una mascarilla de hidratación profunda.
- **Limpieza suave**: Limpia tu rostro sin usar productos agresivos.
- **Relájate**: El estrés se refleja en la piel.

## El día de la boda

- **Llega sin maquillaje**: Con el rostro limpio e hidratado.
- **Desayuna bien**: Necesitarás energía para el gran día.
- **Confía en tu maquilladora**: Nosotras nos encargamos de todo.`,
    author: 'Andrea Castellanos',
    category: 'maquillaje-profesional',
    tags: ['Maquillaje novias', 'Preparación piel', 'Cuidado facial', 'Boda'],
    image: 'https://picsum.photos/seed/bridal-prep/800/500',
    date: '8 Abril 2026',
    readTime: '8 min',
    featured: true,
    relatedPosts: ['blog-4', 'blog-8'],
  },
  {
    id: 'blog-10',
    title: 'Cavitación vs. Radiofrecuencia: ¿Qué Tratamiento Corporal es Mejor?',
    slug: 'cavitacion-vs-radiofrecuencia',
    excerpt: 'Dos de las tecnologías más populares para esculpir el cuerpo, pero con mecanismos y resultados diferentes. Te ayudamos a elegir la mejor opción.',
    content: `Cuando se trata de tratamientos corporales no invasivos, la cavitación y la radiofrecuencia son dos de las opciones más demandadas. Pero, ¿cuál es la mejor para ti?

## Cavitación: Rompiendo la Grasa

La cavitación utiliza ultrasonidos de baja frecuencia para romper las células grasas (adipocitos), que luego son eliminadas por el sistema linfático.

**Ideal para**: Reducción de grasa localizada en abdomen, muslos, caderas y brazos.

**Resultados**: Pérdida de centímetros desde la primera sesión.

## Radiofrecuencia: Reafirmando la Piel

La radiofrecuencia calienta las capas profundas de la piel para estimular la producción de colágeno y elastina.

**Ideal para**: Flacidez cutánea, celulitis y mejora de la textura de la piel.

**Resultados**: Piel más firme y tersa después de 4-6 sesiones.

## ¿Cuál elegir?

La combinación de ambas tecnologías ofrece los mejores resultados. La cavitación elimina la grasa y la radiofrecuencia tensa la piel, evitando el efecto de piel flácida después de perder volumen.

En nuestro Paquete Corporal Integral combinamos ambas tecnologías para resultados óptimos.`,
    author: 'Laura Jiménez',
    category: 'tratamientos-corporales',
    tags: ['Cavitación', 'Radiofrecuencia', 'Reducción de medidas', 'Tecnología'],
    image: 'https://picsum.photos/seed/cavitation/800/500',
    date: '1 Abril 2026',
    readTime: '6 min',
    relatedPosts: ['blog-6', 'blog-7'],
  },
];

export const BLOG_CATEGORIES = [
  { id: 'cuidado-de-la-piel', name: 'Cuidado de la Piel' },
  { id: 'ingredientes', name: 'Ingredientes' },
  { id: 'tratamientos-corporales', name: 'Tratamientos Corporales' },
  { id: 'maquillaje-profesional', name: 'Maquillaje Profesional' },
  { id: 'proteccion-solar', name: 'Protección Solar' },
  { id: 'antiaging', name: 'Antiaging' },
];
