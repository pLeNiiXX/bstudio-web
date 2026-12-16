import { SITE } from '../data/site';

export const abs = (path: string) => new URL(path, SITE.url).href;

export interface Crumb {
  name: string;
  path: string;
}

export const ESTUDIO = abs('/#estudio');
export const IRATI = abs('/estudio/#irati');

/**
 * b-studio como estudio profesional con oficina en Bilbao (ProfessionalService es un LocalBusiness).
 * Sin AggregateRating: Google no admite valoraciones autodeclaradas en el propio negocio.
 * Sin legalName ni taxID.
 */
export function estudioNode() {
  return {
    '@type': 'ProfessionalService',
    '@id': ESTUDIO,
    name: SITE.nombre,
    alternateName: [SITE.nombreLargo, 'b-studio, Irati Burgués arquitecta'],
    description:
      'Estudio de arquitectura en Bilbao: reforma y rehabilitación de viviendas, locales y oficinas, rehabilitación energética de edificios, informes técnicos, dirección de obra y urbanismo participativo.',
    url: abs('/'),
    logo: abs('/marca/b-studio-logo.png'),
    image: [abs('/og/b-studio.jpg')],
    telephone: SITE.telefonoIntl,
    email: SITE.email,
    foundingDate: String(SITE.desde),
    founder: { '@id': IRATI },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.direccion.calleSchema,
      postalCode: SITE.direccion.cp,
      addressLocality: SITE.direccion.ciudad,
      addressRegion: SITE.direccion.provincia,
      addressCountry: 'ES',
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapa,
    areaServed: SITE.zonas.map((name) => ({ '@type': 'AdministrativeArea', name })),
    knowsAbout: [
      'Arquitectura',
      'Reforma integral de viviendas',
      'Rehabilitación de viviendas con estructura de madera',
      'Reforma de locales comerciales',
      'Reforma de oficinas',
      'Rehabilitación energética de edificios',
      'Inspección técnica de edificios (ITE / IEE)',
      'Dirección de obra',
      'Urbanismo participativo',
    ],
    openingHoursSpecification: SITE.horarioSchema.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayOfWeek, opens: h.opens, closes: h.closes })),
    slogan: SITE.lema,
    knowsLanguage: ['es', 'eu', 'fr'],
    sameAs: [SITE.instagram, SITE.facebook],
  };
}

export function iratiNode() {
  return {
    '@type': 'Person',
    '@id': IRATI,
    name: SITE.arquitecta,
    jobTitle: 'Arquitecta',
    worksFor: { '@id': ESTUDIO },
    alumniOf: [
      { '@type': 'CollegeOrUniversity', name: 'Escuela Técnica Superior de Arquitectura de San Sebastián (UPV/EHU)' },
      { '@type': 'CollegeOrUniversity', name: 'Universidad del País Vasco (UPV/EHU), Facultad de Bellas Artes' },
    ],
    memberOf: { '@type': 'Organization', name: 'Colegio Oficial de Arquitectos Vasco-Navarro (COAVN)' },
    url: abs('/estudio/'),
    image: abs('/og/irati-burgues.jpg'),
    knowsLanguage: ['es', 'eu', 'fr', 'it', 'en'],
  };
}

export function websiteNode() {
  return { '@type': 'WebSite', '@id': abs('/#web'), url: abs('/'), name: SITE.nombre, inLanguage: 'es-ES', publisher: { '@id': ESTUDIO } };
}

export function webPageNode(o: { path: string; name: string; description: string; type?: string; image?: string; hasBreadcrumb?: boolean }) {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': abs(o.path) + '#pagina',
    url: abs(o.path),
    name: o.name,
    description: o.description,
    inLanguage: 'es-ES',
    isPartOf: { '@id': abs('/#web') },
    about: { '@id': ESTUDIO },
    ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(o.image) } } : {}),
    ...(o.hasBreadcrumb ? { breadcrumb: { '@id': abs(o.path) + '#migas' } } : {}),
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(path) + '#migas',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqNode(path: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': abs(path) + '#preguntas',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function serviceNode(o: { path: string; name: string; description: string; serviceType: string }) {
  return {
    '@type': 'Service',
    '@id': abs(o.path) + '#servicio',
    name: o.name,
    serviceType: o.serviceType,
    description: o.description,
    url: abs(o.path),
    provider: { '@id': ESTUDIO },
    areaServed: SITE.zonas.map((name) => ({ '@type': 'AdministrativeArea', name })),
  };
}

export function proyectoNode(o: { path: string; name: string; description: string; image: string; lugar?: string; fin?: string; tipo: string; autor?: string }) {
  return {
    '@type': 'CreativeWork',
    '@id': abs(o.path) + '#proyecto',
    name: o.name,
    description: o.description,
    genre: o.tipo,
    image: abs(o.image),
    url: abs(o.path),
    // si el proyecto lo redactó otra persona (Ortuella), b-studio e Irati figuran como colaboradores
    ...(o.autor ? { creator: { '@type': 'Person', name: o.autor }, contributor: [{ '@id': ESTUDIO }, { '@id': IRATI }] } : { creator: [{ '@id': ESTUDIO }, { '@id': IRATI }] }),
    ...(o.lugar ? { locationCreated: { '@type': 'Place', name: o.lugar } } : {}),
    ...(o.fin ? { dateCreated: o.fin } : {}),
    inLanguage: 'es-ES',
  };
}
