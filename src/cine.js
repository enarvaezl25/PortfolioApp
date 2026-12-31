// Secuencias de la portada en los proyectos web y UX/UI. Cada proyecto tiene la suya según lo que muestra: solo Trust usa el monitor.
// Es CSS en 3D, no video: pesa poco, se ve nítido y la cámara responde al puntero. main.js lleva los tiempos; las cámaras (cam-*) están en styles.css.
// Las imágenes (public/img/cine y src/cine-pantallas.json) salen de scripts/cine/pantallas.py. Medidas en unidades --u: 100 = el ancho de la portada.
const P = {
  ...require('./cine-pantallas.json'),
  'web-arana': { w: 1681, h: 1120 }, 'web-tecnomessages': { w: 1431, h: 952 }, 'web-kamilas-1': { w: 1094, h: 783 }, 'web-kamilas-2': { w: 634, h: 585 }, 'web-union': { w: 1342, h: 1192 },
};
const size = (n) => P[n.replace(/-[bm]$/, '')];
const ratio = (n) => +(size(n).w / size(n).h).toFixed(4);
const vars = (o) => Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `--${k}:${v}`).join(';');
const pic = (n, cls = '') => `<img${cls && ` class="${cls}"`} data-src="/img/${n.startsWith('web-') ? '' : 'cine/'}${n}.webp" width="${size(n).w}" height="${size(n).h}" alt="" decoding="async">`;

// Piezas. o = { x, y, z: posición · rx, ry, rz: giro }
const monitor = (n) => `<span class="mon"><i class="mon__base"></i><i class="mon__neck"></i><i class="mon__back"></i><i class="mon__side mon__side--l"></i><i class="mon__side mon__side--r"></i><i class="mon__side mon__side--t"></i><span class="mon__face">${pic(n)}<i class="mon__glare"></i></span></span>`;
const sheet = (n, w, o = {}, cls = '') => `<span class="sheet${cls}" style="${vars({ w, ar: ratio(n), ...o })}">${pic(n)}</span>`;
const phone = (n, w, o = {}) => `<span class="sheet phone" style="${vars({ w, ar: 0.4745, ...o })}"><i></i><i></i><i></i><span class="phone__face">${pic(n)}</span></span>`;
const pane = (n, x, y, w) => `<span class="pane" style="${vars({ x, y, w, ar: ratio(n) })}">${pic(n)}${pic(`${n}-m`, 'pane__mid')}${pic(`${n}-b`, 'pane__soft')}</span>`;
// Toma: cámara, duración en ms y contenido. La animación dura un poco más para que siga moviéndose mientras se desvanece
const take = (cam, len, body, o = {}) => `<span class="take take--${cam}" data-len="${len}" style="${vars({ d: `${len + 1500}ms`, ...o })}"><span class="rig"><span class="cam">${body}</span></span></span>`;
// Zoom de frente: del detalle (x %, y %) a la pantalla completa de ancho "to", o al revés
const zoom = (cam, len, n, x, y, w, to) => take(cam, len, `<span class="pane pane--bare" style="${vars({ x, y, w, ar: ratio(n) })}">${pic(n)}</span>`, { dx: ((x - 50) * w / 100).toFixed(2), dy: ((y - 50) * w / ratio(n) / 100).toFixed(2), dz: (95 * (w / to - 1)).toFixed(2) });
const column = (list, i) => `<span class="wall__col" style="--i:${i}">${list.map((n) => pic(`incodegsa-${n}`)).join('')}</span>`;
const wall = `<span class="wall">${[[1, 5, 4, 2], [4, 2, 3, 6], [3, 6, 1, 5]].map(column).join('')}</span>`;
const layers = [sheet('best-2', 46, { x: 22, y: -17, z: -30 }), sheet('best-1', 60, { x: -12, y: -3, z: 0 }), sheet('best-4', 26, { x: -32, y: 17, z: 16 }), sheet('best-3', 32, { x: 24, y: 11, z: 24 })].join('');
const book = `${sheet('biblioteca-p1', 47, { x: -23.5 }, ' page page--l')}${sheet('biblioteca-p4', 47, { x: 23.5 }, ' page page--r')}<span class="leaf" style="${vars({ w: 47, ar: ratio('biblioteca-p2') })}"><span class="leaf__front">${pic('biblioteca-p2')}</span><span class="leaf__back">${pic('biblioteca-p3')}</span></span>`;
const ring = Array.from({ length: 9 }, (_, i) => `<span class="cover" style="--i:${i - 4}">${pic(`revistas-c${i + 1}`)}</span>`).join('');

