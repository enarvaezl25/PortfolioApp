// Microanimaciones del Logofolio: un SVG por logo que va encima de su lámina (1400 x 1200), en las mismas coordenadas.
// Los trazos salen de LOGOS.ai (scripts/logos-vivos/) y están en src/logos-vivos.json; la animación está en styles.css
// ("Microanimaciones"). Sin JavaScript, o si la persona pide menos movimiento, se ve el logo terminado.
const D = require('./logos-vivos.json');
const r = (n) => +n.toFixed(2);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// El rectángulo negro tapa el logo de la lámina (el pie con el rubro queda a la vista) y encima van las piezas
const svg = (body, { cls = '', defs = '', cover = true } = {}) => `<svg class="live__svg${cls}" viewBox="0 0 1400 1200" aria-hidden="true" focusable="false">${defs ? `<defs>${defs}</defs>` : ''}${cover ? '<path d="M0 0H1400V1080H0Z"/>' : ''}<g fill="#fff">${body}</g></svg>`;
const list = (ds, cls) => ds.map((d, i) => `<path class="${cls}" style="--i:${i}" d="${d}"/>`).join('');
const group = (t, g, body) => `<g style="--t:${t}s;--g:${g}ms">${body}</g>`;

// Atajos por logo: piezas sueltas (one), letras escalonadas (up) y líneas pequeñas que entran juntas (line)
const kit = (name) => {
  const p = D[name].p;
  const fill = (q) => (q[1] ? ` fill="${q[1]}"` : '');
  return {
    one: (i, cls, style = '') => `<path class="${cls}"${style ? ` style="${style}"` : ''}${fill(p[i])} d="${p[i][0]}"/>`,
    set: (ids, cls) => `<g class="${cls}">${ids.map((i) => `<path${fill(p[i])} d="${p[i][0]}"/>`).join('')}</g>`,
    up: (ids, t, g, cls = 'lv-up') => group(t, g, ids.map((i, n) => `<path class="${cls}" style="--i:${n}"${fill(p[i])} d="${p[i][0]}"/>`).join('')),
    line: (ids, t, cls = 'lv-up') => `<path class="${cls}" style="--t:${t}s"${fill(p[ids[0]])} d="${ids.map((i) => p[i][0]).join('')}"/>`,
  };
};

