// Datos de contacto y de empresa. Son los mismos en el pie de todas las páginas, en /contacto/ y en el schema.
export const SITE = {
  nombre: 'b-studio',
  marca: 'b-studio',
  nombreLargo: 'b-studio arquitectura',
  arquitecta: 'Irati Burgués Asteasu',
  url: 'https://www.b-studio.es',
  telefono: '676 432 827',
  telefonoIntl: '+34676432827',
  email: 'irati@b-studio.es',
  emailGeneral: 'info@b-studio.es',
  direccion: {
    edificio: 'The 87',
    calle: 'Hurtado de Amezaga 27, 8.º, dpto. 7',
    calleSchema: 'Hurtado de Amezaga Kalea, 27, 8.º, dpto. 7',
    cp: '48008',
    ciudad: 'Bilbao',
    provincia: 'Bizkaia',
    region: 'País Vasco',
  },
  geo: { lat: 43.2573669, lng: -2.9334057 },
  mapa: 'https://www.google.com/maps/place/b-studio+-+Estudio+de+Arquitectura+en+Bilbao/@43.2573669,-2.9334057,17z',
  instagram: 'https://www.instagram.com/b.studio_arquitectura/',
  facebook: 'https://www.facebook.com/bstudioarkitektura/',
  desde: 2010,
  arquitectaDesde: 2006,
  zonas: ['Bilbao', 'Getxo', 'Bizkaia', 'Cantabria'],
  fotografo: 'David Herranz',
  lema: 'Diseñamos lo íntimo, pensamos lo urbano',
  // Horario de la ficha de Google (4 oct 2026)
  horario: [
    { dias: 'Lunes a viernes', horas: '9:00 a 14:00' },
    { dias: 'Martes y miércoles, también', horas: '15:00 a 18:00' },
  ],
  horarioSchema: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '14:00' },
    { dayOfWeek: ['Tuesday', 'Wednesday'], opens: '15:00', closes: '18:00' },
  ],
} as const;

export const NAV = [
  { href: '/proyectos/', texto: 'Proyectos' },
  { href: '/servicios/', texto: 'Servicios' },
  { href: '/estudio/', texto: 'Estudio' },
  { href: '/guias/', texto: 'Guías' },
  { href: '/contacto/', texto: 'Contacto' },
] as const;

// Una sola etiqueta para la intención «contactar» en toda la web.
export const CTA = { href: '/contacto/', texto: 'Cuéntanos tu proyecto' } as const;
