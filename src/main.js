(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* Hora local de Managua */
  const clockFmt = new Intl.DateTimeFormat('es-NI', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Managua' });
  const tick = () => $$('[data-clock]').forEach((el) => { el.textContent = clockFmt.format(new Date()); });
  tick();
  setInterval(tick, 20000);

  /* Menú: línea inferior al desplazarse y sección actual marcada */
  const nav = $('[data-nav]');
  const onNavScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onNavScroll, { passive: true });
  onNavScroll();
  const navLinks = $$('nav a:not(.nav__cta)', nav).filter((a) => a.hash && $(a.hash) && a.pathname === location.pathname);
  if (navLinks.length) {
    const navSpy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const link = navLinks.find((a) => a.hash === `#${e.target.id}`);
        if (e.isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach((a) => navSpy.observe($(a.hash)));
  }

  /* Menú móvil */
  const toggle = $('[data-menu-toggle]');
  if (toggle) {
    const setMenu = (open) => {
      document.documentElement.classList.toggle('menu-open', open);
      document.documentElement.classList.toggle('no-scroll', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    $$('#menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    matchMedia('(min-width: 761px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });
  }

  /* Decisiones: la decisión que cruza el centro de la pantalla activa su problema en la lista */
  $$('[data-dec]').forEach((box) => {
    const tabs = $$('[data-dec-tab]', box);
    const cards = $$('[data-dec-card]', box);
    const set = (i) => {
      tabs.forEach((t, n) => t.classList.toggle('is-active', n === i));
      cards.forEach((c, n) => c.classList.toggle('is-active', n === i));
      box.style.setProperty('--dec-p', ((i + 1) / cards.length).toFixed(3));
    };
    set(0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) set(cards.indexOf(e.target)); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    cards.forEach((c) => io.observe(c));
    tabs.forEach((t, i) => t.addEventListener('click', () => cards[i].scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })));
  });

  /* Proceso: la línea avanza con el scroll y enciende cada etapa */
  const stepLists = $$('[data-steps]');
  if (stepLists.length) {
    const update = () => stepLists.forEach((list) => {
      const r = list.getBoundingClientRect();
      const p = reduced ? 1 : clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.5), 0, 1);
      list.style.setProperty('--p', p.toFixed(3));
      const items = $$(':scope > li', list);
      items.forEach((li, i) => li.classList.toggle('is-on', p >= i / items.length));
    });
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }

  /* Aparición al hacer scroll */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((el) => revealIO.observe(el));

  /* Contadores */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const { count, pre, suf } = e.target.dataset;
      const end = Number(count);
      if (reduced) return;
      const t0 = performance.now();
      const dur = 1100;
      const step = (t) => {
        const k = clamp((t - t0) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - k, 3);
        e.target.textContent = `${pre}${Math.round(end * eased)}${suf}`;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => countIO.observe(el));

  /* Filtros del listado de proyectos */
  const cards = $('[data-cards]');
  if (cards) {
    const transition = (fn) => {
      if (document.startViewTransition && !reduced) {
        // el navegador aborta la transición si la pestaña está oculta; el cambio se aplica igual
        const t = document.startViewTransition(fn);
        [t.ready, t.updateCallbackDone, t.finished].forEach((p) => p.catch(() => {}));
      } else fn();
    };
    let filter = 'all';
    const apply = () => {
      const match = (el) => filter === 'all' || el.dataset.cats.split(' ').includes(filter);
      // solo los proyectos: las etiquetas de cada card también son <li>
      $$(':scope > li', cards).forEach((el) => {
        el.hidden = !match(el);
        if (filter !== 'all') el.classList.add('is-in');
      });
    };
    apply();
    $$('[data-filter]').forEach((btn) => btn.addEventListener('click', () => {
      filter = btn.dataset.filter;
      $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      transition(apply);
    }));
  }

  /* Indicador que sigue al puntero sobre las portadas de la cuadrícula */
  const cursor = $('[data-cursor]');
  if (cursor && finePointer && !reduced) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
    const move = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(move);
    };
    move();
    $$('.card__tile').forEach((t) => {
      t.addEventListener('pointerenter', () => cursor.classList.add('is-on'));
      t.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
    });
  }

  /* Acordeón horizontal del proceso */
  const proc = $('[data-accordion-h]');
  if (proc) {
    const items = $$(':scope > li', proc);
    const open = (it) => items.forEach((x) => {
      const isIt = x === it;
      x.classList.toggle('is-open', isIt);
      $('button', x).setAttribute('aria-expanded', String(isIt));
    });
    items.forEach((it) => {
      $('button', it).addEventListener('click', () => open(it));
      if (finePointer) it.addEventListener('pointerenter', () => open(it));
    });
  }

  /* Copiar al portapapeles */
  const toast = $('[data-toast]');
  let toastTimer;
  const say = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1800);
  };
  $$('[data-copy]').forEach((el) => el.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.dataset.copy);
      say(`Copiado: ${el.dataset.copy}`);
    } catch {
      say(el.dataset.copy);
    }
  }));

  /* Comparador wireframe ↔ diseño final: arrastrar con mouse o dedo (horizontal), flechas con teclado */
  $$('[data-compare]').forEach((box) => {
    const range = $('.compare__range', box);
    const view = $('.compare__view', box);
    const set = (v) => {
      const pos = Math.max(0, Math.min(100, Math.round(v)));
      range.value = pos;
      box.style.setProperty('--pos', `${pos}%`);
    };
    const at = (e) => {
      const r = view.getBoundingClientRect();
      set(((e.clientX - r.left) / view.clientWidth) * 100);
    };
    let dragging = false;
    range.addEventListener('input', () => set(+range.value));
    view.addEventListener('pointerdown', (e) => {
      if (e.button > 0 || e.clientX - view.getBoundingClientRect().left > view.clientWidth) return; // la barra de scroll no mueve el control
      dragging = true;
      if (e.pointerType !== 'touch') { // en táctil, el gesto vertical sigue siendo scroll
        view.setPointerCapture(e.pointerId);
        e.preventDefault();
        at(e);
      }
    });
    view.addEventListener('pointermove', (e) => { if (dragging) at(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => view.addEventListener(t, () => { dragging = false; }));
    set(+range.value);
  });

  /* Pestañas de pantallas */
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role=tab]', box);
    const panels = $$('[role=tabpanel]', box);
    const select = (i, focus) => {
      tabs.forEach((t, n) => {
        t.setAttribute('aria-selected', String(n === i));
        t.tabIndex = n === i ? 0 : -1;
      });
      panels.forEach((p, n) => { p.hidden = n !== i; });
      if (focus) tabs[i].focus();
      tabs[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') select((i - 1 + tabs.length) % tabs.length, true);
      });
    });
  });

  /* Índice lateral y barra de progreso de cada caso */
  const progress = $('[data-progress]');
  if (progress) {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const links = $$('[data-rail] a');
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => {
          const active = l.getAttribute('href') === `#${e.target.id}`;
          l.classList.toggle('is-active', active);
          if (active) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    $$('[data-chapter]').forEach((c) => spy.observe(c));
  }

  /* Visor de imágenes */
  const box = $('[data-lightbox]');
  if (box) {
    const shots = $$('.shot');
    const view = $('img', box);
    const count = $('.lightbox__count', box);
    let at = 0;
    let opener = null;
    const visibleShots = () => shots.filter((s) => s.offsetParent !== null);
    let list = shots;
    const show = (i) => {
      at = (i + list.length) % list.length;
      const im = $('img', list[at]);
      view.src = im.currentSrc || im.src;
      view.alt = im.alt;
      count.textContent = `${at + 1} / ${list.length}`;
    };
    const close = () => {
      box.hidden = true;
      document.documentElement.classList.remove('no-scroll');
      opener && opener.focus();
    };
    shots.forEach((s) => s.addEventListener('click', () => {
      list = visibleShots();
      opener = s;
      show(list.indexOf(s));
      box.hidden = false;
      document.documentElement.classList.add('no-scroll');
      $('.lightbox__close', box).focus();
    }));
    $('.lightbox__close', box).addEventListener('click', close);
    $('.lightbox__nav--prev', box).addEventListener('click', () => show(at - 1));
    $('.lightbox__nav--next', box).addEventListener('click', () => show(at + 1));
    box.addEventListener('click', (e) => { if (e.target === box) close(); });
    addEventListener('keydown', (e) => {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(at + 1);
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'Tab') {
        const f = $$('button', box);
        const idx = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
  }
})();
