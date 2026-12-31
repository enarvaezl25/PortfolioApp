// Genera el sitio estático en dist/. Uso: node build.js
const fs = require('fs');
const path = require('path');
const data = require('./src/data');
const { en, same } = require('./src/en');
const logo = require('./src/logo.json');
const liveLogos = require('./src/logos');
const livePosts = require('./src/posts');
const liveCovers = require('./src/covers');
const cine = require('./src/cine');
// im.live: nombre de la microanimación que va encima de la imagen
const liveArt = (k) => (liveLogos[k] || livePosts[k])();

// Idiomas: el español vive en la raíz y el inglés en /en/. Todo se escribe en español (data.js y este archivo)
// y src/en.js tiene su versión en inglés; tx() traduce un texto y localize() todo el contenido de data.js.
const LANGS = {
  es: { home: '/', projects: '/proyectos/', about: '/sobre-mi/', locale: 'es_LA' },
  en: { home: '/en/', projects: '/en/projects/', about: '/en/about/', locale: 'en_US' },
};
// Direcciones en inglés de los proyectos cuyo nombre está en español
const EN_SLUGS = { 'biblioteca-unan': 'unan-library', 'revistas-unan': 'unan-journals', 'sitios-corporativos': 'corporate-websites', 'congreso-cientifico': 'scientific-congress' };
const NOT_TEXT = new Set(['src', 'slug', 'id', 'type', 'live', 'fit', 'cats', 'accent', 'on', 'soft', 'coverBg', 'email', 'behance', 'linkedin', 'cv', 'cvEn', 'analyticsToken', 'googleVerification', 'pre', 'suf']);
const missing = new Set();
let lang = 'es';
let { site, projects, CATS } = data;
const tx = (s) => {
  if (lang === 'es' || !s || s[0] === '@' || s === 'chips') return s; // '@web' y 'chips' son marcas de la ficha, no texto
  if (en[s] !== undefined) return en[s];
  if (!same.has(s) && /\p{L}/u.test(s) && !/^(#[0-9a-f]{3,8}|[\w-]+(\.[\w-]+)+(\/\S*)?)$/i.test(s)) missing.add(s);
  return s;
};
const localize = (v, k) => {
  if (typeof v === 'string') return NOT_TEXT.has(k) ? v : tx(v);
  if (Array.isArray(v)) return v.map((x) => localize(x, k));
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([key, x]) => [key, localize(x, key)]));
  return v;
};
const useLang = (l) => { lang = l; site = localize(data.site); projects = localize(data.projects); CATS = localize(data.CATS); };
const to = () => LANGS[lang];
const casePath = (slug, l = lang) => `${LANGS[l].projects}${(l === 'en' && EN_SLUGS[slug]) || slug}/`;
// Mientras no exista el CV en inglés, la versión en inglés avisa que el PDF está en español
const hasCvEn = !!data.site.cvEn && fs.existsSync(path.join(__dirname, 'public', data.site.cvEn));
const cv = () => (lang === 'en' && hasCvEn ? { href: site.cvEn, note: '' } : { href: site.cv, note: lang === 'en' ? ' (Spanish)' : '' });

const DIST = path.join(__dirname, 'dist');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const catLabel = (p) => p.cats.map((c) => CATS[c]).join(' · ');

const logoSvg = (cls = '') => `<svg class="${cls}" viewBox="0 0 ${logo.w} ${logo.h}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${logo.d}"/></svg>`;
// Dirección pública del sitio, para el mapa del sitio y los datos estructurados
const ORIGIN = process.env.URL || 'https://enarvaezdesigner.netlify.app';
// Flechas dibujadas: como texto obligaban a descargar otra parte de la tipografía
const arrowTo = (d) => `<svg class="arrow-h" viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'left' ? 'M20 12H4M10 6l-6 6 6 6' : 'M4 12h16M14 6l6 6-6 6'}" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;
const arrow = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

// Versión de 800 px de cada imagen (public/img/m/, la genera scripts/imagenes/variantes.py): el navegador elige la que necesita
const small = (src) => { const s = src.replace(/^\/img\//, '/img/m/'); return s !== src && fs.existsSync(path.join(__dirname, 'public', s)) ? s : ''; };
const srcset = (im) => { const s = small(im.src); return s ? ` srcset="${esc(s)} 800w, ${esc(im.src)} ${im.w}w"` : ''; };
const img = (im, { cls = '', eager = false, sizes = '100vw', zoom = false } = {}) => `<img class="${cls}" src="${esc(im.src)}"${srcset(im)} alt="${esc(im.alt)}" width="${im.w}" height="${im.h}" sizes="${sizes}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${zoom ? ' data-zoom' : ''}>`;

const statBlock = (s) => `<div class="stat"><div class="stat__n" data-count="${s.n}" data-pre="${esc(s.pre || '')}" data-suf="${esc(s.suf)}">${esc(s.pre || '')}${s.n}${esc(s.suf)}</div><p>${esc(s.label)}</p></div>`;