const logos = {
  // Las piezas encajan por los ejes del hexágono y el lema se escribe
  tecnocomp() {
    const { icon, word, tag, x } = D.tecnocomp;
    const from = [[130, -75], [-110, 63], [0, 150], [150, -86], [0, -150]]; // desde dónde llega cada pieza
    const order = [4, 3, 1, 0, 2];
    const pieces = icon.map(([d, c], i) => `<path class="tc-p" style="--x:${from[i][0]}px;--y:${from[i][1]}px;--i:${order[i]}" fill="${c}" d="${d}"/>`).join('');
    const col = (v) => Math.round((v - x[0]) / 33.2);
    return svg(`<g class="tc-i">${pieces}</g>${list(word, 'tc-w')}${tag.map((d, i) => `<path class="tc-t" fill="#e2e2e2" style="--i:${col(x[i])}" d="${d}"/>`).join('')}<path class="tc-c" d="M494 616h5v34h-5Z" opacity="0"/>`);
  },
  // La lupa recorre la cabeza buscando, se detiene y el átomo gira
  congreso() {
    const k = kit('congreso');
    return svg(`${k.one(21, 'cg-head')}<g class="cg-lens">${k.set([22, 23, 24, 19], '')}${k.one(18, 'cg-atom')}</g>${k.up(range(0, 7), 1.0, 30)}${k.up(range(8, 17), 1.12, 28)}${k.line(range(25, 41), 1.55)}`);
  },
  // Ala de atrás, cuerpo, cabeza y ala de adelante por separado, para que aletee desde el hombro
  colibri() {
    const { m, bird, name, tag } = D.colibri;
    const shade = '<stop stop-color="#130803"/><stop offset="1" stop-color="#130803" stop-opacity="0"/>';
    const defs = bird.map((p, i) => (p.grad === 'sombra' ? `<linearGradient id="cb${i}" x1="${p.xy[0]}" y1="${p.xy[1]}" x2="${p.xy[2]}" y2="${p.xy[3]}" gradientTransform="translate(-6.84 509.14) rotate(21.26)" gradientUnits="userSpaceOnUse">${shade}</linearGradient>` : '')).join('')
      + '<clipPath id="cb-n"><path d="M420 680H1100V754H420Z"/></clipPath>';
    const part = (cls, ids) => `<g class="${cls}">${ids.map((i) => `<path d="${bird[i].d}" fill="${bird[i].grad ? `url(#cb${i})` : bird[i].fill}"${bird[i].o ? ` opacity="${bird[i].o}"` : ''}/>`).join('')}</g>`;
    return svg(`<g class="cb-fly"><g class="cb-air"><g transform="translate(${r(m[4])} ${r(m[5])}) scale(${m[0]} ${m[3]})">${part('cb-back', [0, 1])}${part('', [2, 3, 13, 4, 5, 6, 12, 7])}${part('cb-wing', [8, 10, 9])}</g></g></g><g clip-path="url(#cb-n)">${list(name, 'cb-l')}</g><path class="lv-up" style="--t:2.05s" d="${tag.join('')}"/>`, { defs });
  },
  // Las letras caen con peso, como pacas que se apilan, y la franja se desenrolla
  best() {
    const k = kit('best');
    return svg(`${k.up(range(20, 23), .2, 110, 'bb-drop')}${k.up(range(0, 9), .85, 26)}${k.set(range(10, 19), 'bb-band')}${k.one(24, 'lv-pop', '--t:1.75s')}`);
  },
  // Los anillos giran hasta alinearse, como un radar, y de la línea salen las letras
  onds() {
    const k = kit('onds');
    const spin = { 56: -230, 54: 200, 57: -170, 58: 150, 59: -120 };
    return svg(`${Object.entries(spin).map(([i, a], n) => k.one(i, 'od-ring', `--a:${a}deg;--i:${n}`)).join('')}${k.one(55, 'od-core', '--t:.2s')}${k.one(60, 'od-core', '--t:.1s')}${k.one(61, 'od-bar')}${k.up(range(50, 53), .95, 70, 'lv-side')}${k.line(range(0, 49), 1.5)}`);
  },
  // Se levanta el techo, se coloca la chimenea y aparece el nombre
  peach() {
    const k = kit('peach');
    return svg(`${k.one(0, 'pm-roof')}${k.one(1, 'pm-top')}${k.up(range(2, 12), .95, 30)}${k.up(range(13, 21), 1.35, 26)}`);
  },
  // Los dos trazos de la W se pintan de arriba abajo y las estrellas se encienden una por una
  walkiria() {
    const k = kit('walkiria');
    return svg(`${k.one(1, 'wk-s')}${k.one(0, 'wk-s')}<g fill="#000"><path class="wk-c" style="--t:.2s" d="M520 380h176v275H520Z" opacity="0"/><path class="wk-c wk-c--2" style="--t:.55s" d="M660 380h206v275H660Z" opacity="0"/></g>${k.up([2, 3, 4], 1.35, 150, 'lv-pop')}${k.line(range(5, 21), 1.85)}`);
  },
  // El lápiz traza la línea y de él crecen los circuitos hasta encender cada nodo
  foro() {
    const k = kit('foro');
    return svg(`${k.set([3, 4, 5, 6], '')}<path class="fr-c" fill="#000" d="M567 524L779 312L963 496L751 708Z" opacity="0"/>${k.set([1, 2, 11], 'fr-tip')}${k.one(0, 'fr-base')}${k.up([9, 10, 7, 8], 1.05, 90, 'lv-pop')}${k.up(range(12, 34), 1.25, 16)}${k.line(range(35, 56), 1.6)}${k.line(range(57, 68), 1.72)}`);
  },
  // Las dos mitades de la S entran girando y el nombre llega corriendo
  sport() {
    const k = kit('sport');
    return svg(`${k.one(1, 'sp-b')}${k.one(3, 'sp-b sp-b--2')}${k.up(range(4, 16), .85, 32, 'lv-side')}`);
  },
  // La D se arma con sus curvas y la plumilla la recorre hasta posarse
  diseno() {
    const k = kit('diseno');
    return svg(`${k.one(1, 'dg-d')}${k.one(0, 'dg-arc')}${k.one(2, 'dg-wave')}<g class="dg-nib">${k.set([3, 7], '')}</g>${k.up(range(8, 20), 1.45, 20)}${k.up(range(21, 31), 1.6, 20)}`);
  },
  // Suben las letras y sobre la I se enciende el bombillo
  cnia() {
    const k = kit('cnia');
    return svg(`${k.up(range(57, 60), .2, 90)}${k.set(range(61, 68), 'cn-bulb')}${k.line([...range(36, 54), 56], .85)}${k.set([0, 1, 2], 'cn-bar')}${[range(3, 8), range(9, 18), [...range(19, 28), 55], range(29, 35)].map((ids, n) => k.line(ids, r(1.15 + n * .1), 'lv-side')).join('')}`);
  },
  // El ojo son arcos concéntricos con salidas a 45 grados: se trazan, parpadean y cada parpadeo enfoca el nombre
  opto() {
    const s = Math.SQRT1_2, cx = 720.9, cy = 512.9, ax = 725.4, ay = 596.05, R = [212, 167.8, 123.6];
    const [a, b] = R.map((q) => [r(ax - q * s), r(ay - q * s), r(ax + q * s), r(ay - q * s)]);
    const low = [2 * cx - ax, 2 * cy - ay], end = [r(low[0] + R[2] * s), r(low[1] + R[2] * s), r(low[0] - R[2] * s)];
    const hook = `M503.8 ${r(a[1] + a[0] - 503.8)}L${a[0]} ${a[1]}A${R[0]} ${R[0]} 0 0 1 ${a[2]} ${a[3]}L${end[0]} ${end[1]}A${R[2]} ${R[2]} 0 0 1 ${end[2]} ${end[1]}`;
    const mid = `M535 ${r(b[1] + b[0] - 535)}L${b[0]} ${b[1]}A${R[1]} ${R[1]} 0 0 1 ${b[2]} ${b[3]}`;
    const half = `<path class="om-l" pathLength="1" d="${hook}"/><path class="om-l om-l--mid" pathLength="1" d="${mid}"/>`;
    return svg(`<g class="om-eye" fill="none" stroke="#fff" stroke-width="22.1" stroke-linecap="round" stroke-linejoin="round">${half}<g transform="rotate(180 ${cx} ${cy})">${half}</g></g>`)
      + svg(`<path d="${D.opto.name.join('')}"/>`, { cls: ' om-name', cover: false });
  },
};
module.exports = logos;
