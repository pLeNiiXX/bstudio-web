// Guías de b-studio (/guias/{slug}/). Redactadas el 4 oct 2026.
// Cada dato normativo o económico lleva su fuente en `fuentes`.
// Los enlaces van en Markdown simple: [texto](/ruta/).

export interface Bloque { tipo: 'p' | 'h2' | 'h3' | 'lista' | 'tabla' | 'nota'; texto?: string; items?: string[]; filas?: string[][] }
export interface Guia {
  slug: string; title: string; description: string; h1: string; resumen: string; actualizada: string; // '2026-10-04'
  lectura: number; // minutos
  servicio: { href: string; texto: string };
  casos: string[]; // slugs de proyectos.ts
  cuerpo: Bloque[]; // el texto puede llevar enlaces en Markdown simple [texto](/ruta/)
  preguntas: { q: string; a: string }[];
  fuentes: { nombre: string; url: string; consultada: string }[];
}

const HOY = '2026-10-04';

export const GUIAS: Guia[] = [
  // ───────────────────────────── 1
  {
    slug: 'cuanto-cuesta-arquitecto-reforma-piso',
    title: 'Cuánto cuesta un arquitecto para reformar un piso en Bilbao',
    description: 'Cuánto cuesta un arquitecto para reformar un piso en Bilbao: qué incluyen proyecto, licencia y dirección de obra, cómo se calcula el precio y qué lo encarece.',
    h1: '¿Cuánto cuesta un arquitecto para reformar un piso?',
    resumen: 'No hay tarifa oficial: desde 2009 los colegios de arquitectos no pueden publicar ni siquiera baremos orientativos, así que cada estudio fija su precio. En el mercado, los honorarios de una reforma se calculan como un porcentaje del presupuesto de obra (las cifras publicadas rondan el 6 al 10 %), como precio cerrado por fases o por metro cuadrado. Lo que más los mueve no son los metros: es lo que hay que tocar.',
    actualizada: HOY,
    lectura: 7,
    servicio: { href: '/servicios/reforma-integral-pisos-bilbao/', texto: 'reforma integral de pisos en Bilbao' },
    casos: ['reforma-piso-molduras-originales-bilbao', 'reforma-piso-mirador-bilbao', 'reforma-integral-piso-40-m2-casco-viejo', 'asesoramiento-reforma-integral-bilbao'],
    cuerpo: [
      { tipo: 'h2', texto: 'Por qué no hay una tarifa oficial' },
      { tipo: 'p', texto: 'Durante décadas, los colegios de arquitectos publicaban baremos de honorarios. Ya no. El artículo 14 de la Ley de Colegios Profesionales, añadido en 2009, les prohíbe fijar «baremos orientativos» o cualquier recomendación sobre honorarios. El precio es libre y se pacta con cada estudio.' },
      { tipo: 'p', texto: 'Por eso las cifras que circulan sirven para situarse, no para comparar. Dos presupuestos con el mismo importe pueden incluir trabajos muy distintos. Lo primero es saber qué fases te están ofreciendo.' },

      { tipo: 'h2', texto: 'Qué pagas: las fases de un encargo' },
      { tipo: 'p', texto: 'Un encargo completo de reforma tiene cuatro fases. No todas las obras necesitan todas, y el presupuesto debería decir cuáles incluye.' },
      {
        tipo: 'tabla',
        filas: [
          ['Fase', 'Qué incluye', 'Cuándo hace falta'],
          ['Anteproyecto', 'Toma de datos, planos del estado actual, propuestas de distribución y una primera estimación de coste.', 'Cuando quieres decidir con planos antes de pedir precios.'],
          ['Proyecto', 'Planos, memoria, mediciones y presupuesto para que las constructoras oferten sobre lo mismo. Si se toca la estructura, el cálculo del refuerzo.', 'Si la obra exige proyecto técnico o si quieres comparar ofertas de verdad.'],
          ['Licencia', 'Preparar y presentar la documentación, y contestar a los requerimientos del Ayuntamiento.', 'Según el tipo de obra. Lo explicamos en la [guía de la licencia de obra en Bilbao](/guias/licencia-obra-bilbao/).'],
          ['Dirección de obra', 'Visitas, decisiones en obra, control de calidad y de las certificaciones de la constructora, y certificado final.', 'Obligatoria cuando la obra necesita proyecto de edificación. Muy recomendable si se toca estructura.'],
        ],
      },
      { tipo: 'p', texto: 'Hay estudios que cobran la primera visita o un informe previo y lo descuentan si después se hace el encargo. Pregunta antes de quedar.' },

      { tipo: 'h2', texto: 'Cómo se calcula el precio en el mercado' },
      {
        tipo: 'lista',
        items: [
          'Porcentaje del presupuesto de ejecución material (PEM): es el sistema clásico. La prensa que ha publicado cifras sitúa los honorarios de una reforma integral media entre el 6 y el 10 % del coste de la obra, y avisa de que la dirección de obra puede ir aparte ([El Español, octubre de 2025](https://www.elespanol.com/mujer/interiorismo/20251017/arquitecto-realmente-gano-hacer-reforma-euros-piso/1003743973387_0.html)). Tiene una pega: si la obra se encarece, los honorarios también.',
          'Precio cerrado por fases: un importe para el anteproyecto, otro para proyecto y licencia, otro para la dirección de obra. Sabes lo que vas a pagar antes de empezar.',
          'Precio por metro cuadrado: habitual en encargos sencillos y repetidos. En pisos antiguos engaña: 40 m² con la estructura dañada dan más trabajo que 100 m² en buen estado.',
          'Por horas: para asesoramientos puntuales, visitas antes de comprar o revisar el presupuesto de una constructora.',
        ],
      },

      { tipo: 'h2', texto: 'Qué hace subir o bajar los honorarios' },
      { tipo: 'p', texto: 'No son los metros. Es lo que hay que tocar.' },
      {
        tipo: 'lista',
        items: [
          'La estructura. Reforzar vigas o abrir un hueco en un muro de carga exige cálculo, más planos y más visitas.',
          'El tipo de licencia. Una comunicación previa pide menos documentación que una obra con proyecto técnico.',
          'El edificio. En el Casco Viejo, Bilbao La Vieja o Atxuri hay estructura de madera y normas propias: te lo contamos en [reformar un piso con estructura de madera](/guias/reformar-piso-estructura-madera-bilbao/).',
          'La dirección de obra. Una obra de cuatro meses con visitas semanales no cuesta lo mismo que un seguimiento puntual.',
          'El nivel de definición. Diseñar muebles a medida, la iluminación o cada acabado es trabajo de estudio, y se nota en la obra.',
          'Las ayudas. Pedir una subvención añade documentación y plazos: mira las [ayudas a la rehabilitación en Bilbao y Bizkaia](/guias/ayudas-rehabilitacion-bilbao-bizkaia/).',
        ],
      },

      { tipo: 'h2', texto: 'Lo que no son honorarios, pero también pagas' },
      { tipo: 'p', texto: 'El presupuesto del arquitecto no incluye los costes de la obra que dependen de la Administración o de otros técnicos. Comprueba que tu cálculo total los tiene en cuenta:' },
      {
        tipo: 'lista',
        items: [
          'El ICIO y la tasa de la licencia, que se calculan sobre el presupuesto de la obra.',
          'El visado colegial, obligatorio para algunos trabajos, como el proyecto de ejecución de edificación.',
          'El estudio básico de seguridad y salud, que todo proyecto de obra debe incluir, y la coordinación de seguridad si en la obra trabaja más de una empresa o autónomo.',
          'Catas o ensayos, si hay dudas sobre el estado de la estructura.',
          'El IVA de los honorarios, que es del 21 %.',
        ],
      },

      { tipo: 'h2', texto: 'Cómo comparar dos presupuestos de arquitecto' },
      { tipo: 'p', texto: 'Pon los dos presupuestos uno al lado del otro y hazte estas preguntas:' },
      {
        tipo: 'lista',
        items: [
          '¿Incluye la dirección de obra? ¿Cuántas visitas?',
          '¿Incluye mediciones y presupuesto para pedir ofertas a constructoras?',
          '¿Incluye la tramitación de la licencia y los requerimientos?',
          '¿Qué pasa si cambias de idea a mitad de proyecto?',
          '¿Cómo se paga: por fases o con un porcentaje al final?',
        ],
      },

      { tipo: 'h2', texto: 'Cómo lo hacemos en b-studio' },
      { tipo: 'p', texto: 'Antes de reformar, analizamos. Vamos a ver la casa, escuchamos qué necesitas y cómo vives en ella, y después te damos un presupuesto cerrado de nuestros honorarios.' },
      { tipo: 'p', texto: 'El presupuesto de la obra también se estudia con detalle, porque es donde se juega el dinero. En la [vivienda MM](/proyectos/reforma-piso-molduras-originales-bilbao/) se mantuvo el presupuesto inicial y la obra se hizo en cuatro meses. En la [vivienda EL](/proyectos/reforma-piso-mirador-bilbao/), con mirador, la obra duró tres meses y medio. En la [vivienda O](/proyectos/reforma-integral-piso-40-m2-casco-viejo/), 40 m² en el Casco Viejo, el encargo partía de un presupuesto ajustado.' },
      { tipo: 'p', texto: 'No siempre hace falta un encargo completo. En la [vivienda MU](/proyectos/asesoramiento-reforma-integral-bilbao/) hicimos un asesoramiento: elegir materiales que encajaran en el presupuesto. Si buscas el proceso entero, de los planos a la entrega de llaves, mira cómo trabajamos la [reforma integral de pisos en Bilbao](/servicios/reforma-integral-pisos-bilbao/).' },
    ],
    preguntas: [
      {
        q: '¿Cuánto cobra un arquitecto por una consulta?',
        a: 'No hay precio fijo. Hay estudios que no cobran la primera conversación pero sí la visita, y otros que cobran la consulta por horas y la descuentan si sigue el encargo. Lo razonable es que te digan el precio antes de quedar. Si vas a comprar un piso antiguo, una visita con un arquitecto antes de firmar suele salir barata comparada con una sorpresa en la estructura.',
      },
      {
        q: '¿Cuánto cobra un arquitecto por una reforma de vivienda?',
        a: 'Depende del alcance. Las cifras publicadas sitúan los honorarios de una reforma integral media entre el 6 y el 10 % del presupuesto de la obra, con la dirección de obra a veces aparte. No es una tarifa: desde 2009 el precio es libre. Pide que te desglosen anteproyecto, proyecto, licencia y dirección de obra, y compara fase con fase.',
      },
      {
        q: '¿Cuánto cobra un arquitecto por metro cuadrado?',
        a: 'Algunos estudios dan precio por metro cuadrado en encargos sencillos. En pisos antiguos es poco fiable, porque el trabajo depende más de la estructura, las instalaciones y la licencia que de la superficie. Si te dan un precio por m², pregunta qué fases incluye y qué ocurre si al abrir aparece una viga dañada.',
      },
      {
        q: '¿Cuánto cuesta una reforma integral en Bilbao?',
        a: 'Depende del estado del piso, de si hay que tocar estructura o fachada y de los acabados. Por eso no damos una cifra por metro cuadrado sin ver la casa. Lo que sí hacemos es cerrar el presupuesto de obra sobre un proyecto medido, para que las constructoras oferten sobre lo mismo y no haya sorpresas a mitad de obra.',
      },
      {
        q: '¿Qué reforma puedo hacer con 30.000 euros?',
        a: 'Depende de los metros y del punto de partida. Antes de fijar la cifra conviene saber si hay que reforzar la estructura o renovar las instalaciones enteras, porque eso se come el presupuesto sin que se vea. Con ese diagnóstico se decide qué se hace ahora, qué se conserva y qué puede esperar. Rehabilitar no significa empezar de cero.',
      },
    ],
    fuentes: [
      { nombre: 'Ley 2/1974, de Colegios Profesionales, art. 14 (texto consolidado, BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1974-289', consultada: HOY },
      { nombre: 'Real Decreto 1627/1997, disposiciones mínimas de seguridad y salud en obras de construcción, arts. 3 y 4 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1997-22614', consultada: HOY },
      { nombre: 'Real Decreto 1000/2010, sobre visado colegial obligatorio, art. 2 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2010-12618', consultada: HOY },
      { nombre: 'Ley 38/1999, de Ordenación de la Edificación, art. 2.2 (texto consolidado, BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1999-21567', consultada: HOY },
      { nombre: 'El Español, «Soy arquitecto y esto es lo que realmente gano por hacer una reforma» (17 oct 2025)', url: 'https://www.elespanol.com/mujer/interiorismo/20251017/arquitecto-realmente-gano-hacer-reforma-euros-piso/1003743973387_0.html', consultada: HOY },
    ],
  },

  // ───────────────────────────── 2
  {
    slug: 'necesito-arquitecto-para-reformar-piso',
    title: '¿Necesito arquitecto para reformar mi piso en Bilbao? | Guía',
    description: 'Cuándo exige el Ayuntamiento de Bilbao un proyecto de arquitecto: tabiques, estructura, fachada, cambio de uso o Casco Viejo. Y cuándo basta con la empresa.',
    h1: '¿Necesito un arquitecto para reformar mi piso?',
    resumen: 'Sí, si la obra cambia la distribución, toca la estructura o la fachada, cambia el uso o afecta a un edificio protegido: en Bilbao esas obras se tramitan con proyecto técnico, y cuando alteran la estructura, la fachada o el uso de una vivienda, la ley exige que lo firme un arquitecto. Para renovar cocina y baño sin mover tabiques, cambiar suelos o instalaciones, basta con la empresa y una licencia abreviada o una comunicación previa.',
    actualizada: HOY,
    lectura: 6,
    servicio: { href: '/servicios/reforma-integral-pisos-bilbao/', texto: 'reforma integral de pisos en Bilbao' },
    casos: ['asesoramiento-reforma-piso-bilbao-la-vieja', 'asesoramiento-reforma-integral-bilbao', 'reforma-piso-molduras-originales-bilbao', 'reforma-piso-alquiler-casco-viejo'],
    cuerpo: [
      { tipo: 'h2', texto: 'Cuándo lo exige la ley' },
      { tipo: 'p', texto: 'La Ley de Ordenación de la Edificación pide proyecto para las obras en edificios existentes que alteran su configuración arquitectónica: una variación esencial de la composición exterior, del volumen o del sistema estructural, o un cambio de uso. También para las obras que afectan a elementos protegidos de un edificio catalogado.' },
      { tipo: 'p', texto: 'Y dice quién lo firma: en uso residencial, el técnico competente es el arquitecto. Ese proyecto se visa en el colegio, igual que el certificado final de obra, y la obra necesita dirección facultativa.' },

      { tipo: 'h2', texto: 'Qué pide el Ayuntamiento de Bilbao, obra a obra' },
      { tipo: 'p', texto: 'La ordenanza municipal de licencias reparte las obras en tres caminos. En la práctica, para un piso queda así:' },
      {
        tipo: 'tabla',
        filas: [
          ['Obra', 'Trámite', '¿Hace falta técnico?'],
          ['Cambiar suelos, techos o pintura, renovar instalaciones, ventanas de patio', 'Comunicación previa', 'No'],
          ['Renovar cocina y baños sin mover tabiques, cambiar ventanas de fachada', 'Licencia de obra menor abreviada', 'No, salvo en edificios con estructura de madera'],
          ['Tirar o mover tabiques, redistribuir la vivienda', 'Licencia de obra menor ordinaria', 'Sí: proyecto redactado por un técnico'],
          ['Tocar vigas o muros de carga, la fachada o el uso', 'Licencia con proyecto', 'Sí: arquitecto, visado y dirección de obra'],
          ['Rehabilitar el piso o el edificio entero', 'Licencia de obra mayor', 'Sí'],
        ],
      },
      { tipo: 'p', texto: 'La comunicación previa no sirve para viviendas en planta baja o bajo cubierta, ni si cambias la distribución, la estructura o la fachada. El detalle de plazos y tasas está en la [guía de la licencia de obra en Bilbao](/guias/licencia-obra-bilbao/).' },

      { tipo: 'h2', texto: 'Casco Viejo, Bilbao La Vieja y Atxuri: casi siempre sí' },
      { tipo: 'p', texto: 'En estos barrios la licencia la tramita Surbisa, y los edificios suelen tener estructura de madera. Eso cambia las reglas. Para reformar con proyecto, Surbisa pide un informe técnico del estado de la estructura durante la obra. Para arreglar el suelo o el techo de un baño o una cocina, aunque sea una licencia abreviada, hace falta un contrato con un técnico que revise la madera. Y en el Casco Viejo, conjunto monumental, las ventanas nuevas deben respetar el material, el despiece y el color originales.' },
      { tipo: 'p', texto: 'Por eso, en un piso antiguo de la zona, conviene contar con un arquitecto desde la primera visita. Lo explicamos en [reformar un piso con estructura de madera](/guias/reformar-piso-estructura-madera-bilbao/).' },

      { tipo: 'h2', texto: 'La comunidad también cuenta' },
      { tipo: 'p', texto: 'Vigas, forjados, muros de carga y fachada son elementos comunes según el Código Civil, aunque estén dentro de tu piso. La Ley de Propiedad Horizontal te deja modificar tu vivienda si no afecta a la seguridad, la estructura o el aspecto exterior del edificio, y te obliga a avisar antes a la comunidad. Si la obra toca algo común, necesitas su acuerdo. Un proyecto bien hecho es lo que permite explicarlo en la junta sin sustos.' },

      { tipo: 'h2', texto: 'Cuando no es obligatorio, pero compensa' },
      { tipo: 'p', texto: 'Hay obras en las que la ley no te obliga y aun así un arquitecto ahorra más de lo que cuesta:' },
      {
        tipo: 'lista',
        items: [
          'Antes de comprar un piso antiguo, para saber qué obra necesita y cuánto puede costar.',
          'Cuando no sabes si un tabique es de carga o si el suelo está bien.',
          'Cuando tienes varias ofertas de constructoras imposibles de comparar.',
          'Cuando la obra pide decidir distribución, luz y almacenaje, y no solo cambiar acabados.',
          'Cuando quieres pedir ayudas y necesitas que los papeles estén en orden antes de empezar.',
        ],
      },

      { tipo: 'h2', texto: 'Qué hace un arquitecto que no hace la empresa' },
      { tipo: 'p', texto: 'La constructora ejecuta. El arquitecto decide antes qué hay que ejecutar y luego vigila que se haga. Analiza el estado del piso, plantea la distribución, mide la obra para que todas las empresas oferten sobre lo mismo, tramita la licencia y dirige la obra de tu lado, no del de quien cobra la ejecución. Rehabilitar no significa empezar de cero: muchas veces su trabajo es decidir qué se conserva.' },

      { tipo: 'h2', texto: 'Cómo lo hacemos en b-studio' },
      { tipo: 'p', texto: 'Antes de reformar, analizamos. No todos los encargos son iguales. A veces basta con un asesoramiento: en la [vivienda O de Bilbao La Vieja](/proyectos/asesoramiento-reforma-piso-bilbao-la-vieja/) el trabajo fue saber qué reforma hacía falta, y en la [vivienda MU](/proyectos/asesoramiento-reforma-integral-bilbao/), elegir materiales que encajaran en el presupuesto. Otras veces hacemos el proyecto y dirigimos la obra, como en la [vivienda MM](/proyectos/reforma-piso-molduras-originales-bilbao/), donde se mantuvo el presupuesto inicial y la obra duró cuatro meses. Y hay encargos llave en mano con constructora, como la [vivienda U del Casco Viejo](/proyectos/reforma-piso-alquiler-casco-viejo/), un piso de bajo presupuesto para alquilar.' },
      { tipo: 'p', texto: 'Si estás pensando en una reforma completa, mira cómo trabajamos la [reforma integral de pisos en Bilbao](/servicios/reforma-integral-pisos-bilbao/).' },
    ],
    preguntas: [
      {
        q: '¿Cuándo es necesario un arquitecto en una reforma?',
        a: 'Cuando la obra altera la estructura, la composición de la fachada, el volumen o el uso del edificio, o afecta a un edificio protegido: ahí la ley pide un proyecto, y en vivienda lo firma un arquitecto. En Bilbao, además, redistribuir la vivienda exige un proyecto técnico para la licencia. Para acabados, instalaciones o cambiar cocina y baño sin mover tabiques, no es obligatorio.',
      },
      {
        q: '¿Puedo tirar un tabique sin arquitecto?',
        a: 'En Bilbao, cambiar la distribución se tramita como licencia de obra menor ordinaria, con un proyecto redactado por un técnico. Antes hay que comprobar que el tabique no carga: en edificios antiguos, sobre todo con estructura de madera, algunos tabiques acaban recibiendo peso del forjado. Si resulta ser estructural, la obra ya necesita proyecto de arquitecto, cálculo y el acuerdo de la comunidad.',
      },
      {
        q: '¿Necesito arquitecto para cambiar las ventanas?',
        a: 'Normalmente no. Las ventanas de patio van por comunicación previa, y las de fachada por licencia abreviada, con un plano de detalle de la carpintería nueva. Como la fachada es un elemento común, conviene que la comunidad lo sepa. En el Casco Viejo las ventanas nuevas deben mantener el material, el despiece y el color originales, y eso lo revisa Surbisa.',
      },
      {
        q: '¿Cuánto cuesta un arquitecto para una reforma?',
        a: 'No hay tarifa oficial: el precio es libre y depende de las fases que contrates (anteproyecto, proyecto, licencia y dirección de obra) y de lo que haya que tocar. Lo explicamos con detalle en la guía [cuánto cuesta un arquitecto para reformar un piso](/guias/cuanto-cuesta-arquitecto-reforma-piso/), con los sistemas de cálculo habituales y qué preguntar para comparar presupuestos.',
      },
      {
        q: '¿Qué pasa si reformo sin licencia?',
        a: 'Si el Ayuntamiento lo detecta, ordena parar la obra. Si no se para, impone multas mensuales de la mayor de estas cantidades: el 10 % del valor de la obra o 600 €. Después hay que legalizarla, con la documentación técnica que habría hecho falta desde el principio, o deshacerla. Y pierdes las ayudas: Surbisa no admite licencias pedidas con la obra hecha.',
      },
    ],
    fuentes: [
      { nombre: 'Ley 38/1999, de Ordenación de la Edificación, arts. 2.2 y 10.2.a (texto consolidado, BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1999-21567', consultada: HOY },
      { nombre: 'Real Decreto 1000/2010, sobre visado colegial obligatorio, art. 2 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2010-12618', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, Ordenanza sobre las Licencias y Consultas Urbanísticas y su Tramitación (BOB n.º 243, 21 dic 2010; modificación de enero de 2026)', url: 'https://www.bilbao.eus/cs/Satellite?blobcol=urldata&blobheader=application%2Fpdf&blobheadername1=Content-disposition&blobheadername2=pragma&blobheadervalue1=attachment%3B+filename%3DORDENANZA_LICENCIAS_A_D_NoV_2010_Modif_Enero_2026.pdf&blobheadervalue2=public&blobkey=id&blobtable=MungoBlobs&blobwhere=1274420888327&ssbinary=true', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, ficha «Comunicación previa de obras menores»', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Procedimiento_FA&cid=1279189532136&language=es&pageid=1279190707506&pagename=Bilbaonet/BIO_Procedimiento_FA/BIO_Procedimiento', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, ficha «Licencia de obras menores (procedimiento ordinario)»', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Procedimiento_FA&cid=1279232269916&language=es&pageid=1279190707506&pagename=Bilbaonet%2FBIO_Procedimiento_FA%2FBIO_Procedimiento', consultada: HOY },
      { nombre: 'Surbisa, tramitación de licencias (ordinario, abreviado y comunicación previa)', url: 'https://www.surbisa.eus/servicios/tramitacion-de-liciencias/licencia-de-procedimiento-ordinario/', consultada: HOY },
      { nombre: 'Código Civil, art. 396, y Ley 49/1960, de Propiedad Horizontal, art. 7.1 (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906', consultada: HOY },
      { nombre: 'Ley 2/2006, de Suelo y Urbanismo del País Vasco, art. 220 (actuaciones clandestinas)', url: 'https://www.euskadi.eus/gobierno-vasco/-/eli/es-pv/l/2006/06/30/2/dof/spa/html/', consultada: HOY },
    ],
  },

  // ───────────────────────────── 3
  {
    slug: 'licencia-obra-bilbao',
    title: 'Licencia de obra en Bilbao: tipos, plazos y coste en 2026',
    description: 'Licencia de obra en Bilbao: comunicación previa, obra menor o mayor, plazos, cuánto cuestan el ICIO y la tasa en 2026 y qué cambia con Surbisa.',
    h1: 'Licencia de obra en Bilbao: qué necesitas y cuánto cuesta',
    resumen: 'En Bilbao hay tres caminos: la comunicación previa, para acabados e instalaciones sin mover tabiques (la presentas y empiezas); la licencia de obra menor, abreviada para cocina y baños sin redistribuir u ordinaria, con proyecto técnico, si cambias la distribución; y la de obra mayor para rehabilitaciones totales. Pagas el ICIO, un 5 % del presupuesto de ejecución material, y una tasa por tramos. En el Casco Viejo y Bilbao La Vieja la tramita Surbisa.',
    actualizada: HOY,
    lectura: 6,
    servicio: { href: '/servicios/proyecto-licencia-direccion-obra/', texto: 'proyecto, licencia y dirección de obra' },
    casos: ['reforma-piso-casco-viejo-tres-dormitorios', 'reforma-piso-estructura-madera-atxuri', 'reforma-piso-molduras-originales-bilbao'],
    cuerpo: [
      { tipo: 'h2', texto: 'Los tres caminos y qué obra va a cada uno' },
      { tipo: 'p', texto: 'Lo regula la Ordenanza sobre las Licencias y Consultas Urbanísticas de Bilbao, de 2010, con cambios hasta 2026. Casi cualquier obra en casa necesita al menos una comunicación previa, incluso cambiar el suelo.' },
      {
        tipo: 'tabla',
        filas: [
          ['Trámite', 'Para qué obras', 'Qué presentas', 'Plazo'],
          ['Comunicación previa', 'Acabados de suelos, techos y paredes, instalaciones y ventanas de patio. Sin cambiar distribución, estructura ni fachada, y no en planta baja ni bajo cubierta.', 'Impreso, presupuesto y croquis.', 'Empiezas al presentarla completa. Vale 6 meses (12 para comunidades).'],
          ['Obra menor abreviada', 'Obras sencillas sin dirección técnica: cocina y baños, reforma sin redistribuir, ventanas de fachada.', 'Presupuesto y croquis; para la fachada, plano de la carpintería.', 'En el acto, si la documentación está completa.'],
          ['Obra menor ordinaria', 'Reformas que cambian la distribución y obras que necesitan proyecto técnico.', 'Proyecto con memoria, planos y presupuesto.', '1 mes. Si se reclasifica como mayor, 3 meses.'],
          ['Obra mayor', 'Rehabilitación total o mayoritaria, consolidación general, derribo y obra nueva.', 'Proyecto de arquitecto.', '3 meses.'],
        ],
      },
      { tipo: 'p', texto: 'Si el Ayuntamiento no contesta en plazo, la licencia se entiende concedida, salvo en edificios protegidos, donde el silencio es negativo. Y nunca se gana por silencio algo que vaya contra la norma. Cuándo hace falta un arquitecto lo explicamos en [¿necesito arquitecto para reformar mi piso?](/guias/necesito-arquitecto-para-reformar-piso/).' },

      { tipo: 'h2', texto: 'Cuánto cuesta: ICIO y tasa' },
      { tipo: 'p', texto: 'Pagas dos cosas, compatibles entre sí. El ICIO es el 5 % del coste de ejecución material de la obra, sin IVA, honorarios ni beneficio de la constructora (si das un presupuesto de contrata, se descuenta un 6 %). Se autoliquida en el mes siguiente a la licencia o a la comunicación previa, y al final el Ayuntamiento puede ajustarlo al coste real. La tasa va por tramos del presupuesto:' },
      {
        tipo: 'tabla',
        filas: [
          ['Presupuesto de la obra', 'Tasa en 2026'],
          ['Hasta 6.000 €', '62 €'],
          ['De 6.000 a 18.000 €', '103 €'],
          ['De 18.000 a 30.000 €', '453 €'],
          ['De 30.000 a 60.000 €', '886 €'],
          ['De 60.000 a 150.000 €', '2.369 €'],
        ],
      },
      { tipo: 'p', texto: 'En la comunicación previa, la tasa se multiplica por 0,75. Un ejemplo: una reforma con licencia y 40.000 € de ejecución material paga 2.000 € de ICIO y 886 € de tasa.' },

      { tipo: 'h2', texto: 'Bonificaciones del ICIO que casi nadie pide' },
      {
        tipo: 'lista',
        items: [
          '90 % en obras de rehabilitación integrada o preferente, y eso incluye las obras que han recibido una subvención pública.',
          '90 % en limpieza, pintura o restauración de fachadas y cubiertas, y en la retirada de amianto.',
          '90 % en renovables o en obras que llevan el edificio a una etiqueta energética A o B.',
          '65 % en obras de accesibilidad, y 90 % dentro de la vivienda para personas con más de un 33 % de discapacidad motriz.',
        ],
      },
      { tipo: 'p', texto: 'Hay que pedirlas en el mes siguiente a solicitar la licencia o presentar la comunicación, y no se suman dos en la misma obra. Si vas a pedir ayudas, lee también las [ayudas a la rehabilitación en Bilbao y Bizkaia](/guias/ayudas-rehabilitacion-bilbao-bizkaia/).' },

      { tipo: 'h2', texto: 'Casco Viejo, Bilbao La Vieja y Atxuri: pasa por Surbisa' },
      { tipo: 'p', texto: 'En el Casco Viejo (las calles de Atxuri incluidas), Bilbao La Vieja, Irala e Iturrigorri-Peñascal, Surbisa tiene delegadas las licencias de obra y prepara los impresos de la tasa y el ICIO. Lo que cambia:' },
      {
        tipo: 'lista',
        items: [
          'En edificios con estructura de madera, la comunicación previa no vale si tocas el suelo de la cocina o el baño.',
          'Para arreglar ese suelo o ese techo con licencia abreviada, hace falta un contrato con un técnico que revise la estructura.',
          'Con proyecto, Surbisa pide un informe técnico del estado de la estructura durante la obra.',
          'El Casco Viejo es conjunto monumental: dentro de su plan especial, la licencia abreviada pide autorización de la administración de patrimonio, y las ventanas nuevas mantienen el material, el despiece y el color originales.',
        ],
      },
      { tipo: 'p', texto: 'Según Surbisa, la abreviada se recibe el mismo día si la documentación está completa, y la ordinaria en un mes aproximadamente. Más en [reformar un piso con estructura de madera](/guias/reformar-piso-estructura-madera-bilbao/).' },

      { tipo: 'h2', texto: 'Antes de empezar: comunidad, andamio y horario' },
      {
        tipo: 'lista',
        items: [
          'Comunidad: la Ley de Propiedad Horizontal obliga a avisar antes de cualquier obra en tu piso, y si tocas algo común necesitas su acuerdo.',
          'Andamio o contenedor en la calle: es una licencia aparte de ocupación de la vía pública. Se resuelve en 5 días y, si no contestan, se entiende denegada.',
          'Horario: la normativa de Bilbao no fija un horario general de obras para particulares; el ruido de obra de día se regula en la propia licencia, y trabajar entre las 22:00 y las 7:00 exige una autorización especial.',
        ],
      },

      { tipo: 'h2', texto: 'Cómo lo hacemos en b-studio' },
      { tipo: 'p', texto: 'Elegir bien el trámite ahorra meses. No pedimos una licencia ordinaria si basta con una comunicación previa, ni al revés, porque una obra mal clasificada se para. Preparamos la documentación, contestamos los requerimientos y, en el Casco Viejo, trabajamos con Surbisa desde el principio, como en la [vivienda AV](/proyectos/reforma-piso-casco-viejo-tres-dormitorios/) o en la [vivienda X+I de Atxuri](/proyectos/reforma-piso-estructura-madera-atxuri/), ambas con estructura de madera. Si necesitas el proceso completo, mira nuestro servicio de [proyecto, licencia y dirección de obra](/servicios/proyecto-licencia-direccion-obra/).' },
    ],
    preguntas: [
      {
        q: '¿Cuánto cuesta una licencia de obra en Bilbao?',
        a: 'Pagas el ICIO, que es el 5 % del coste de ejecución material, y una tasa por tramos: 886 € para una obra de entre 30.000 y 60.000 €, por ejemplo. Una reforma de 40.000 € paga unos 2.000 € de ICIO y 886 € de tasa. Si la obra es de fachada, accesibilidad o eficiencia energética, o tiene subvención pública, pide la bonificación del ICIO.',
      },
      {
        q: '¿Cómo se pide el permiso de obra en Bilbao?',
        a: 'Depende del trámite. La comunicación previa y las licencias se presentan en el Registro General del Ayuntamiento o en las oficinas de distrito, con el impreso, el presupuesto y los planos o el proyecto que correspondan. Si el piso está en el Casco Viejo, Bilbao La Vieja o Irala, se tramita a través de Surbisa, en la calle Ronda 6.',
      },
      {
        q: '¿Cuándo hay que pedir licencia de obra?',
        a: 'Siempre antes de empezar. La ley vasca somete a licencia las obras que modifican la distribución interior, la estructura o el aspecto exterior, y el Ayuntamiento de Bilbao exige al menos una comunicación previa para casi todo lo demás, incluso cambiar suelos o renovar instalaciones. Una licencia pedida con la obra hecha te deja además sin ayudas de Surbisa.',
      },
      {
        q: '¿Cuál es el horario permitido para obras en Bilbao?',
        a: 'La normativa municipal no fija un horario general de obras para particulares: el ruido de obra durante el día se regula en cada licencia. Lo que sí exige es una autorización especial para trabajar de noche, entre las 22:00 y las 7:00. Además, revisa las normas de tu comunidad, que pueden limitar horarios dentro del edificio.',
      },
      {
        q: '¿Necesito un arquitecto para pedir la licencia?',
        a: 'Para una comunicación previa o una licencia abreviada, en general no. Para la licencia ordinaria, la que pide cambiar la distribución, hace falta un proyecto redactado por un técnico, y para obras que tocan estructura, fachada o uso, un proyecto de arquitecto. En pisos con estructura de madera del Casco Viejo, Surbisa pide técnico incluso para el suelo del baño.',
      },
    ],
    fuentes: [
      { nombre: 'Ayuntamiento de Bilbao, Ordenanza sobre las Licencias y Consultas Urbanísticas y su Tramitación (BOB n.º 243, 21 dic 2010; modificación de enero de 2026)', url: 'https://www.bilbao.eus/cs/Satellite?blobcol=urldata&blobheader=application%2Fpdf&blobheadername1=Content-disposition&blobheadername2=pragma&blobheadervalue1=attachment%3B+filename%3DORDENANZA_LICENCIAS_A_D_NoV_2010_Modif_Enero_2026.pdf&blobheadervalue2=public&blobkey=id&blobtable=MungoBlobs&blobwhere=1274420888327&ssbinary=true', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, Ordenanza Fiscal 05 del ICIO (Ordenanzas Fiscales 2026)', url: 'https://www.bilbao.eus/cs/Satellite?blobcol=urldata&blobheader=application%2Fpdf&blobheadername1=Content-disposition&blobheadername2=pragma&blobheadervalue1=attachment%3B+filename%3D05ICIO+2026+castellano.pdf&blobheadervalue2=public&blobkey=id&blobtable=MungoBlobs&blobwhere=1274420683588&ssbinary=true', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, Ordenanza Fiscal 07 de tasas por obras (Ordenanzas Fiscales 2026)', url: 'https://www.bilbao.eus/cs/Satellite?blobcol=urldata&blobheader=application%2Fpdf&blobheadername1=Content-disposition&blobheadername2=pragma&blobheadervalue1=attachment%3B+filename%3D07Tasa+obra+2026+castellano.pdf&blobheadervalue2=public&blobkey=id&blobtable=MungoBlobs&blobwhere=1274420683785&ssbinary=true', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, ficha «Comunicación previa de obras menores»', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Procedimiento_FA&cid=1279189532136&language=es&pageid=1279190707506&pagename=Bilbaonet/BIO_Procedimiento_FA/BIO_Procedimiento', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, ficha «Licencia de obras menores (procedimiento abreviado)»', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Procedimiento_FA&cid=1279232256359&language=es&pageid=1279190707506&pagename=Bilbaonet/BIO_Procedimiento_FA/BIO_Procedimiento', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, ficha «Licencia de obras menores (procedimiento ordinario)»', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Procedimiento_FA&cid=1279232269916&language=es&pageid=1279190707506&pagename=Bilbaonet%2FBIO_Procedimiento_FA%2FBIO_Procedimiento', consultada: HOY },
      { nombre: 'Surbisa, tramitación de licencias: procedimiento ordinario', url: 'https://www.surbisa.eus/servicios/tramitacion-de-liciencias/licencia-de-procedimiento-ordinario/', consultada: HOY },
      { nombre: 'Surbisa, tramitación de licencias: procedimiento abreviado', url: 'https://www.surbisa.eus/servicios/tramitacion-de-liciencias/licencia-de-procedimiento-abreviado/', consultada: HOY },
      { nombre: 'Surbisa, comunicación previa de obras menores', url: 'https://www.surbisa.eus/servicios/tramitacion-de-liciencias/comunicacion-previa-de-obras-menores/', consultada: HOY },
      { nombre: 'Surbisa, zona de actuación Casco Viejo', url: 'https://www.surbisa.eus/zonas-de-actuacion/casco-viejo/', consultada: HOY },
      { nombre: 'Ley 2/2006, de Suelo y Urbanismo del País Vasco, arts. 207 y 210 (texto consolidado, BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-17400', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, Ordenanza Municipal de Protección del Medio Ambiente (arts. 80, 86 y 87)', url: 'https://www.bilbao.eus/cs/BlobServer?blobkey=id&blobwhere=1274418838609&blobheader=application/pdf&blobheadername2=pragma&blobheadername1=Content-disposition&blobheadervalue2=public&blobheadervalue1=attachment%3B+filename%3Dordenanza_proteccion_medio_ambiente.pdf&blobcol=urldata&blobtable=MungoBlobs', consultada: HOY },
    ],
  },

  // ───────────────────────────── 4
  {
    slug: 'reformar-piso-estructura-madera-bilbao',
    title: 'Reformar un piso con estructura de madera en Bilbao: guía',
    description: 'Reformar un piso con estructura de madera en Bilbao: qué revisar en vigas y forjados antes de comprar, carcoma y termitas, refuerzos y ayudas de Surbisa.',
    h1: 'Reformar un piso con estructura de madera en Bilbao',
    resumen: 'Se puede, y casi siempre compensa: una estructura de madera seca dura siglos. Antes de proyectar hay que abrir catas y revisar las vigas, sus cabezas empotradas en los muros y las zonas húmedas (baños, cocinas, bajantes) en busca de pudrición o insectos xilófagos. Con ese diagnóstico se decide qué se conserva, qué se refuerza y qué se sustituye.',
    actualizada: HOY,
    lectura: 7,
    servicio: { href: '/servicios/rehabilitacion-casco-viejo-bilbao/', texto: 'rehabilitación de pisos en el Casco Viejo' },
    casos: ['reforma-piso-estructura-madera-atxuri', 'reforma-piso-refuerzo-estructura-bilbao-la-vieja', 'reforma-piso-casco-viejo-tres-dormitorios', 'rehabilitacion-piso-estructura-madera-casco-viejo', 'reforma-integral-piso-40-m2-casco-viejo'],
    cuerpo: [
      { tipo: 'h2', texto: 'La madera no es el problema. El agua, sí' },
      { tipo: 'p', texto: 'En el Casco Viejo, Bilbao La Vieja y Atxuri muchos edificios tienen forjados de vigas de madera, pies derechos y muros de carga. No es una debilidad. Una viga seca trabaja bien durante siglos.' },
      { tipo: 'p', texto: 'El riesgo es la humedad. El Código Técnico pone en la clase de menor riesgo a la madera de interior protegida de la humedad: por debajo del 20 % de humedad, hongos e insectos lo tienen difícil. Cuando una fuga o una fachada que filtra la empapan durante años, empieza el daño. Por eso los puntos críticos son casi siempre los mismos: las cabezas de las vigas metidas en los muros de fachada y patio, y lo que queda bajo baños y cocinas.' },

      { tipo: 'h2', texto: 'Qué revisar antes de comprar' },
      { tipo: 'p', texto: 'En una visita normal no se ve la estructura, pero sí sus síntomas. Mira esto antes de firmar:' },
      {
        tipo: 'lista',
        items: [
          'Suelos que bajan hacia el centro de la habitación o que vibran al andar.',
          'Grietas en los tabiques o puertas que rozan: puede que el forjado se haya deformado y el tabique esté cargando.',
          'Manchas o falsos techos nuevos bajo los baños y la cocina del piso de arriba.',
          'Orificios con serrín fino, o madera oscura y blanda al apretar con una llave, en vigas, suelos o rodapiés.',
          'El estado de la fachada, la cubierta y las bajantes del edificio: el agua que entra arriba acaba en tus vigas.',
          'La ITE del edificio y las actas de la comunidad: dicen si hay obras de estructura pendientes o derramas aprobadas. Lo explicamos en la [guía de la ITE en Bizkaia](/guias/ite-bizkaia-cuando-es-obligatoria/).',
        ],
      },

      { tipo: 'h2', texto: 'Carcoma, termitas y hongos: cómo se distinguen' },
      {
        tipo: 'tabla',
        filas: [
          ['Agente', 'Señales', 'Qué suele implicar'],
          ['Carcoma (larvas de escarabajo)', 'Orificios pequeños y redondos, serrín fino.', 'Daño superficial o profundo según los años de ataque. Hay que comprobar si sigue activo y cuánta sección sana queda.'],
          ['Termitas', 'Galerías por dentro que siguen la veta; la madera suena hueca y por fuera parece sana.', 'Daño interior difícil de ver. Tratamiento en profundidad y, a veces, de todo el edificio. En Bilbao, Surbisa tiene ayudas para erradicarlas.'],
          ['Hongos de pudrición', 'Madera oscura, agrietada en cubos o blanda y fibrosa, casi siempre con humedad cerca.', 'Pérdida de resistencia. Primero se corta el agua; después se sanea, se trata y se repara.'],
        ],
      },

      { tipo: 'h2', texto: 'El diagnóstico: qué informe necesitas' },
      { tipo: 'p', texto: 'Antes de reformar, analizamos. El Código Técnico propone evaluar los edificios existentes por fases: primero la documentación y una inspección preliminar; si hay dudas, una inspección detallada que cuantifica los daños y revisa los materiales; y solo en casos complejos, un análisis avanzado. En la práctica:' },
      {
        tipo: 'lista',
        items: [
          'Catas: levantar tarima o falso techo en los puntos críticos para ver las vigas y sus apoyos.',
          'Medir la humedad, localizar de dónde viene el agua y comprobar con punzón, o con perforación controlada, cuánta madera sana queda.',
          'Planos de la estructura: luces, escuadrías y qué tabiques o pies derechos están cargando.',
          'Un informe con conclusiones claras: qué se conserva, qué se refuerza, qué se sustituye y cuánto cuesta.',
        ],
      },
      { tipo: 'p', texto: 'Si vas a comprar, hazlo antes de firmar: cuesta poco comparado con descubrir a mitad de obra que hay que cambiar medio forjado.' },

      { tipo: 'h2', texto: 'Conservar, reforzar o sustituir' },
      { tipo: 'p', texto: 'Rehabilitar no significa empezar de cero. Lo habitual es combinar soluciones, viga a viga:' },
      {
        tipo: 'lista',
        items: [
          'Conservar y tratar: si la viga tiene sección suficiente y el ataque está parado, se limpia, se trata y se deja trabajando. A menudo, a la vista.',
          'Reforzar: perfiles metálicos, piezas de madera nueva atornilladas o prótesis en las cabezas dañadas. Se recupera la capacidad sin desmontar el forjado.',
          'Sustituir: cuando la pieza está perdida. Se cambia por madera maciza o laminada, o por otra solución calculada para el mismo apoyo.',
          'Forjado mixto: una capa de compresión conectada a las vigas da rigidez, pero añade peso: hay que calcular muros y apoyos.',
        ],
      },
      { tipo: 'p', texto: 'El Código Técnico pide un cuidado extra cuando ya ha habido ataques: en las obras de rehabilitación estructural con xilófagos detectados, la madera nueva se protege un nivel por encima de lo normal. Si hubo termitas, las cabezas de las vigas nuevas se tratan en profundidad en al menos 50 cm, y las vigas existentes con ataque activo se tratan por inyección.' },

      { tipo: 'h2', texto: 'Licencia, comunidad y Surbisa' },
      { tipo: 'p', texto: 'Si la obra toca la estructura, va con proyecto técnico y licencia. En el Casco Viejo (Atxuri incluido) y Bilbao La Vieja, la licencia la tramita Surbisa, que pide algo propio de estos edificios: un informe técnico del estado de la estructura durante la obra. Incluso para arreglar el suelo o el techo de un baño o una cocina hace falta un técnico que revise la madera. Lo detallamos en la [guía de la licencia de obra en Bilbao](/guias/licencia-obra-bilbao/).' },
      { tipo: 'p', texto: 'Las vigas son de todos: la comunidad tiene que saberlo antes de empezar. Y para pagar el refuerzo, Surbisa tiene una línea de estructuras para toda la ciudad (25 % de la reparación, hasta 8.000 €; 50 %, hasta 25.000 €, si hay termitas) que puede pedir el propietario que paga el refuerzo, si lo recoge el acuerdo de la comunidad. Repasa las [ayudas a la rehabilitación en Bilbao y Bizkaia](/guias/ayudas-rehabilitacion-bilbao-bizkaia/).' },

      { tipo: 'h2', texto: 'Cómo lo hacemos en b-studio' },
      { tipo: 'p', texto: 'Trabajamos desde 2010 en pisos con estructura de madera del Casco Viejo, Bilbao La Vieja y Atxuri. Cada uno pide algo distinto.' },
      { tipo: 'p', texto: 'En la [vivienda X+I de Atxuri](/proyectos/reforma-piso-estructura-madera-atxuri/) se reforzó la estructura, se aisló la vivienda para mejorar la envolvente y la calificación energética, y la cocina se abre o se cierra con correderas. En la [vivienda S de Bilbao La Vieja](/proyectos/reforma-piso-refuerzo-estructura-bilbao-la-vieja/), la reforma total incluyó el refuerzo de la estructura. En la [vivienda AV del Casco Viejo](/proyectos/reforma-piso-casco-viejo-tres-dormitorios/), las vigas y los pies derechos originales se quedaron a la vista, y uno de ellos preside la cocina.' },
      { tipo: 'p', texto: 'A veces lo valioso es lo que acompaña a la estructura: en la [vivienda MI](/proyectos/rehabilitacion-piso-estructura-madera-casco-viejo/) se restauraron las carpinterías originales con un presupuesto ajustado, y en la [vivienda O](/proyectos/reforma-integral-piso-40-m2-casco-viejo/) caben dormitorio, baño, cocina y salón en 40 m², bajo la viga vista. Si tienes un piso así, mira cómo trabajamos la [rehabilitación de pisos en el Casco Viejo](/servicios/rehabilitacion-casco-viejo-bilbao/).' },
    ],
    preguntas: [
      {
        q: '¿Cuánto dura una casa con estructura de madera?',
        a: 'No tiene fecha de caducidad. Una estructura de madera protegida de la humedad puede trabajar durante siglos, y en el Casco Viejo hay muchos edificios que conservan su estructura original. Lo que acorta su vida es el agua mantenida en el tiempo: fugas, cubiertas en mal estado o fachadas que filtran. Por eso el mantenimiento del edificio importa tanto como la reforma de tu piso.',
      },
      {
        q: '¿Puedo tirar tabiques en un piso con estructura de madera?',
        a: 'A veces sí, pero antes hay que comprobarlo. En estos edificios, con los años, algunos tabiques acaban recibiendo carga del forjado deformado, y hay pies derechos que forman parte de la estructura. Quitar uno sin calcularlo puede hacer que el suelo de arriba baje. Si la obra toca la estructura, necesita proyecto, licencia y aviso a la comunidad.',
      },
      {
        q: '¿Quién paga el refuerzo de las vigas, yo o la comunidad?',
        a: 'Las vigas y los forjados son elementos comunes según el Código Civil, aunque estén dentro de tu piso, así que su reparación suele corresponder a la comunidad. Depende de los estatutos y del origen del daño: una fuga de tu baño, por ejemplo, cambia las cosas. Habla con la administración de la finca antes de empezar, y nunca toques la estructura sin avisar.',
      },
      {
        q: '¿Hay que tratar la madera contra la carcoma aunque no se vea actividad?',
        a: 'Si al abrir aparecen señales de ataques antiguos, sí. El Código Técnico pide subir un nivel la protección de la madera nueva en rehabilitaciones con xilófagos detectados, y tratar en profundidad la existente si el ataque sigue activo. Saberlo es parte del diagnóstico: orificios con serrín reciente o madera blanda son la pista.',
      },
      {
        q: '¿Puedo dejar las vigas de madera a la vista?',
        a: 'Muchas veces sí. Hay que comprobar dos cosas: que la viga esté sana o se pueda sanear, y que la estructura cumpla la resistencia al fuego que pide el Código Técnico. A veces basta con la propia sección de la madera; otras, hace falta un tratamiento o una protección. Se decide en el proyecto, viga a viga.',
      },
    ],
    fuentes: [
      { nombre: 'CTE DB SE-M Seguridad estructural: Madera, apdo. 3.2 (protección de la madera), versión de 20 dic 2019', url: 'https://www.codigotecnico.org/pdf/Documentos/SE/DBSE-M.pdf', consultada: HOY },
      { nombre: 'CTE DB SE Seguridad estructural, Anejo D (evaluación estructural de edificios existentes), versión de 20 dic 2019', url: 'https://www.codigotecnico.org/pdf/Documentos/SE/DBSE.pdf', consultada: HOY },
      { nombre: 'Código Civil, art. 396 (elementos comunes)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763', consultada: HOY },
      { nombre: 'Ley 49/1960, de Propiedad Horizontal, art. 7.1', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906', consultada: HOY },
      { nombre: 'Surbisa, licencia de procedimiento ordinario (informe del estado de la estructura en edificios de madera)', url: 'https://www.surbisa.eus/servicios/tramitacion-de-liciencias/licencia-de-procedimiento-ordinario/', consultada: HOY },
      { nombre: 'Surbisa, licencia de procedimiento abreviado (técnico para suelos y techos de baño y cocina)', url: 'https://www.surbisa.eus/servicios/tramitacion-de-liciencias/licencia-de-procedimiento-abreviado/', consultada: HOY },
      { nombre: 'Surbisa, zona de actuación Casco Viejo (incluye las calles de Atxuri)', url: 'https://www.surbisa.eus/zonas-de-actuacion/casco-viejo/', consultada: HOY },
      { nombre: 'Surbisa, hoja informativa de estructuras 2026', url: 'https://www.surbisa.eus/assets/media/HOJA-INFORMATIVA-ESTRUCTURAS_2026_PROTEGIDO.pdf', consultada: HOY },
    ],
  },

  // ───────────────────────────── 5
  {
    slug: 'ayudas-rehabilitacion-bilbao-bizkaia',
    title: 'Ayudas a la rehabilitación en Bilbao y Bizkaia en 2026',
    description: 'Surbisa, Gobierno Vasco y deducciones en el IRPF: qué obras se subvencionan en 2026, cuánto cubren y cómo pedirlas para tu piso o tu comunidad en Bizkaia.',
    h1: 'Ayudas a la rehabilitación de viviendas en Bilbao y Bizkaia (2026)',
    resumen: 'En Bilbao se suman tres fuentes: las ayudas municipales de Surbisa, las del Gobierno Vasco y las deducciones del IRPF de Bizkaia, entre ellas un 15 % por obras de eficiencia energética. Casi todas exigen la ITE presentada y licencia o comunicación previa antes de empezar. Y el orden importa: las vascas se piden antes de iniciar la obra; las municipales para toda la ciudad, con la obra terminada.',
    actualizada: HOY,
    lectura: 7,
    servicio: { href: '/servicios/rehabilitacion-edificios-bizkaia/', texto: 'rehabilitación energética de edificios' },
    casos: ['rehabilitacion-nzeb-edificio-ortuella', 'reforma-piso-estructura-madera-atxuri'],
    cuerpo: [
      { tipo: 'nota', texto: 'Datos revisados el 4 de octubre de 2026. Las ayudas cambian cada año y algunas dependen de que quede presupuesto: confirma la convocatoria vigente antes de firmar la obra.' },

      { tipo: 'h2', texto: 'Tres requisitos que se repiten en casi todas' },
      {
        tipo: 'lista',
        items: [
          'La ITE presentada antes de la solicitud, tenga el edificio la edad que tenga. Lo explicamos en la [guía de la ITE en Bizkaia](/guias/ite-bizkaia-cuando-es-obligatoria/).',
          'La licencia o la comunicación previa, antes de empezar: Surbisa no admite licencias pedidas con la obra hecha. Mira la [guía de la licencia de obra en Bilbao](/guias/licencia-obra-bilbao/).',
          'El momento. Las del Gobierno Vasco y las de las zonas protegidas de Surbisa, antes de empezar. Las de Surbisa para toda la ciudad, con la obra terminada.',
        ],
      },

      { tipo: 'h2', texto: 'Surbisa: las ayudas del Ayuntamiento de Bilbao' },
      { tipo: 'p', texto: 'Surbisa, la sociedad municipal de rehabilitación, anunció para 2026 un presupuesto de 3,54 millones de euros, un 17 % más que en 2025. Hay líneas para toda la ciudad y otras solo para las zonas protegidas.' },
      {
        tipo: 'tabla',
        filas: [
          ['Línea', 'Qué cubre', 'Cuánto', 'En 2026'],
          ['Ascensores y barreras (toda la ciudad)', 'Ascensor, rampas y salvaescaleras.', 'Ascensor: 10 %, hasta 12.000 € (15 % y hasta 32.000 € si crea un itinerario practicable). Rampas y salvaescaleras: 10 %, hasta 4.200 €.', 'Con la obra acabada, hasta el 13 de noviembre.'],
          ['Línea Verde (toda la ciudad)', 'Aislamiento, renovables y ventilación con recuperación de calor.', '50 %, hasta 15.000 €.', 'Cerrada el 30 de septiembre.'],
          ['Estructuras (toda la ciudad)', 'Forjados, muros de carga, cimentaciones y termitas.', 'Estructura: 25 %, hasta 8.000 €. Termitas: 50 %, hasta 25.000 €.', 'Cerrada el 30 de septiembre.'],
          ['Zonas protegidas', 'Fachadas, cubiertas, portal, instalaciones, ascensor, viviendas y locales.', 'Según la línea y los ingresos.', 'Antes de la obra, mientras quede presupuesto.'],
          ['Helduak', 'Adaptar la vivienda de mayores de 70 años o con discapacidad.', '50 %, hasta 1.800 €.', 'Presupuesto agotado.'],
        ],
      },
      { tipo: 'p', texto: 'Las líneas para toda la ciudad piden un edificio residencial de al menos 10 años, ITE presentada, licencia o comunicación previa anterior a la obra y un presupuesto mínimo de 3.000 €. La de estructuras la puede pedir también el propietario que paga el refuerzo de un elemento común en su piso, si lo recoge el acuerdo de la comunidad.' },
      { tipo: 'p', texto: 'Las zonas protegidas incluyen el Casco Viejo, Bilbao La Vieja, San Francisco, Zabala, Irala y Uribarri, entre otras; en 2026 se suma Iturrigorri-Peñascal. Allí varias líneas tienen límites de ingresos (25.000 o 39.000 € ponderados) y topes de hasta 9.000 € por vivienda. En [surbisa.eus](https://www.surbisa.eus/programas/rehabilitacion-de-inmuebles/) puedes buscar tu calle.' },

      { tipo: 'h2', texto: 'Gobierno Vasco: ayudas para la comunidad y para tu vivienda' },
      { tipo: 'p', texto: 'Las ayudas vascas se rigen por el Decreto 317/2002 y la Orden de 21 de julio de 2021, modificada en mayo de 2026. El plazo está abierto todo el año y se piden antes de empezar la obra: en las zonas de Surbisa, en la propia Surbisa, que hace de ventanilla única; en el resto de Bizkaia, en la Delegación Territorial de Vivienda (sede electrónica o Zuzenean con cita previa).' },
      {
        tipo: 'tabla',
        filas: [
          ['Obras de la comunidad', 'Fuera de áreas de rehabilitación integrada', 'Dentro de áreas de rehabilitación integrada'],
          ['Conservación, seguridad y habitabilidad', '40 %, hasta 2.500 € por vivienda y 25.000 € por portal', '50 %, hasta 3.000 € por vivienda y 30.000 € por portal'],
          ['Accesibilidad', '40 %, hasta 3.000 € por vivienda o 30.000 € por portal', '50 %, hasta 3.500 € por vivienda o 35.000 € por portal'],
          ['Eficiencia energética', '40 %, hasta 50.000 €, si reduce las emisiones más de un 30 %. 50 %, hasta 65.000 €, si las reduce más de un 50 %', 'Igual en ambos casos'],
        ],
      },
      { tipo: 'p', texto: 'Hay además ayudas individuales para obras dentro de la vivienda y para propietarios con pocos ingresos: las subvenciones a fondo perdido piden ingresos ponderados de hasta 25.000 € al año; los préstamos cualificados, hasta 39.000 €.' },
      { tipo: 'p', texto: 'Novedades de 2026: ya no se subvencionan calderas de combustibles fósiles, y quien reciba 6.000 € o más en ayudas individuales no podrá vender la vivienda en 10 años sin devolverlas.' },

      { tipo: 'h2', texto: 'Fondos europeos: qué queda de los Next Generation' },
      { tipo: 'p', texto: 'Las ayudas europeas para edificios, viviendas y libro del edificio existente tienen paralizadas las nuevas solicitudes en Euskadi, y las obras debían acabar antes del 30 de junio de 2026. Si tu comunidad no entró, no cuentes con ellas. La deducción estatal del IRPF por eficiencia energética no se aplica en Bizkaia, que tiene su propio impuesto.' },

      { tipo: 'h2', texto: 'Deducciones en el IRPF de Bizkaia' },
      {
        tipo: 'lista',
        items: [
          'Eficiencia energética: 15 % de lo pagado, con una base máxima de 20.000 € al año. Vale para renovables (aerotermia, fotovoltaica de autoconsumo, solar térmica) y para obras que bajan al menos un 30 % el consumo de energía primaria no renovable o llevan la vivienda o el edificio a clase A o B. Incluye los honorarios de proyecto y dirección de obra. Pide certificados energéticos de antes y después, y se descuenta la subvención.',
          'Rehabilitación de la vivienda habitual: cuenta como la compra, con un 18 % (23 % para menores de 36 años) y un máximo de 1.530 € al año (1.955 €). La obra debe estar calificada como actuación protegida por el Gobierno Vasco, y desde 2026 se pide una base liquidable de hasta 68.000 €.',
          'Vivienda alquilada: 18 % de lo invertido en una rehabilitación protegida, con un límite de 3.000 € al año.',
        ],
      },
      { tipo: 'p', texto: 'La deducción por eficiencia no se suma a las de vivienda habitual o alquiler sobre las mismas cantidades. Si dudas cuál te conviene, consúltalo con tu asesoría antes de pagar.' },

      { tipo: 'h2', texto: 'Cómo lo hacemos en b-studio' },
      { tipo: 'p', texto: 'Una ayuda se pierde por un papel: una licencia tardía, una ITE sin registrar, una solicitud con la obra empezada. Por eso revisamos qué ayudas encajan antes de cerrar el proyecto, no después.' },
      { tipo: 'p', texto: 'En el [edificio de viviendas de Ortuella](/proyectos/rehabilitacion-nzeb-edificio-ortuella/), donde Irati fue arquitecta gestora del proyecto básico y directora de obra, el aislamiento exterior de corcho, la fotovoltaica y la ventilación con recuperación de calor llevaron la calificación de E a A. En un piso, como la [vivienda X+I de Atxuri](/proyectos/reforma-piso-estructura-madera-atxuri/), aislar mejoró la calificación energética. Si tu comunidad está pensando en ello, mira cómo trabajamos la [rehabilitación energética de edificios](/servicios/rehabilitacion-edificios-bizkaia/).' },
    ],
    preguntas: [
      {
        q: '¿Cómo solicito las ayudas del Gobierno Vasco para rehabilitar mi vivienda?',
        a: 'Antes de empezar la obra. En las zonas de Surbisa se presenta allí; en el resto de Bizkaia, en la Delegación Territorial de Vivienda, por sede electrónica o en Zuzenean con cita previa. Necesitas el presupuesto de la obra y, si la obra es de la comunidad, la ITE registrada y el acta que aprueba las obras.',
      },
      {
        q: '¿Cuándo sale el Plan Rehabilita 2026?',
        a: 'No hemos encontrado ningún «Plan Rehabilita» ni «Plan Renove» del Gobierno Vasco para 2026. Las ayudas vascas funcionan con una orden de 2021, modificada en mayo de 2026, con el plazo abierto todo el año. Las de Surbisa se convocaron en el Boletín Oficial de Bizkaia en enero de 2026, con plazos distintos según la línea.',
      },
      {
        q: '¿Dónde se piden las ayudas de rehabilitación en Bilbao?',
        a: 'En Surbisa, en la calle Ronda 6 o por su web. Allí se tramitan las ayudas municipales y, en las zonas protegidas, también las del Gobierno Vasco, como ventanilla única. Fuera de esas zonas, las vascas se piden a la Delegación Territorial de Vivienda de Bizkaia. Las deducciones fiscales se aplican en la declaración de la renta.',
      },
      {
        q: '¿Cuánto desgrava la rehabilitación de fachadas?',
        a: 'En Bizkaia, si la obra de fachada mejora la eficiencia energética (un aislamiento por el exterior, por ejemplo) y cumple los requisitos, puedes deducir el 15 % de tu parte, con una base máxima de 20.000 € al año y restando la subvención. Si no es energética, puede entrar como rehabilitación protegida de la vivienda habitual, con otros límites.',
      },
      {
        q: '¿Son compatibles las ayudas de Surbisa y las del Gobierno Vasco?',
        a: 'Sí. Surbisa las define como compatibles y complementarias, y en sus zonas se tramitan a la vez en su oficina. Lo que no se suma sin más es la deducción fiscal: en el IRPF de Bizkaia, la subvención recibida reduce la cantidad que puedes deducir. Haz las cuentas con el importe neto que vas a pagar tú.',
      },
    ],
    fuentes: [
      { nombre: 'Surbisa, nota de prensa «Surbisa convoca las ayudas para la rehabilitación…» (4 mar 2026)', url: 'https://www.surbisa.eus/actualidad/rueda-prensa/surbisa-convoca-las-ayudas-para-la-rehabilitacion-en-sus-zonas-preferentes-y-en-el-resto-de-la-ciudad', consultada: HOY },
      { nombre: 'BOB n.º 10, 16 ene 2026: convocatorias de Surbisa (zonas protegidas, accesibilidad, estructuras y Línea Verde)', url: 'https://www.bizkaia.eus/lehendakaritza/Bao_bob/2026/01/BOB-2026a010.pdf', consultada: HOY },
      { nombre: 'Surbisa, hoja informativa de eliminación de barreras 2026', url: 'https://www.surbisa.eus/assets/media/HOJA-INFORMATIVA-ACCESIBILIDAD_2026_PROTEGIDO.pdf', consultada: HOY },
      { nombre: 'Surbisa, hoja informativa de la Línea Verde 2026', url: 'https://www.surbisa.eus/assets/media/HOJA-INFORMATIVA-LINEA-VERDE_2026_PROTEGIDO.pdf', consultada: HOY },
      { nombre: 'Surbisa, hoja informativa de estructuras 2026', url: 'https://www.surbisa.eus/assets/media/HOJA-INFORMATIVA-ESTRUCTURAS_2026_PROTEGIDO.pdf', consultada: HOY },
      { nombre: 'Surbisa, rehabilitación de inmuebles en zonas protegidas e importes 2026', url: 'https://www.surbisa.eus/programas/rehabilitacion-de-inmuebles/', consultada: HOY },
      { nombre: 'Surbisa, convocatoria Helduak 2026', url: 'https://www.surbisa.eus/programas/helduak-mayores-renove-vivienda/', consultada: HOY },
      { nombre: 'Orden de 21 de julio de 2021, medidas financieras para rehabilitación (BOPV n.º 180, 9 sep 2021)', url: 'https://www.euskadi.eus/bopv2/datos/2021/09/2104690a.pdf', consultada: HOY },
      { nombre: 'Decreto 55/2026, de 21 de abril, de modificación urgente de disposiciones en materia de vivienda (BOPV n.º 86, 11 may 2026)', url: 'https://www.euskadi.eus/bopv2/datos/2026/05/2601926a.pdf', consultada: HOY },
      { nombre: 'Gobierno Vasco, ayudas Next Generation (programas 3, 4 y 5)', url: 'https://www.euskadi.eus/servicios/1211802/web01-tramite/es/', consultada: HOY },
      { nombre: 'Norma Foral 13/2013 del IRPF de Bizkaia, texto consolidado a 1 ene 2026 (arts. 87, 87 bis y 91 quater)', url: 'https://www.bizkaia.eus/documents/880307/15187815/ca_13_2013.pdf?idioma=CA', consultada: HOY },
      { nombre: 'Decreto 117/2018, de la ITE, disposición adicional primera (BOPV)', url: 'https://www.euskadi.eus/bopv2/datos/2018/09/1804416a.pdf', consultada: HOY },
    ],
  },

  // ───────────────────────────── 6
  {
    slug: 'ite-bizkaia-cuando-es-obligatoria',
    title: 'ITE en Bizkaia: cuándo es obligatoria y qué se revisa',
    description: 'Qué edificios deben pasar la ITE en Bizkaia, cada cuánto se renueva, qué revisa (conservación, accesibilidad y energía) y qué pasa si está caducada.',
    h1: 'ITE en Bizkaia: cuándo es obligatoria y qué se revisa',
    resumen: 'En Bizkaia, como en toda Euskadi, la ITE es obligatoria para los edificios de uso residencial con más de 50 años, también las casas unifamiliares. La primera se presenta en el ayuntamiento dentro del año siguiente a cumplir los 50, y después se renueva cada 10 años. Revisa el estado de conservación, la accesibilidad hasta la puerta de cada vivienda y la eficiencia energética del edificio.',
    actualizada: HOY,
    lectura: 7,
    servicio: { href: '/servicios/informes-ite-certificados/', texto: 'ITE e informes en Bilbao' },
    casos: ['rehabilitacion-nzeb-edificio-ortuella', 'asesoramiento-reforma-piso-bilbao-la-vieja'],
    cuerpo: [
      { tipo: 'h2', texto: 'Qué norma la regula hoy' },
      { tipo: 'p', texto: 'La ITE vasca se rige por el Decreto 117/2018, de 24 de julio, del Gobierno Vasco. Ese decreto derogó el de 2012, así que si lees que la regula el Decreto 241/2012, el texto está desactualizado. La base legal es el artículo 52 de la Ley 3/2015, de Vivienda del País Vasco.' },
      { tipo: 'p', texto: 'Tampoco hablamos de IEE. El Informe de Evaluación del Edificio es la herramienta estatal. En Euskadi se usa la ITE, que el propio Gobierno Vasco considera equivalente.' },

      { tipo: 'h2', texto: 'Qué edificios están obligados y cuándo' },
      {
        tipo: 'lista',
        items: [
          'Edificios de uso predominantemente residencial con más de 50 años, contados desde el final de las obras de construcción.',
          'Entran también las viviendas unifamiliares, bifamiliares y adosadas. Si la unifamiliar no da a una calle o espacio público, solo la presenta cuando el ayuntamiento se lo pide.',
          'La primera ITE se presenta en el ayuntamiento dentro del año siguiente a aquel en que el edificio cumple 50 años.',
          'Después se renueva cada 10 años, contados desde que se presentó la anterior.',
          'El ayuntamiento puede pedirla antes si el estado del edificio lo justifica.',
          'Quedan fuera los edificios declarados en ruina y los de uso mayoritario no residencial sometidos a licencia de actividad.',
        ],
      },
      { tipo: 'p', texto: 'Ojo: para pedir ayudas públicas vascas a obras de conservación, accesibilidad o eficiencia energética, el edificio necesita la ITE registrada antes de la solicitud, tenga la edad que tenga. Lo contamos en las [ayudas a la rehabilitación en Bilbao y Bizkaia](/guias/ayudas-rehabilitacion-bilbao-bizkaia/).' },
      { tipo: 'p', texto: 'La encarga la comunidad de propietarios (si no actúa, cada propietario) y la paga la propiedad. La hace un técnico con la titulación que habilita la Ley de Ordenación de la Edificación o una entidad de control de calidad, siempre independiente y con seguro de responsabilidad civil. En Bilbao, en 2026, deben presentarla 1.073 portales residenciales: 55 por cumplir 50 años y 1.018 por renovación, según el Ayuntamiento.' },


      { tipo: 'h2', texto: 'Qué se revisa' },
      { tipo: 'p', texto: 'Es una inspección visual con tres partes:' },
      {
        tipo: 'lista',
        items: [
          'Estado de conservación: cubierta, cimentación, estructura, fachadas y redes comunes de abastecimiento y evacuación de agua. Se revisan la planta baja, el bajo cubierta y los sótanos enteros, y al menos el 60 % de las viviendas y locales del resto de plantas, con uno por planta como mínimo.',
          'Accesibilidad: el recorrido desde la calle hasta la puerta de cada vivienda, y si el edificio admite «ajustes razonables» (rampa, ascensor, salvaescaleras) para mejorarla.',
          'Eficiencia energética del edificio. Forma parte de la ITE, aunque registrar la ITE no inscribe un certificado energético.',
        ],
      },
      { tipo: 'p', texto: 'No inspecciona ascensores, electricidad, telecomunicaciones, calefacción ni agua caliente: solo deja constancia de que existen y de su documentación. En edificios con estructura de madera, la inspección visual tiene límites. Si hay indicios de daños en vigas o forjados, conviene un estudio más a fondo: lo explicamos en [reformar un piso con estructura de madera](/guias/reformar-piso-estructura-madera-bilbao/).' },

      { tipo: 'h2', texto: 'El resultado: grados y plazos' },
      { tipo: 'p', texto: 'Cada deficiencia se clasifica según su urgencia. El plazo cuenta desde que la comunidad recibe el informe.' },
      {
        tipo: 'tabla',
        filas: [
          ['Grado', 'Qué significa', 'Plazo máximo'],
          ['1. Inmediata', 'Riesgo inminente para personas o bienes: apuntalar, desalojar, cerrar una zona.', '24 horas'],
          ['2. Muy urgente', 'Daños importantes con riesgo a corto plazo.', '3 meses'],
          ['3. Urgente', 'Deficiencias graves que degradan el elemento poco a poco.', '12 meses'],
          ['4. Necesaria a medio plazo', 'Deficiencias puntuales que, sin corregir, irán a más.', 'Puede aplazarse más de un año'],
          ['5. Mantenimiento', 'Sin lesiones, o tan leves que basta con mantener.', 'Sin plazo'],
        ],
      },
      { tipo: 'p', texto: 'Cuando se terminan las obras de grado 1, 2 o 3, la comunidad presenta un certificado de subsanación en un máximo de 3 meses. Y en los 3 meses siguientes a presentar la ITE hay que acreditar el plan de uso y mantenimiento del edificio, si no tiene libro del edificio.' },

      { tipo: 'h2', texto: 'Qué pasa si la ITE está caducada o no se hace' },
      {
        tipo: 'lista',
        items: [
          'El ayuntamiento puede requerirla con un plazo de 2 meses. Si no se presenta, puede encargarla él mismo a costa de la comunidad.',
          'No tener la ITE cuando es obligatoria es una infracción grave de la Ley de Vivienda: multa de 3.001 a 20.000 €.',
          'No hacer las obras calificadas como inmediatas o muy urgentes es muy grave: de 20.001 a 300.000 €.',
          'Si el ayuntamiento dicta una orden de ejecución y no se cumple, puede hacer las obras a costa de la propiedad o imponer hasta diez multas coercitivas, cada una de hasta el 10 % del coste estimado de las obras.',
          'Sin ITE registrada no se pueden pedir las ayudas vascas a la rehabilitación.',
        ],
      },

      { tipo: 'h2', texto: 'Cómo saber si tu edificio tiene la ITE' },
      { tipo: 'p', texto: 'El registro de ITE es público y gratuito. En el buscador [EUSKOREGITE](https://www.euskadi.eus/euskoregite) del Gobierno Vasco puedes buscar el edificio y descargar una nota informativa con las ITE vigentes, el estado de conservación, la accesibilidad y la calificación energética. Es lo primero que conviene mirar antes de comprar un piso.' },
      { tipo: 'p', texto: 'En Bilbao, la ITE se presenta por vía telemática a través de EUSKOREGITE y la gestionan la Dirección de Planificación Urbana y Surbisa. Sigue vigente la ordenanza municipal sobre mantenimiento, reparación y rehabilitación de inmuebles de 2016, en lo que no contradiga el decreto.' },

      { tipo: 'h2', texto: 'Cómo lo hacemos en b-studio' },
      { tipo: 'p', texto: 'Una ITE no es un papel para archivar. Bien hecha, es el diagnóstico del edificio: qué es urgente, qué puede esperar y en qué orden hacer las obras para no pagar dos veces el mismo andamio.' },
      { tipo: 'p', texto: 'Antes de reformar, analizamos. Por eso empezamos por el registro y por la ITE vigente, y si hace falta, por un informe del estado del edificio o del piso. Ese trabajo previo es el que permite plantear después una rehabilitación seria, como la del [edificio de viviendas de Ortuella](/proyectos/rehabilitacion-nzeb-edificio-ortuella/), donde Irati fue la arquitecta gestora del proyecto básico y directora de obra: el edificio pasó de una calificación energética E a una A y fue finalista de los Advanced Rehabitech Awards 2024. Si tu comunidad necesita la inspección, mira nuestro servicio de [ITE e informes en Bilbao](/servicios/informes-ite-certificados/).' },
    ],
    preguntas: [
      {
        q: '¿Cuánto se cobra por una ITE?',
        a: 'No hay precio oficial. Depende del número de viviendas y locales, de las plantas, de si hay sótanos o bajo cubierta y de lo accesible que sea la cubierta, porque el técnico debe revisar al menos el 60 % de las viviendas. Pide un presupuesto cerrado que incluya el informe, la parte de accesibilidad y la de eficiencia energética, y la presentación en el ayuntamiento.',
      },
      {
        q: '¿Qué se revisa en la ITE?',
        a: 'Tres cosas. El estado de conservación de cubierta, cimentación, estructura, fachadas y redes comunes de agua; la accesibilidad desde la calle hasta la puerta de cada vivienda; y la eficiencia energética del edificio. Es una inspección visual. No revisa ascensores, electricidad, telecomunicaciones ni calefacción: solo comprueba que existen y que tienen su documentación.',
      },
      {
        q: '¿Qué pasa si la ITE está caducada?',
        a: 'El ayuntamiento puede exigirla con un plazo de 2 meses y, si no se presenta, encargarla a costa de la comunidad. Además, no tenerla cuando es obligatoria es una infracción grave de la Ley de Vivienda del País Vasco, con multas de 3.001 a 20.000 €. Y sin ITE registrada la comunidad no puede pedir las ayudas vascas a la rehabilitación.',
      },
      {
        q: '¿Cómo saber si un edificio ha pasado la ITE en Bizkaia?',
        a: 'Con el buscador EUSKOREGITE del Gobierno Vasco, que es público y gratuito. Buscas el edificio por su dirección y descargas una nota informativa con las ITE vigentes, el estado de conservación, la accesibilidad y la calificación energética. Si vas a comprar, pide además a la comunidad el informe completo y las actas donde se aprobaron las obras.',
      },
      {
        q: '¿Hace falta la ITE para vender un piso?',
        a: 'No hemos encontrado ninguna norma que la exija en la compraventa. Lo obligatorio al vender es el certificado de eficiencia energética de la vivienda. Pero si el edificio tiene más de 50 años, la ITE es la mejor información que puede tener quien compra: dice si hay obras urgentes pendientes y, por tanto, posibles derramas.',
      },
    ],
    fuentes: [
      { nombre: 'Decreto 117/2018, de 24 de julio, de la inspección técnica de los edificios en la CAPV (BOPV n.º 171, 5 sep 2018)', url: 'https://www.euskadi.eus/bopv2/datos/2018/09/1804416a.pdf', consultada: HOY },
      { nombre: 'Ficha de vigencia del Decreto 117/2018 (Legegunea)', url: 'https://www.euskadi.eus/gobierno-vasco/-/eli/es-pv/d/2018/07/24/117/dof/spa/html/', consultada: HOY },
      { nombre: 'Ley 3/2015, de 18 de junio, de Vivienda (BOPV), arts. 52, 83, 84 y 90', url: 'https://www.euskadi.eus/bopv2/datos/2015/06/1502853a.pdf', consultada: HOY },
      { nombre: 'Ley 2/2006, de 30 de junio, de Suelo y Urbanismo del País Vasco, órdenes de ejecución', url: 'https://www.euskadi.eus/gobierno-vasco/-/eli/es-pv/l/2006/06/30/2/dof/spa/html/', consultada: HOY },
      { nombre: 'Gobierno Vasco, preguntas frecuentes sobre la ITE', url: 'https://www.euskadi.eus/web01-a2ite/es/contenidos/informacion/itecont_faq_ite/es_def/index.shtml', consultada: HOY },
      { nombre: 'Gobierno Vasco, acceso al portal de la inspección técnica de edificios (ITE equivalente al IEE)', url: 'https://www.euskadi.eus/acceso-portal-inspeccion-tecnica-edificios/web01-a2etxebi/es/', consultada: HOY },
      { nombre: 'Gobierno Vasco, buscador EUSKOREGITE', url: 'https://www.euskadi.eus/euskoregite', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, trámite de la Inspección Técnica de Edificios', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Procedimiento_FA&cid=1279212712385&language=es&pageid=1279190707506&pagename=Bilbaonet/BIO_Procedimiento_FA/BIO_Procedimiento', consultada: HOY },
      { nombre: 'Ayuntamiento de Bilbao, nota de prensa sobre las ITE de 2026 (24 feb 2026)', url: 'https://www.bilbao.eus/cs/Satellite?c=BIO_Noticia_FA&cid=1279246700125&language=es&pageid=3000005580&pagename=Bilbaonet%2FBIO_Noticia_FA%2FBIO_Noticia', consultada: HOY },
      { nombre: 'Real Decreto 390/2021, certificación de la eficiencia energética de los edificios (BOE)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176', consultada: HOY },
    ],
  },
];