const fig = (im, opts = {}) => `<button class="shot${opts.bg ? ' shot--bg' : ''}" type="button" aria-label="${tx('Ampliar: ')}${esc(im.alt)}"${im.live ? ` data-live="${liveLogos[im.live] ? 'logo' : 'post'}"` : ''}>${img(im, { zoom: true, sizes: opts.sizes || '(max-width: 900px) 100vw, 70vw' })}${im.live ? liveArt(im.live) : ''}</button>`;

const blocks = {
  lede: (b) => `<p class="lede" data-reveal>${esc(b.text)}</p>`,
  text: (b) => `<p class="prose" data-reveal>${esc(b.text)}</p>`,
  quote: (b) => `<blockquote class="quote" data-reveal>${esc(b.text)}</blockquote>`,
  cols: (b) => `<div class="cols">${b.items.map((c) => `<div class="col" data-reveal><h3>${esc(c.title)}</h3>${c.body ? `<p>${esc(c.body)}</p>` : ''}${c.list ? `<ul>${c.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>`).join('')}</div>`,
  stats: (b) => `<div class="stats" data-reveal>${b.items.map(statBlock).join('')}${b.note ? `<p class="stats__note">${esc(b.note)}</p>` : ''}</div>`,
  palette: (b) => `<div class="palette" data-reveal>${b.colors.map(([n, h]) => `<button class="swatch" type="button" data-copy="${h}" aria-label="${tx('Copiar ')}${esc(n)} ${h}"><span class="swatch__chip" style="background:${h}"></span><span class="swatch__name">${esc(n)}</span><span class="swatch__hex">${h}</span></button>`).join('')}</div><p class="hint">${esc(b.hint)}</p>`,
  spacing: (b) => `<div class="spacing" data-reveal><h3>${esc(b.title)}</h3><div class="spacing__bars">${b.values.map((v) => `<div class="spacing__row"><span class="mono">${v}</span><span class="spacing__bar" style="--v:${v}"></span></div>`).join('')}</div><p>${esc(b.note)}</p></div>`,
  image: (b) => `<figure class="figure" data-reveal>${fig(b.image, { bg: b.bg })}${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  grid: (b) => `<figure class="figure" data-reveal><div class="grid grid--${b.cols}">${b.images.map((im) => fig(im, { bg: b.bg, sizes: `(max-width: 900px) 100vw, ${Math.round(70 / b.cols)}vw` })).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  // Publicaciones de una campaña: tres en fila en escritorio, carrusel deslizable en celular
  posts: (b) => `<section class="posts" data-reveal><div class="posts__head"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p></div><div class="posts__row" tabindex="0" role="group" aria-label="${tx('Publicaciones: ')}${esc(b.title)}">${b.images.map((im) => fig(im, { sizes: '(max-width: 760px) 72vw, 24vw' })).join('')}</div></section>`,
  tabs: (b, ctx) => {
    const id = `${ctx.slug}-${b.id || 'tabs'}`;
    return `<div class="tabs" data-tabs data-reveal><div class="tabs__list" role="tablist" aria-label="${tx('Pantallas')}">${b.tabs.map(([n], i) => `<button role="tab" type="button" id="${id}-t${i}" aria-selected="${i === 0}" aria-controls="${id}-p${i}"${i ? ' tabindex="-1"' : ''}>${esc(n)}</button>`).join('')}</div><div class="tabs__stage">${b.tabs.map(([, im], i) => `<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? ' hidden' : ''}>${fig(im)}</div>`).join('')}</div></div>`;
  },
  // Comparador: un deslizador entre el wireframe (o skeleton) y el diseño final; con pestañas si hay varias pantallas.
  // Las páginas largas se recorren con scroll dentro de la ventana y ambas capas se mueven juntas.
  compare: (b, ctx) => {
    const id = `${ctx.slug}-${b.id || 'compare'}`;
    const multi = b.items.length > 1;
    const view = (it) => {
      const tall = it.after.h / it.after.w > 0.8;
      return `<div class="compare${tall ? ' compare--tall' : ''}" data-compare style="--pos:${b.pos || 50}%"><div class="compare__view"><div class="compare__inner">${img(it.after, { sizes: '(max-width: 900px) 100vw, 70vw' })}<div class="compare__before">${img(it.before, { sizes: '(max-width: 900px) 100vw, 70vw' })}</div><span class="compare__line" aria-hidden="true"></span></div></div><span class="compare__knob" aria-hidden="true"></span><span class="compare__tag compare__tag--before mono" aria-hidden="true">${esc(b.labels[0])}</span><span class="compare__tag compare__tag--after mono" aria-hidden="true">${esc(b.labels[1])}</span><input class="compare__range" type="range" min="0" max="100" value="${b.pos || 50}" aria-label="${esc(tx('{label}: comparar {a} y {b}').replace('{label}', it.label || tx('{a} y {b}').replace('{a}', b.labels[0]).replace('{b}', b.labels[1])).replace('{a}', b.labels[0].toLowerCase()).replace('{b}', b.labels[1].toLowerCase()))}"></div>`;
    };
    const tabs = multi ? `<div class="tabs__list" role="tablist" aria-label="${tx('Pantallas')}">${b.items.map((it, i) => `<button role="tab" type="button" id="${id}-t${i}" aria-selected="${i === 0}" aria-controls="${id}-p${i}"${i ? ' tabindex="-1"' : ''}>${esc(it.label)}</button>`).join('')}</div>` : '';
    return `<figure class="figure" data-reveal><div class="tabs"${multi ? ' data-tabs' : ''}>${tabs}<div class="tabs__stage">${b.items.map((it, i) => `<div${multi ? ` role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}"${i ? ' hidden' : ''}` : ''}>${view(it)}</div>`).join('')}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`;
  },
  // Problema → decisión: la lista de problemas queda fija y cada decisión se activa al llegar a ella
  decisions: (b) => `<div class="dec" data-dec>
    <ol class="dec__list" aria-hidden="true">${b.items.map(([problem], i) => `<li><button type="button" tabindex="-1" data-dec-tab="${i}"><span class="mono">0${i + 1}</span><span>${esc(problem)}</span></button></li>`).join('')}</ol>
    <div class="dec__cards">${b.items.map(([problem, decision], i) => `<article class="dec__card" data-dec-card="${i}"><p class="eyebrow">${tx('Problema')} 0${i + 1}</p><p class="dec__problem">${esc(problem)}</p><p class="eyebrow dec__label">${tx('Decisión')}</p><p class="dec__answer">${esc(decision)}</p></article>`).join('')}</div>
  </div>`,
  // Dos páginas completas lado a lado, cada una desplazable dentro de su ventana
  browsers: (b) => `<figure class="figure" data-reveal><div class="grid grid--2 grid--pair">${b.items.map((it) => `<div class="browser-pair"><p class="mono browser-pair__label">${esc(it.label)}</p><div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${esc(it.url)}</span></div><div class="browser__view" tabindex="0" aria-label="${tx('Vista desplazable: ')}${esc(it.label)}">${img(it.image, { sizes: '(max-width: 760px) 100vw, 35vw' })}</div></div></div>`).join('')}</div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  browser: (b) => `<figure class="figure" data-reveal><div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${esc(b.url)}</span></div><div class="browser__view" tabindex="0" aria-label="${tx('Vista desplazable de la página completa')}">${img(b.image, { sizes: '(max-width: 900px) 100vw, 70vw' })}</div></div>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ''}</figure>`,
  steps: (b) => `<ol class="steps" data-steps style="--count:${b.items.length}">${b.items.map(([t, d], i) => `<li><i class="steps__dot" aria-hidden="true"></i><span class="mono">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol>`,
  attrs: (b) => `<dl class="attrs">${b.items.map(([t, d]) => `<div data-reveal><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('')}</dl>`,
};

// Switch de idioma: un solo control; al tocarlo, el botón se desliza y abre la misma página en el otro idioma
const langSwitch = (paths) => {
  const other = lang === 'es' ? 'en' : 'es';
  return `<a class="lang lang--${lang}" href="${paths[other]}" hreflang="${other}" lang="${other}" data-lang-link aria-label="${other === 'en' ? 'Switch to English' : 'Cambiar a español'}"><span class="lang__track" aria-hidden="true"><span>ES</span><span>EN</span></span></a>`;
};

const nav = (active, paths) => `<a class="skip" href="#contenido">${tx('Saltar al contenido')}</a>
<header class="nav" data-nav>
  <a class="nav__logo" href="${to().home}" aria-label="${tx('Enoc Narváez, inicio')}">${logoSvg()}<span>Enoc Narváez</span></a>
  <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle><span></span><span></span><span class="sr">${tx('Menú')}</span></button>
  <nav id="menu" aria-label="${tx('Principal')}"><a href="${to().projects}"${active === 'work' ? ' aria-current="page"' : ''}>${tx('Proyectos')}</a><a href="${to().about}"${active === 'about' ? ' aria-current="page"' : ''}>${tx('Sobre mí')}</a><a href="${cv().href}" target="_blank" rel="noopener">CV${cv().note} ${arrow}</a></nav>
  ${langSwitch(paths)}
</header>`;

const footer = () => `<footer class="footer" id="contacto">
  <p class="eyebrow">${tx('Contacto')}</p>
  <a class="footer__mail" href="mailto:${site.email}" data-contact aria-haspopup="dialog">${tx('Hablemos')}</a>
  <div class="footer__row">
    <a class="footer__address" href="mailto:${site.email}">${site.email} ${arrow}</a>
    <ul class="footer__links">
      <li><a href="${site.behance}" rel="noopener" target="_blank">Behance ${arrow}</a></li>
      <li><a href="${site.linkedin}" rel="noopener" target="_blank">LinkedIn ${arrow}</a></li>
      <li><a href="${cv().href}" rel="noopener" target="_blank">CV${cv().note} ${arrow}</a></li>
    </ul>
  </div>
  <div class="footer__base">
    <span>© ${new Date().getFullYear()} ${site.fullName}</span>
    <span>${site.city} · <time data-clock>--:--</time></span>
    <a href="#contenido">${tx('Volver arriba')}</a>
  </div>
</footer>
<div class="toast" role="status" aria-live="polite" data-toast></div>`;

// Formulario de contacto en un modal. Netlify detecta el formulario en el HTML publicado (data-netlify),
// guarda cada mensaje y avisa por correo; "email" queda como Reply-to y "subject" arma el asunto.
// Las dos versiones usan los mismos nombres de campo y valores, así llegan al mismo formulario de Netlify.
const MOTIVOS = [
  ['Proyecto', 'Un proyecto', 'Cuéntame del proyecto: qué es, para quién y para cuándo lo necesitas.'],
  ['Vacante', 'Una vacante', 'Empresa, puesto y enlace a la oferta, si lo tienes.'],
  ['Consultoría', 'Una consultoría', '¿Qué quieres revisar o mejorar? Un producto, un flujo, un design system…'],
  ['Otro', 'Otra cosa', 'Cuéntame en qué te puedo ayudar.'],
];
const contact = () => `<dialog class="contact" data-contact-dialog aria-labelledby="contact-title" aria-describedby="contact-desc">
  <div class="contact__panel">
    <button class="contact__close" type="button" data-contact-close aria-label="${tx('Cerrar')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
    <div class="contact__view" data-contact-form-view>
      <p class="eyebrow">${tx('Contacto')}</p>
      <h2 class="contact__title" id="contact-title" tabindex="-1">${tx('Hablemos')}</h2>
      <p class="contact__desc" id="contact-desc">${tx('Cuéntame qué necesitas y te respondo a tu correo.')}</p>
      <form class="contact__form" name="contacto" method="POST" data-netlify="true" netlify-honeypot="bot-field" novalidate>
        <input type="hidden" name="form-name" value="contacto">
        <input type="hidden" name="subject" value="Portfolio · Nuevo mensaje" data-remove-prefix>
        <p hidden><label>${tx('No llenar este campo: ')}<input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
        <fieldset class="contact__field">
          <legend class="contact__label">${tx('¿Sobre qué quieres hablar?')}</legend>
          <div class="contact__chips">${MOTIVOS.map(([v, t, ph]) => `<label class="contact__chip"><input type="radio" name="motivo" value="${esc(v)}" data-placeholder="${esc(tx(ph))}"><span>${esc(tx(t))}</span></label>`).join('')}</div>
        </fieldset>
        <div class="contact__pair">
          <div class="contact__field">
            <label class="contact__label" for="c-nombre">${tx('Nombre')}</label>
            <input class="contact__input" id="c-nombre" name="nombre" type="text" autocomplete="name" required maxlength="80" aria-describedby="c-nombre-e">
            <p class="contact__error" id="c-nombre-e" data-msg="${tx('Escribe tu nombre.')}"></p>
          </div>
          <div class="contact__field">
            <label class="contact__label" for="c-email">${tx('Correo')}</label>
            <input class="contact__input" id="c-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="120" aria-describedby="c-email-e">
            <p class="contact__error" id="c-email-e" data-msg="${tx('Escribe un correo válido.')}"></p>
          </div>
        </div>
        <div class="contact__field">
          <label class="contact__label" for="c-mensaje">${tx('Mensaje')}</label>
          <textarea class="contact__input" id="c-mensaje" name="mensaje" rows="4" required minlength="10" maxlength="3000" placeholder="${esc(tx(MOTIVOS[0][2]))}" aria-describedby="c-mensaje-e"></textarea>
          <p class="contact__error" id="c-mensaje-e" data-msg="${tx('Cuéntame un poco más (mínimo 10 caracteres).')}"></p>
        </div>
        <button class="contact__submit" type="submit"><span data-label>${tx('Enviar mensaje')}</span> ${arrow}</button>
        <p class="contact__note">${tx('Uso tus datos solo para responderte.')}</p>
      </form>
      <p class="contact__alt">${tx('¿Prefieres el correo?')} <a href="mailto:${site.email}">${site.email}</a> <button type="button" data-copy="${site.email}">${tx('Copiar')}</button></p>
    </div>
    <div class="contact__view contact__done" data-contact-done hidden>
      <span class="contact__check" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      <h2 class="contact__title" tabindex="-1" data-done-title>${tx('¡Gracias!')}</h2>
      <p class="contact__desc" data-done-text>${tx('Tu mensaje llegó. Te respondo a tu correo.')}</p>
      <button class="contact__submit" type="button" data-contact-close>${tx('Cerrar')}</button>
    </div>
    <div class="contact__view contact__done" data-contact-fail hidden>
      <h2 class="contact__title" tabindex="-1">${tx('No se pudo enviar')}</h2>
      <p class="contact__desc">${tx('Algo falló en la conexión. Tu mensaje sigue aquí: puedes reintentar o mandarlo desde tu correo.')}</p>
      <div class="contact__actions"><a class="contact__submit" href="mailto:${site.email}" data-contact-mailto>${tx('Enviar por correo')} ${arrow}</a><button class="contact__ghost" type="button" data-contact-retry>${tx('Reintentar')}</button></div>
    </div>
  </div>
</dialog>`;

const page = ({ title, desc, body, accent, on, soft, active, image, paths, share = {}, ld }) => `<!doctype html>
<html lang="${lang}"${active === 'home' ? ' class="is-home"' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(share.title || title)}">
<meta property="og:description" content="${esc(share.desc || desc)}">
<meta property="og:type" content="website">
${image && process.env.URL ? `<meta property="og:url" content="${esc(process.env.URL + paths[lang])}">
<link rel="canonical" href="${esc(process.env.URL + paths[lang])}">
<link rel="alternate" hreflang="es" href="${esc(process.env.URL + paths.es)}">
<link rel="alternate" hreflang="en" href="${esc(process.env.URL + paths.en)}">
<link rel="alternate" hreflang="x-default" href="${esc(process.env.URL + paths.es)}">
<meta property="og:locale" content="${to().locale}">
<meta property="og:locale:alternate" content="${LANGS[lang === 'es' ? 'en' : 'es'].locale}">
<meta property="og:image" content="${esc(process.env.URL + image)}">
<meta property="og:image:secure_url" content="${esc(process.env.URL + image)}">
<meta property="og:image:alt" content="${esc(share.title || title)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">` : ''}
${ld ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>` : '<meta name="robots" content="noindex">'}
${active === 'home' && site.googleVerification ? `<meta name="google-site-verification" content="${esc(site.googleVerification)}">
` : ''}<meta name="theme-color" content="${accent || '#ECEFF1'}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${accent ? `<style>:root{--accent:${accent};--on-accent:${on};--soft:${soft};${headColors(accent)}}</style>` : ''}
<script>document.documentElement.classList.add('js');addEventListener('pagereveal',(e)=>{const c=(u)=>/\\/(proyectos|projects)\\/[^/]+\\//.test(u||'');if(e.viewTransition&&(c(location.pathname)||c(self.navigation&&navigation.activation&&navigation.activation.from&&navigation.activation.from.url)))document.documentElement.classList.add('vt')})</script>
</head>
<body${accent ? ' class="has-head"' : ''}>
${nav(active, paths)}
${body}
${footer()}
${contact()}
<div class="lightbox" data-lightbox hidden role="dialog" aria-modal="true" aria-label="${tx('Imagen ampliada')}">
  <button class="lightbox__close" type="button" aria-label="${tx('Cerrar')}">${tx('Cerrar')}</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="${tx('Imagen anterior')}">${arrowTo('left')}</button>
  <img alt="">
  <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="${tx('Imagen siguiente')}">${arrowTo('right')}</button>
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
const card = (p, i, list, first = false) => `<li class="card" data-cats="${p.cats.join(' ')}" data-card>
  <a href="${casePath(p.slug)}" data-case data-preview="${esc(p.cover.src)}">
    <div class="card__tile card__tile--${p.fit}${p.coverBg ? ' is-soft' : ''}" style="${coverStyle(p)};${vtStyle(p)}${cropStyle(p)}">${img(p.cover, { eager: first, sizes: '(max-width: 760px) 100vw, 50vw' })}${liveCovers[p.slug] ? liveCovers[p.slug]() : ''}</div>
    <div class="card__meta">
      <h3><span class="card__name">${esc(p.title)}</span><span class="card__kind">, ${esc(p.kind)}</span></h3>
      <ul class="tags">${p.cats.map((c) => `<li>${CATS[c]}</li>`).join('')}${p.chip ? `<li class="tag--hi">${esc(p.chip)}</li>` : ''}<li>${esc(p.year)}</li></ul>
    </div>
  </a>
</li>`;

const filters = (list) => {
  const counts = { all: list.length };
  Object.keys(CATS).forEach((c) => { counts[c] = list.filter((p) => p.cats.includes(c)).length; });
  return `<div class="filters" role="group" aria-label="${tx('Filtrar proyectos por disciplina')}">
      <button type="button" data-filter="all" aria-pressed="true">${tx('Todo')}<sup>${counts.all}</sup></button>
      ${Object.entries(CATS).filter(([k]) => counts[k]).map(([k, v]) => `<button type="button" data-filter="${k}" aria-pressed="false">${v}<sup>${counts[k]}</sup></button>`).join('')}
    </div>`;
};

// Línea de un titular que sube desde su propia caja
const line = (t) => `<span class="line"><span>${t}</span></span>`;

// Portada: los proyectos destacados, en el orden que marca `featured` en data.js
const home = () => `<main id="contenido">
  <section class="intro">
    <h1 class="intro__title" data-lines>${line(tx('¡Hola!'))} ${line(`${tx('Soy')} ${esc(site.name)}.`)}</h1>
    <div class="intro__row">
      <p class="intro__lede" data-words style="--d:.25s">${esc(site.pitch)}</p>
      <ul class="intro__now" data-words style="--d:.7s">${site.now.map((n) => `<li>${esc(n.text)} <b>@${esc(n.at)}</b></li>`).join('')}</ul>
    </div>
  </section>

  <section class="work" id="trabajo">
    <h2 class="vh">${tx('Proyectos destacados')}</h2>
    <ul class="cards">${projects.filter((p) => p.featured).sort((x, y) => x.featured - y.featured).map((p, i, l) => card(p, i, l, i === 0)).join('')}</ul>
    <a class="work__more" href="${to().projects}">${tx('Ver todos los proyectos')} ${arrow}</a>
  </section>
</main>`;

// Todos los proyectos, con filtros
const archive = () => `<main id="contenido">
  <section class="intro intro--compact">
    <h1 class="intro__title" data-lines>${line(tx('Proyectos'))}</h1>
    <p class="intro__lede" data-words style="--d:.2s">${tx('Interfaces, sitios web, identidad de marca y piezas gráficas, de {n} proyectos para equipos en Nicaragua y el extranjero.').replace('{n}', projects.length)}</p>
  </section>
  <section class="work">
    <h2 class="vh">${tx('Todos los proyectos')}</h2>
    ${filters(projects)}
    <ul class="cards" data-cards>${projects.map((p, i, l) => card(p, i, l, i === 0)).join('')}</ul>
  </section>
</main>`;

const about = () => `<main id="contenido" class="about-page">
  <section class="about about--intro" id="sobre-mi">
    <div class="about__intro">
      <div class="about__photo" data-reveal>${img({ src: '/img/enoc.webp', w: 1090, h: 1280, alt: tx('Retrato de Enoc Narváez') }, { sizes: '(max-width: 900px) 100vw, 35vw' })}</div>
      <div class="about__text">
        <h1 class="display" data-reveal>${tx('Sobre mí')}</h1>
        <p class="lede" data-reveal>${tx('Ayudo a empresas a convertir ideas y procesos en productos digitales y marcas que la gente entiende, usa y recuerda.')}</p>
        <p class="prose" data-reveal>${tx('Vengo de la informática educativa y enseñé diseño durante casi una década en la UNAN‑Managua. Por eso me importa tanto que una interfaz se entienda como que se vea bien. Hoy soy Diseñador UX/UI en Grupo LAFISE, donde diseño interfaces móviles de productos digitales aplicando Behavior Design y apoyándome en herramientas de IA.')}</p>
        <div class="intro__cta" data-reveal><a class="pill pill--dark" href="${cv().href}" target="_blank" rel="noopener">${tx('Ver CV')}${cv().note} ${arrow}</a><a class="pill" href="mailto:${site.email}" data-contact aria-haspopup="dialog">${tx('Hablemos')}</a></div>
        <ul class="chips" data-reveal>${site.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>
    </div>
  </section>

  <section class="impact" id="impacto">
    <h2 class="display" data-reveal>${tx('Diseño que se nota en los números')}</h2>
    <ul class="impact__grid">
      ${site.impact.map((s, i) => {
        const inner = `<span class="impact__tag">${esc(s.tag)}</span><span class="impact__n" data-count="${s.n}" data-pre="${esc(s.pre)}" data-suf="${esc(s.suf)}">${esc(s.pre)}${s.n}${esc(s.suf)}</span><span class="impact__label">${esc(s.label)}</span><span class="impact__source">${esc(s.source)}${s.slug ? ` ${arrowTo('right')}` : ''}</span>`;
        return `<li class="impact__card impact__card--${i + 1}" data-reveal>${s.slug ? `<a href="${casePath(s.slug)}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
      }).join('')}
    </ul>
  </section>

  <section class="process" id="proceso">
    <h2 class="display" data-reveal>${tx('Cómo trabajo')}</h2>
    <ol class="process__list" data-accordion-h>
      ${site.process.map((s, i) => `<li class="${i === 0 ? 'is-open' : ''}"><button type="button" aria-expanded="${i === 0}"><span class="mono">0${i + 1}</span><span class="process__title">${esc(s.title)}</span></button><div class="process__body"><p>${esc(s.body)}</p><ul>${s.tags.map((t) => `<li class="mono">${esc(t)}</li>`).join('')}</ul></div></li>`).join('')}
    </ol>
  </section>

  <section class="about about--more">
    <div class="marquee" aria-label="${esc(tx('Organizaciones con las que he trabajado'))}"><div class="marquee__track">${[0, 1].map((n) => `<span${n ? ' aria-hidden="true"' : ''}>${site.clients.map((c) => `<b>${esc(c)}</b>`).join('<i>✦</i>')}<i>✦</i></span>`).join('')}</div></div>
    <div class="about__cv">
      <div>
        <h3 class="eyebrow">${tx('Experiencia')}</h3>
        <div class="exp">${site.experience.map((e) => `<details class="exp__item" name="exp"><summary><span class="exp__role">${esc(e.role)}</span><span class="exp__org">${esc(e.org)}</span><span class="mono">${esc(e.when)}</span></summary><ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>
      </div>
      <div>
        <h3 class="eyebrow">${tx('Formación')}</h3>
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
      <p class="mono outro__n">0${p.sections.length + 1} / ${tx('Conclusiones')}</p>
      <h2 class="outro__statement" data-reveal>${esc(o.statement)}</h2>
      ${o.text ? `<p class="outro__text" data-reveal>${esc(o.text)}</p>` : ''}
    </div>
    ${o.stats ? `<ul class="outro__stats">${o.stats.map((s, i) => `<li data-reveal style="--d:${Math.min(i, 5) * 90}ms"><span class="outro__num" data-count="${s.n}" data-pre="${esc(s.pre || '')}" data-suf="${esc(s.suf)}">${esc(s.pre || '')}${s.n}${esc(s.suf)}</span><span class="outro__label">${esc(s.label)}</span></li>`).join('')}</ul>` : ''}
    <div class="outro__lessons-head"><h3 class="eyebrow">${tx('Lecciones aprendidas')}</h3></div>
    <ol class="outro__lessons">${o.lessons.map(([t, txt], i) => `<li data-reveal style="--d:${Math.min(i, 5) * 90}ms"><span class="outro__ln">0${i + 1}</span><h4>${esc(t)}</h4><p>${esc(txt)}</p></li>`).join('')}</ol>
  </section>`;
};

// Colores de las etiquetas: salen del color de cada proyecto y se oscurecen lo necesario para cumplir el contraste
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const mix = (a, b, k) => rgb(a).map((v, i) => v * (1 - k) + rgb(b)[i] * k);
const lum = (h) => rgb(h).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
const darkenTo = (c, bg, min) => { let k = 0; let out = c; while (contrast(out, bg) < min && k < 1) { k += 0.04; out = hex(mix(c, '#06202F', k)); } return out; };
// Mismo tono que el color dado, en claro y sin agrisarse; los negros pasan al gris azulado del sitio
const pastel = (c, l) => {
  const [r, g, b] = rgb(c).map((v) => v / 255); const max = Math.max(r, g, b); const d = max - Math.min(r, g, b);
  const h = d < 0.07 ? 205 : 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
  const a = (d < 0.07 ? 0.2 : 0.42) * Math.min(l, 1 - l);
  return hex([0, 8, 4].map((n) => { const k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }));
};
// Encabezado del proyecto: fondo en un tono claro de su color y, un paso más intenso, el de las fichas
const headColors = (c) => {
  const head = pastel(c, 0.92);
  return `--head:${head};--chip:${pastel(c, 0.83)};--head-soft:${darkenTo('#4B5F6C', head, 5)}`;
};

// Ficha del caso: cuatro datos [rótulo, valores, 'chips'?], uno por línea; las herramientas van como fichas. '@web' toma el nombre de la disciplina
const facts = (p) => `<dl class="facts">${p.facts.map(([k, vals, chips]) => {
  const v = vals.map((x) => esc(x[0] === '@' ? CATS[x.slice(1)] : x));
  return `<div><dt>${esc(k)}</dt>${chips ? `<dd><ul class="facts__chips">${v.map((x) => `<li>${x}</li>`).join('')}</ul></dd>` : v.map((x) => `<dd>${x}</dd>`).join('')}</div>`;
}).join('')}</dl>`;

const caseBody = (p, i) => {
  const next = projects[(i + 1) % projects.length];
  const ctx = { slug: p.slug };
  return `<div class="progress" data-progress aria-hidden="true"></div>
<main id="contenido" class="case">
  <section class="case__head">
    <a class="mono case__back" href="${to().projects}">${arrowTo('left')} ${tx('Proyectos')}</a>
    <h1 class="case__title">${esc(p.title)}</h1>
    <p class="case__tag">${esc(p.tagline)}</p>
    ${facts(p)}
  </section>
  <div class="case__cover case__cover--${p.fit}${p.coverBg ? ' is-soft' : ''}" style="${coverStyle(p)};${vtStyle(p)}">${img(p.cover, { eager: true })}${cine.has(p.slug) ? cine.scene(p.slug, { pause: tx('Pausar la animación'), play: tx('Reproducir la animación') }) : ''}</div>
  <div class="case__layout">
    <nav class="rail" aria-label="${tx('Secciones del proyecto')}" data-rail><ol>${p.sections.map((s, n) => `<li><a href="#${s.id}"><span class="mono">0${n + 1}</span>${esc(s.label)}</a></li>`).join('')}${p.outro ? `<li><a href="#conclusiones"><span class="mono">0${p.sections.length + 1}</span>${tx('Conclusiones')}</a></li>` : ''}</ol></nav>
    <div class="case__content">
      ${p.sections.map((s, n) => `<section class="chapter" id="${s.id}" data-chapter>
        <p class="mono chapter__n">0${n + 1} / ${esc(s.label)}</p>
        <h2 data-reveal>${esc(s.title)}</h2>
        ${s.blocks.map((b) => blocks[b.type](b, ctx)).join('\n')}
      </section>`).join('\n')}
      ${p.behance ? `<a class="behance" href="${p.behance}" rel="noopener" target="_blank">${tx('Ver la presentación completa en Behance')} ${arrow}</a>` : ''}
    </div>
  </div>
  ${p.outro ? outro(p) : ''}
  <section class="next">
    <h2 class="mono next__t">${tx('Siguientes proyectos')}</h2>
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

// Datos estructurados (schema.org): quién es, qué hace y qué es cada página. Todo sale de data.js
const abs = (p) => ORIGIN + p;
const person = () => ({ '@type': 'Person', '@id': `${ORIGIN}/#enoc`, name: site.name, url: abs(to().home), image: abs('/img/enoc.webp'), jobTitle: site.role, description: site.pitch, worksFor: { '@type': 'Organization', name: site.now[0].at }, address: { '@type': 'PostalAddress', addressLocality: 'Managua', addressCountry: 'NI' }, knowsAbout: ['UX/UI', ...site.tools], sameAs: [site.behance, site.linkedin] });
const website = () => ({ '@type': 'WebSite', '@id': `${ORIGIN}/#sitio`, name: site.name, url: `${ORIGIN}/`, inLanguage: ['es', 'en'], publisher: { '@id': `${ORIGIN}/#enoc` } });
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })) });
const work = (p) => ({ '@type': 'CreativeWork', '@id': `${abs(casePath(p.slug))}#proyecto`, name: p.title, headline: p.kind, description: p.tagline, url: abs(casePath(p.slug)), image: abs(p.cover.src), inLanguage: lang, genre: p.cats.map((c) => CATS[c]), author: { '@type': 'Person', '@id': `${ORIGIN}/#enoc`, name: site.name }, ...(/^\d{4}$/.test(p.year) ? { dateCreated: p.year } : { temporalCoverage: p.year.replace(/\s*–\s*/, '/') }) });

