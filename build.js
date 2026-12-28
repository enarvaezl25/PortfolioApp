// Genera el sitio estático en dist/. Uso: node build.js
const fs = require('fs');
const path = require('path');
const { site, projects, CATS } = require('./src/data');
const logo = require('./src/logo.json');

const DIST = path.join(__dirname, 'dist');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const catLabel = (p) => p.cats.map((c) => CATS[c]).join(' · ');

const logoSvg = (cls = '') => `<svg class="${cls}" viewBox="0 0 ${logo.w} ${logo.h}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${logo.d}"/></svg>`;
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

const img = (im, { cls = '', eager = false, sizes = '100vw', zoom = false } = {}) => `<img class="${cls}" src="${esc(im.src)}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" sizes="${sizes}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${zoom ? ' data-zoom' : ''}>`;

const statBlock = (s) => `<div class="stat"><div class="stat__n" data-count="${s.n}" data-pre="${esc(s.pre || '')}" data-suf="${esc(s.suf)}">${esc(s.pre || '')}${s.n}${esc(s.suf)}</div><p>${esc(s.label)}</p></div>`;

const fig = (im, opts = {}) => `<button class="shot${opts.bg ? ' shot--bg' : ''}" type="button" aria-label="Ampliar: ${esc(im.alt)}">${img(im, { zoom: true, sizes: opts.sizes || '(max-width: 900px) 100vw, 70vw' })}</button>`;

