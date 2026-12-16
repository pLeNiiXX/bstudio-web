// Genera favicon, iconos, el logo para el schema y las imágenes para compartir (1200×630).
// Las de compartir son fotos reales de David Herranz con el logo y el titular encima (fotografiadas con Chrome).
// Uso: node scripts/og.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const L = JSON.parse(fs.readFileSync('src/data/logo.json', 'utf8'));
const NOCHE = '#0f1011', BLANCO = '#fbfbfa', LUZ = '#f4c34f';
fs.mkdirSync('public/og', { recursive: true });
fs.mkdirSync('public/marca', { recursive: true });

// favicon e iconos: la «b» del logo en blanco sobre noche
const [x0, y0] = L.viewBox.split(' ').map(Number);
const b = L.paths[0];
const icono = (r = 0.18) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0 + 2} ${y0 - 3} 58 58"><rect x="${x0 + 2}" y="${y0 - 3}" width="58" height="58" rx="${58 * r}" fill="${NOCHE}"/><g transform="translate(15.5 5)"><path fill="${BLANCO}" d="${b}"/></g></svg>`;
fs.writeFileSync('public/favicon.svg', icono());
await sharp(Buffer.from(icono())).resize(32, 32).png().toFile('public/favicon.png');
await sharp(Buffer.from(icono(0))).resize(180, 180).png().toFile('public/apple-touch-icon.png');
for (const s of [192, 512]) await sharp(Buffer.from(icono(0))).resize(s, s).png().toFile(`public/icon-${s}.png`);

// logo para el schema: wordmark en noche sobre blanco
const logo = (color, ancho) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${Math.round((ancho * 52) / 201)}" viewBox="${L.viewBox}"><g fill="${color}">${L.paths.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;
await sharp({ create: { width: 1200, height: 630, channels: 4, background: BLANCO } })
  .composite([{ input: Buffer.from(logo(NOCHE, 860)), gravity: 'center' }])
  .png()
  .toFile('public/marca/b-studio-logo.png');

// imágenes para compartir
const fuente = fs.readFileSync('node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wdth-normal.woff2').toString('base64');
const tmp = mkdtempSync(join(tmpdir(), 'bs-og-'));
const og = async (foto, titulo, salida, pos = '50% 50%') => {
  const img = (await sharp(foto).resize(1600).jpeg({ quality: 86 }).toBuffer()).toString('base64');
  fs.writeFileSync(
    join(tmp, 'og.html'),
    `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face{font-family:I;src:url(data:font/woff2;base64,${fuente}) format('woff2');font-weight:400 700;font-stretch:75% 100%}
    html,body{margin:0;width:1200px;height:630px;background:${NOCHE};overflow:hidden}
    .f{position:absolute;inset:0;background:url(data:image/jpeg;base64,${img}) ${pos}/cover}
    .v{position:absolute;inset:0;background:linear-gradient(0deg,rgba(15,16,17,.92) 0%,rgba(15,16,17,.45) 48%,rgba(15,16,17,.1) 75%),linear-gradient(180deg,rgba(15,16,17,.55),transparent 30%)}
    .logo{position:absolute;left:60px;top:52px;width:190px}
    .t{position:absolute;left:60px;right:60px;bottom:62px;font:500 84px/0.94 I;font-stretch:84%;letter-spacing:-.04em;color:${BLANCO}}
    .s{display:block;margin-top:22px;font:500 22px I;letter-spacing:.06em;text-transform:uppercase;color:${LUZ}}
    </style></head><body><div class="f"></div><div class="v"></div>
    <div class="logo">${logo(BLANCO, 190)}</div>
    <div class="t">${titulo}<span class="s">Estudio de arquitectura en Bilbao</span></div></body></html>`,
  );
  const png = join(tmp, 'og.png');
  execFileSync('node', ['scripts/capturas.mjs', `file://${join(tmp, 'og.html')}`, png, '1200', '630', '--wait=600']);
  await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(salida);
};
await og('src/assets/fotos/castro-luz-vigas.jpg', 'Primero, cómo vives.<br>Después, el plano.', 'public/og/b-studio.jpg', '60% 40%');
// retrato de Irati para el schema Person
await sharp('src/assets/fotos/irati-estudio.jpg').grayscale().resize(800).jpeg({ quality: 84, mozjpeg: true }).toFile('public/og/irati-burgues.jpg');
console.log('og listo');
