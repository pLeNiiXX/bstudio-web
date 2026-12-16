// Comportamiento común a todas las páginas: desplazamiento suave, cabecera, menú, apariciones y titulares.
// Con «prefers-reduced-motion» no hay desplazamiento suave ni animaciones atadas al scroll.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    __bs?: { lenis: Lenis | null; reducido: boolean };
  }
}

gsap.registerPlugin(ScrollTrigger);
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ───────────── desplazamiento suave
let lenis: Lenis | null = null;
if (!reducido) {
  lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
window.__bs = { lenis, reducido };

// anclas internas con Lenis (para que respeten el desplazamiento suave y la cabecera)
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
  if (!a || !lenis) return;
  const id = a.getAttribute('href')!.slice(1);
  const destino = id ? document.getElementById(id) : null;
  if (!destino) return;
  e.preventDefault();
  lenis.scrollTo(destino, { offset: -80 });
  destino.setAttribute('tabindex', '-1');
  destino.focus({ preventScroll: true });
});

// ───────────── cabecera: se esconde al bajar, vuelve al subir y cambia de color según la banda que tiene debajo
const cab = document.querySelector<HTMLElement>('[data-cab]');
if (cab) {
  let ultimo = 0;
  const alDesplazar = (y: number) => {
    cab.classList.toggle('con-fondo', y > 24);
    const bajando = y > ultimo;
    if (!document.documentElement.classList.contains('menu-abierto')) cab.classList.toggle('oculta', bajando && y > 320);
    ultimo = y;
  };
  if (lenis) {
    lenis.on('scroll', ({ scroll }: { scroll: number }) => alDesplazar(scroll));
    alDesplazar(scrollY);
  } else {
    // sin desplazamiento suave: la cabecera no se esconde; solo gana fondo al dejar arriba un centinela
    const centinela = document.createElement('div');
    centinela.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:24px;pointer-events:none';
    document.body.prepend(centinela);
    new IntersectionObserver(([e]) => cab.classList.toggle('con-fondo', !e.isIntersecting)).observe(centinela);
  }

  const bandas = [...document.querySelectorAll<HTMLElement>('[data-tema-banda]')];
  const temaEn = () => {
    const y = (cab.offsetHeight || 68) / 2;
    for (const b of bandas) {
      const r = b.getBoundingClientRect();
      if (r.top <= y && r.bottom > y) return b.dataset.temaBanda;
    }
    return null;
  };
  const actualizar = () => {
    const t = temaEn();
    if (t && cab.dataset.tema !== t) cab.dataset.tema = t;
  };
  if (lenis) lenis.on('scroll', actualizar);
  // sin desplazamiento suave: umbrales finos para recalcular al cruzar cada banda
  const pasos = Array.from({ length: 21 }, (_, i) => i / 20);
  const io = new IntersectionObserver(actualizar, { threshold: pasos });
  bandas.forEach((b) => io.observe(b));
  actualizar();
}

// ───────────── menú a pantalla completa (con foco atrapado y Esc)
const menu = document.querySelector<HTMLElement>('[data-menu]');
const abrir = document.querySelector<HTMLAnchorElement>('[data-abrir-menu]');
if (menu && abrir) {
  const cerrar = menu.querySelector<HTMLButtonElement>('[data-cerrar-menu]')!;
  const enfocables = () => [...menu.querySelectorAll<HTMLElement>('a, button')];
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') cerrarMenu();
    if (e.key === 'Tab') {
      const f = enfocables();
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  };
  const abrirMenu = () => {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('abierto'));
    abrir.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-abierto');
    lenis?.stop();
    document.addEventListener('keydown', onKey);
    setTimeout(() => cerrar.focus(), 50);
  };
  const cerrarMenu = () => {
    menu.classList.remove('abierto');
    abrir.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-abierto');
    lenis?.start();
    document.removeEventListener('keydown', onKey);
    setTimeout(() => { menu.hidden = true; }, reducido ? 0 : 700);
    abrir.focus();
  };
  abrir.setAttribute('role', 'button');
  abrir.setAttribute('aria-expanded', 'false');
  abrir.addEventListener('click', (e) => {
    e.preventDefault();
    abrirMenu();
  });
  cerrar.addEventListener('click', cerrarMenu);
}

// ───────────── titulares: cada línea sube desde una máscara (las líneas las marca el HTML con <span class="linea-mascara">)
document.querySelectorAll<HTMLElement>('.titular-animado').forEach((t) => {
  t.querySelectorAll<HTMLElement>('.linea-mascara').forEach((l, i) => l.style.setProperty('--l', String(i)));
});

// ───────────── apariciones al entrar en pantalla
const apariciones = document.querySelectorAll<HTMLElement>('[data-aparece], .titular-animado');
// las máscaras arrancan recortadas por su propio clip-path y Chrome las ve con un 0 % de intersección: umbral 0
const mascaras = document.querySelectorAll<HTMLElement>('[data-mascara]');
if (reducido || !('IntersectionObserver' in window)) {
  [...apariciones, ...mascaras].forEach((el) => el.classList.add('visto'));
} else {
  const ver = (io: IntersectionObserver) => (entradas: IntersectionObserverEntry[]) => {
    for (const e of entradas) {
      if (e.isIntersecting) {
        e.target.classList.add('visto');
        io.unobserve(e.target);
      }
    }
  };
  const io: IntersectionObserver = new IntersectionObserver((es) => ver(io)(es), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  const ioM: IntersectionObserver = new IntersectionObserver((es) => ver(ioM)(es), { rootMargin: '0px 0px -6% 0px', threshold: 0 });
  apariciones.forEach((el) => io.observe(el));
  mascaras.forEach((el) => ioM.observe(el));
}

// ───────────── paralaje suave en fotos marcadas con data-paralaje="0.12"
if (!reducido) {
  document.querySelectorAll<HTMLElement>('[data-paralaje]').forEach((el) => {
    const f = parseFloat(el.dataset.paralaje || '0.1');
    gsap.fromTo(
      el,
      { yPercent: -f * 50 },
      { yPercent: f * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

// ───────────── vídeos: solo se reproducen cuando se ven (y nunca con movimiento reducido)
document.querySelectorAll<HTMLVideoElement>('video[data-auto]').forEach((v) => {
  if (reducido) { v.removeAttribute('autoplay'); v.pause(); return; }
  new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.05 }).observe(v);
});

addEventListener('load', () => ScrollTrigger.refresh());
