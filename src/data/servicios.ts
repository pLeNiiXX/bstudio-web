// Servicios de b-studio: una página por servicio, con la keyword principal de seo/mapa-keywords.md.
// El contenido sale de su web actual (fichas de servicio y de proyecto), de su ficha de Google y de su Instagram.
export interface Servicio {
  slug: string;
  corto: string;
  nombre: string;
  /** Texto del enlace desde un caso hacia el servicio (la keyword principal del servicio) */
  enlace: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  /** Foto de cabecera: [clave de proyecto, índice] */
  foto: [string, number];
  fotoAlt: string;
  /** Lo que incluye: título corto + una línea */
  incluye: { t: string; d: string }[];
  /** Un párrafo de oficio: por qué así */
  oficio: { titulo: string; texto: string[] };
  temaResenas?: 'vivienda' | 'casco' | 'local' | 'obra' | 'iluminacion';
  tituloResenas?: string;
  preguntas: { q: string; a: string }[];
  guias?: string[];
  serviceType: string;
}

export const SERVICIOS: Servicio[] = [
  {
    slug: 'reforma-integral-pisos-bilbao',
    corto: 'Reforma integral de pisos',
    nombre: 'Reforma integral de pisos',
    enlace: 'Reforma integral de pisos en Bilbao',
    title: 'Reforma integral de pisos en Bilbao | arquitecta b-studio',
    description: 'Proyecto, licencia y dirección de obra para reformar tu piso en Bilbao o Getxo, con una arquitecta que escucha antes de dibujar. Más de 30 reformas en la web.',
    h1: 'Reforma integral de pisos en Bilbao, con proyecto de arquitecta',
    intro: 'Proyecto, licencia y dirección de obra para reformar tu piso en Bilbao, Getxo y alrededores. Primero entendemos cómo vives; después, el plano.',
    foto: ['im', 2],
    fotoAlt: 'Salón reformado por b-studio en Getxo, con suelo de madera y el cierre acristalado de la cocina al fondo',
    incluye: [
      { t: 'Estudio previo', d: 'Cómo vives, qué necesitas y con qué presupuesto cuentas.' },
      { t: 'Distribución y planos', d: 'Anteproyecto, proyecto y la documentación técnica para la licencia.' },
      { t: 'Luz y almacenaje', d: 'Iluminación directa e indirecta y muebles a medida pensados desde el plano.' },
      { t: 'Materiales contigo', d: 'Acabados elegidos juntos, para que encajen en el presupuesto antes de empezar.' },
      { t: 'Dirección de obra', d: 'Seguimiento de la obra con constructoras de confianza, hasta el final.' },
      { t: 'Llave en mano', d: 'Si lo prefieres, gestionamos el conjunto del proyecto de principio a fin.' },
    ],
    oficio: {
      titulo: 'Antes del plano, una pregunta: cómo vives.',
      texto: [
        'Unos pidieron la cocina cerrada y un salón más grande; otros, sitio para todos sus libros; otros, un comedor que pudiera crecer. Cada encargo empezó con la misma conversación y terminó en una casa distinta.',
        'Muchas veces lo mejor de la casa ya está ahí: suelos de madera, puertas originales o molduras se recuperan antes de decidir qué se cambia.',
      ],
    },
    temaResenas: 'vivienda',
    preguntas: [
      { q: '¿Cuándo hace falta un arquitecto para reformar un piso?', a: 'Depende de la obra. Si se toca la estructura, la fachada o las instalaciones comunes, o si se cambia la distribución de forma importante, el Ayuntamiento pide un proyecto técnico firmado. Aunque no sea obligatorio, un proyecto evita sorpresas de presupuesto y de plazos. Lo explicamos con detalle en la guía [¿Necesito arquitecto para reformar mi piso?](/guias/necesito-arquitecto-para-reformar-piso/).' },
      { q: '¿Cuánto cuesta reformar un piso en Bilbao?', a: 'Depende de los metros, del estado de la vivienda, de si hay que tocar estructura o instalaciones y de los acabados. Por eso damos presupuesto después de ver la casa y de hablar de lo que necesitas. En la [guía de precios](/guias/cuanto-cuesta-arquitecto-reforma-piso/) explicamos de qué depende el coste del arquitecto y de la obra.' },
      { q: '¿Cuánto dura la obra de una reforma integral?', a: 'Según el piso, unos meses. Algunos ejemplos reales de esta web: la vivienda EL se reformó en tres meses y medio, y la MM en cuatro, manteniendo el presupuesto inicial. Antes de empezar se programa la obra para que no haya tiempos muertos.' },
      { q: '¿Trabajáis con una constructora?', a: 'Sí. Muchas de las obras de esta web se han hecho con Reformas y Rehabilitaciones Ezia, una constructora de confianza. La arquitecta dirige la obra y te acompaña en cada decisión; si lo prefieres, el proyecto se gestiona llave en mano.' },
      { q: '¿Trabajáis fuera de Bilbao?', a: 'Sí. Hay proyectos en Getxo, Erandio, Lekeitio, Castro Urdiales y hasta en Baiona y París. La mayoría están en Bilbao y alrededores.' },
    ],
    guias: ['cuanto-cuesta-arquitecto-reforma-piso', 'necesito-arquitecto-para-reformar-piso'],
    serviceType: 'Proyecto, licencia y dirección de obra de reforma integral de vivienda',
  },
  {
    slug: 'rehabilitacion-casco-viejo-bilbao',
    corto: 'Casco Viejo y estructura de madera',
    nombre: 'Rehabilitación en el Casco Viejo',
    enlace: 'Rehabilitación de pisos en el Casco Viejo',
    title: 'Rehabilitación de pisos en el Casco Viejo, Bilbao | b-studio',
    description: 'Pisos con estructura de madera en el Casco Viejo, Bilbao La Vieja y Atxuri: diagnóstico de la estructura, proyecto, licencia y dirección de obra. Casos reales.',
    h1: 'Rehabilitación de pisos en el Casco Viejo y Bilbao La Vieja',
    intro: 'Casas con estructura de madera en el Casco Viejo, Bilbao La Vieja y Atxuri. Diagnóstico, proyecto, licencia y obra, respetando lo que la casa ya tenía.',
    foto: ['av', 1],
    fotoAlt: 'Cocina de un piso del Casco Viejo de Bilbao rehabilitado por b-studio, con un pie derecho y una viga de madera originales',
    incluye: [
      { t: 'Diagnóstico', d: 'Estructura, instalaciones, usos y prioridades, antes de dibujar nada.' },
      { t: 'Estructura de madera', d: 'Vigas, pies derechos y forjados: se refuerzan cuando hace falta y se dejan a la vista.' },
      { t: 'Lo que ya estaba', d: 'Carpinterías, molduras, suelos y puertas originales, restaurados antes que sustituidos.' },
      { t: 'Luz y aislamiento', d: 'Más luz natural, iluminación diseñada y una envolvente que aísla mejor.' },
      { t: 'Licencia con Surbisa', d: 'En el Casco Viejo, Bilbao La Vieja e Irala la licencia pasa por Surbisa, que en casas de madera pide un informe del estado de la estructura.' },
      { t: 'Obra acompañada', d: 'Dirección de obra hasta el final, con constructoras que conocen estas casas.' },
    ],
    oficio: {
      titulo: 'Rehabilitar no significa empezar de cero.',
      texto: [
        'En el Casco Viejo, Bilbao La Vieja o Atxuri muchas casas se sostienen sobre madera. Es su esqueleto y también su carácter. Por eso el trabajo empieza por un diagnóstico: qué está sano, qué hay que reforzar y qué merece la pena enseñar.',
        'Así se rehabilitaron el piso X+I de Atxuri (estructura reforzada, cocina que se abre o se cierra con correderas), la vivienda MI (puertas acristaladas originales restauradas con un presupuesto ajustado) o un piso de 40 m² donde caben dormitorio, baño, cocina, salón y sitio para trabajar.',
      ],
    },
    temaResenas: 'casco',
    preguntas: [
      { q: '¿Se puede quitar una viga o un pie derecho de madera?', a: 'A veces sí, con un cálculo y un refuerzo; a veces no compensa. Lo primero es un diagnóstico de la estructura para saber qué está sano y qué hace cada pieza. En muchas casas, además, la madera es lo mejor que tienen: en lugar de esconderla, la dejamos a la vista.' },
      { q: '¿Qué pasa si la madera tiene humedad o carcoma?', a: 'Se trata o se sustituye la pieza dañada, y se refuerza lo necesario. Por eso conviene revisarla antes de comprar o de cerrar un presupuesto. En la guía sobre [reformar un piso con estructura de madera](/guias/reformar-piso-estructura-madera-bilbao/) explicamos qué mirar.' },
      { q: '¿Hay ayudas para rehabilitar en el Casco Viejo?', a: 'Sí. Surbisa convoca cada año ayudas para estructuras, eficiencia energética y accesibilidad, y el Gobierno Vasco tiene las suyas. Sus plazos y condiciones cambian con cada convocatoria: en la [guía de ayudas](/guias/ayudas-rehabilitacion-bilbao-bizkaia/) está lo vigente en 2026 y, al hacer el proyecto, revisamos cuáles encajan en tu caso.' },
      { q: '¿Quién da la licencia de obra en el Casco Viejo?', a: 'Surbisa, la sociedad municipal de rehabilitación, que tiene delegadas las licencias en el Casco Viejo (Atxuri incluido), Bilbao La Vieja, Irala e Iturrigorri-Peñascal. En edificios con estructura de madera pide un informe técnico del estado de la estructura. Lo explicamos en la [guía de licencias](/guias/licencia-obra-bilbao/).' },
      { q: '¿Trabajáis solo en el Casco Viejo?', a: 'No, pero es donde más casas con estructura de madera hemos rehabilitado: Casco Viejo, Bilbao La Vieja, Atxuri y también áticos y pisos antiguos en otros barrios de Bilbao.' },
    ],
    guias: ['reformar-piso-estructura-madera-bilbao', 'licencia-obra-bilbao', 'ayudas-rehabilitacion-bilbao-bizkaia'],
    serviceType: 'Rehabilitación de vivienda con estructura de madera en el casco histórico',
  },
  {
    slug: 'reforma-locales-clinicas-bilbao',
    corto: 'Locales y clínicas',
    nombre: 'Reforma de locales y clínicas',
    enlace: 'Reforma de locales comerciales en Bilbao',
    title: 'Reforma de locales comerciales en Bilbao | b-studio',
    description: 'Proyecto, licencia y dirección de obra para locales en Bilbao y Getxo: clínicas dentales, ópticas, consultas, estudios y talleres. Con casos reales.',
    h1: 'Reforma de locales comerciales y clínicas en Bilbao',
    intro: 'Clínicas dentales, ópticas, centros, estudios y talleres en Bilbao y Getxo. Un local que funciona para quien trabaja en él y para quien entra.',
    foto: ['murias', 0],
    fotoAlt: 'Sala de espera de una clínica dental reformada por b-studio en Getxo, con un rincón infantil rosa con forma de casa',
    incluye: [
      { t: 'Programa de uso', d: 'Un estudio minucioso de lo que necesita cada persona que trabaja en el local.' },
      { t: 'Circulaciones', d: 'Gabinetes, despachos y zonas privadas organizados alrededor de un recorrido claro.' },
      { t: 'Zonas que se leen', d: 'Público y privado se distinguen con el suelo, el color o las mamparas.' },
      { t: 'Luz y acústica', d: 'Iluminación pensada para el trabajo y tratamiento acústico donde hace falta.' },
      { t: 'Licencia', d: 'Proyecto y documentación técnica para tramitar la licencia del local.' },
      { t: 'Dirección de obra', d: 'Seguimiento hasta la apertura, con apoyo al interiorismo si lo hay.' },
    ],
    oficio: {
      titulo: 'Un local se diseña desde dentro: desde quien trabaja en él.',
      texto: [
        'En la clínica dental Alaia, seis gabinetes en dos plantas se ordenan alrededor de un pasillo y un cambio de suelo marca dónde empieza la zona clínica. En Clínica Murias Dental, los niños esperan en un rincón rosa con forma de casa.',
        'En la Óptica Jesús se priorizaron la luz y la acústica sin perder el espíritu del negocio. Y en Miribilla, un desnivel de un metro se convirtió en una zona de sofás bajo un suelo que se levanta con una polea.',
      ],
    },
    temaResenas: 'local',
    tituloResenas: 'Lo que dice un negocio que ya ha reformado con Irati.',
    preguntas: [
      { q: '¿Cuánto cuesta reformar un local comercial?', a: 'Depende de la superficie, del estado del local, de la actividad (una clínica necesita instalaciones que una tienda no) y de los acabados. Damos presupuesto después de ver el local y de entender cómo se va a trabajar en él.' },
      { q: '¿Necesito licencia para reformar un local?', a: 'Sí. Además de la licencia de obra, la actividad tiene que estar autorizada. Te explicamos qué documentación pide el Ayuntamiento en tu caso.' },
      { q: '¿Se puede modificar la fachada de un local?', a: 'Normalmente sí, dentro de lo que permitan la normativa municipal y la comunidad de propietarios. En edificios protegidos o en el casco histórico hay más condiciones. Lo revisamos al principio, antes de dibujar.' },
      { q: '¿Habéis hecho otras clínicas?', a: 'Sí: la clínica dental Alaia en Bilbao, Clínica Murias Dental en Las Arenas, el centro Zutik en Zabalburu y una clínica veterinaria en Santoña.' },
    ],
    guias: ['licencia-obra-bilbao'],
    serviceType: 'Proyecto y dirección de obra de reforma de locales comerciales y clínicas',
  },
  {
    slug: 'reforma-oficinas-bilbao',
    corto: 'Oficinas',
    nombre: 'Reforma de oficinas',
    enlace: 'Reforma de oficinas en Bilbao',
    title: 'Reforma de oficinas en Bilbao: proyecto y obra | b-studio',
    description: 'Ocho encargos de oficinas en la Torre Iberdrola para Uría Menéndez, Accenture, IBM, Zurich o Schneider. Proyecto de ejecución, licencia y dirección de obra.',
    h1: 'Reforma de oficinas en Bilbao',
    intro: 'Proyecto de ejecución, licencias y dirección de obra para oficinas. De un local convertido en oficina a plantas completas de la Torre Iberdrola.',
    foto: ['planta19', 0],
    fotoAlt: 'Planta 19 de la Torre Iberdrola acondicionada por b-studio, diáfana y con ventanales sobre Bilbao',
    incluye: [
      { t: 'Proyecto de ejecución', d: 'A partir de tu anteproyecto o del de tu interiorista, o desde cero.' },
      { t: 'Licencias', d: 'Adaptación del proyecto y gestión de las licencias necesarias.' },
      { t: 'Dirección de obra', d: 'Seguimiento con la constructora y los instaladores, plazo a plazo.' },
      { t: 'Documentación final', d: 'Planos «as built» de lo que realmente se ha construido.' },
      { t: 'Espacios que cambian', d: 'Despachos, módulos diáfanos y tabiques móviles para crecer sin obra.' },
      { t: 'Vuelta al origen', d: 'Desmontaje y devolución de una planta a su estado original al terminar un alquiler.' },
    ],
    oficio: {
      titulo: 'Ocho encargos en siete plantas de la Torre Iberdrola.',
      texto: [
        'Entre 2014 y 2019, b-studio redactó proyectos de ejecución, dirigió obras y gestionó las licencias de una planta en el edificio más alto de Bilbao: la planta 21 entera para Uría Menéndez (1.006 m²), la 16 para IBM (1.100 m²), departamentos de la 18 y la 14 para Accenture, un módulo de la 10 para Zurich, la 5 para Schneider Electric y la compartimentación de la 19.',
        'Fuera de la torre, un local de Bilbao se convirtió en oficina aprovechando una estructura existente para colgar instalaciones, con tabiques móviles de policarbonato y malla metálica.',
      ],
    },
    preguntas: [
      { q: '¿Podéis hacer solo el proyecto de ejecución y la dirección de obra?', a: 'Sí. En la planta 21 de la Torre Iberdrola el anteproyecto era del estudio Hika, y en la 16, de DINOF: b-studio redactó el proyecto de ejecución y dirigió la obra. En la planta 14 el proyecto era de AECOM: b-studio lo adaptó para tramitar las licencias, dirigió la obra y entregó la documentación final.' },
      { q: '¿Cuánto se tarda en reformar una planta de oficinas?', a: 'Depende del alcance. En la Torre Iberdrola, la planta 21 (1.006 m²) se hizo entre abril y agosto de 2014 y la 16 (1.100 m²) entre febrero y mayo de 2015.' },
      { q: '¿Trabajáis con empresas que no pueden publicar fotos?', a: 'Sí. Algunas plantas de la torre no tienen fotos por política de confidencialidad de la empresa o por petición del cliente, y así se respeta.' },
    ],
    guias: ['licencia-obra-bilbao'],
    serviceType: 'Proyecto de ejecución, licencias y dirección de obra de oficinas',
  },
  {
    slug: 'rehabilitacion-edificios-bizkaia',
    corto: 'Edificios y comunidades',
    nombre: 'Rehabilitación de edificios',
    enlace: 'Rehabilitación energética de edificios en Bizkaia',
    title: 'Rehabilitación energética de edificios en Bizkaia | b-studio',
    description: 'Proyectos para vivienda pública y edificios: aislamiento, accesibilidad, ascensor y energía renovable. En Ortuella, de calificación E a A (nZEB).',
    h1: 'Rehabilitación energética de edificios en Bizkaia',
    intro: 'Aislamiento, accesibilidad, ascensor y energía para edificios de viviendas. En Ortuella, un edificio de 1902 pasó de una E a una A.',
    foto: ['ortuella', 0],
    fotoAlt: 'Edificio de viviendas rehabilitado en Ortuella, con placas solares en la cubierta, visto desde el aire',
    incluye: [
      { t: 'Diagnóstico del edificio', d: 'Estado de la envolvente, las instalaciones y la accesibilidad.' },
      { t: 'Envolvente', d: 'Aislamiento por el exterior, carpinterías y cubierta para gastar menos.' },
      { t: 'Accesibilidad', d: 'Ascensor y núcleos de escalera nuevos cuando el edificio lo necesita.' },
      { t: 'Energía', d: 'Ventilación con recuperación de calor y fotovoltaica en autoconsumo.' },
      { t: 'Edificios protegidos', d: 'Intervenciones compatibles con la protección patrimonial.' },
      { t: 'Gestión y obra', d: 'Gestión del proyecto, coordinación con la propiedad y dirección de obra.' },
    ],
    oficio: {
      titulo: 'Hay que dejar de consumir suelo y rehabilitar lo existente.',
      texto: [
        'La frase es de Irati y resume este servicio. En Ortuella, el antiguo cuartel de miñones de 1902, hoy ocho viviendas (siete de alquiler público, gestionadas por Alokabide), se rehabilitó entero: aislamiento de corcho natural, escalera y ascensor nuevos, ventilación con recuperación de calor y fotovoltaica compartida. Pasó de una calificación E a una A y sus emisiones bajaron de 23.018 a 1.180 kg de CO₂ al año.',
        'El proyecto lo redactó Ander Aginako; Irati fue la arquitecta gestora del proyecto básico y directora de obra. Fue finalista de los Advanced Rehabitech Awards 2024 en rehabilitación energética.',
      ],
    },
    preguntas: [
      { q: '¿Qué se considera una rehabilitación energética?', a: 'Las obras que reducen la energía que necesita el edificio: aislar fachadas y cubierta, cambiar carpinterías, mejorar la ventilación y las instalaciones o incorporar renovables. Se mide con la calificación energética antes y después de la obra.' },
      { q: '¿Hay ayudas para rehabilitar un edificio?', a: 'Sí, del Gobierno Vasco y, en Bilbao, municipales, además de deducciones fiscales. Sus condiciones cambian con cada convocatoria: te las explicamos en la [guía de ayudas](/guias/ayudas-rehabilitacion-bilbao-bizkaia/) y las revisamos en cada proyecto.' },
      { q: '¿Se puede rehabilitar un edificio protegido?', a: 'Sí, con soluciones compatibles con su protección. El edificio de Ortuella está en el catálogo patrimonial municipal y se rehabilitó con aislamiento por el exterior, ascensor y renovables.' },
    ],
    guias: ['ayudas-rehabilitacion-bilbao-bizkaia', 'ite-bizkaia-cuando-es-obligatoria'],
    serviceType: 'Rehabilitación energética y de accesibilidad de edificios',
  },
  {
    slug: 'proyecto-licencia-direccion-obra',
    corto: 'Proyecto, licencia y obra',
    nombre: 'Proyecto, licencia y dirección de obra',
    enlace: 'Proyecto, licencia y dirección de obra',
    title: 'Proyecto, licencia y dirección de obra en Bilbao | b-studio',
    description: 'Cómo trabaja b-studio: estudio previo, proyecto, licencia en el Ayuntamiento y dirección de obra. También asesoramiento puntual o el proyecto llave en mano.',
    h1: 'Proyecto, licencia y dirección de obra en Bilbao',
    intro: 'Así trabajamos, de la primera conversación a la última visita de obra. Puedes encargarlo todo o solo la parte que necesites.',
    foto: ['local-oficina', 0],
    fotoAlt: 'Oficina terminada en un antiguo local de Bilbao, con una persona cruzando bajo la estructura metálica',
    incluye: [
      { t: 'Escuchar', d: 'Vemos la casa como está y hablamos de cómo quieres vivirla y de con qué presupuesto.' },
      { t: 'Dibujar', d: 'Distribución, luz, almacenaje e instalaciones, con los muebles a medida dibujados en el plano.' },
      { t: 'Tramitar', d: 'Documentación técnica y licencia en el Ayuntamiento.' },
      { t: 'Elegir', d: 'Materiales y acabados se deciden contigo, para que encajen en el presupuesto.' },
      { t: 'Dirigir la obra', d: 'Seguimiento con la constructora hasta el final, resolviendo lo que surja.' },
      { t: 'Entregar', d: 'Revisión final y, en obras grandes, documentación de lo construido.' },
    ],
    oficio: {
      titulo: 'Una buena reforma empieza mucho antes de la obra.',
      texto: [
        'Empieza con un buen diagnóstico. Por eso el primer paso nunca es el presupuesto de la obra, sino entender la casa y a quien la vive. Es lo que más repiten las reseñas: que Irati escucha, que resuelve y que acompaña hasta el final.',
        'Hay tres formas de trabajar. Proyecto completo, con dirección de obra. Asesoramiento puntual, si ya tienes constructora y necesitas criterio para decidir distribución, materiales o iluminación. Y llave en mano, cuando prefieres que alguien coordine todo.',
      ],
    },
    temaResenas: 'obra',
    preguntas: [
      { q: '¿Qué es la dirección de obra?', a: 'Es el seguimiento técnico de la obra por parte de la arquitecta: que se construya lo proyectado, resolver los imprevistos, coordinar con la constructora y los gremios y revisar calidades y plazos hasta el final.' },
      { q: '¿Cuánto cobra un arquitecto por el proyecto y la dirección de obra?', a: 'Depende del tamaño y la complejidad de la obra y de las fases que encargues. Damos presupuesto después de ver la casa. En la guía [cuánto cuesta un arquitecto para reformar un piso](/guias/cuanto-cuesta-arquitecto-reforma-piso/) explicamos cómo se calcula.' },
      { q: '¿Podéis hacer solo un asesoramiento?', a: 'Sí. Varias viviendas de esta web se resolvieron con asesoramiento en distribución, materiales, iluminación y electricidad, con la obra hecha por la constructora.' },
      { q: '¿Qué significa llave en mano?', a: 'Que b-studio coordina el conjunto: proyecto, licencia, constructora y obra, hasta entregarte la vivienda o el local terminados.' },
    ],
    guias: ['licencia-obra-bilbao', 'cuanto-cuesta-arquitecto-reforma-piso'],
    serviceType: 'Proyecto de arquitectura, tramitación de licencia y dirección de obra',
  },
  {
    slug: 'informes-ite-certificados',
    corto: 'ITE, certificados e informes',
    nombre: 'ITE, certificados e informes',
    enlace: 'ITE e informes en Bilbao',
    title: 'ITE, certificado energético e informes en Bilbao | b-studio',
    description: 'Inspección técnica de edificios (ITE), certificado de eficiencia energética, informes periciales y para comunidades en Bilbao y Bizkaia. Pide presupuesto.',
    h1: 'ITE, certificados e informes técnicos en Bilbao',
    intro: 'Inspección técnica de edificios, certificado de eficiencia energética, informes periciales y para comunidades, y consultoría sobre tu vivienda o local.',
    foto: ['xi-antes', 2],
    fotoAlt: 'Cocina de un piso antiguo de Bilbao antes de reformarse, en blanco y negro',
    incluye: [
      { t: 'ITE', d: 'La inspección técnica que pide el Decreto 117/2018 a los edificios de más de 50 años: conservación, accesibilidad y energía.' },
      { t: 'Certificado energético', d: 'Para vender o alquilar, o para saber cuánto puede mejorar tu vivienda.' },
      { t: 'Informes periciales', d: 'Patologías, humedades, daños o desperfectos, explicados y valorados.' },
      { t: 'Informes para comunidades', d: 'Qué necesita el edificio, qué es urgente y por dónde empezar.' },
      { t: 'Consultoría', d: 'Vivienda, locales, licencias: una consulta para decidir con criterio.' },
      { t: 'Antes de comprar', d: 'Una visita técnica a un piso antiguo antes de firmar.' },
    ],
    oficio: {
      titulo: 'Antes de reformar, analizamos.',
      texto: [
        'Un informe no es un trámite: es la foto que permite decidir. Qué está bien, qué hay que arreglar ya y qué puede esperar. Una vez planteado el problema, se estudia y se busca la solución que mejor se adapta, de forma individual o con otros profesionales.',
      ],
    },
    preguntas: [
      { q: '¿Cuándo es obligatoria la ITE?', a: 'En Euskadi la regula el Decreto 117/2018: la necesitan los edificios con más de 50 años y se renueva cada 10. No tenerla es una infracción grave y, además, sin ella no se puede pedir ayudas del Gobierno Vasco para rehabilitar.' },
      { q: '¿Qué se revisa en la ITE?', a: 'El estado de conservación del edificio (estructura, fachadas, cubiertas, instalaciones comunes), sus condiciones de accesibilidad y su eficiencia energética. En la [guía de la ITE en Bizkaia](/guias/ite-bizkaia-cuando-es-obligatoria/) lo explicamos paso a paso.' },
      { q: '¿Para qué sirve el certificado energético?', a: 'Es obligatorio para vender o alquilar una vivienda o un local, y dice cuánta energía consume y cuánto CO₂ emite. También sirve para saber qué mejoras compensan.' },
      { q: '¿Qué es un informe pericial de una arquitecta?', a: 'Un documento técnico que describe un daño o un problema del edificio, su causa probable y cómo resolverlo, y que puede valorarlo. Se usa en reclamaciones, con seguros o entre vecinos.' },
    ],
    guias: ['ite-bizkaia-cuando-es-obligatoria'],
    serviceType: 'Inspección técnica de edificios, certificación energética e informes periciales',
  },
  {
    slug: 'urbanismo-participativo-genero',
    corto: 'Urbanismo participativo',
    nombre: 'Urbanismo participativo',
    enlace: 'Urbanismo participativo con perspectiva de género',
    title: 'Urbanismo participativo con perspectiva de género | b-studio',
    description: 'Procesos participativos y diagnóstico urbano con perspectiva de género para ayuntamientos e instituciones: Sopela, Irun, las DOT de la CAPV o Ihobe.',
    h1: 'Urbanismo participativo con perspectiva de género',
    intro: 'Diseñamos lo íntimo, pensamos lo urbano. Procesos participativos y diagnósticos para ayuntamientos e instituciones, con otras profesionales.',
    foto: ['irun', 2],
    fotoAlt: 'Taller participativo con vecinas de Irun para el mapa de la ciudad prohibida',
    incluye: [
      { t: 'Diseño del proceso', d: 'La participación también se diseña: quién, cómo, cuándo y para qué.' },
      { t: 'Perspectiva de género', d: 'La ciudad vista desde la vida cotidiana, los cuidados y la seguridad.' },
      { t: 'Herramientas', d: 'Encuestas, entrevistas, grupos de discusión, talleres infantiles y paseos.' },
      { t: 'Diagnóstico', d: 'Lo que dicen las vecinas y los vecinos, ordenado y convertido en criterios.' },
      { t: 'Propuesta técnica', d: 'Medidas concretas para planes generales, planes especiales y estrategias.' },
      { t: 'Formación', d: 'Cursos y charlas sobre participación en arquitectura y urbanismo.' },
    ],
    oficio: {
      titulo: 'Participar no es solo opinar.',
      texto: [
        'Participar es analizar juntas los problemas, trabajarlos y crear algo en común. Y las condiciones para participar no se dan solas: hay que crearlas. Con esa idea se hicieron Gure Sope en Sopela (la perspectiva de género en el futuro plan general) o el mapa de la ciudad prohibida de Irun, con Murgibe.',
        'También trabajos de investigación para el Gobierno Vasco sobre los espacios en transición y los usos temporales, con Ttipi Studio, y para Ihobe sobre los espacios vacantes, con Matxalen Acasuso y Xortu.',
      ],
    },
    preguntas: [
      { q: '¿Qué es el urbanismo con perspectiva de género?', a: 'Una forma de planificar la ciudad que parte de la vida cotidiana de todas las personas: los recorridos de los cuidados, la seguridad percibida, los espacios para estar. Se apoya en la participación de quienes viven el lugar.' },
      { q: '¿Para quién trabajáis en urbanismo?', a: 'Para ayuntamientos e instituciones públicas, normalmente con otros estudios y profesionales de otras disciplinas: Ayuntamiento de Sopela y Gobierno Vasco, Ayuntamiento de Irun, el Departamento de Medio Ambiente y Política Territorial del Gobierno Vasco o Ihobe.' },
      { q: '¿Dais formación?', a: 'Sí. Irati ha impartido cursos y charlas sobre participación en arquitectura y urbanismo en la Delegación en Bizkaia del Colegio de Arquitectos y en la Universidad de Deusto, entre otros.' },
    ],
    serviceType: 'Urbanismo participativo y diagnóstico urbano con perspectiva de género',
  },
];

export const servicioPorSlug = (slug: string) => SERVICIOS.find((s) => s.slug === slug);
