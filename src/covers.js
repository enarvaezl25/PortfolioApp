// Portadas animadas de los proyectos destacados: capas de la misma portada (public/img/vivos/pt-*) que terminan en su sitio exacto.
// --z: cuánto se mueve cada capa con el puntero; --t: cuándo entra. El movimiento está en styles.css.
// Se descargan cuando la card se acerca a la pantalla (main.js), para que no frenen la carga.
// Las capas y su posición (src/covers-vivos.json) salen de scripts/portadas-vivas/capas.py
const P = require('./covers-vivos.json');
const layer = (name, cls = '', style = '') => { const q = P[name]; return `<img class="pt${cls && ` ${cls}`}" data-src="/img/vivos/pt-${name}.webp" width="${q.pw}" height="${q.ph}" alt="" decoding="async" style="left:${q.x}%;top:${q.y}%;width:${q.w}%${style && `;${style}`}">`; };
const back = (name) => layer(`${name}-fondo`, 'pt-back');
const art = (w, h, body) => `<span class="pt-art" style="--r:${(w / h).toFixed(4)}" aria-hidden="true">${body}</span>`;
const devices = (k) => art(1600, 1040, back(k) + layer(`${k}-laptop`, 'pt-rise', '--z:.5;--t:.1s') + layer(`${k}-celular`, 'pt-phone', '--z:1.3;--t:.38s'));

module.exports = {
  // la laptop sube y el celular llega después, por delante
  'trust-correduria': () => devices('trust'),
  kronoswork: () => devices('kronos'),
  // la laptop se abre
  exum: () => art(1600, 1040, back('exum') + layer('exum-sombra', 'pt-fade', '--z:.3;--t:.5s') + layer('exum-base', 'pt-rise', '--z:.6;--t:.05s') + layer('exum-tapa', 'pt-lid', '--z:.6;--t:.35s')),
  // el búho salta y saluda
  hootver: () => art(1400, 913, `${layer('hootver-fondo', 'pt-back pt-stretch')}<span class="pt-floor"><span class="pt-jump" style="--z:.9">${layer('hootver-ala', 'pt-wave')}${layer('hootver-cuerpo')}</span></span>${layer('hootver-tronco', '', '--z:.3')}${[1, 2, 3].map((n) => layer(`hootver-chispa-${n}`, 'pt-spark', `--z:1.4;--t:${(1.05 + n * .07).toFixed(2)}s`)).join('')}`),
  // las letras suben una por una
  logofolio: () => art(1400, 933, `<span class="pt pt-back" style="inset:0;background:#000"></span>${[4, 5].map((n, l) => Array.from({ length: n }, (_, i) => layer(`logofolio-l${l + 1}-${i + 1}`, 'pt-type', `--z:${l ? .9 : .5};--t:${(.1 + l * .16 + i * .055).toFixed(3)}s`)).join('')).join('')}${layer('logofolio-texto', 'pt-soft', '--z:1.3;--t:.8s')}${layer('logofolio-firma', 'pt-soft', '--z:.3;--t:.9s')}${layer('logofolio-raya', 'pt-line', '--z:.3;--t:.95s')}${layer('logofolio-coleccion', 'pt-soft', '--z:.3;--t:1.05s')}`),
  // los posts llegan desde los cuatro lados
  'ibw-nicaragua': () => art(1600, 1067, back('ibw') + [[-22, 9.4], [9, 22], [-9, -22], [22, -9.4]].map(([x, y], i) => layer(`ibw-post-${i + 1}`, 'pt-post', `--z:${[.5, 1.1, .8, .5][i]};--t:${[.3, .1, .2, .4][i]}s;--x:${x}cqw;--y:${y}cqw`)).join('')),
};