const blocks = {
  lede: (b) => `<p class="lede" data-reveal>${esc(b.text)}</p>`,
  text: (b) => `<p class="prose" data-reveal>${esc(b.text)}</p>`,
  quote: (b) => `<blockquote class="quote" data-reveal>${esc(b.text)}</blockquote>`,
  cols: (b) => `<div class="cols">${b.items.map((c) => `<div class="col" data-reveal><h3>${esc(c.title)}</h3>${c.body ? `<p>${esc(c.body)}</p>` : ''}${c.list ? `<ul>${c.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`,
  stats: (b) => `<div class="stats" data-reveal>${b.items.map(statBlock).join('')}${b.note ? `<p class="stats__note">${esc(b.note)}</p>` : ''}</div>`,
  palette: (b) => `<div class="palette" data-reveal>${b.colors.map(([n, h]) => `<button class="swatch" type="button" data-copy="${h}" aria-label="Copiar ${esc(n)} ${h}"><span class="swatch__chip" style="background:${h}"></span><span class="swatch__name">${esc(n)}</span><span class="swatch__hex">${h}</span></button>`).join('')}</div><p class="hint">${esc(b.hint)}</p>`,
  spacing: (b) => `<div class="spacing" data-reveal><h3>${esc(b.title)}</h3><div class="spacing__bars">${b.values.map((v) => `<div class="spacing__row"><span class="mono">${v}</span><span class="spacing__bar" style="--v:${v}"></span></div>`).join('')}</div><p>${esc(b.note)}</p></div>`,
  image: (b) => `<figure class="figure" data-reveal>${fig(b.image, { bg: b.bg })}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  grid: (b) => `<figure class="figure" data-reveal><div class="grid grid--${b.cols}">${b.images.map((im) => fig(im, { bg: b.bg, sizes: `(max-width: 900px) 100vw, ${Math.round(70 / b.cols)}vw` })).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  // Publicaciones de una campaña: tres en fila en escritorio, carrusel deslizable en celular
  posts: (b) => `<section class="posts" data-reveal><div class="posts__head"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div><div class="posts__row" tabindex="0" role="group" aria-label="Publicaciones: ${esc(b.title)}">${b.images.map((im) => fig(im, { sizes: '(max-width: 760px) 72vw, 24vw' })).join('')}</div></section>`,
  tabs: (b, ctx) => {
    const id = `${ctx.slug}-${b.id || 'tabs'}`;
    return `<div class="tabs" data-tabs data-reveal><div class="tabs__list" role="tablist" aria-label="Pantallas">${b.tabs.map(([n], i) => `<button role="tab" type="button" id="${id}-t${i}" aria-selected="${i === 0}" aria-controls="${id}-p${i}"${i ? ' tabindex="-1"' : ''}>${esc(n)}</button>`).join('')}</div><div class="tabs__stage">${b.tabs.map(([, im], i) => `<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? ' hidden' : ''}>${fig(im)}</div>`).join('')}</div></div>`;
  },
  // Comparador: un deslizador entre el wireframe (o skeleton) y el diseño final; con pestañas si hay varias pantallas.
  // Las páginas largas se recorren con scroll dentro de la ventana y ambas capas se mueven juntas.
  compare: (b, ctx) => {
    const id = `${ctx.slug}-${b.id || 'compare'}`;
    const multi = b.items.length > 1;
    const view = (it) => {
      const tall = it.after.h / it.after.w > 0.8;
      return `<div class="compare${tall ? ' compare--tall' : ''}" data-compare style="--pos:${b.pos || 50}%"><div class="compare__view"><div class="compare__inner">${img(it.after, { sizes: '(max-width: 900px) 100vw, 70vw' })}<div class="compare__before">${img(it.before, { sizes: '(max-width: 900px) 100vw, 70vw' })}</div><span class="compare__line" aria-hidden="true"></span></div></div><span class="compare__knob" aria-hidden="true"></span><span class="compare__tag compare__tag--before mono" aria-hidden="true">${esc(b.labels[0])}</span><span class="compare__tag compare__tag--after mono" aria-hidden="true">${esc(b.labels[1])}</span><input class="compare__range" type="range" min="0" max="100" value="${b.pos || 50}" aria-label="${esc(`${it.label || b.labels.join(' y ')}: comparar ${b.labels[0].toLowerCase()} y ${b.labels[1].toLowerCase()}`)}"></div>`;
    };
    const tabs = multi ? `<div class="tabs__list" role="tablist" aria-label="Pantallas">${b.items.map((it, i) => `<button role="tab" type="button" id="${id}-t${i}" aria-selected="${i === 0}" aria-controls="${id}-p${i}"${i ? ' tabindex="-1"' : ''}>${esc(it.label)}</button>`).join('')}</div>` : '';
    return `<figure class="figure" data-reveal><div class="tabs"${multi ? ' data-tabs' : ''}>${tabs}<div class="tabs__stage">${b.items.map((it, i) => `<div${multi ? ` role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? ' hidden' : ''}` : ''}>${view(it)}</div>`).join('')}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  },
  // Problema → decisión: la lista de problemas queda fija y cada decisión se activa al llegar a ella
  decisions: (b) => `<div class="dec" data-dec>
    <ol class="dec__list" aria-hidden="true">${b.items.map(([problem], i) => `<li><button type="button" tabindex="-1" data-dec-tab="${i}"><span class="mono">0${i + 1}</span><span>${esc(problem)}</span></button></li>`).join('')}</ol>
    <div class="dec__cards">${b.items.map(([problem, decision], i) => `<article class="dec__card" data-dec-card="${i}"><p class="eyebrow">Problema 0${i + 1}</p><p class="dec__problem">${esc(problem)}</p><p class="eyebrow dec__label">Decisión</p><p class="dec__answer">${esc(decision)}</p></article>`).join('')}</div>
  </div>`,
  // Dos páginas completas lado a lado, cada una desplazable dentro de su ventana
  browsers: (b) => `<figure class="figure" data-reveal><div class="grid grid--2 grid--pair">${b.items.map((it) => `<div class="browser-pair"><p class="mono browser-pair__label">${esc(it.label)}</p><div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${esc(it.url)}</span></div><div class="browser__view" tabindex="0" aria-label="Vista desplazable: ${esc(it.label)}">${img(it.image, { sizes: '(max-width: 760px) 100vw, 35vw' })}</div></div></div>`).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  browser: (b) => `<figure class="figure" data-reveal><div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${esc(b.url)}</span></div><div class="browser__view" tabindex="0" aria-label="Vista desplazable de la página completa">${img(b.image, { sizes: '(max-width: 900px) 100vw, 70vw' })}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  steps: (b) => `<ol class="steps" data-steps style="--count:${b.items.length}">${b.items.map(([t, d], i) => `<li><i class="steps__dot" aria-hidden="true"></i><span class="mono">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`,
  attrs: (b) => `<dl class="attrs">${b.items.map(([t, d]) => `<div data-reveal><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`,
};

const nav = (active) => `<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="nav" data-nav>
  <a class="nav__logo" href="/" aria-label="Enoc Narváez, inicio">${logoSvg()}<span>Enoc Narváez</span></a>
  <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle><span></span><span></span><span class="sr">Menú</span></button>
  <nav id="menu" aria-label="Principal"><a href="/proyectos/"${active === 'work' ? ' aria-current="page"' : ''}>Proyectos</a><a href="/sobre-mi/"${active === 'about' ? ' aria-current="page"' : ''}>Sobre mí</a><a href="${site.cv}" target="_blank" rel="noopener">CV ${arrow}</a></nav>
</header>`;

const footer = () => `<footer class="footer" id="contacto">
  <p class="eyebrow">Contacto</p>
  <a class="footer__mail" href="mailto:${site.email}" data-contact aria-haspopup="dialog">Hablemos</a>
  <div class="footer__row">
    <a class="footer__address" href="mailto:${site.email}">${site.email} ${arrow}</a>
    <ul class="footer__links">
      <li><a href="${site.behance}" rel="noopener" target="_blank">Behance ${arrow}</a></li>
      <li><a href="${site.linkedin}" rel="noopener" target="_blank">LinkedIn ${arrow}</a></li>
      <li><a href="${site.cv}" rel="noopener" target="_blank">CV ${arrow}</a></li>
    </ul>
  </div>
  <div class="footer__base">
    <span>© ${new Date().getFullYear()} ${site.fullName}</span>
    <span>${site.city} · <time data-clock>--:--</time></span>
    <a href="#contenido">Volver arriba</a>
  </div>
</footer>
<div class="toast" role="status" aria-live="polite" data-toast></div>`;

// Formulario de contacto en un modal. Netlify detecta el formulario en el HTML publicado (data-netlify),
// guarda cada mensaje y avisa por correo; «email» queda como Reply-to y «subject» arma el asunto.
const MOTIVOS = [
  ['Proyecto', 'Un proyecto', 'Cuéntame del proyecto: qué es, para quién y para cuándo lo necesitas.'],
  ['Vacante', 'Una vacante', 'Empresa, puesto y enlace a la oferta, si lo tienes.'],
  ['Consultoría', 'Una consultoría', '¿Qué quieres revisar o mejorar? Un producto, un flujo, un design system…'],
  ['Otro', 'Otra cosa', 'Cuéntame en qué te puedo ayudar.'],
];
const contact = () => `<dialog class="contact" data-contact-dialog aria-labelledby="contact-title" aria-describedby="contact-desc">
  <div class="contact__panel">
    <button class="contact__close" type="button" data-contact-close aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    <div class="contact__view" data-contact-form-view>
      <p class="eyebrow">Contacto</p>
      <h2 class="contact__title" id="contact-title" tabindex="-1">Hablemos</h2>
      <p class="contact__desc" id="contact-desc">Cuéntame qué necesitas y te respondo a tu correo.</p>
      <form class="contact__form" name="contacto" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate>
        <input type="hidden" name="form-name" value="contacto">
        <input type="hidden" name="subject" value="Portfolio · Nuevo mensaje" data-remove-prefix>
        <p hidden><label>No llenar este campo: <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <fieldset class="contact__field">
          <legend class="contact__label">¿Sobre qué quieres hablar?</legend>
          <div class="contact__chips">${MOTIVOS.map(([v, t, ph]) => `<label class="contact__chip"><input type="radio" name="motivo" value="${esc(v)}" data-placeholder="${esc(ph)}"><span>${esc(t)}</span></label>`).join('')}</div>
        </fieldset>
        <div class="contact__pair">
          <div class="contact__field">
            <label class="contact__label" for="c-nombre">Nombre</label>
            <input class="contact__input" id="c-nombre" name="nombre" type="text" autocomplete="name" required maxlength="80" aria-describedby="c-nombre-e">
            <p class="contact__error" id="c-nombre-e" data-msg="Escribe tu nombre."></p>
          </div>
          <div class="contact__field">
            <label class="contact__label" for="c-email">Correo</label>
            <input class="contact__input" id="c-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="120" aria-describedby="c-email-e">
            <p class="contact__error" id="c-email-e" data-msg="Escribe un correo válido."></p>
          </div>
        </div>
        <div class="contact__field">
          <label class="contact__label" for="c-mensaje">Mensaje</label>
          <textarea class="contact__input" id="c-mensaje" name="mensaje" rows="4" required minlength="10" maxlength="3000" placeholder="${esc(MOTIVOS[0][2])}" aria-describedby="c-mensaje-e"></textarea>
          <p class="contact__error" id="c-mensaje-e" data-msg="Cuéntame un poco más (mínimo 10 caracteres)."></p>
        </div>
        <button class="contact__submit" type="submit"><span data-label>Enviar mensaje</span> ${arrow}</button>
        <p class="contact__note">Uso tus datos solo para responderte.</p>
      </form>
      <p class="contact__alt">¿Prefieres el correo? <a href="mailto:${site.email}">${site.email}</a> <button type="button" data-copy="${site.email}">Copiar</button></p>
    </div>
    <div class="contact__view contact__done" data-contact-done hidden>
      <span class="contact__check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <h2 class="contact__title" tabindex="-1" data-done-title>¡Gracias!</h2>
      <p class="contact__desc" data-done-text>Tu mensaje llegó. Te respondo a tu correo.</p>
      <button class="contact__submit" type="button" data-contact-close>Cerrar</button>
    </div>
    <div class="contact__view contact__done" data-contact-fail hidden>
      <h2 class="contact__title" tabindex="-1">No se pudo enviar</h2>
      <p class="contact__desc">Algo falló en la conexión. Tu mensaje sigue aquí: puedes reintentar o mandarlo desde tu correo.</p>
      <div class="contact__actions"><a class="contact__submit" href="mailto:${site.email}" data-contact-mailto>Enviar por correo ${arrow}</a><button class="contact__ghost" type="button" data-contact-retry>Reintentar</button></div>
    </div>
  </div>
</dialog>`;

const page = ({ title, desc, body, accent, on, soft, active, image, url, share = {} }) => `<!doctype html>
<html lang="es"${active === 'home' ? ' class="is-home"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(share.title || title)}">
<meta property="og:description" content="${esc(share.desc || desc)}">
<meta property="og:type" content="website">
${image && process.env.URL ? `<meta property="og:url" content="${esc(process.env.URL + url)}">
<link rel="canonical" href="${esc(process.env.URL + url)}">
<meta property="og:image" content="${esc(process.env.URL + image)}">
<meta property="og:image:secure_url" content="${esc(process.env.URL + image)}">
<meta property="og:image:alt" content="${esc(share.title || title)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : ''}
<meta name="theme-color" content="${accent || '#ECEFF1'}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Open+Sans:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${accent ? `<style>:root{--accent:${accent};--on-accent:${on};--soft:${soft}}</style>` : ''}
<script>document.documentElement.classList.add('js')</script>
</head>
<body>
${nav(active)}
${body}
${footer()}
${contact()}
<div class="lightbox" data-lightbox hidden role="dialog" aria-modal="true" aria-label="Imagen ampliada">
  <button class="lightbox__close" type="button" aria-label="Cerrar">Cerrar</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Imagen anterior">←</button>
  <img alt="">
  <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Imagen siguiente">→</button>
  <span class="lightbox__count mono" aria-live="polite"></span>
</div>
<div class="cursor" data-cursor aria-hidden="true"><span><svg viewBox="0 0 24 24"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="2"/></svg></span></div>
<script src="/main.js" defer></script>
${analytics}
</body>
</html>`;

// Solo en las publicaciones de Netlify (NETLIFY=true), para no contar las visitas de la vista local
const analytics = process.env.NETLIFY && site.analyticsToken
  ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${site.analyticsToken}"}'></script>`
  : '';

const coverStyle = (p) => `--tile:${p.coverBg || p.accent};--tile-on:${p.coverBg ? p.accent : p.on}`;
// recorta la franja superior de portadas que son láminas con encabezado, sin tocar la imagen original
const cropStyle = (p) => (p.coverCrop ? `;--img-h:${100 + p.coverCrop}%;--img-y:-${(p.coverCrop / (100 + p.coverCrop) * 100).toFixed(2)}%` : '');
const vtStyle = (p) => `view-transition-name:cover-${p.slug}`;

// Card: la portada ocupa todo el ancho, sin fondo de color; nombre y etiquetas debajo
const card = (p) => `<li class="card" data-cats="${p.cats.join(' ')}" data-reveal>
  <a href="/proyectos/${p.slug}/" data-case data-preview="${esc(p.cover.src)}">
    <div class="card__tile card__tile--${p.fit}${p.coverBg ? ' is-soft' : ''}" style="${coverStyle(p)};${vtStyle(p)}${cropStyle(p)}">${img(p.cover, { sizes: '(max-width: 760px) 100vw, 50vw' })}</div>
    <div class="card__meta">
      <h3><span class="card__name">${esc(p.title)}</span><span class="card__kind">, ${esc(p.kind)}</span></h3>
      <ul class="tags">${p.cats.map((c) => `<li>${CATS[c]}</li>`).join('')}${p.chip ? `<li class="tag--hi">${esc(p.chip)}</li>` : ''}<li>${esc(p.year)}</li></ul>
    </div>
  </a>
</li>`;

const filters = (list) => {
  const counts = { all: list.length };
  Object.keys(CATS).forEach((c) => { counts[c] = list.filter((p) => p.cats.includes(c)).length; });
  return `<div class="filters" role="group" aria-label="Filtrar proyectos por disciplina">
      <button type="button" data-filter="all" aria-pressed="true">Todo<sup>${counts.all}</sup></button>
      ${Object.entries(CATS).filter(([k]) => counts[k]).map(([k, v]) => `<button type="button" data-filter="${k}" aria-pressed="false">${v}<sup>${counts[k]}</sup></button>`).join('')}
    </div>`;
};

// Portada: solo los 4 casos mejor documentados (2 de UX y 2 de diseño)
const home = () => `<main id="contenido">
  <section class="intro">
    <h1 class="intro__title" data-reveal>¡Hola!<br>Soy ${esc(site.name)}.</h1>
    <div class="intro__row">
      <p class="intro__lede" data-reveal>${esc(site.pitch)}</p>
      <ul class="intro__now" data-reveal>${site.now.map((n) => `<li>${esc(n.text)} <b>@${esc(n.at)}</b></li>`).join('')}</ul>
    </div>
  </section>

  <section class="work" id="trabajo">
    <ul class="cards">${projects.filter((p) => p.featured).map(card).join('')}</ul>
    <a class="work__more" href="/proyectos/">Ver todos los proyectos ${arrow}</a>
  </section>
</main>`;

// Todos los proyectos, con filtros
const archive = () => `<main id="contenido">
  <section class="intro intro--compact">
    <h1 class="intro__title" data-reveal>Proyectos</h1>
    <p class="intro__lede" data-reveal>Interfaces, sitios web, identidad de marca y piezas gráficas, de ${projects.length} proyectos para equipos en Nicaragua y el extranjero.</p>
  </section>
  <section class="work">
    ${filters(projects)}
    <ul class="cards" data-cards>${projects.map(card).join('')}</ul>
  </section>
</main>`;

const about = () => `<main id="contenido" class="about-page">
  <section class="about about--intro" id="sobre-mi">
    <div class="about__intro">
      <div class="about__photo" data-reveal>${img({ src: '/img/enoc.webp', w: 1090, h: 1280, alt: 'Retrato de Enoc Narváez' }, { sizes: '(max-width: 900px) 100vw, 35vw' })}</div>
      <div class="about__text">
        <h1 class="display" data-reveal>Sobre mí</h1>
        <p class="lede" data-reveal>Ayudo a empresas a convertir ideas y procesos en productos digitales y marcas que la gente entiende, usa y recuerda.</p>
        <p class="prose" data-reveal>Vengo de la informática educativa y enseñé diseño durante casi una década en la UNAN‑Managua. Por eso me importa tanto que una interfaz se entienda como que se vea bien. Hoy soy Diseñador UX/UI en Grupo LAFISE, donde diseño interfaces móviles de productos digitales aplicando Behavior Design y apoyándome en herramientas de IA.</p>
        <div class="intro__cta" data-reveal><a class="pill pill--dark" href="${site.cv}" target="_blank" rel="noopener">Ver CV ${arrow}</a><a class="pill" href="mailto:${site.email}" data-contact aria-haspopup="dialog">Hablemos</a></div>
        <ul class="chips" data-reveal>${site.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="impact" id="impacto">
    <h2 class="display" data-reveal>Diseño que se nota en los números</h2>
    <ul class="impact__grid">
      ${site.impact.map((s, i) => {
        const inner = `<span class="impact__tag">${esc(s.tag)}</span><span class="impact__n" data-count="${s.n}" data-pre="${esc(s.pre)}" data-suf="${esc(s.suf)}">${esc(s.pre)}${s.n}${esc(s.suf)}</span><span class="impact__label">${esc(s.label)}</span><span class="impact__source">${esc(s.source)}${s.slug ? ' →' : ''}</span>`;
        return `<li class="impact__card impact__card--${i + 1}" data-reveal>${s.slug ? `<a href="/proyectos/${s.slug}/">${inner}</a>` : `<div>${inner}</div>`}</li>`;
      }).join('')}
    </ul>
  </section>

  <section class="process" id="proceso">
    <h2 class="display" data-reveal>Cómo trabajo</h2>
    <ol class="process__list" data-accordion-h>
      ${site.process.map((s, i) => `<li class="${i === 0 ? 'is-open' : ''}"><button type="button" aria-expanded="${i === 0}"><span class="mono">0${i + 1}</span><span class="process__title">${esc(s.title)}</span></button><div class="process__body"><p>${esc(s.body)}</p><ul>${s.tags.map((t) => `<li class="mono">${esc(t)}</li>`).join('')}</ul></div></li>`).join('')}
    </ol>
  </section>

  <section class="about about--more">
    <div class="marquee" aria-label="Organizaciones con las que he trabajado"><div class="marquee__track">${[0, 1].map((n) => `<span${n ? ' aria-hidden="true"' : ''}>${site.clients.map((c) => `<b>${esc(c)}</b>`).join('<i>✦</i>')}<i>✦</i></span>`).join('')}</div></div>
    <div class="about__cv">
      <div>
        <h3 class="eyebrow">Experiencia</h3>
        <div class="exp">${site.experience.map((e) => `<details class="exp__item" name="exp"><summary><span class="exp__role">${esc(e.role)}</span><span class="exp__org">${esc(e.org)}</span><span class="mono">${esc(e.when)}</span></summary><ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>
      </div>
      <div>
        <h3 class="eyebrow">Formación</h3>
        <ul class="edu">${site.education.map((e) => `<li><strong>${esc(e.title)}</strong><span>${esc(e.org)}</span><span class="mono">${esc(e.when)}</span></li>`).join('')}</ul>
      </div>
    </div>
  </section>
</main>`;

// Cierre del caso: conclusión destacada, cifras y lecciones aprendidas
const outro = (p) => {
  const o = p.outro;
  return `<section class="outro chapter" id="conclusiones" data-chapter>
    <div class="outro__head">
      <p class="mono outro__n">0${p.sections.length + 1} / Conclusiones</p>
      <h2 class="outro__statement" data-reveal>${esc(o.statement)}</h2>
      ${o.text ? `<p class="outro__text" data-reveal>${esc(o.text)}</p>` : ''}
    </div>
    ${o.stats ? `<ul class="outro__stats">${o.stats.map((s, i) => `<li data-reveal style="--d:${Math.min(i, 5) * 90}ms"><span class="outro__num" data-count="${s.n}" data-pre="${esc(s.pre || '')}" data-suf="${esc(s.suf)}">${esc(s.pre || '')}${s.n}${esc(s.suf)}</span><span class="outro__label">${esc(s.label)}</span></li>`).join('')}</ul>` : ''}
    <div class="outro__lessons-head"><h3 class="eyebrow">Lecciones aprendidas</h3></div>
    <ol class="outro__lessons">${o.lessons.map(([t, txt], i) => `<li data-reveal style="--d:${Math.min(i, 5) * 90}ms"><span class="outro__ln">0${i + 1}</span><h4>${esc(t)}</h4><p>${esc(txt)}</p></li>`).join('')}</ol>
  </section>`;
};

// Ficha del proyecto: sin datos repetidos y con filas completas (5 en una fila, 6 en 3 + 3, 7 u 8 en filas de 4)
const facts = (p) => {
  const list = [['Año', p.year], ['Disciplina', catLabel(p)], ...p.facts].filter(([k], n, all) => all.findIndex(([x]) => x === k) === n);
  const cols = list.length <= 5 ? list.length : list.length === 6 ? 3 : 4;
  return `<dl class="facts" style="--cols:${cols}">${list.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
};

const caseBody = (p, i) => {
  const next = projects[(i + 1) % projects.length];
  const ctx = { slug: p.slug };
  return `<div class="progress" data-progress aria-hidden="true"></div>
<main id="contenido" class="case">
  <section class="case__head">
    <a class="mono case__back" href="/proyectos/">← Proyectos</a>
    <h1 class="case__title">${esc(p.title)}</h1>
    <p class="case__tag">${esc(p.tagline)}</p>
    ${facts(p)}
  </section>
  <div class="case__cover case__cover--${p.fit}${p.coverBg ? ' is-soft' : ''}" style="${coverStyle(p)};${vtStyle(p)}">${img(p.cover, { eager: true })}</div>
  <div class="case__layout">
    <nav class="rail" aria-label="Secciones del proyecto" data-rail><ol>${p.sections.map((s, n) => `<li><a href="#${s.id}"><span class="mono">0${n + 1}</span>${esc(s.label)}</a></li>`).join('')}${p.outro ? `<li><a href="#conclusiones"><span class="mono">0${p.sections.length + 1}</span>Conclusiones</a></li>` : ''}</ol></nav>
    <div class="case__content">
      ${p.sections.map((s, n) => `<section class="chapter" id="${s.id}" data-chapter>
        <p class="mono chapter__n">0${n + 1} / ${esc(s.label)}</p>
        <h2 data-reveal>${esc(s.title)}</h2>
        ${s.blocks.map((b) => blocks[b.type](b, ctx)).join('\n')}
      </section>`).join('\n')}
      ${p.behance ? `<a class="behance" href="${p.behance}" rel="noopener" target="_blank">Ver la presentación completa en Behance ${arrow}</a>` : ''}
    </div>
  </div>
  ${p.outro ? outro(p) : ''}
  <section class="next">
    <p class="mono">Siguientes proyectos</p>
    <ul class="cards">${[next, projects[(i + 2) % projects.length]].map(card).join('')}</ul>
  </section>
</main>`;
};

function write(rel, content) {
  const f = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

function copyDir(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (e.name.startsWith('.')) continue;
    const a = path.join(from, e.name);
    const b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b); else fs.copyFileSync(a, b);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
copyDir(path.join(__dirname, 'public'), DIST);
fs.copyFileSync(path.join(__dirname, 'src/styles.css'), path.join(DIST, 'styles.css'));
fs.copyFileSync(path.join(__dirname, 'src/main.js'), path.join(DIST, 'main.js'));
write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -14 ${logo.w + 16} ${logo.w + 16}"><path fill="#${logo.fill.map((c) => c.toString(16).padStart(2, '0')).join('')}" fill-rule="evenodd" d="${logo.d}"/></svg>`);

// Vista previa al compartir: logo y URL. Sube el número de v cuando cambie la imagen, para que las apps no muestren la que tenían guardada
const OG_HOME = '/og/home.jpg?v=2';

write('index.html', page({
  url: '/',
  title: `${site.name} · ${site.role}`,
  desc: site.description,
  body: home(),
  active: 'home',
  image: OG_HOME,
  share: { title: site.name, desc: site.shareText },
}));

write('proyectos/index.html', page({
  url: '/proyectos/',
  title: `Proyectos · ${site.name}`,
  desc: `Todos los proyectos de ${site.name}: UX/UI, web, branding y diseño gráfico.`,
  body: archive(),
  active: 'work',
  image: OG_HOME,
}));

write('sobre-mi/index.html', page({
  url: '/sobre-mi/',
  title: `Sobre mí · ${site.name}`,
  desc: `${site.role} en ${site.city}. Experiencia, resultados y forma de trabajo.`,
  body: about(),
  active: 'about',
  image: OG_HOME,
}));

projects.forEach((p, i) => {
  write(`proyectos/${p.slug}/index.html`, page({
    url: `/proyectos/${p.slug}/`,
    title: `${p.title} · ${site.name}`,
    desc: `${p.kind}. ${p.tagline}`,
    body: caseBody(p, i),
    accent: p.accent, on: p.on, soft: p.soft,
    active: 'work',
    image: `/og/${p.slug}.jpg`,
  }));
});

write('404.html', page({
  title: `Página no encontrada · ${site.name}`,
  desc: 'Esta página no existe.',
  body: `<main id="contenido" class="notfound"><h1 class="display">Esta página no existe</h1><p class="prose">Puede que el enlace haya cambiado. El trabajo sigue en el mismo lugar.</p><a class="btn" href="/#trabajo">Ver proyectos</a></main>`,
}));

console.log(`Listo: ${projects.length + 4} páginas en dist/`);
