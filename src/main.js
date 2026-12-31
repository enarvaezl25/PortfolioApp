(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* Textos que se escriben desde aquí, en el idioma de la página */
  const english = document.documentElement.lang === 'en';
  const T = english ? {
    locale: 'en-US', copied: 'Copied', message: 'Message', sending: 'Sending…', send: 'Send message',
    thanks: (n) => `Thank you, ${n}!`,
    done: (e) => `Your message got through. I’ll reply to ${e}.`,
    local: 'Local preview: the message was not sent. On the live site it reaches my inbox.',
  } : {
    locale: 'es-NI', copied: 'Copiado', message: 'Mensaje', sending: 'Enviando…', send: 'Enviar mensaje',
    thanks: (n) => `¡Gracias, ${n}!`,
    done: (e) => `Tu mensaje llegó. Te respondo a ${e}.`,
    local: 'Vista local: el mensaje no se envió. En el sitio publicado llega a mi correo.',
  };

  /* Switch de idioma: desliza el botón y abre la misma página en el otro idioma, en la misma sección del caso */
  $$('[data-lang-link]').forEach((a) => a.addEventListener('click', (e) => {
    const here = $$('[data-chapter]').filter((c) => c.getBoundingClientRect().top < innerHeight * 0.5).pop();
    a.hash = here ? here.id : '';
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    a.classList.add('is-switching');
    setTimeout(() => { location.href = a.href; }, 260);
  }));
  addEventListener('pageshow', () => $$('.lang.is-switching').forEach((a) => a.classList.remove('is-switching')));

  /* Hora local de Managua */
  const clockFmt = new Intl.DateTimeFormat(T.locale, { hour: '2-digit', minute: '2-digit', timeZone: 'America/Managua' });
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
  // La descripción se parte en palabras: el texto no cambia para lectores de pantalla ni al copiarlo
  if (!reduced) $$('[data-words]').forEach((el) => {
    let i = 0;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walk.nextNode()) texts.push(walk.currentNode);
    texts.forEach((t) => t.replaceWith(...t.data.split(/(\s+)/).filter(Boolean).map((w) => {
      if (!w.trim()) return w;
      const s = document.createElement('span');
      s.className = 'word'; s.style.setProperty('--i', i++); s.textContent = w;
      return s;
    })));
    el.classList.add('is-split');
  });
  $$('[data-reveal], [data-lines], [data-words]').forEach((el) => revealIO.observe(el));

  // Profundidad: lleva la posición del puntero a --mx y --my con inercia y vuelve al centro al salir
  const depth = (box, load) => {
    const to = { x: 0, y: 0 }, at = { x: 0, y: 0 };
    let over = false, raf = 0;
    const step = () => {
      at.x += (to.x - at.x) * 0.09; at.y += (to.y - at.y) * 0.09;
      const still = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.002;
      box.style.setProperty('--mx', at.x.toFixed(4)); box.style.setProperty('--my', at.y.toFixed(4));
      raf = still ? 0 : requestAnimationFrame(step);
      if (still && !over) box.classList.remove('is-deep');
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(step); };
    if (load) box.addEventListener('pointerenter', async () => { over = true; if (await load() && over) box.classList.add('is-deep'); });
    box.addEventListener('pointermove', (e) => {
      const b = box.getBoundingClientRect();
      to.x = clamp((e.clientX - b.left) / b.width * 2 - 1, -1, 1); to.y = clamp((e.clientY - b.top) / b.height * 2 - 1, -1, 1);
      go();
    }, { passive: true });
    box.addEventListener('pointerleave', () => { over = false; to.x = to.y = 0; go(); });
  };

  /* Microanimaciones (logos y posts): se reproducen al llegar al centro de la pantalla o al pasar el cursor */
  if (!reduced) {
    const busy = new WeakSet();
    // Las capas de las portadas se piden solo cuando hacen falta. Si la conexión es lenta y no llegan a tiempo, se queda la imagen fija
    const ready = (el, limit = 3000) => Promise.race([
      Promise.all($$('.live__art img, .pt-art img', el).map((im) => { if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } im.loading = 'eager'; return im.decode(); })).then(() => true, () => false),
      new Promise((r) => setTimeout(r, limit, false)),
    ]);
    const play = async (el, limit) => {
      if (busy.has(el)) return;
      busy.add(el);
      // Los posts mueven capas de imagen: se espera a que estén listas para que no parpadeen
      if (!await ready(el, limit)) { el.classList.remove('is-playing', 'is-waiting'); busy.delete(el); return; }
      el.classList.remove('is-playing', 'is-waiting');
      void el.offsetWidth;
      el.classList.add('is-playing');
      // Al terminar se quita la animación: el logo queda con los bordes nítidos y el post vuelve al arte original
      await Promise.allSettled(el.getAnimations({ subtree: true }).filter((a) => a.animationName).map((a) => a.finished));
      el.classList.remove('is-playing');
      busy.delete(el);
    };
    // Las de una misma fila arrancan una tras otra. Los logos empiezan antes, para que no se vean láminas vacías al bajar
    const watch = (margin) => new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => setTimeout(() => play(e.target), i * 220));
    }, { rootMargin: `${margin} -20% ${margin} -20%` });
    const liveIO = { logo: watch('-15%'), post: watch('-32%') };
    $$('[data-live]').forEach((el) => {
      if (el.dataset.live === 'logo') el.classList.add('is-playing', 'is-waiting'); // esperan en su primer cuadro
      liveIO[el.dataset.live].observe(el);
      if (finePointer) el.addEventListener('mouseenter', () => play(el));
    });

    /* Portadas: al llegar a la card se abre el marco y entran las capas */
    const back = () => document.documentElement.classList.contains('vt'); // se vuelve de un proyecto: ya están puestas
    const cardIO = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        cardIO.unobserve(e.target);
        setTimeout(() => {
          e.target.classList.add('is-in');
          const tile = $('.card__tile', e.target);
          if (back()) tile.classList.remove('is-playing', 'is-waiting');
          else if (tile.classList.contains('is-waiting')) play(tile, 900);
        }, i * 130);
      });
    }, { threshold: 0.18 });
    // Las siguientes cards preparan sus capas un poco antes de llegar
    const nextIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      nextIO.unobserve(e.target); ready(e.target);
    }), { rootMargin: '0px 0px 70% 0px' });
    const near = () => $$('[data-card]').forEach((card) => { if ($('.pt-art', card)) nextIO.observe(card); });
    if (document.readyState === 'complete') near(); else addEventListener('load', near, { once: true });
    $$('[data-card]').forEach((card) => {
      const tile = $('.card__tile', card);
      const layers = $('.pt-art', tile);
      if (layers && !back()) tile.classList.add('is-playing', 'is-waiting');
      cardIO.observe(card);
      if (!finePointer) return;
      depth(tile, layers && (() => ready(tile)));
    });
  }

  /* Secuencia de la portada del proyecto: primero la portada y luego sus tomas. Se detiene fuera de pantalla */
  const cine = $('[data-cine]');
  if (cine && !reduced && !(navigator.connection && navigator.connection.saveData)) {
    const box = cine.parentElement, btn = $('[data-cine-toggle]', box), shots = $$('.take', cine);
    const LEN = [2600, ...shots.map((s) => +s.dataset.len)]; // el primero es la portada
    let step = -1, left = 0, since = 0, timer = 0, paused = false, seen = false, running = false;
    const show = (n) => {
      step = n % LEN.length; left = LEN[step];
      cine.classList.toggle('is-on', step > 0);
      box.classList.toggle('is-rolling', step === 0);
      shots.forEach((s, i) => {
        s.classList.toggle('is-on', i === step - 1);
        // el plano que sale sigue moviéndose mientras se desvanece
        if (i === step - 1) { s.classList.remove('is-live'); void s.offsetWidth; s.classList.add('is-live'); }
      });
    };
    const run = () => { running = true; since = performance.now(); timer = setTimeout(() => { show(step + 1); run(); }, left); };
    const sync = () => {
      const go = seen && !paused && !document.hidden;
      box.classList.toggle('is-paused', !go);
      if (go && !running) run();
      else if (!go && running) { clearTimeout(timer); running = false; left = Math.max(400, left - (performance.now() - since)); }
    };
    const load = () => Promise.all($$('img[data-src]', cine).map((im) => { im.src = im.dataset.src; return im.decode(); }));
    const start = async () => {
      try { await load(); } catch { return; } // si algo no carga, se queda la portada
      btn.hidden = false; show(0); sync();
    };
    if (finePointer) depth(box);
    btn.addEventListener('click', () => {
      paused = !paused; btn.setAttribute('aria-label', paused ? btn.dataset.play : btn.dataset.pause); sync();
    });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (step >= 0) sync(); }, { threshold: 0.25 }).observe(box);
    document.addEventListener('visibilitychange', () => { if (step >= 0) sync(); });
    if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  }

  /* Contadores */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      const { count, pre, suf } = e.target.dataset;
      const end = Number(count);
      if (reduced) return;
      const t0 = performance.now();
      const dur = 1400;
      const step = (t) => {
        const k = clamp((t - t0) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - k, 4);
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
      // dentro del modal el aviso quedaría detrás del fondo: el propio botón confirma
      if (el.closest('dialog')) {
        const text = el.dataset.label || (el.dataset.label = el.textContent);
        el.textContent = T.copied;
        setTimeout(() => { el.textContent = text; }, 1600);
      } else say(`${T.copied}: ${el.dataset.copy}`);
    } catch {
      if (!el.closest('dialog')) say(el.dataset.copy);
    }
  }));

  /* Contacto: "Hablemos" abre el modal con el formulario. Netlify Forms guarda cada mensaje y avisa por correo.
     Sin soporte de <dialog> el enlace sigue siendo un mailto. */
  const dlg = $('[data-contact-dialog]');
  if (dlg && typeof dlg.showModal === 'function') {
    const form = $('form', dlg);
    const views = { form: $('[data-contact-form-view]', dlg), done: $('[data-contact-done]', dlg), fail: $('[data-contact-fail]', dlg) };
    const submit = $('[type=submit]', form);
    const label = $('[data-label]', submit);
    const msg = form.elements.mensaje;
    const fields = $$('.contact__input', form);
    const mailto = $('[data-contact-mailto]', dlg);
    const mailBase = mailto.getAttribute('href');
    // en la vista local no hay Netlify: el servidor respondería 200 a todo, así que no se envía nada
    const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    let opener = null;
    let tried = false;
    let pressedOn = null;

    const show = (name, focus = true) => {
      Object.entries(views).forEach(([k, v]) => { v.hidden = k !== name; });
      if (focus) $('.contact__title', views[name]).focus({ preventScroll: true });
    };
    const rules = {
      nombre: (v) => v.trim().length > 0,
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      mensaje: (v) => v.trim().length >= 10,
    };
    const check = (el) => {
      const ok = rules[el.name](el.value);
      const err = $(`#${el.id}-e`, form);
      el.setAttribute('aria-invalid', String(!ok));
      err.textContent = ok ? '' : err.dataset.msg;
      return ok;
    };
    const clearErrors = () => fields.forEach((el) => { el.removeAttribute('aria-invalid'); $(`#${el.id}-e`, form).textContent = ''; });

    const finish = () => {
      dlg.classList.remove('is-closing');
      dlg.close();
      document.documentElement.classList.remove('no-scroll');
      if (!views.done.hidden) { // mensaje enviado: la próxima vez arranca en blanco
        form.reset();
        msg.placeholder = $('[name=motivo]', form).dataset.placeholder;
        clearErrors();
        tried = false;
        show('form', false);
      }
      opener && opener.focus({ preventScroll: true });
    };
    const close = () => {
      if (!dlg.open || dlg.classList.contains('is-closing')) return;
      if (reduced) return finish();
      dlg.classList.add('is-closing');
      let ended = false;
      const end = () => { if (!ended) { ended = true; finish(); } };
      dlg.addEventListener('animationend', end, { once: true });
      setTimeout(end, 400);
    };

    $$('[data-contact]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      opener = a;
      if (!views.fail.hidden) show('form', false); // tras un error, vuelve al formulario con lo escrito
      dlg.showModal();
      document.documentElement.classList.add('no-scroll');
      $('.contact__title', views.form.hidden ? views.done : views.form).focus({ preventScroll: true });
    }));
    $$('[data-contact-close]', dlg).forEach((b) => b.addEventListener('click', close));
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); // Esc
    dlg.addEventListener('pointerdown', (e) => { pressedOn = e.target; });
    dlg.addEventListener('click', (e) => { if (e.target === dlg && pressedOn === dlg) close(); }); // clic en el fondo

    // cada motivo sugiere qué contar en el mensaje
    $$('[name=motivo]', form).forEach((r) => r.addEventListener('change', () => { msg.placeholder = r.dataset.placeholder; }));
    fields.forEach((el) => el.addEventListener('input', () => { if (tried) check(el); }));

    const send = async () => {
      const nombre = form.elements.nombre.value.trim();
      const email = form.elements.email.value.trim();
      const motivo = (form.elements.motivo.value || T.message);
      const subject = `Portfolio${english ? ' (inglés)' : ''} · ${motivo} · ${nombre}`;
      form.elements.subject.value = subject;
      submit.setAttribute('aria-busy', 'true');
      label.textContent = T.sending;
      try {
        if (form.elements['bot-field'].value) { /* bot: no se envía, pero no se le avisa */ }
        else if (local) await new Promise((r) => setTimeout(r, 700));
        else {
          const res = await fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(new FormData(form)).toString(),
          });
          if (!res.ok) throw new Error(String(res.status));
        }
        $('[data-done-title]', dlg).textContent = T.thanks(nombre.split(/\s+/)[0]);
        $('[data-done-text]', dlg).textContent = local ? T.local : T.done(email);
        show('done');
      } catch {
        mailto.href = `${mailBase}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${msg.value.trim()}\n\n${nombre}`)}`;
        show('fail');
      } finally {
        submit.removeAttribute('aria-busy');
        label.textContent = T.send;
      }
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      tried = true;
      const bad = fields.filter((el) => !check(el));
      if (bad.length) return bad[0].focus();
      send();
    });
    $('[data-contact-retry]', dlg).addEventListener('click', () => { show('form', false); send(); });
  }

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
      if (!box.hidden && !reduced) view.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: 'cubic-bezier(.25, 1, .5, 1)' });
      view.src = im.src; // siempre la versión grande
      view.alt = im.alt;
      count.textContent = `${at + 1} / ${list.length}`;
    };
    const close = () => {
      const done = () => {
        box.hidden = true;
        document.documentElement.classList.remove('no-scroll');
        opener && opener.focus();
      };
      if (reduced) return done();
      box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: 'cubic-bezier(.65, 0, .35, 1)' }).finished.then(done, done);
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
