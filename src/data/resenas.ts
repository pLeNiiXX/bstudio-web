// Fragmentos literales de reseñas públicas de Google (consulta del 4 oct 2026, investigacion/resenas-citadas.md).
// Nombre como aparece en Google, apellido en inicial.
export const GOOGLE = {
  nota: '4,9',
  total: 42,
  url: 'https://www.google.com/maps/place/b-studio+-+Estudio+de+Arquitectura+en+Bilbao/@43.2573669,-2.9334057,17z',
};

export interface Resena {
  texto: string;
  autor: string;
  encargo: string;
  temas: ('vivienda' | 'casco' | 'local' | 'obra' | 'iluminacion')[];
}

export const RESENAS: Resena[] = [
  { texto: 'Incluso cuando no sabíamos exactamente lo que queríamos, ellas han sido capaces de descubrirlo.', autor: 'Ion A.', encargo: 'Reforma integral de un piso en Bilbao', temas: ['vivienda'] },
  { texto: 'A finales de julio estábamos viviendo en nuestra casa.', autor: 'Rut B.', encargo: 'Reforma integral; la obra empezó a finales de abril', temas: ['vivienda', 'obra'] },
  { texto: 'La tranquilidad y confianza que se necesitan para que las cosas salgan bien.', autor: 'Roberto L.', encargo: 'Diseño y dirección de obra', temas: ['vivienda', 'obra'] },
  { texto: 'Varias propuestas para ganar en luz natural y en espacio.', autor: 'Ewa S.', encargo: 'Piso antiguo con estructura de madera', temas: ['casco', 'iluminacion'] },
  { texto: 'Todo el proceso ha resultado muy llevadero, totalmente indoloro.', autor: 'Marina M.', encargo: 'Reforma integral de una casa antigua', temas: ['casco', 'obra'] },
  { texto: 'Toda la obra de reforma se ajustó a lo planificado desde un inicio.', autor: 'Txema G.', encargo: 'Reforma con insonorización', temas: ['vivienda', 'obra'] },
  { texto: 'Supo entender a la perfección lo que queríamos, respetando nuestros gustos en todo momento.', autor: 'Sandra P.', encargo: 'Reforma de vivienda', temas: ['vivienda'] },
  { texto: 'Confiar en Irati Burgues es una garantía de éxito.', autor: 'Alia M.', encargo: 'Clínica Murias Dental, Getxo', temas: ['local'] },
  { texto: 'Me gustaría destacar en especial el proyecto de iluminación.', autor: 'Fco. Javier U.', encargo: 'Reforma de vivienda', temas: ['vivienda', 'iluminacion'] },
];

export const resenasDe = (tema: Resena['temas'][number]) => RESENAS.filter((r) => r.temas.includes(tema));