// light y dark: color del estudio
const SCENES = {
  // El monitor completo, dos acercamientos y un cierre girando
  'trust-correduria': { light: '#1F6B40', dark: '#07170F', takes: () => [take('low', 3500, monitor('trust-1')), take('near', 3300, pane('trust-1', 44, 50, 165)), take('far', 3300, pane('trust-2', 56, 60, 170)), take('orbit', 4000, monitor('trust-1'))] },
  // Solo zoom, de frente y sin aparato
  hootver: { light: '#6A35C9', dark: '#150632', takes: () => [zoom('out', 3800, 'hootver-1', 36, 66, 128, 78), take('slide', 3600, sheet('hootver-1', 72, { x: -39 }) + sheet('hootver-2', 72, { x: 39 })), zoom('in', 3600, 'hootver-2', 74, 68, 122, 78)] },
  // La app en celulares y el cierre con el sitio
  kronoswork: { light: '#2A56B8', dark: '#07122F', takes: () => [take('turn', 3800, phone('kronos-activo', 25, { x: 25, y: 3, z: -22, ry: 10 }) + phone('kronos-inicio', 29, { x: -4, y: 6 })), take('row', 3800, ['nomina', 'inicio', 'notificaciones', 'activo', 'solicitar-1'].map((n, i) => phone(`kronos-${n}`, 21, { x: (i - 2) * 25, y: i % 2 ? 7 : -7 })).join('')), take('duo', 3800, sheet('kronos-1', 70, { x: -8, y: -3 }) + phone('kronos-inicio', 19, { x: 29, y: 9, z: 18 }))] },
  // Recorrido por la página larga
  exum: { light: '#12716F', dark: '#041513', takes: () => [take('travel', 4600, sheet('exum-pagina-1', 64, {}, ' sheet--top')), take('climb', 4600, sheet('exum-pagina-2', 60, {}, ' sheet--top'))] },
  // Pantallas flotando a distintas profundidades
  'best-brand-pacas': { light: '#2B49B8', dark: '#070C2A', takes: () => [take('layers', 4600, layers), take('layers2', 4600, layers)] },
  // Muro de pantallas que se desliza
  incodegsa: { light: '#4A5568', dark: '#0B0E15', takes: () => [take('wall', 4600, wall), take('wall2', 4600, wall)] },
  // Las secciones pasan como páginas de un libro
  'biblioteca-unan': { light: '#24508C', dark: '#071428', takes: () => [take('book', 4600, book), zoom('in', 3800, 'biblioteca-3', 74, 46, 132, 90)] },
  // Las carátulas en círculo y el portal
  'revistas-unan': { light: '#2A4F86', dark: '#081427', takes: () => [take('ring', 4600, ring), zoom('out', 3600, 'revistas-2', 58, 34, 112, 72)] },
  // Zoom suave sobre los cuatro sitios, con luz de día
  'sitios-corporativos': { light: '#FFFFFF', dark: '#FFFFFF', day: true, takes: () => [take('push', 3000, sheet('web-arana', 84, {}, ' sheet--bare')), take('pull', 3000, sheet('web-kamilas-1', 74, {}, ' sheet--bare')), take('push', 3000, sheet('web-union', 80, { y: 6 }, ' sheet--bare')), take('pull', 3000, sheet('web-kamilas-2', 62, {}, ' sheet--bare'))] },
};

exports.has = (slug) => !!SCENES[slug];
exports.scene = (slug, { pause, play }) => {
  const s = SCENES[slug];
  return `<div class="cine${s.day ? ' cine--day' : ''}" data-cine style="--light:${s.light};--dark:${s.dark}" aria-hidden="true">${s.takes().join('')}</div>
    <button class="cine__btn" type="button" data-cine-toggle data-pause="${pause}" data-play="${play}" aria-label="${pause}" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path class="cine__pause" d="M8 5h3v14H8zM13 5h3v14h-3z"/><path class="cine__play" d="M8 5l11 7-11 7z"/></svg></button>`;
};