const both = (f) => ({ es: f('es'), en: f('en') });
const publish = (paths, opts) => write(`${paths[lang].slice(1)}index.html`, page({ ...opts, paths }));
let count = 0;

Object.keys(LANGS).forEach((l) => {
  useLang(l);

  publish(both((x) => LANGS[x].home), {
    title: `${site.name} · ${tx('Diseñador UX/UI y gráfico en Nicaragua')}`,
    ld: [website(), person()],
    desc: site.description,
    body: home(),
    active: 'home',
    image: OG_HOME,
    share: { title: site.name, desc: site.shareText },
  });

  publish(both((x) => LANGS[x].projects), {
    title: `${tx('Proyectos de UX/UI, web y branding')} · ${site.name}`,
    share: { title: `${tx('Proyectos')} · ${site.name}` },
    ld: [{ '@type': 'CollectionPage', name: tx('Proyectos'), url: abs(to().projects), inLanguage: lang, isPartOf: { '@id': `${ORIGIN}/#sitio` }, mainEntity: { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: abs(casePath(p.slug)) })) } }, crumbs([[site.name, to().home], [tx('Proyectos'), to().projects]])],
    desc: tx('Todos los proyectos de {name}: UX/UI, web, branding y diseño gráfico.').replace('{name}', site.name),
    body: archive(),
    active: 'work',
    image: OG_HOME,
  });

  publish(both((x) => LANGS[x].about), {
    title: `${tx('Sobre mí: diseñador UX/UI en Managua')} · ${site.name}`,
    share: { title: `${tx('Sobre mí')} · ${site.name}` },
    ld: [{ '@type': 'ProfilePage', url: abs(to().about), inLanguage: lang, mainEntity: person() }, crumbs([[site.name, to().home], [tx('Sobre mí'), to().about]])],
    desc: tx('{role} en {city}. Experiencia, resultados y forma de trabajo.').replace('{role}', site.role).replace('{city}', site.city),
    body: about(),
    active: 'about',
    image: OG_HOME,
  });

  projects.forEach((p, i) => publish(both((x) => casePath(p.slug, x)), {
    title: `${p.title}: ${p.seo} · ${site.name}`,
    share: { title: `${p.title} · ${site.name}` },
    ld: [work(p), crumbs([[site.name, to().home], [tx('Proyectos'), to().projects], [p.title, casePath(p.slug)]])],
    desc: `${p.kind}. ${p.tagline}`,
    body: caseBody(p, i),
    accent: p.accent, on: p.on, soft: p.soft,
    active: 'work',
    image: `/og/${p.slug}.jpg`,
  }));

  // netlify.toml sirve la versión en inglés para las direcciones /en/ que no existen
  write(`${to().home.slice(1)}404.html`, page({
    paths: both((x) => LANGS[x].home),
    title: `${tx('Página no encontrada')} · ${site.name}`,
    desc: tx('Esta página no existe.'),
    body: `<main id="contenido" class="notfound"><h1 class="display">${tx('Esta página no existe')}</h1><p class="prose">${tx('Puede que el enlace haya cambiado. El trabajo sigue en el mismo lugar.')}</p><a class="btn" href="${to().home}#trabajo">${tx('Ver proyectos')}</a></main>`,
  }));
  count += projects.length + 4;
});

// Mapa del sitio con las dos versiones de cada página, y robots.txt para que los buscadores lo encuentren
const urls = [...['home', 'projects', 'about'].map((k) => both((x) => LANGS[x][k])), ...data.projects.map((p) => both((x) => casePath(p.slug, x)))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.flatMap((u) => ['es', 'en'].map((l) => `<url><loc>${ORIGIN}${u[l]}</loc><xhtml:link rel="alternate" hreflang="es" href="${ORIGIN}${u.es}"/><xhtml:link rel="alternate" hreflang="en" href="${ORIGIN}${u.en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${u.es}"/></url>`)).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

console.log(`Listo: ${count} páginas en dist/ (español e inglés)`);
if (missing.size) console.warn(`\nFalta la versión en inglés de ${missing.size} textos. Agrégala en src/en.js:\n${[...missing].map((s) => `  - ${s}`).join('\n')}`);
