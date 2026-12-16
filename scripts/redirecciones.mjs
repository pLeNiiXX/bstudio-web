// Genera las redirecciones 301 de las URL de la web antigua (seo/redirecciones.md) hacia la nueva.
// Comprueba que cada destino existe en dist/ y, si no, usa el destino de reserva más cercano (y lo avisa).
// Escribe: public/_redirects (Netlify/Cloudflare), vercel.json y public/.htaccess (Apache/SiteGround).
// Uso: npm run build && node scripts/redirecciones.mjs && npm run build
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const md = readFileSync('../seo/redirecciones.md', 'utf8');
const filas = [...md.matchAll(/^\|\s*\d+\s*\|\s*`([^`]+)`\s*\|\s*`([^`]+)`/gm)].map((m) => ({ de: m[1], a: m[2] }));
// destinos que se decidieron distinto al construir la web (ver DECISIONES.md)
const reserva = {
  '/proyectos/rehabilitacion-granero-soule-francia/': '/servicios/reforma-integral-pisos-bilbao/',
  '/proyectos/reforma-planta-baja-unifamiliar-alava/': '/servicios/reforma-integral-pisos-bilbao/',
  '/proyectos/clinica-veterinaria-santona/': '/servicios/reforma-locales-clinicas-bilbao/',
  '/proyectos/vivienda-entre-medianeras-castelseras/': '/proyectos/bloque-4-viviendas-castelseras-teruel/',
  '/proyectos/espacios-en-transicion-dot-capv/': '/servicios/urbanismo-participativo-genero/',
};
const existe = (ruta) => existsSync(`dist${ruta}index.html`);
const reglas = [];
const avisos = [];
for (const { de, a } of filas) {
  if (de === a || a.startsWith(de) && a.length === de.length) continue;
  let destino = a;
  if (!existe(destino)) {
    const alt = reserva[destino] ?? Object.entries(reserva).find(([k]) => destino.startsWith(k.replace(/\/$/, '')))?.[1];
    if (alt && existe(alt)) {
      avisos.push(`${de} → ${destino} no existe: va a ${alt}`);
      destino = alt;
    } else if (destino.startsWith('/proyectos/') && existe('/proyectos/')) {
      avisos.push(`${de} → ${destino} no existe: va a /proyectos/`);
      destino = '/proyectos/';
    } else {
      avisos.push(`SIN DESTINO: ${de} → ${destino}`);
      continue;
    }
  }
  if (de !== destino) reglas.push({ de, a: destino });
}
// la ficha de política de cookies conserva su URL; la de aviso legal + privacidad se parte en dos (va a /aviso-legal/)
writeFileSync('public/_redirects', reglas.map((r) => `${r.de} ${r.a} 301`).join('\n') + '\n');
writeFileSync('vercel.json', JSON.stringify({ trailingSlash: true, redirects: reglas.map((r) => ({ source: r.de.replace(/\/$/, ''), destination: r.a, permanent: true })) }, null, 2) + '\n');
const ht = [
  '# Redirecciones 301 de la web antigua (generado por scripts/redirecciones.mjs)',
  'RewriteEngine On',
  '# un solo salto a https://www',
  'RewriteCond %{HTTPS} off [OR]',
  'RewriteCond %{HTTP_HOST} !^www\\. [NC]',
  'RewriteRule ^(.*)$ https://www.b-studio.es/$1 [R=301,L]',
  ...reglas.map((r) => `RewriteRule ^${r.de.replace(/^\//, '').replace(/\/$/, '').replace(/[.]/g, '\\.')}/?$ ${r.a} [R=301,L]`),
  '# rutas de WordPress sin equivalente: 410 (no a la portada, para no crear 404 blandos)',
  'RewriteRule ^(wp-content|wp-admin|wp-json|feed)(/.*)?$ - [G,L]',
  'ErrorDocument 404 /404.html',
];
writeFileSync('public/.htaccess', ht.join('\n') + '\n');
console.log(`${reglas.length} redirecciones · ${avisos.length} avisos`);
avisos.forEach((a) => console.log('  ' + a));
