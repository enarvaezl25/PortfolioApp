// Microanimaciones de los posts: capas recortadas del arte (public/img/vivos/) que solo aparecen mientras se mueven.
// Empiezan y terminan en la misma posición del arte, así que en reposo se ve el post original.
// Las capas y su posición (src/posts-vivos.json) salen de scripts/posts-vivos/recortar.py; el movimiento está en styles.css.
const P = require('./posts-vivos.json');
const layer = (name, cls = '', style = '') => { const q = P[name]; return `<img${cls ? ` class="${cls}"` : ''} src="/img/vivos/${name}.webp" width="${q.pw}" height="${q.ph}" alt="" loading="lazy" decoding="async" style="left:${q.x}%;top:${q.y}%;width:${q.w}%${style ? `;${style}` : ''}">`; };
const move = (name, cls, style) => layer(`${name}-fondo`) + layer(name, cls, style); // relleno de atrás y encima la pieza
const steam = (x, y, w, t, flip) => `<img class="pv-steam" src="/img/vivos/vapor.webp" width="${P.vapor.pw}" height="${P.vapor.ph}" alt="" loading="lazy" decoding="async" style="left:${x}%;top:${y}%;width:${w}%;--t:${t}s;--f:${flip ? -1 : 1}">`;
const draw = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" focusable="false">${body}</svg>`;
const art = (body) => `<span class="live__art" aria-hidden="true">${body}</span>`;
// Números repartidos siempre igual en cada build
const spread = (i, n) => ((i * 0.618034) % 1) * n;

// Arena: cae por el cuello del reloj y salpica al llegar abajo
const grains = Array.from({ length: 34 }, (_, i) => `<circle class="pv-grain" style="--t:${(i * .034).toFixed(3)}s;--x:${(spread(i, 14) - 7).toFixed(1)}px" cx="${(509 + spread(i, 6)).toFixed(1)}" cy="706" r="${(1.7 + spread(i + 3, 1.5)).toFixed(1)}"/>`).join('');
const inner = Array.from({ length: 16 }, (_, i) => { const a = spread(i, 190) - 95; return `<circle class="pv-slide" style="--t:${(i * .07).toFixed(2)}s;--x:${(-a * .9).toFixed(0)}px" cx="${(512 + a).toFixed(0)}" cy="${(566 - a * .14).toFixed(0)}" r="${(1.4 + spread(i + 2, 1.1)).toFixed(1)}"/>`; }).join('');
const splash = Array.from({ length: 12 }, (_, i) => `<circle class="pv-splash" style="--t:${(.7 + i * .09).toFixed(2)}s;--x:${(spread(i, 120) - 60).toFixed(0)}px;--y:${(-14 - spread(i + 5, 20)).toFixed(0)}px" cx="512" cy="922" r="2.4"/>`).join('');
const star = (x, y, r, t) => `<path class="pv-star" style="--t:${t}s" d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z"/>`;

module.exports = {
  // IBW: la luz corre por los hilos de fibra y llega a la señal de Wi-Fi
  hogar: () => art(layer('hogar-luz', 'pv-light') + layer('hogar-wifi', 'pv-wifi')),
  // IBW: los emojis se ríen
  tv: () => art(move('tv-emojito', 'pv-laugh', '--t:.18s') + move('tv-emoji', 'pv-laugh', '--t:0s')),
  // IBW: cae la arena
  arena: () => art(draw(1024, 1280, `<g fill="#4fb4d8">${inner}${grains}${splash}</g>`)),
  // IBW: un brillo recorre las letras VIP
  vip: () => art(layer('promo-vip', 'pv-shine') + draw(1024, 1280, `<g fill="#fffbe0">${star(322, 480, 34, .5)}${star(640, 496, 40, .95)}${star(486, 606, 26, 1.25)}</g>`)),
  // Best Brand Pacas: la tostada baja, salta y las tazas humean
  tostada: () => art(`${layer('mama-tostada-fondo')}<span class="pv-slot">${layer('mama-tostada', 'pv-toast')}</span>${steam(50.6, 46.5, 6.2, .1)}${steam(53.4, 48.5, 5, .5, true)}${steam(78, 63, 6.6, .3, true)}${steam(81.4, 65, 5.2, .75)}`),
  // Best Brand Pacas: en vivo
  vivo: () => art(move('papa-f', 'pv-float', '--t:0s') + move('papa-corazon', 'pv-float pv-float--2', '--t:.2s') + layer('papa-live', 'pv-pulse')),
  // Best Brand Pacas: el balón rebota
  balon: () => art(move('verano-balon', 'pv-ball')),
  // Best Brand Pacas: arranca la moto y el marcador cae en el mapa
  delivery: () => art(move('marca-moto', 'pv-moto') + layer('marca-pin-fondo') + draw(1080, 1080, '<g fill="none" stroke="#fff" stroke-width="5"><ellipse class="pv-ring" style="--t:1.2s" cx="708" cy="292" rx="62" ry="26"/><ellipse class="pv-ring" style="--t:1.42s" cx="708" cy="292" rx="62" ry="26"/></g>') + layer('marca-pin', 'pv-pin')),
};
