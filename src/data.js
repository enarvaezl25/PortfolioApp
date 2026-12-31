// Contenido del portfolio. Todo el texto y las cifras salen del CV y de las láminas de cada proyecto.
const path = require('path');
const local = require('./local-images.json');

// Imágenes de Behance alojadas en public/img/behance; la clave conserva la ruta original del proyecto
const b = (key, w, h, alt = '') => ({ src: `/img/behance/${path.basename(key).replace(/\.[a-z]+$/i, '')}.webp`, w, h, alt });
const l = (name, alt = '') => ({ src: `/img/${name}.webp`, w: local[name].w, h: local[name].h, alt });
// Wireframes en gris trazados a partir de los diseños finales (scripts/make-wireframes.py)
const wf = (name, w, h, alt) => ({ src: `/img/wireframes/${name}.svg`, w, h, alt });
const WF_NOTE = 'Wireframe en baja fidelidad, trazado a partir del diseño final.';
// Flujos de la app: wireframe de media fidelidad y diseño final con la misma composición. Arranca con la primera pantalla en wireframe
const flow = (id, label, wfAlt, alt, caption) => ({ type: 'compare', id, pos: 35, labels: ['Wireframe', 'Diseño final'], items: [{ label, before: l(`kronos-app-${id}-wf`, wfAlt), after: l(`kronos-app-${id}`, alt) }], caption });

const site = {
  name: 'Enoc Narváez',
  fullName: 'Enoc Narváez López',
  role: 'Diseñador UX/UI y diseñador gráfico',
  city: 'Managua, Nicaragua',
  email: 'enocnarvaez@gmail.com',
  behance: 'https://www.behance.net/israelnarvaez',
  linkedin: 'https://www.linkedin.com/in/enarvaezl',
  cv: '/cv/Enoc-Narvaez-CV.pdf',
  cvEn: '/cv/Enoc-Narvaez-CV-EN.pdf', // se usa en la versión en inglés cuando el archivo exista en public/cv
  // Presentación comercial de la portada y lo que hace hoy, al estilo de la referencia
  pitch: 'Diseñador SSr UX/UI | Diseñador gráfico que transforma procesos complejos en productos digitales claros y fáciles de usar, que conectan con las personas y mueven los resultados del negocio.',
  // Texto corto que las apps ponen debajo de la imagen al compartir el sitio
  shareText: 'Diseñador SSr UX/UI | Diseñador gráfico',
  now: [
    { text: 'Diseñador Semi Senior UX/UI', at: 'Grupo LAFISE' },
  ],
  // Cloudflare Web Analytics: el token es público, va visible en cada página
  analyticsToken: '4c850b0926734289b17713874fc85c66',
  // Google Search Console, método "Etiqueta HTML": solo el valor de content
  googleVerification: 'lXoQ3rB8Z2Ccd3YnFtfoDViRFa9cAJliq_bGPrBhwcQ',
  description: 'Portfolio de Enoc Narváez, diseñador UX/UI y diseñador gráfico en Managua, Nicaragua. Interfaces, sitios web, identidad de marca y diseño editorial.',
  bio: 'Diseño interfaces, marcas y piezas gráficas con más de 5 años de experiencia en proyectos institucionales, educativos y comerciales, en Nicaragua y a nivel internacional.',
  clients: ['Grupo LAFISE', 'IBW Nicaragua', 'TK Analytic', 'UNAN‑Managua', 'All Florida Marketing', 'Tecnocomp', 'INATEC', 'Best Brand Pacas', 'INCODEGSA', 'Children Believe'],
  // Tarjetas de cifras: tag es la categoría, label el resultado y source el proyecto
  impact: [
    { tag: 'Tráfico web', n: 60, pre: '+', suf: '%', label: 'de visitas frente al sitio anterior', source: 'Biblioteca Central UNAN‑Managua', slug: 'biblioteca-unan' },
    { tag: 'Tráfico móvil', n: 100, pre: '+', suf: '%', label: 'de visitas desde el móvil con la nueva estructura UX', source: 'Best Brand Pacas', slug: 'best-brand-pacas' },
    { tag: 'Conversión', n: 15, pre: '+', suf: '%', label: 'de conversiones digitales', source: 'Best Brand Pacas', slug: 'best-brand-pacas' },
    { tag: 'Participación', n: 35, pre: '+', suf: '%', label: 'de participación estudiantil en entornos virtuales', source: 'Cursos e-learning, UNAN‑Managua' },
    { tag: 'Entrega', n: 40, pre: '−', suf: '%', label: 'en tiempos de entrega editorial, como máximo', source: 'Revistas, boletines y catálogos', slug: 'editorial' },
    { tag: 'Ventas', n: 4, pre: '+', suf: '%', label: 'en ventas con publicidad y material gráfico', source: 'IBW Nicaragua', slug: 'ibw-nicaragua' },
  ],
  process: [
    { title: 'Investigar', body: 'Entiendo a las personas usuarias, analizo referentes del sector y defino los flujos de navegación antes de abrir el archivo de diseño.', tags: ['Investigación de usuarios', 'Análisis competitivo', 'User journey'] },
    { title: 'Estructurar', body: 'Organizo el contenido con wireframes de baja y alta fidelidad para validar la arquitectura de información desde temprano.', tags: ['Arquitectura', 'Wireframes', 'Flujos'] },
    { title: 'Prototipar', body: 'Construyo prototipos interactivos para probar la experiencia cuando cambiar algo todavía cuesta poco.', tags: ['Figma', 'Prototipos', 'Validación'] },
    { title: 'Diseñar', body: 'Llevo la interfaz a alta fidelidad con tokens y componentes reutilizables, cuidando jerarquía, tipografía y consistencia.', tags: ['UI', 'Design system', 'Accesibilidad'] },
    { title: 'Implementar', body: 'Trabajo junto a desarrollo, marketing y producto, y sigo iterando con feedback, pruebas y métricas.', tags: ['WordPress', 'HTML, CSS, JS', 'Google Analytics'] },
  ],
  experience: [
    { role: 'Diseñador Semi Senior UX/UI', org: 'Grupo LAFISE', when: 'Jul. 2026 – Actual', points: ['Diseño de interfaces móviles para aplicaciones y productos digitales del grupo.', 'Uso de herramientas de inteligencia artificial como apoyo en el proceso de diseño.', 'Aplicación de Behavior Design para entender qué motiva a las personas y facilitar la acción en cada flujo.', 'Definición de flujos, prototipos e interfaces de alta fidelidad para móvil.'] },
    { role: 'Diseñador Gráfico', org: 'IBW Nicaragua', when: 'Sep. 2025 – Jun. 2026', where: 'Remoto', points: ['Campañas publicitarias digitales: concepto, layout, adaptación multiformato y entrega para pauta.', 'Piezas para redes sociales, banners web, carruseles, material impreso de ventas y merchandising.', 'Contribución a un aumento del 4% en ventas derivado de la publicidad y los materiales gráficos producidos.'] },
    { role: 'Diseñador Semi Senior UX/UI', org: 'TK Analytic, España', when: 'Oct. 2025 – May. 2026', where: 'Remoto', points: ['Wireframes de baja y alta fidelidad para plataformas web, gestores internos y aplicaciones.', 'Prototipos interactivos para validar flujos y experiencia de usuario desde temprano.', 'Rediseño de interfaces en sistemas de gestión, sitios web y aplicaciones, junto a desarrollo, marketing y producto.'] },
    { role: 'Diseñador Gráfico y Web Senior', org: 'Empresa comercial, freelance', when: 'Ene. – Jun. 2025', where: 'Managua', points: ['Rediseño completo de la identidad visual para medios impresos y digitales.', 'Nuevo sitio web con e-commerce y los primeros 6 catálogos de productos de la empresa.', 'Materiales de campaña que aumentaron las conversiones en un 15%.'] },
    { role: 'Diseñador Gráfico y Web', org: 'Biblioteca Central “Salomón de la Selva”, UNAN‑Managua', when: 'Abr. – Dic. 2024', where: 'Managua', points: ['Sitio web institucional y portal que centraliza las 10 revistas académicas de la universidad.', 'Diseño y diagramación de boletines informativos.', 'Como webmaster, la nueva arquitectura incrementó el tráfico en un 60% frente al sitio anterior.'] },
    { role: 'Diseñador UI/UX y Web, freelance', org: 'All Florida Marketing, Miami', when: 'Jul. – Sep. 2023', where: 'Remoto', points: ['Sitios para construcción, servicios automotrices, turismo y venta de materiales metálicos.', 'Soluciones a medida en WordPress con APIs, CSS, JavaScript y PHP.', 'Diseño UX/UI adaptativo para móvil y escritorio.'] },
    { role: 'Diseñador UI/UX y Web, freelance', org: 'Tecnocomp, Servicios Computarizados S.A.', when: '2020 – 2023', where: 'Managua', points: ['Sitios corporativos y plataformas e-commerce para empresas nacionales e internacionales.', 'Investigación de usuarios y definición de flujos de navegación para móvil y escritorio.'] },
    { role: 'Consultor en Diseño Gráfico y e-Learning', org: 'Tecnocomp · INATEC · Children Believe / MEFCCA', when: '2020 – 2023', where: 'Managua', points: ['Manuales, guías y recursos interactivos para programas de formación virtual.', 'Contenidos SCORM con Articulate 360 integrados en plataformas LMS.'] },
    { role: 'Docente de Diseño Gráfico y Multimedia', org: 'UNAN‑Managua', when: 'Ene. 2016 – Ene. 2025', where: 'Managua', points: ['Asignaturas de Diseño Gráfico, Web, UX/UI, Proyectos Multimedia y Base de Datos.', 'Materiales e-learning con Articulate 360, Moodle y plataformas LMS.'] },
    { role: 'Docente de Diseño Integral de Comunicaciones', org: 'UNP', when: 'Sep. – Dic. 2024', where: 'Managua', points: ['Animación Digital y Diseño de Aplicaciones Móviles.', 'Prototipos con Figma y Adobe XD, Scrum, Kanban, Design Thinking y User Journey Mapping.'] },
  ],
  education: [
    { title: 'Maestría en Diseño Gráfico Digital', org: 'UNIR México y UNAN‑Managua', when: '2024 – 2025' },
    { title: 'Maestría en Administración de Tecnologías de la Información', org: 'UNAN‑Managua', when: '2017 – 2020' },
    { title: 'Licenciatura en Informática Educativa', org: 'UNAN‑Managua', when: '2011 – 2016' },
    { title: 'Técnico en Diseño Gráfico', org: 'INATEC', when: '2023' },
    { title: 'Diseñador de Experiencia de Usuario (UX)', org: 'Fundación Carlos Slim', when: '2021' },
    { title: 'Scrum Foundation (SPFC)', org: 'Certiprof', when: '2022' },
  ],
  tools: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'InDesign', 'WordPress', 'Elementor', 'HTML y CSS', 'JavaScript', 'Articulate 360', 'Moodle', 'Google Analytics', 'Meta Business Suite', 'Jira', 'Notion', 'ClickUp'],
};

const CATS = { ux: 'UX/UI', web: 'Web', marca: 'Branding', grafico: 'Gráfico' };

// fit: 'cover' llena la tarjeta; 'contain' deja flotar los mockups con fondo transparente sobre el color del proyecto
const projects = [
  {
    slug: 'trust-correduria', seo: 'UX/UI de un CRM', title: 'Trust Correduría de Seguros', cats: ['ux', 'web'], year: '2026', featured: 1, chip: 'CRM + design system',
    kind: 'CRM, design system y sitio web',
    tagline: 'De un sistema de modales a un CRM con dashboard operativo, portal del cliente y un design system en Figma y en código.',
    accent: '#207C46', on: '#FFFFFF', soft: '#E7F5EE',
    cover: l('trust-cover', 'Dashboard del CRM de Trust en una laptop y el portal del cliente en un celular, sobre fondo verde'), fit: 'cover',
    facts: [['Rol', ['Lead Designer', 'Design System']], ['Duración', ['4 meses', '2026']], ['Metodología', ['Scrum']], ['Herramientas', ['Figma', 'Storybook', 'HTML', 'CSS'], 'chips']],
    outro: {
      statement: 'Ordenar la operación de una correduría también es diseñar confianza.',
      text: 'Trust pasó de un sistema basado en modales a una plataforma con dashboard operativo, fichas como páginas, permisos por perfil y un portal para sus asegurados, todo sobre un design system que comparten el CRM y el sitio web.',
      stats: [
        { n: 27, suf: '', label: 'Hallazgos priorizados que guiaron el rediseño' },
        { n: 44, suf: '', label: 'Componentes reutilizables, en Figma y en código' },
        { n: 85, suf: ' págs.', label: 'De evidencias en la revisión final con el equipo de Trust' },
      ],
      lessons: [
        ['Auditar antes de rediseñar', 'Partir de 27 hallazgos documentados en el sistema real evitó rediseñar por gusto y le dio al equipo de Trust un lenguaje común para priorizar.'],
        ['La navegación pesa más que el estilo', 'El mayor salto no vino de los colores, sino de sacar las fichas de los modales y darle a cada registro su propia página.'],
        ['Un sistema se termina en código', 'Llevar los tokens de Figma a Style Dictionary y Storybook hizo que desarrollo usara los mismos valores y que la accesibilidad se corrigiera una sola vez, en los primitivos.'],
      ],
    },
    sections: [
      { id: 'reto', label: 'Reto', title: 'Un sistema que funcionaba, pero costaba usar', blocks: [
        { type: 'lede', text: 'Trust es una correduría de seguros en Nicaragua: une a sus clientes con varias aseguradoras y los acompaña en pólizas, cobros, trámites y siniestros. Su plataforma interna hacía todo eso sobre datos reales, pero casi todo el trabajo ocurría dentro de ventanas modales y el inicio no decía qué atender primero.' },
        { type: 'text', text: 'Al mismo tiempo, el sitio web debía explicar sus seguros con claridad y llevar a las personas a cotizar o a hablar con un asesor.' },
        { type: 'quote', text: '¿Cómo ordenar la operación diaria de una correduría para que el equipo sepa qué atender, encuentre la información y dé seguimiento sin pelear con el sistema?' },
        { type: 'grid', cols: 2, images: [
          l('trust-antes-inicio', 'Inicio del sistema anterior: un calendario mensual y dos gráficos, sin indicadores de trabajo'),
          l('trust-antes-clientes', 'Listado de clientes del sistema anterior, con los datos difuminados'),
        ], caption: 'El sistema anterior: un inicio con calendario y gráficos, y listados con la cédula visible en cada fila. Los datos de clientes están difuminados.' },
      ] },
      { id: 'auditoria', label: 'Auditoría', title: 'Auditoría: 82 pantallas, 27 hallazgos', blocks: [
        { type: 'text', text: 'Antes de diseñar, recorrí los nueve módulos de la plataforma en uso real y evalué 82 pantallas con las heurísticas de Nielsen y las pautas WCAG 2.1 AA. El resultado fue un informe de 27 hallazgos, priorizados por impacto y esfuerzo.' },
        { type: 'stats', items: [{ n: 82, suf: '', label: 'Pantallas evaluadas en uso real' }, { n: 27, suf: '', label: 'Hallazgos priorizados' }, { n: 9, suf: '', label: 'Módulos recorridos' }] },
        { type: 'cols', items: [
          { title: 'Los tres frentes urgentes', list: ['Abuso de modales: fichas de 7 y 8 pestañas montadas sobre la pantalla anterior, sin dirección propia', 'Sin dashboard: el inicio era un calendario vacío y dos gráficos', 'Datos personales expuestos: cédulas y RUC en texto plano en listados de miles de registros'] },
          { title: 'Otros hallazgos', list: ['Tablas de hasta 13 columnas y sin columna de acciones', 'Tres colores de botón sin una jerarquía definida', 'Un CAPTCHA distorsionado en cada inicio de sesión', 'Estados vacíos y mensajes poco claros'] },
        ] },
      ] },
      { id: 'decisiones', label: 'Decisiones', title: 'De los hallazgos a las decisiones', blocks: [
        { type: 'decisions', items: [
          ['Ver o editar un cliente, una póliza o un siniestro abría un modal de 7 u 8 pestañas sin dirección propia.', 'Convertí cada ficha en una página con dirección, pestañas y edición en línea: se puede abrir en otra pestaña, volver atrás y no perder el trabajo.'],
          ['El inicio no mostraba vencimientos, cobros ni trámites pendientes.', 'Diseñé un dashboard operativo con indicadores, próximos vencimientos, alertas críticas y acciones rápidas, para saber qué atender al entrar.'],
          ['Cédulas y RUC aparecían completos en listados de miles de registros.', 'Enmascaré los datos sensibles en los listados y definí perfiles con permisos por módulo: total, parcial, lectura o solo lo propio.'],
          ['Tablas saturadas, botones sin jerarquía y acciones repartidas en íconos por fila.', 'Tablas enfocadas, con indicadores, filtros y estados de color; una sola acción principal por pantalla y el resto en un menú de acciones.'],
          ['Los asegurados no tenían un acceso propio para consultar sus seguros.', 'Agregué un portal del cliente, de solo lectura, con sus pólizas, pagos, siniestros y documentos.'],
        ] },
        { type: 'grid', cols: 2, images: [
          l('trust-antes-poliza', 'Antes: la ficha de una póliza dentro de un modal con siete pestañas, con los datos difuminados'),
          l('trust-crm-ficha', 'Después: la ficha de un cliente como página, con pestañas, alertas y sus pólizas a la derecha'),
        ], caption: 'Antes y después: la ficha deja el modal y pasa a ser una página con pestañas y edición en línea.' },
      ] },
      { id: 'crm', label: 'CRM', title: 'La plataforma, módulo por módulo', blocks: [
        { type: 'text', text: 'El CRM cubre la cartera completa: dashboard, clientes de persona natural y jurídica, pólizas, cobranza, siniestros, trámites, usuarios con roles y el portal del cliente. Todos los módulos comparten la misma estructura: listado con indicadores, ficha como página y la acción principal en el encabezado.' },
        { type: 'image', image: l('trust-mockup-crm-ventanas', 'Listado de clientes y ficha de un cliente del CRM en dos ventanas superpuestas'), caption: 'Del listado a la ficha: cada cliente tiene su propia página, con dirección y pestañas.' },
        { type: 'text', text: 'Todas las pantallas se arman sobre la misma estructura: barra lateral, encabezado con búsqueda y la acción principal, indicadores arriba y el contenido en tarjetas. El skeleton deja a la vista esa estructura sin colores ni datos, y muestra cómo los componentes del design system la completan.' },
        { type: 'compare', id: 'skeleton', labels: ['Skeleton', 'Diseño final'], items: [
          { label: 'Dashboard', before: wf('trust-crm-dashboard', 1440, 900, 'Skeleton del dashboard: indicadores, gráfico, acciones rápidas y alertas en gris'), after: l('trust-crm-dashboard', 'Dashboard final con indicadores, prima emitida, acciones rápidas y alertas críticas') },
          { label: 'Clientes', before: wf('trust-crm-lista', 1440, 900, 'Skeleton del listado de clientes: pestañas, filtros y tabla en gris'), after: l('trust-crm-lista', 'Listado final de clientes con pestañas por tipo, filtros y estados') },
          { label: 'Ficha del cliente', before: wf('trust-crm-ficha', 1440, 900, 'Skeleton de la ficha del cliente: encabezado con acciones, pestañas y datos en gris'), after: l('trust-crm-ficha', 'Ficha final del cliente con acciones, pestañas, datos personales y contacto') },
        ], caption: `${WF_NOTE.replace('Wireframe en baja fidelidad', 'Skeleton')} Arrastra el control para comparar.` },
        { type: 'tabs', id: 'crm', tabs: [
          ['Nuevo cliente', l('trust-crm-formulario', 'Alta guiada de un cliente en cuatro pasos: identificación, contacto, perfil y revisión')],
          ['Pólizas', l('trust-crm-polizas', 'Listado de pólizas con indicadores, filtros por aseguradora y días para el vencimiento')],
          ['Siniestro', l('trust-crm-siniestro', 'Ficha de un siniestro de gastos médicos con sus datos y las acciones de seguimiento')],
          ['Portal del cliente', l('trust-crm-portal', 'Portal del cliente con sus pólizas, próximo pago y siniestros abiertos')],
        ] },
        { type: 'text', text: 'Las pantallas son del prototipo del CRM. Los nombres, documentos, números de póliza y totales se reemplazaron por datos de ejemplo.' },
      ] },
      { id: 'sistema', label: 'Design system', title: 'TrusDS: el mismo sistema en Figma y en código', blocks: [
        { type: 'text', text: 'Para que el CRM y el sitio hablaran el mismo idioma, construí TrusDS en Figma: variables en tres niveles (primitivos, semánticos para tema claro y oscuro, y espaciado, radios y tipografía) y componentes con auto layout enlazados a esos tokens.' },
        { type: 'image', image: l('trust-ds-lamina', 'Lámina de TrusDS: primitivos de color, semánticos, tipografía Inter, espaciado y radios junto a indicadores, botones, estados, campos, selección, pestañas, pasos, avisos y paginación'), caption: 'Tokens y componentes de TrusDS en una sola vista, renderizados con el CSS del paquete.' },
        { type: 'text', text: 'Después lo llevé a un repositorio para el equipo de desarrollo: los tokens se exportan de Figma y Style Dictionary genera CSS, SCSS y JavaScript. Cada componente tiene su documentación en Storybook y plantillas listas para el CRM en Django.' },
        { type: 'stats', items: [{ n: 112, suf: '', label: 'Variables exportadas de Figma' }, { n: 44, suf: '', label: 'Componentes en código, documentados en Storybook' }, { n: 0, suf: '', label: 'Errores de accesibilidad en 71 historias, en tema claro y oscuro' }] },
        { type: 'cols', items: [
          { title: 'Accesibilidad desde los primitivos', body: 'El verde de marca con texto blanco tenía un contraste de 3,05:1. En lugar de corregir componente por componente, ajusté cinco colores primitivos y todo el sistema pasó a cumplir AA en los dos temas.' },
          { title: 'Tema claro y oscuro', body: 'Los colores semánticos apuntan a primitivos distintos según el tema, así que cambiar de modo no obliga a rediseñar los componentes.' },
        ] },
        { type: 'grid', cols: 2, images: [
          l('trust-ds-boton', 'Documentación del componente Botón en Storybook, con controles y variantes'),
          l('trust-ds-colores', 'Tokens de color de fondo en tema oscuro, documentados en Storybook'),
        ], caption: 'Storybook: cada componente con controles, variantes y código, y los tokens de color en tema oscuro.' },
      ] },
      { id: 'sitio', label: 'Sitio web', title: 'Un sitio que explica y lleva a cotizar', blocks: [
        { type: 'text', text: 'El sitio presenta 27 seguros para personas y empresas, con un cambio de segmento en la cabecera, una plantilla de detalle por seguro y un cotizador de tres pasos que pregunta solo lo necesario según el seguro elegido.' },
        { type: 'steps', items: [['Auditoría', 'Revisión del sitio anterior y de referentes del sector.'], ['Arquitectura', 'Siete páginas y un catálogo ordenado por personas y empresas.'], ['Wireframes', 'Estructura de escritorio y móvil, del inicio al cotizador.'], ['Alta fidelidad', 'Diseño con la marca de Trust y validación con su equipo.']] },
        { type: 'browsers', items: [
          { label: 'Wireframe', url: 'Wireframe', image: wf('trust-inicio', 1440, 3892, 'Wireframe de la portada del sitio de Trust') },
          { label: 'Diseño final', url: 'Propuesta · Inicio', image: l('trust-web-inicio-full', 'Portada del sitio de Trust: héroe con una familia al atardecer, beneficios, seguros y testimonios') },
        ], caption: 'Wireframe original y diseño final de la portada. Desliza dentro de cada ventana para recorrerlas.' },
        { type: 'image', image: l('trust-mockup-web', 'Portada del sitio de Trust en una laptop y en un celular'), caption: 'La misma portada en escritorio y en el celular.' },
        { type: 'tabs', id: 'web', tabs: [
          ['Inicio', l('trust-web-inicio', 'Portada del sitio con el mensaje principal y los botones para cotizar o hablar con un asesor')],
          ['Líneas de negocio', l('trust-web-lineas', 'Catálogo de líneas de negocio para personas, empresas y programas masivos')],
          ['Detalle de seguro', l('trust-web-seguro', 'Página de detalle del seguro de vida con coberturas y solicitud de asesoría')],
          ['Cotizador', l('trust-web-cotizar', 'Primer paso del cotizador: elegir qué asegurar, con el resumen de la solicitud al lado')],
          ['Plataforma', l('trust-web-plataforma', 'Página que presenta el portal de asegurados')],
          ['Contacto', l('trust-web-contacto', 'Página de contacto con canales por área y aviso para siniestros')],
        ] },
        { type: 'image', image: l('trust-mockup-movil', 'Catálogo de seguros, cotizador y detalle del seguro de vida del sitio de Trust en tres celulares'), caption: 'En el celular: el catálogo por segmento, el cotizador paso a paso y el detalle de cada seguro.' },
      ] },
      { id: 'validacion', label: 'Validación', title: 'Validación con el equipo de Trust', blocks: [
        { type: 'text', text: 'Trabajé con Scrum como líder de diseño: cada módulo se diseñó, se revisó con el equipo de Trust y se ajustó por sprints antes de pasar al siguiente.' },
        { type: 'text', text: 'Al cierre, el equipo de Sistemas y los revisores de Trust probaron el CRM y enviaron sus observaciones finales. Las implementé y las documenté en un informe de evidencias de 85 páginas, con el antes y el después de cada cambio.' },
        { type: 'text', text: 'El design system quedó en el repositorio de la empresa, con sus pruebas de accesibilidad automáticas, listo para que desarrollo lo integre en el CRM.' },
      ] },
    ],
  },
  {
    slug: 'hootver', seo: 'UX/UI de plataforma de eventos', title: 'Hootver', cats: ['ux'], year: '2025', featured: 2, chip: 'Lead UI/UX',
    kind: 'Plataforma de gestión de eventos',
    tagline: 'Un solo panel para crear eventos, vender entradas y entender el negocio.',
    accent: '#6427C4', on: '#FFFFFF', soft: '#EFE8FB',
    cover: b('fs_webp/439c7a249338503.6a056b5d9f228.png', 1400, 913, 'Pantalla de bienvenida de Hootver con su mascota, un búho morado'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/249338503/Hootver-UXUI',
    facts: [['Rol', ['Lead UI/UX Designer']], ['Duración', ['2 meses', '2025']], ['Equipo', ['1 diseñador']], ['Herramientas', ['Figma', 'Adobe CC'], 'chips']],
    outro: {
      statement: 'Una plataforma robusta no tiene por qué sentirse compleja.',
      text: 'El diseño dejó la base de una plataforma escalable que integra los procesos operativos en un solo sistema, con más control de asistentes, entradas y pedidos, y mejor trazabilidad en promociones y balance financiero.',
      stats: [
        { n: 24, pre: '−', suf: '%', label: 'Tiempo operativo manual, impacto estimado en el diseño' },
        { n: 2, suf: ' meses', label: 'Del problema al sistema de diseño y las pantallas' },
      ],
      lessons: [
        ['Simplificar también es diseñar', 'La solución no estuvo en sumar pantallas, sino en simplificar procesos críticos con una arquitectura clara, jerarquía visual y componentes consistentes.'],
        ['Primero el negocio, después la interfaz', 'Un dashboard exige entender qué decisiones toma cada administrador antes de decidir qué datos mostrar.'],
        ['Menos fricción, no más funciones', 'Trabajar sobre flujos reales mostró que la mejora más importante era reducir la fricción operativa y facilitar las decisiones.'],
      ],
    },
    sections: [
      { id: 'problema', label: 'Problema', title: 'Eventos gestionados con procesos manuales y herramientas dispersas', blocks: [
        { type: 'lede', text: 'Controlar asistentes, entradas vendidas, pedidos y facturación dependía de procesos manuales. Sin un dashboard centralizado había poca visibilidad operativa, errores repetidos y una experiencia ineficiente para los administradores.' },
        { type: 'text', text: 'Tampoco existía una plataforma que integrara en un solo sistema la creación de eventos, las promociones, los descuentos, el balance financiero y el control general del negocio.' },
        { type: 'quote', text: '¿Cómo diseñar una plataforma que reduzca la fricción operativa y permita una gestión integral de eventos desde una sola experiencia digital?' },
      ] },
      { id: 'investigacion', label: 'Investigación', title: 'Auditoría e investigación', blocks: [
        { type: 'cols', items: [
          { title: 'Investigación de usuarios', body: 'Analicé las necesidades operativas de plataformas de ticketing y gestión de eventos. Estos fueron los puntos principales:', list: ['Falta de centralización', 'Procesos repetitivos manuales', 'Baja trazabilidad de pedidos', 'Dificultad para gestionar promociones', 'Ausencia de visibilidad financiera clara'] },
          { title: 'Análisis competitivo', body: 'Tomé como referencia Ticketmaster, Eventbrite y sistemas internos de ticketing del sector. Encontré oportunidades para mejorar:', list: ['Jerarquía visual', 'Simplicidad de navegación', 'Claridad en dashboards', 'Optimización de formularios', 'Experiencia administrativa completa'] },
        ] },
      ] },
      { id: 'decisiones', label: 'Decisiones', title: 'Decisiones estratégicas', blocks: [
        { type: 'decisions', items: [
          ['Los procesos clave estaban repartidos en varias herramientas separadas.', 'Prioricé un dashboard administrativo modular que reúne esos procesos en una sola plataforma y reduce los tiempos operativos.'],
          ['Facturación, pedidos y gestión de eventos son tareas complejas que ocurren en escritorio, aunque el usuario final consulte desde el móvil.', 'Diseñé primero una experiencia web robusta y después la adaptación móvil para revisar, validar y dar seguimiento.'],
        ] },
        { type: 'grid', cols: 2, images: [
          b('fs_webp/b1d1bf249338503.6a056b5da0a1e.png', 1400, 1511, 'Wireframe del panel de control de Hootver'),
          b('fs_webp/fbb5d4249338503.6a056b5da10a5.png', 1400, 1511, 'Wireframes de listado de eventos y mapa de asientos'),
        ], caption: 'Wireframes de baja fidelidad: primero la estructura, después la interfaz.' },
        { type: 'compare', id: 'wireframe', labels: ['Wireframe', 'Diseño final'], items: [
          { label: 'Panel de control', before: l('hootver-wf-panel', 'Wireframe del panel de control de Hootver'), after: l('hootver-panel', 'Panel de control de Hootver con indicadores, gráfico de eventos y ventas') },
          { label: 'Resumen del evento', before: l('hootver-wf-resumen', 'Wireframe del resumen de un evento'), after: l('hootver-resumen', 'Resumen de un evento con recaudación, mapa de calor y mapa de asistentes') },
        ], caption: 'Arrastra el control para pasar del wireframe a la interfaz final.' },
      ] },
      { id: 'sistema', label: 'Design system', title: 'Un sistema basado en tokens', blocks: [
        { type: 'text', text: 'Establecí tokens reutilizables para colores, espaciados, tipografía y componentes, para garantizar consistencia y eficiencia en toda la plataforma.' },
        { type: 'palette', hint: 'Toca un color para copiar su valor', colors: [['Light Purple', '#DBC4FF'], ['Purple Hoot', '#9046FC'], ['Dark Purple', '#6427C4'], ['Ultra Dark Purple', '#290D55'], ['Yellow Hoot', '#EDCB3E'], ['Light Yellow', '#FFE167'], ['Pure White', '#FFFFFF'], ['Black', '#110820']] },
        { type: 'cols', items: [
          { title: 'Color con función', list: ['Purple Hoot: acciones y elementos interactivos', 'Light Purple: fondos suaves y respiración visual', 'Ultra Dark Purple: contraste alto y jerarquías importantes', 'Yellow Hoot: métricas, alertas y datos relevantes'] },
          { title: 'Tipografía', body: 'Cocon Pro para titulares con carácter e Inter V para la lectura de datos, con tamaños de 48, 30, 16 y 14 px.' },
        ] },
        { type: 'spacing', title: 'Escala de espaciado', note: 'Grid de 12 columnas con márgenes laterales de 96 px.', values: [4, 8, 16, 24, 32, 48, 64] },
        { type: 'image', image: b('fs_webp/991098249338503.6a05f6cbca259.png', 1400, 1692, 'Biblioteca de componentes de Hootver sobre fondo morado oscuro'), caption: 'Componentes reutilizables: botones, navegación, tablas y tarjetas.' },
      ] },
      { id: 'pantallas', label: 'Pantallas', title: 'La plataforma, módulo por módulo', blocks: [
        { type: 'tabs', tabs: [
          ['Bienvenida', b('fs_webp/ed5788249338503.6a056b5da869e.png', 1400, 1103, 'Pantalla de bienvenida de Hootver')],
          ['Panel de control', b('fs_webp/46c6f4249338503.6a056b5da3d8b.png', 1400, 1103, 'Panel de control con ventas y gráficos')],
          ['Resumen del evento', b('fs_webp/f1c4ff249338503.6a056b5d9f83b.png', 1400, 1103, 'Resumen de un evento con métricas y mapa')],
          ['Información', b('fs_webp/dcb647249338503.6a056b5d9ff37.png', 1400, 1103, 'Formulario de información del evento')],
          ['Imágenes', b('fs_webp/52eed6249338503.6a056b5da8c80.png', 1400, 1103, 'Carga de imágenes del evento')],
          ['Asistentes', b('fs_webp/080661249338503.6a056b5da5581.png', 1400, 1103, 'Listado de asistentes')],
          ['Editar entrada', b('fs_webp/2c8474249338503.6a056b5da600b.png', 1400, 1103, 'Modal para editar una entrada, con aviso en amarillo')],
          ['Entradas', b('fs_webp/2efa61249338503.6a056b5da7433.png', 1400, 1103, 'Listado de entradas de un evento')],
          ['Crear entradas', b('fs_webp/059da8249338503.6a056b5da37f5.png', 1400, 1103, 'Asistente por pasos para crear entradas')],
        ] },
      ] },
    ],
  },
  {
    slug: 'kronoswork', seo: 'UX/UI de plataforma de RR. HH.', title: 'KronosWork', cats: ['ux', 'web'], year: '2025', featured: 5, chip: 'Lead UI',
    kind: 'Plataforma de Recursos Humanos',
    tagline: 'Fichar, pedir un permiso o revisar la nómina desde una misma plataforma, con un sitio que la explica y una app para usarla cada día.',
    accent: '#1A3584', on: '#FFFFFF', soft: '#E3EAFF',
    cover: l('kronos-cover', 'Portada del sitio de KronosWork en una laptop y pantalla de inicio de la app en un celular'), fit: 'cover',
    facts: [['Rol', ['Lead UI Designer']], ['Año', ['2025']], ['Sector', ['Recursos Humanos', 'España']], ['Herramientas', ['Figma'], 'chips']],
    outro: {
      statement: 'Lo que se hace todos los días tiene que sentirse fácil.',
      text: 'KronosWork quedó con una sola identidad para el sitio, el panel y la app: el sitio explica qué resuelve cada módulo y la app deja a mano lo que una persona necesita durante su jornada.',
      stats: [
        { n: 12, suf: '', label: 'Páginas diseñadas para el sitio' },
        { n: 31, suf: '', label: 'Pantallas y estados de la app móvil' },
        { n: 5, suf: '', label: 'Flujos: fichajes, ausencias, nóminas, incidencias y notificaciones' },
      ],
      lessons: [
        ['Un estado, un color', 'Usar siempre el mismo color para el mismo estado permite entender la pantalla antes de leerla.'],
        ['Los estados vacíos también guían', 'Una pantalla sin datos puede explicar cuál es el primer paso, como empezar a fichar.'],
        ['Diseñar con desarrollo', 'Revisar juntos las microinteracciones ayudó a definir estados y avisos posibles de construir.'],
      ],
    },
    sections: [
      { id: 'contexto', label: 'Contexto', title: 'Toda la jornada laboral en un solo lugar', blocks: [
        { type: 'lede', text: 'KronosWork es una plataforma web de Recursos Humanos. Combina un sitio corporativo con un sistema por suscripción de módulos: control horario, ausencias, turnos, nóminas y documentación. La misma identidad tenía que servir para presentar el producto y para usarlo todos los días.' },
        { type: 'quote', text: '¿Cómo lograr que fichar, pedir un permiso y revisar la nómina se sientan igual de simples?' },
        { type: 'cols', items: [
          { title: 'Mi parte: diseño UI', list: ['Wireframes de baja y alta fidelidad', 'Interfaz visual del sitio y de la plataforma', 'Prototipos interactivos y microinteracciones', 'Diseño y rediseño de los módulos clave'] },
          { title: 'En equipo', list: ['Feedback del equipo de producto en cada iteración', 'Reuniones constantes con desarrollo', 'Validación de decisiones y ajustes antes de implementar'] },
        ] },
      ] },
      { id: 'sitio', label: 'Sitio web', title: 'Primero el beneficio, después los módulos', blocks: [
        { type: 'text', text: 'La portada abre con una promesa corta y el producto a la vista. Después baja por las funciones, la demostración, los tres pasos para empezar y la integración con otras herramientas.' },
        { type: 'compare', id: 'portada', labels: ['Wireframe', 'Diseño final'], items: [
          { label: 'Portada', before: { src: '/img/wireframes/kronos-home.svg', w: 1920, h: 9646, alt: 'Wireframe de la portada de KronosWork' }, after: l('kronos-home', 'Portada completa de KronosWork: mensaje principal, funciones, demostración, tres pasos, integraciones y accesos por área') },
        ], caption: `${WF_NOTE} Arrastra el control para comparar y desliza para recorrer la página. Las cifras son contenido de KronosWork.` },
        { type: 'grid', cols: 2, images: [
          l('kronos-detalle-pasos', 'Sección con tres pasos para empezar: cargar el equipo, activar módulos y automatizar procesos'),
          l('kronos-detalle-integraciones', 'Diagrama de la integración de KronosWork con otras herramientas de trabajo'),
        ], caption: 'Dos secciones de la portada: cómo empezar y cómo se conecta con otras herramientas.' },
        { type: 'text', text: 'Las páginas interiores profundizan en un tema cada una y terminan siempre en la misma acción: pedir una demo.' },
        { type: 'browsers', items: [
          { label: 'Por qué KronosWork', url: 'KronosWork · Por qué KronosWork', image: l('kronos-por-que', 'Página Por qué KronosWork con las razones para elegir la plataforma') },
          { label: 'Sector oficinas', url: 'KronosWork · Sector oficinas', image: l('kronos-oficinas', 'Página del sector oficinas con las funciones clave para ese tipo de empresa') },
        ], caption: 'Desliza dentro de cada ventana para recorrerlas. Las cifras son contenido de KronosWork.' },
      ] },
      { id: 'app', label: 'App móvil', title: 'Fichar en un toque', blocks: [
        { type: 'text', text: 'Los wireframes dejan ver la estructura sin color: qué va primero, qué se puede tocar y qué responde la app. En el diseño final, el color marca el estado de cada cosa.' },
        { type: 'text', text: 'El botón de la jornada es lo primero que se ve. Al tocarlo pasa de azul a coral y muestra el tiempo trabajado; desde ahí se puede pausar o terminar la sesión, con un aviso claro de lo que se notifica.' },
        flow('fichar', 'Fichar', 'Wireframes de media fidelidad de fichar: comenzar la jornada, jornada activa y pausa', 'Tres pantallas de la app: botón para comenzar la jornada, jornada activa con cronómetro y aviso para pausar o terminar', 'Antes de empezar, jornada activa y pausa. Wireframes de media fidelidad, trazados a partir del diseño final; arrastra el control para comparar.'),
        { type: 'text', text: 'Pedir una ausencia toma tres pasos: elegir el tipo, completar la fecha y el motivo, y recibir la confirmación. El flujo de incidencias repite la misma lógica.' },
        flow('ausencia', 'Solicitar una ausencia', 'Wireframes de media fidelidad para solicitar una ausencia', 'Flujo para solicitar una ausencia: elegir el tipo, indicar fecha y motivo, y confirmación de envío', 'Solicitar una ausencia, de la elección a la confirmación.'),
        { type: 'text', text: 'La nómina, las incidencias y las notificaciones comparten las mismas tarjetas, para que el estado de cada solicitud se reconozca de un vistazo.' },
        flow('consulta', 'Nómina, incidencias y notificaciones', 'Wireframes de media fidelidad de nómina, incidencias y notificaciones', 'Detalle de una nómina, lista de incidencias y notificaciones de la app', 'Detalle de nómina, incidencias y notificaciones, con datos de ejemplo.'),
      ] },
      { id: 'interfaz', label: 'Interfaz', title: 'El color dice qué está pasando', blocks: [
        { type: 'cols', items: [
          { title: 'Estados que se reconocen', body: 'El turquesa inicia y confirma, el coral acompaña lo que está en curso o por enviar, y el rojo queda solo para lo rechazado.' },
          { title: 'Una microinteracción con sentido', body: 'El aro del cronómetro está pensado para girar mientras la jornada está activa, así se nota que el tiempo corre.' },
        ] },
        { type: 'palette', hint: 'Toca un color para copiar su valor', colors: [['Primary Blue', '#1A3584'], ['Accent', '#0ABCC9'], ['Coral', '#FF8955'], ['Off Blue', '#93AEFF']] },
      ] },
      { id: 'plataforma', label: 'Plataforma', title: 'La misma jornada, en pantalla grande', blocks: [
        { type: 'text', text: 'El panel de escritorio conserva el botón de la jornada y suma lo que conviene ver en conjunto: el equipo en tiempo real, las próximas ausencias y los accesos a cada módulo.' },
        { type: 'tabs', id: 'plataforma', tabs: [
          ['Panel del empleado', l('kronos-panel', 'Panel de escritorio con botón para comenzar la jornada, empleados en tiempo real, ausencias futuras y accesos rápidos')],
          ['Exploración en oscuro', l('kronos-panel-oscuro', 'Exploración previa del panel con navegación oscura, tabla de ausencias y línea de tiempo de la jornada')],
        ] },
      ] },
    ],
  },
  {
    slug: 'exum', seo: 'diseño web y UI para restaurantes', title: 'EXUM', cats: ['web', 'ux'], year: '2025', featured: 6, chip: 'Lead UI',
    kind: 'Sitio web y plataforma para restaurantes',
    tagline: 'Un sitio que explica una plataforma completa para restaurantes: portada, dos landings y una página por módulo.',
    accent: '#0F6D74', on: '#FFFFFF', soft: '#EAF5F6',
    cover: l('exum-cover', 'Portada del sitio de EXUM en una laptop, con el mensaje “Tu restaurante, en piloto automático”'), fit: 'cover',
    facts: [['Rol', ['Lead UI Designer']], ['Año', ['2025']], ['Sector', ['Restaurantes', 'España']], ['Herramientas', ['Figma'], 'chips']],
    outro: {
      statement: 'Un producto con muchas funciones se entiende mejor una pantalla a la vez.',
      text: 'EXUM quedó con un sitio que va de lo general a lo específico: una portada con el beneficio principal, landings para profundizar y una página propia para cada módulo, con la misma identidad que la plataforma.',
      stats: [
        { n: 7, suf: '', label: 'Páginas del sitio diseñadas en alta fidelidad' },
        { n: 4, suf: '', label: 'Módulos explicados con una misma plantilla' },
        { n: 7, suf: '', label: 'Estilos de carta digital para que cada restaurante elija el suyo' },
      ],
      lessons: [
        ['Mostrar antes que describir', 'Un fragmento de la interfaz junto a cada beneficio explica más rápido que un párrafo largo.'],
        ['Una plantilla también guía', 'Repetir la misma estructura en los cuatro módulos permite compararlos sin volver a aprender cada página.'],
        ['El feedback afina la interfaz', 'Iterar con producto y desarrollo ayudó a que lo diseñado fuera claro para el usuario y posible de construir.'],
      ],
    },
    sections: [
      { id: 'contexto', label: 'Contexto', title: 'Muchas funciones y poco tiempo para explicarlas', blocks: [
        { type: 'lede', text: 'EXUM es una plataforma web para restaurantes. Reúne en un solo entorno las cartas digitales, los productos y sus precios, las compras a proveedores y la información del negocio. El sitio tenía que explicar todo eso con claridad y llevar a cada visitante a pedir una demo.' },
        { type: 'quote', text: '¿Cómo mostrar todo lo que hace la plataforma sin que el sitio se sienta tan complejo como el trabajo que resuelve?' },
        { type: 'cols', items: [
          { title: 'Mi parte: diseño UI', list: ['Wireframes de baja y alta fidelidad', 'Interfaz visual de las páginas del sitio', 'Prototipos interactivos y microinteracciones', 'Pantallas de la plataforma de gestión'] },
          { title: 'En equipo', list: ['Trabajo conjunto con dirección, producto y desarrollo', 'Sesiones de feedback e iteraciones continuas', 'Validaciones de diseño antes de pasar a desarrollo'] },
        ] },
      ] },
      { id: 'sitio', label: 'Sitio web', title: 'De lo general a lo específico', blocks: [
        { type: 'text', text: 'La portada abre con el beneficio principal y baja por funciones, problemas frecuentes, testimonios e integraciones, siempre con una llamada a la acción cerca.' },
        { type: 'compare', id: 'portada', labels: ['Wireframe', 'Diseño final'], items: [
          { label: 'Portada', before: wf('exum-home', 1920, 15479, 'Wireframe de la portada de EXUM'), after: l('exum-home', 'Portada completa de EXUM: mensaje principal, funciones, problemas frecuentes, testimonios, integraciones y oferta') },
        ], caption: `${WF_NOTE} Arrastra el control para comparar y desliza para recorrer la página.` },
        { type: 'text', text: 'Dos landings profundizan en un tema cada una: qué hace la inteligencia artificial por el restaurante, y qué incluye cada módulo, con sus planes.' },
        { type: 'image', image: l('exum-mockup-landings', 'Landings de inteligencia artificial y de funcionalidades de EXUM en dos ventanas superpuestas'), caption: 'Landing de IA y landing de Funcionalidades.' },
        { type: 'browsers', items: [
          { label: 'Landing IA', url: 'EXUM · IA', image: l('exum-ia', 'Landing de IA completa: mensaje principal, control de stock, cómo funciona y ventajas') },
          { label: 'Landing Funcionalidades', url: 'EXUM · Funcionalidades', image: l('exum-funcionalidades', 'Landing de Funcionalidades completa: los cuatro módulos, razones para elegir EXUM y planes') },
        ], caption: 'Desliza dentro de cada ventana para recorrerlas. Las cifras y los testimonios son contenido de EXUM.' },
      ] },
      { id: 'modulos', label: 'Módulos', title: 'Cuatro módulos, una misma plantilla', blocks: [
        { type: 'text', text: 'Oficina, Cocina, Sala y Marketing tienen su propia página. Las cuatro siguen el mismo orden: qué ventajas aporta, qué incluye, una llamada a la acción y el acceso a los demás módulos.' },
        { type: 'browsers', items: [
          { label: 'Oficina', url: 'EXUM · Módulo de Oficina', image: l('exum-oficina', 'Página del módulo de Oficina de EXUM') },
          { label: 'Cocina', url: 'EXUM · Módulo de Cocina', image: l('exum-cocina', 'Página del módulo de Cocina de EXUM') },
          { label: 'Sala', url: 'EXUM · Módulo de Sala', image: l('exum-sala', 'Página del módulo de Sala de EXUM') },
          { label: 'Marketing', url: 'EXUM · Módulo de Marketing', image: l('exum-marketing', 'Página del módulo de Marketing de EXUM') },
        ] },
      ] },
      { id: 'interfaz', label: 'Interfaz', title: 'Cada beneficio se ve, no solo se lee', blocks: [
        { type: 'cols', items: [
          { title: 'Tarjetas con la interfaz', body: 'Cada función se presenta con un titular corto y un fragmento de la pantalla que la resuelve.' },
          { title: 'El color marca el momento', body: 'El naranja sobre fondo oscuro aparece solo cuando se habla del problema; el verde de EXUM señala la solución y la acción.' },
        ] },
        { type: 'grid', cols: 2, images: [
          l('exum-detalle-tarjetas', 'Tarjetas de la portada con fragmentos de la app: fidelización, reseñas y pedidos'),
          l('exum-detalle-alertas', 'Sección oscura con tres problemas frecuentes de un restaurante en tarjetas con borde naranja'),
        ], caption: 'Dos momentos de la portada: las funciones y los problemas que resuelven.' },
        { type: 'text', text: 'Para explicar la reposición con IA usé un diagrama: el sistema detecta que falta un producto, avisa y prepara el pedido al proveedor.' },
        { type: 'image', image: l('exum-detalle-ia', 'Diagrama del control de stock con IA: detección automática, notificación al usuario y pedido al proveedor favorito'), caption: 'El flujo de reposición, de la alerta de stock al pedido.' },
        { type: 'palette', hint: 'Toca un color para copiar su valor', colors: [['Green EXUM', '#55E2CB'], ['Dark Green', '#168088'], ['Verde profundo', '#072720'], ['Fondo claro', '#EAF5F6']] },
      ] },
      { id: 'plataforma', label: 'Plataforma', title: 'Del sitio al producto', blocks: [
        { type: 'text', text: 'También diseñé pantallas de la plataforma de gestión que presenta el sitio. Comparten una misma estructura: navegación lateral oscura, contenido sobre una superficie clara y el verde de EXUM para la acción principal.' },
        { type: 'tabs', id: 'plataforma', tabs: [
          ['Carta digital', l('exum-app-carta', 'Gestión de la carta: elección del estilo visual con vista previa y acceso al código QR')],
          ['Fidelización', l('exum-app-fidelizacion', 'Panel de fidelización con usuarios, puntos, premios y clientes')],
          ['Mercado', l('exum-app-mercado', 'Mercado de proveedores con filtros por categoría, precio y disponibilidad')],
          ['Integraciones', l('exum-app-integraciones', 'Integraciones disponibles con otras herramientas y su estado')],
        ] },
        { type: 'text', text: 'Es una muestra de los módulos. Los datos son de ejemplo y las marcas de otros restaurantes están difuminadas.' },
      ] },
    ],
  },
  {
    slug: 'best-brand-pacas', seo: 'e-commerce y rebranding', title: 'Best Brand Pacas', cats: ['ux', 'web'], year: '2025', chip: '+15 % conversiones',
    kind: 'E-commerce y rebranding',
    tagline: 'Una tienda en línea clara para explorar productos y comprar sin fricción.',
    accent: '#1A3CB8', on: '#FFFFFF', soft: '#E6EBFA',
    cover: b('max_3840_webp/5f034b233352713.68adefcfc6a33.png', 2160, 1560, 'Sitio de Best Brand Pacas en un monitor sobre fondo oscuro'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/233352713/Web-Design-UXUI',
    facts: [['Rol', ['Diseño UX/UI', 'Implementación']], ['Duración', ['Menos de 2 meses', '2025']], ['Ubicación', ['Nicaragua']], ['Herramientas', ['Figma'], 'chips']],
    outro: {
      statement: 'La confianza también se diseña: estructura clara, compra simple y una marca coherente.',
      stats: [
        { n: 15, pre: '+', suf: '%', label: 'Conversiones digitales' },
        { n: 100, pre: '+', suf: '%', label: 'Tráfico móvil' },
        { n: 6, suf: '', label: 'Primeros catálogos de la empresa' },
      ],
      lessons: [
        ['La claridad vende', 'Una cuadrícula estricta y titulares directos reducen la carga cognitiva y aceleran la decisión de compra.'],
        ['El móvil no es una versión menor', 'Mejorar la estructura UX y la navegación responsiva duplicó el tráfico desde el teléfono.'],
        ['Validar antes de pintar', 'Acordar la arquitectura con wireframes permitió iterar rápido y completar el proyecto en menos de dos meses.'],
      ],
    },
    sections: [
      { id: 'contexto', label: 'Contexto', title: 'Una marca que necesitaba vender en línea', blocks: [
        { type: 'lede', text: 'Best Brand Pacas necesitaba un sitio que impulsara sus ventas en línea y posicionara la marca en el mercado digital. El reto fue diseñar un e-commerce claro y funcional, que facilitara la exploración y la compra transmitiendo confianza en cada interacción.' },
        { type: 'text', text: 'La solución se centró en un diseño moderno y accesible, con categorías organizadas, navegación intuitiva y un flujo de compra simplificado, además de secciones para comunicar la identidad de la empresa y dar visibilidad a los distribuidores.' },
        { type: 'stats', items: [{ n: 15, pre: '+', suf: '%', label: 'Conversiones digitales' }, { n: 100, pre: '+', suf: '%', label: 'Tráfico móvil' }] },
      ] },
      { id: 'proceso', label: 'Proceso', title: 'Proceso de diseño', blocks: [
        { type: 'steps', items: [['Research', 'Mejores prácticas de e-commerce y referentes.'], ['Ideating', 'Estructura de categorías y recorrido de compra.'], ['Copywriting', 'Titulares claros y llamadas a la acción.'], ['Design', 'Cuadrícula estricta, módulos y alto contraste.'], ['Development', 'Implementación e iteraciones rápidas.']] },
      ] },
      { id: 'decisiones', label: 'Decisiones', title: 'Problemas que resolvimos', blocks: [
        { type: 'decisions', items: [
          ['Una tienda con muchas categorías puede saturar a quien la visita.', 'Prioricé los productos en la portada, seguidos por categorías destacadas, en una cuadrícula de columnas estricta.'],
          ['Comprar en línea exige confianza en la tienda.', 'Agregué secciones de confianza (testimonios, misión y valores) y espacio para dar visibilidad a los distribuidores.'],
          ['Un proceso de compra largo aumenta el abandono.', 'Diseñé un flujo con pasos básicos y un carrito accesible en todo momento.'],
          ['La experiencia en el teléfono debía estar a la altura de la de escritorio.', 'Mejoré la estructura UX y la navegación responsiva; el tráfico móvil se duplicó (+100 %).'],
        ] },
      ] },
      { id: 'wireframes', label: 'Wireframes', title: 'Validar la arquitectura antes del diseño visual', blocks: [
        { type: 'text', text: 'Los wireframes organizaron la información con una jerarquía clara. Prioricé los productos en la página principal, seguidos por categorías destacadas, secciones de confianza como testimonios, misión y valores, y un carrito accesible en todo momento.' },
        { type: 'image', image: b('1400_webp/784186233352713.68adefcfc60bb.png', 1400, 1491, 'Wireframes de la página principal de Best Brand Pacas') },
      ] },
      { id: 'interfaz', label: 'Interfaz', title: 'Un ritmo visual simple que acelera la decisión', blocks: [
        { type: 'text', text: 'Cada pantalla mantiene titulares grandes y un CTA destacado. La cuadrícula estricta, los módulos con esquinas redondeadas y la tipografía de alto contraste forman una UI ágil. La repetición de patrones reduce la carga cognitiva y genera confianza.' },
        { type: 'browser', image: b('1400_webp/30416b233352713.68adefcfc4b0f.png', 1400, 4213, 'Página completa del sitio de Best Brand Pacas'), url: 'bestbrandpacas', caption: 'Desliza dentro de la ventana para recorrer la página completa.' },
        { type: 'image', image: b('1400_webp/df816d233352713.68adefcfc5c1a.png', 1400, 733, 'Composición de páginas del sitio') },
        { type: 'image', image: b('1400_webp/2d1491233352713.68adefcfc5768.png', 1400, 820, 'Tipografía Montserrat y paleta de color') , caption: 'Tipografía Montserrat y paleta de azules de la marca.' },
      ] },
      { id: 'marca', label: 'Más allá del sitio', title: 'Rebranding y catálogos', blocks: [
        { type: 'text', text: 'El sitio fue parte de un trabajo mayor: rediseñé la identidad visual para medios impresos y digitales y elaboré los primeros 6 catálogos de productos de la empresa, que obtuvieron el 2% de las ventas.' },
        { type: 'image', image: l('web-best', 'Sitio de Best Brand Pacas en una pantalla inclinada'), bg: true },
      ] },
    ],
  },
  {
    slug: 'incodegsa', seo: 'diseño web inmobiliario', title: 'INCODEGSA', cats: ['ux', 'web'], year: '2025', chip: '8 semanas',
    kind: 'Sitio inmobiliario con dashboard',
    tagline: 'Un sitio que le sirve al cliente que busca y al agente que publica.',
    accent: '#10131C', on: '#FFFFFF', soft: '#FBE9E7',
    cover: b('fs_webp/55a264234783823.68ca4f7473f1d.png', 1500, 1125, 'Sitio de INCODEGSA en una laptop bajo un foco de luz'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/234783823/Real-State-Web-Design',
    facts: [['Rol', ['Diseño UI/UX', 'Desarrollo']], ['Duración', ['8 semanas', '2025']], ['Sector', ['Bienes raíces']], ['Herramientas', ['Figma', 'WordPress', 'Elementor Pro'], 'chips']],
    outro: {
      statement: 'Un buen sitio inmobiliario sirve a quien busca casa y a quien la vende.',
      stats: [
        { n: 8, suf: ' semanas', label: 'De la investigación a las pruebas de usabilidad' },
        { n: 4, suf: '', label: 'Etapas: investigación, diseño, desarrollo y testing' },
      ],
      lessons: [
        ['Diseñar para dos públicos', 'Separar la experiencia del cliente de la del agente permite que cada uno complete su tarea sin estorbar al otro.'],
        ['La búsqueda es la portada', 'Poner el buscador en la primera pantalla lleva directo a la acción más importante del sitio.'],
        ['Probar con tareas reales', 'Las pruebas de usabilidad en la navegación y la gestión de propiedades guiaron los ajustes finales.'],
      ],
    },
    sections: [
      { id: 'reto', label: 'Reto', title: 'Diseñar y desarrollar desde cero', blocks: [
        { type: 'lede', text: 'INCODEGSA busca ofrecer confianza y eficiencia en la gestión de propiedades. El reto fue crear un sitio funcional y moderno que mejorara la experiencia de los clientes y facilitara la gestión de inmuebles a los agentes.' },
        { type: 'image', image: b('1400_webp/7a3e3a234783823.68cb0b62c1067.jpg', 1400, 980, 'Varias páginas del sitio de INCODEGSA en perspectiva') },
      ] },
      { id: 'decisiones', label: 'Decisiones', title: 'Problemas que resolvimos', blocks: [
        { type: 'decisions', items: [
          ['El sitio tenía dos públicos: clientes que buscan propiedades y agentes que las publican.', 'Diseñé el sitio público y un dashboard personalizado para que los agentes suban y administren sus propiedades.'],
          ['Quien llega quiere encontrar una propiedad rápido.', 'Puse el buscador en la portada, con filtros por tipo de operación, propiedad, ubicación y cuartos.'],
          ['Una inmobiliaria necesita transmitir confianza.', 'Prioricé una jerarquía visual limpia, un estilo confiable y una sección con los agentes del equipo.'],
          ['El catálogo de propiedades debía mantenerse al día.', 'Implementé la carga dinámica de propiedades en WordPress con Elementor y la validé con pruebas de usabilidad.'],
        ] },
      ] },
      { id: 'proceso', label: 'Proceso', title: 'Ocho semanas, cuatro etapas', blocks: [
        { type: 'steps', items: [['Investigación', 'Referentes del sector inmobiliario y necesidades de clientes y agentes.'], ['Prototipo y diseño', 'Wireframes y UI en Figma, con navegación clara y jerarquía limpia.'], ['Desarrollo', 'Sitio en WordPress con Elementor, dashboard para agentes y carga dinámica de propiedades.'], ['Testing', 'Pruebas de usabilidad y ajustes visuales y funcionales.']] },
      ] },
      { id: 'wireframe', label: 'Wireframe', title: 'Del wireframe al diseño final', blocks: [
        { type: 'text', text: 'Página de propiedades: búsqueda avanzada y últimas propiedades a la izquierda, resultados en tarjetas a la derecha.' },
        { type: 'compare', id: 'wireframe', labels: ['Wireframe', 'Diseño final'], items: [
          { label: 'Propiedades', before: wf('incodegsa', 1440, 1958, 'Wireframe en gris de la página de propiedades de INCODEGSA'), after: l('incodegsa-propiedades', 'Página de propiedades de INCODEGSA con búsqueda avanzada y tarjetas de resultados') },
        ], caption: `${WF_NOTE} Arrastra el control para comparar y desliza dentro de la ventana para recorrer la página.` },
      ] },
      { id: 'sitio', label: 'El sitio', title: 'Del buscador a la ficha de propiedad', blocks: [
        { type: 'image', image: b('1400_webp/e5803e234783823.68ca4f74747c2.png', 1400, 853, 'Portada del sitio con buscador de propiedades'), caption: 'El buscador es lo primero: tipo de operación, propiedad, ubicación y cuartos.' },
        { type: 'grid', cols: 2, images: [
          b('1400_webp/770a2d234783823.68ca4f74755a1.png', 1400, 557, 'Sección de propiedades exclusivas'),
          b('1400_webp/56007c234783823.68ca4f7472b0b.png', 1400, 694, 'Sección de servicios'),
          b('1400_webp/b494b5234783823.68ca4f7471a83.png', 1400, 481, 'Propiedades por ciudad'),
          b('1400_webp/8271b1234783823.68ca4f7474dd0.png', 1400, 533, 'Equipo de agentes'),
        ] },
        { type: 'image', image: b('1400_webp/031ccb234783823.68cb0b62c08a6.png', 1400, 996, 'Vista general de las páginas del sitio') },
        { type: 'image', image: b('1400_webp/a04760234783823.68cb0b62c03b5.png', 1400, 1050, 'Laptop inclinada con el sitio sobre fondo oscuro') },
      ] },
    ],
  },
  {
    slug: 'biblioteca-unan', seo: 'diseño web y UX', title: 'Biblioteca UNAN‑Managua', cats: ['web', 'ux'], year: '2024',
    kind: 'Sitio web institucional',
    tagline: 'Más visibilidad para los servicios y la actividad académica de la biblioteca.',
    accent: '#12305A', on: '#FFFFFF', soft: '#E7ECF3',
    cover: l('web-biblioteca', 'Sitio del Sistema Bibliotecario de la UNAN‑Managua en una laptop'), fit: 'contain',
    facts: [['Rol', ['Diseñador gráfico y web', 'Webmaster']], ['Periodo', ['Abr. – Dic. 2024']], ['Institución', ['UNAN‑Managua']], ['Disciplina', ['@web', '@ux'], 'chips']],
    outro: {
      statement: 'Ordenar la información también es abrir el acceso al conocimiento.',
      stats: [
        { n: 60, pre: '+', suf: '%', label: 'Tráfico frente al sitio anterior' },
      ],
      lessons: [
        ['La visibilidad es un problema de estructura', 'Organizar la portada por bloques claros le dio a cada servicio un lugar donde encontrarlo.'],
        ['La arquitectura se nota en los números', 'Una navegación más directa elevó el tráfico un 60 % frente al sitio anterior.'],
        ['Lanzar es solo el comienzo', 'Como webmaster, mantener los contenidos al día fue tan importante como el diseño inicial.'],
      ],
    },
    sections: [
      { id: 'proyecto', label: 'Proyecto', title: 'Un sitio alineado a la identidad de la universidad', blocks: [
        { type: 'lede', text: 'Diseñé y desarrollé el sitio institucional de la biblioteca, alineado a la identidad visual de la UNAN‑Managua, para dar visibilidad a sus servicios, estadísticas y actividades académicas.' },
        { type: 'stats', items: [{ n: 60, pre: '+', suf: '%', label: 'Tráfico frente al sitio anterior' }] },
        { type: 'image', image: l('web-biblioteca', 'Página de inicio del Sistema Bibliotecario'), bg: true },
      ] },
      { id: 'decisiones', label: 'Decisiones', title: 'Problemas que resolvimos', blocks: [
        { type: 'decisions', items: [
          ['Los servicios, las estadísticas y las actividades de la biblioteca tenían poca visibilidad.', 'Organicé la portada por bloques: accesos rápidos, servicios, formación, cifras y publicaciones, cada uno con su propio espacio.'],
          ['La navegación del sitio anterior era poco eficiente.', 'Rediseñé la arquitectura de información para una navegación más directa. El tráfico creció un 60 % frente al sitio anterior.'],
          ['El sitio debía sentirse parte de la universidad.', 'Alineé colores, tipografía y elementos gráficos a la identidad visual de la UNAN‑Managua.'],
          ['Un sitio institucional necesita cuidado después del lanzamiento.', 'Como webmaster mantuve los contenidos al día y sumé un sistema de donación funcional y boletines informativos.'],
        ] },
      ] },
      { id: 'estructura', label: 'Estructura', title: 'La portada, sección por sección', blocks: [
        { type: 'compare', id: 'wireframe', labels: ['Wireframe', 'Diseño final'], items: [
          { label: 'Inicio', before: wf('biblioteca', 1320, 4524, 'Wireframe en gris de la página de inicio de la biblioteca'), after: l('biblioteca-inicio', 'Página de inicio completa del Sistema Bibliotecario de la UNAN‑Managua') },
        ], caption: `${WF_NOTE} Arrastra el control para comparar y desliza dentro de la ventana para recorrer la página.` },
        { type: 'attrs', items: [
          ['Accesos rápidos', 'Base de datos, análisis referencial, análisis documental y club de lectura.'],
          ['Nuestros servicios', 'Sala TIC, hemeroteca, catálogo y préstamos.'],
          ['Biblioteca en números', 'Sedes, préstamos, visitas y descargas de revistas y del repositorio.'],
          ['Publicaciones', 'Reglamentos, políticas del repositorio y boletín informativo para descargar.'],
        ] },
        { type: 'image', image: l('biblioteca-mockup', 'Portada de la biblioteca en una laptop y la sección Biblioteca en números en una ventana del navegador'), caption: 'La portada y la sección “Biblioteca en números”, con las cifras del sistema bibliotecario.' },
      ] },
    ],
  },
  {
    slug: 'revistas-unan', seo: 'diseño web académico', title: 'Portal de Revistas', cats: ['web', 'ux'], year: '2024',
    kind: 'Portal académico, UNAN‑Managua',
    tagline: 'Las 10 revistas académicas de la universidad en un solo lugar.',
    accent: '#E9B949', on: '#14202E', soft: '#FBF3DD',
    cover: l('web-revistas', 'Portal de Revistas Académicas de la UNAN‑Managua en una laptop'), fit: 'contain',
    facts: [['Rol', ['Diseño y desarrollo web']], ['Año', ['2024']], ['Institución', ['UNAN‑Managua']], ['Tecnología', ['HTML5', 'CSS3', 'JavaScript'], 'chips']],
    outro: {
      statement: 'Una identidad común hizo que 10 revistas se leyeran como un solo portal.',
      stats: [
        { n: 10, suf: '', label: 'Revistas académicas en un mismo portal' },
        { n: 4, suf: '', label: 'Sedes para filtrar las revistas' },
      ],
      lessons: [
        ['La consistencia da credibilidad', 'Una línea gráfica común para portadas y banners fortaleció la presencia digital de las revistas de la universidad.'],
        ['Organizar como piensa el lector', 'Agrupar por sede y separar las revistas indexadas de las no indexadas facilita encontrar la indicada.'],
        ['Código propio, mantenimiento simple', 'Desarrollar con HTML5, CSS3 y JavaScript dio un portal responsive y fácil de mantener.'],
      ],
    },
    sections: [
      { id: 'proyecto', label: 'Proyecto', title: 'Divulgación científica centralizada', blocks: [
        { type: 'lede', text: 'Creé el portal que centraliza la publicación digital de las 10 revistas gestionadas por las bibliotecas de la universidad. Este espacio ayudó a ampliar el alcance de la divulgación científica dentro y fuera de la comunidad académica.' },
        { type: 'stats', items: [{ n: 10, suf: '', label: 'Revistas científicas reunidas en un portal' }] },
        { type: 'image', image: l('web-revistas', 'Página de inicio del Portal de Revistas'), bg: true },
      ] },
      { id: 'antes-despues', label: 'Antes y después', title: 'De una lista larga a un portal con identidad', blocks: [
        { type: 'text', text: 'El portal anterior mostraba las revistas en una lista continua, cada una con una portada de estilo distinto. El rediseño las reúne bajo una misma línea gráfica, apegada a la marca institucional.' },
        { type: 'browsers', items: [
          { label: 'Antes', url: 'Portal anterior', image: l('revistas-antes', 'Portal de revistas anterior: lista de revistas con portadas de estilos distintos') },
          { label: 'Después', url: 'Portal actual', image: l('revistas-despues', 'Portal de revistas rediseñado, con portadas unificadas y filtros por sede') },
        ], caption: 'Desliza dentro de cada ventana para recorrer la página completa.' },
        { type: 'image', image: l('revistas-mockup', 'Portada del Portal de Revistas en una laptop y la sección de revistas no indexadas en una ventana del navegador'), caption: 'La portada del portal y, más abajo, las revistas no indexadas en su propio bloque.' },
      ] },
      { id: 'decisiones', label: 'Decisiones', title: 'Problemas que resolvimos', blocks: [
        { type: 'decisions', items: [
          ['Cada revista tenía una portada con un estilo diferente.', 'Definí una línea gráfica común (paleta, tipografía e iconos) y rediseñé portadas y banners con la misma estructura.'],
          ['Las revistas pertenecen a distintas sedes de la universidad.', 'Las agrupé con pestañas por sede: RURD, CUR-Estelí, CUR-Carazo y CUR-Matagalpa.'],
          ['Lectores y autores necesitan distinguir qué revistas están indexadas.', 'Separé las revistas indexadas de las no indexadas en dos bloques.'],
          ['El portal debía verse bien en cualquier dispositivo y ser fácil de mantener.', 'Lo desarrollé con HTML5, CSS3 y JavaScript: diseño responsive, overlay en las portadas y ventana emergente para iniciar sesión.'],
        ] },
      ] },
      { id: 'wireframe', label: 'Wireframe', title: 'La estructura en baja fidelidad', blocks: [
        { type: 'compare', id: 'wireframe', labels: ['Wireframe', 'Diseño final'], items: [
          { label: 'Portada', before: wf('revistas', 1400, 2028, 'Wireframe en gris de la portada del Portal de Revistas'), after: l('revistas-despues', 'Portada final del Portal de Revistas, con portadas unificadas y filtros por sede') },
        ], caption: `${WF_NOTE} Arrastra el control para comparar y desliza dentro de la ventana para recorrer la página.` },
      ] },
    ],
  },
  {
    slug: 'sitios-corporativos', seo: 'diseño web para empresas', title: 'Sitios corporativos', cats: ['web'], year: '2020 – 2023',
    kind: 'Cuatro sitios, cuatro sectores',
    tagline: 'Impresión, construcción, software y turismo, con foco en la presencia comercial.',
    accent: '#1F6F5C', on: '#FFFFFF', soft: '#E5F0ED',
    cover: l('web-tecnomessages', 'Sitio de Tecnomessages Software en un monitor y un teléfono'), fit: 'contain', coverBg: '#E5F0ED',
    facts: [['Rol', ['Diseñador UI/UX y web']], ['Periodo', ['2020 – 2023']], ['Sectores', ['Impresión y construcción', 'Software y turismo']], ['Herramientas', ['WordPress', 'HTML', 'CSS', 'JS', 'PHP'], 'chips']],
    sections: [
      { id: 'enfoque', label: 'Enfoque', title: 'Interfaces limpias con objetivos comerciales', blocks: [
        { type: 'lede', text: 'Diseñé y desarrollé sitios para empresas nacionales e internacionales con versiones adaptadas a móvil y escritorio, navegación intuitiva y coherencia visual alineada a cada marca.' },
      ] },
      { id: 'sitios', label: 'Sitios', title: 'Selección de proyectos', blocks: [
        { type: 'image', image: l('web-arana', 'Sitio de Arana Impresiones en monitor, teléfono y otras pantallas'), bg: true, caption: 'Arana Impresiones: servicios de impresión comercial.' },
        { type: 'image', image: l('web-tecnomessages', 'Sitio de Tecnomessages Software'), bg: true, caption: 'Tecnomessages Software: envío de mensajes masivos por WhatsApp.' },
        { type: 'grid', cols: 2, bg: true, images: [l('web-kamilas-1', 'Sitio de Kamilas Tours en una laptop'), l('web-kamilas-2', 'Sitio de Kamilas Tours en teléfonos')], caption: 'Kamilas Tours: agencia de viajes y tour operadora.' },
        { type: 'image', image: l('web-union', 'Sitio de UnionConstruction en una laptop'), bg: true, caption: 'UnionConstruction: sector construcción.' },
      ] },
    ],
  },
  {
    slug: 'sport-city-club', seo: 'diseño de manual de marca', title: 'Sport City Club', cats: ['marca'], year: '2025', chip: 'Manual de identidad',
    kind: 'Manual de marca',
    tagline: 'Una identidad para un club donde conviven deporte, recreación y bienestar.',
    accent: '#1D1B5E', on: '#FFFFFF', soft: '#F1E9FB',
    cover: b('1400_webp/3a7234232001949.6893901b219fd.jpg', 1400, 788, 'Papelería y credenciales de Sport City Club'), fit: 'cover', coverCrop: 24,
    behance: 'https://www.behance.net/gallery/232001949/Manual-de-Marca-Sport-City-Club',
    facts: [['Entregable', ['Manual de identidad visual']], ['Año', ['2025']], ['Sector', ['Deporte y bienestar']], ['Herramientas', ['Illustrator', 'Photoshop', 'Figma'], 'chips']],
    sections: [
      { id: 'proposito', label: 'Propósito', title: 'Coherencia en cada punto de contacto', blocks: [
        { type: 'lede', text: 'El manual garantiza la coherencia de la marca, refleja sus valores y personalidad, refuerza su identidad y la diferencia de otras marcas del sector.' },
        { type: 'attrs', items: [['Dinámico', 'En movimiento, evolucionando junto a sus usuarios.'], ['Multidisciplinario', 'Deporte, recreación y bienestar en un solo espacio.'], ['Accesible', 'Experiencias inclusivas, abiertas a todo público.'], ['Conectado', 'Interacción y sentido de pertenencia.'], ['Moderno', 'Identidad visual y servicios pensados para el presente.']] },
        { type: 'text', text: 'Se dirige a personas activas de 8 a 50 años, familias con interés en actividades compartidas y quienes buscan equilibrio entre ejercicio, entretenimiento y comunidad.' },
      ] },
      { id: 'logo', label: 'Logo', title: 'El símbolo y su construcción', blocks: [
        { type: 'grid', cols: 2, images: [
          b('1400_webp/db0693232001949.6893901b22cff.jpg', 1400, 788, 'Logotipo de Sport City Club'),
          b('1400_webp/ea084c232001949.6893901b1eb36.jpg', 1400, 788, 'Símbolo de Sport City Club'),
        ] },
        { type: 'image', image: b('1400_webp/58327e232001949.68939a74b69ac.jpg', 1400, 788, 'Retícula de construcción y área de protección') },
      ] },
      { id: 'sistema', label: 'Sistema', title: 'Color, tipografía e ilustración', blocks: [
        { type: 'grid', cols: 2, images: [
          b('1400_webp/74d605232001949.6893901b21537.jpg', 1400, 788, 'Colores primarios de la marca'),
          b('1400_webp/bd31b6232001949.6893901b1f7c0.jpg', 1400, 788, 'Proporción de uso del color'),
          b('1400_webp/0f70bf232001949.6893901b1ff8f.jpg', 1400, 788, 'Familia tipográfica'),
          b('1400_webp/545dd8232001949.6893901b25382.jpg', 1400, 788, 'Tipografía Ubuntu'),
        ] },
        { type: 'image', image: b('1400_webp/8ae6db232001949.6893901b266a9.jpg', 1400, 788, 'Ilustraciones de personas haciendo deporte') },
      ] },
      { id: 'aplicaciones', label: 'Aplicaciones', title: 'La marca en uso', blocks: [
        { type: 'image', image: b('1400_webp/8333d9232001949.6893901b25f23.jpg', 1400, 788, 'Aplicaciones en botella y señalética') },
      ] },
    ],
  },
  {
    slug: 'bravium', seo: 'diseño de manual de marca', title: 'Agencia Bravium', cats: ['marca'], year: '2025', chip: 'Naming e identidad',
    kind: 'Manual de marca',
    tagline: 'Ideas que trascienden: identidad para una agencia con visión latinoamericana.',
    accent: '#F2B93B', on: '#2B2170', soft: '#FBF1D8',
    cover: b('2800_webp/78e4c0236195893.68e6a7df96313.png', 2800, 1852, 'Portada del manual de marca de Bravium'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/236195893/Manual-de-Marca-Agencia-Bravium',
    facts: [['Entregable', ['Naming, identidad y manual']], ['Año', ['2025']], ['Sector', ['Publicidad']], ['Herramientas', ['Illustrator', 'Photoshop'], 'chips']],
    sections: [
      { id: 'marca', label: 'La marca', title: 'Un nombre con energía y proyección', blocks: [
        { type: 'lede', text: 'Bravium nace de “Bravi”, que evoca energía creativa y valentía, y del sufijo “-ium”, común en elementos como titanium o helium, que transmite una sensación tecnológica y moderna.' },
        { type: 'attrs', items: [['Creatividad', 'Cada reto es una oportunidad para innovar.'], ['Visión', 'Ideas con impacto a largo plazo.'], ['Confianza', 'Relaciones sólidas y transparentes.'], ['Innovación', 'Tendencias, tecnología y diseño.'], ['Colaboración', 'El trabajo en equipo como motor.']] },
        { type: 'image', image: b('1400_webp/b7077b236195893.68e6a7df7ff5b.png', 1400, 837, 'Construcción del símbolo de Bravium') },
      ] },
      { id: 'sistema', label: 'Sistema', title: 'Logo, color y patrón', blocks: [
        { type: 'grid', cols: 2, images: [
          b('1400_webp/ef718e236195893.68e6a7df80774.png', 1400, 699, 'Logotipo de Bravium'),
          b('1400_webp/11240c236195893.68e6b93863235.png', 1400, 729, 'Zona de protección del logotipo'),
          b('1400_webp/069934236195893.68e6b93861d44.png', 1400, 1207, 'Tipografía corporativa'),
          b('1400_webp/f54bf7236195893.68e6a7df7e5ab.png', 1400, 1033, 'Paleta de colores'),
        ] },
        { type: 'image', image: b('1400_webp/78dde4236195893.68e6a7df789a9.png', 1400, 1523, 'Patrón geométrico de Bravium') },
      ] },
      { id: 'aplicaciones', label: 'Aplicaciones', title: 'Papelería, merchandising y redes', blocks: [
        { type: 'grid', cols: 2, images: [
          b('1400_webp/c00639236195893.68e6abb1cbf5e.png', 1400, 920, 'Tarjetas de presentación'),
          b('1400_webp/f300d4236195893.68e6abb1ce71c.png', 1400, 1091, 'Carpetas y papelería'),
          b('1400_webp/72b184236195893.68e6abb1ca212.png', 1400, 1091, 'Credencial con cinta'),
          b('1400_webp/5634f8236195893.68e6b2cce416b.png', 1400, 1091, 'Bolsa de merchandising'),
          b('1400_webp/2266cc236195893.68e6b2cce3419.png', 1400, 1006, 'Artículos de merchandising'),
          b('1400_webp/5bcb86236195893.68e6b2cce2c13.png', 1400, 792, 'Publicaciones para redes sociales'),
        ] },
      ] },
    ],
  },
  {
    slug: 'tecnocomp', seo: 'rediseño de marca', title: 'Tecnocomp Nicaragua', cats: ['marca'], year: '2025',
    kind: 'Rediseño de marca',
    tagline: 'Innovación, confiabilidad y cercanía para un socio tecnológico.',
    accent: '#E25B2B', on: '#FFFFFF', soft: '#FBE9E1',
    cover: b('fs_webp/818438230607671.68799f39c2c72.png', 1400, 953, 'Símbolo de Tecnocomp sobre fondo naranja'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/230607671/Manual-de-Marca-Tecnocomp-Nicaragua',
    facts: [['Entregable', ['Rediseño y guía de marca']], ['Año', ['2025']], ['Sector', ['Tecnología']], ['Herramientas', ['Illustrator', 'Photoshop', 'Figma'], 'chips']],
    sections: [
      { id: 'objetivo', label: 'Objetivo', title: 'Reflejar a un socio estratégico', blocks: [
        { type: 'lede', text: 'Tecnocomp se especializa en soluciones digitales para negocios, emprendedores y organizaciones. El rediseño buscó alinear la identidad gráfica con los valores que la caracterizan: innovación, confiabilidad y cercanía.' },
      ] },
      { id: 'sistema', label: 'Sistema', title: 'Construcción, tipografía y color', blocks: [
        { type: 'image', image: b('max_632_webp/533f15230607671.6879a0711f567.png', 1400, 465, 'Construcción del logotipo de Tecnocomp') },
        { type: 'grid', cols: 2, images: [
          b('fs_webp/c484a6230607671.6879d28b058d4.png', 1400, 1000, 'Tipografía Montserrat'),
          b('fs_webp/f18581230607671.68799f39c37d7.png', 1400, 649, 'Paleta de color'),
        ] },
      ] },
      { id: 'aplicaciones', label: 'Aplicaciones', title: 'La marca en medios impresos y digitales', blocks: [
        { type: 'image', image: b('fs_webp/341f34230607671.6879a0711fb01.png', 1400, 908, 'Valla publicitaria de Tecnocomp') },
        { type: 'grid', cols: 2, images: [
          b('fs_webp/db5a82230607671.68799f39c51d9.png', 1400, 1371, 'Sudadera con la marca Tecnocomp'),
          b('fs_webp/15cf2e230607671.68799f39c5765.png', 1400, 1190, 'Sitio móvil de Tecnocomp en un teléfono'),
        ] },
        { type: 'image', image: b('fs_webp/ea3b09230607671.6879d28b0603e.png', 1400, 1054, 'Sitio de Tecnocomp en una tableta') },
        { type: 'image', image: b('fs_webp/8064f5230607671.68799f39c4a9b.png', 1400, 798, 'Señalética de Tecnocomp en una sala de reuniones') },
      ] },
    ],
  },
  {
    slug: 'congreso-cientifico', seo: 'identidad visual de evento', title: 'Congreso Científico', cats: ['marca'], year: '2023',
    kind: 'Identidad de evento, UNAN‑Managua',
    tagline: 'Una identidad para el congreso, de la papelería a los materiales del asistente.',
    accent: '#B71C2E', on: '#FFFFFF', soft: '#F8E7E9',
    cover: l('congreso-1', 'Carpeta, papelería y tarjetas del Congreso Científico'), fit: 'cover',
    facts: [['Disciplina', ['@marca']], ['Año', ['2023']], ['Institución', ['UNAN‑Managua']], ['Entregables', ['Logo', 'Papelería', 'Merchandising'], 'chips']],
    sections: [
      { id: 'aplicaciones', label: 'Aplicaciones', title: 'Un sistema para todo el evento', blocks: [
        { type: 'image', image: l('congreso-1', 'Carpeta institucional, tarjetas y papelería') },
        { type: 'grid', cols: 3, images: [l('congreso-2', 'Hoja membretada y tarjetas'), l('congreso-3', 'Bolsa de tela con el logotipo'), l('congreso-4', 'Credencial con cinta')] },
      ] },
    ],
  },
  {
    slug: 'logofolio', seo: 'diseño de logotipos', title: 'Logofolio', cats: ['marca', 'grafico'], year: '2025', featured: 3,
    kind: 'Colección de logotipos',
    tagline: 'Doce marcas, de hoteles y clínicas a congresos y proyectos universitarios.',
    accent: '#0A0A0A', on: '#FFFFFF', soft: '#EBEBEB',
    cover: l('logofolio-cover', 'Portada de la colección Logofolio'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/231532101/Logofolio-Logotype-Logo-design',
    facts: [['Entregable', ['12 logotipos']], ['Año', ['2025']], ['Disciplina', ['@marca']], ['Sectores', ['Empresa', 'Educación', 'Salud', 'Turismo', 'Deporte'], 'chips']],
    sections: [
      { id: 'coleccion', label: 'Colección', title: 'Selección de marcas', blocks: [
        // live: logo animado sobre su lámina (src/logos.js)
        { type: 'grid', cols: 3, images: [
          { ...l('logo-tecnocomp', 'Logotipo de Tecnocomp'), live: 'tecnocomp' },
          { ...b('fs_webp/d6a42c231532101.688ac527cff40.png', 1400, 1200, 'Logotipo del Congreso Científico'), live: 'congreso' },
          { ...b('fs_webp/65d7ea231532101.688ac527d0de6.png', 1400, 1200, 'Logotipo de Colibrí Express'), live: 'colibri' },
          { ...b('fs_webp/0fe24a231532101.688ac527ce806.png', 1400, 1200, 'Logotipo de Best Brand Pacas'), live: 'best' },
          { ...b('fs_webp/41aa27231532101.688ac527d1cdb.png', 1400, 1200, 'Logotipo de ONDS'), live: 'onds' },
          { ...b('fs_webp/448731231532101.688ac527cc09c.png', 1400, 1200, 'Logotipo de Peach Metals'), live: 'peach' },
          { ...b('fs_webp/f686ff231532101.688ac527cf159.png', 1400, 1200, 'Logotipo de Hotel Walkiria'), live: 'walkiria' },
          { ...l('logo-foro', 'Logotipo del Foro de Robótica Educativa'), live: 'foro' },
          { ...b('fs_webp/cfd83d231532101.688ac527cc942.png', 1400, 1200, 'Logotipo de Sport City Club'), live: 'sport' },
          { ...b('fs_webp/24d031231532101.688ac527d1580.png', 1400, 1200, 'Logotipo de Diseño Gráfico y Multimedia'), live: 'diseno' },
          { ...b('fs_webp/a6f20d231532101.688ac527cdc89.png', 1400, 1200, 'Logotipo de CNIA'), live: 'cnia' },
          { ...l('logo-opto', 'Logotipo de Opto Médico'), live: 'opto' },
        ] },
      ] },
    ],
  },
  {
    slug: 'ibw-nicaragua', seo: 'diseño de campañas digitales', title: 'IBW Nicaragua', cats: ['grafico'], year: '2025 – 2026', featured: 4,
    kind: 'Campañas digitales e impresas',
    tagline: 'Publicidad para internet residencial y empresarial, en pantalla y en papel.',
    accent: '#0C2A6E', on: '#FFFFFF', soft: '#E4E9F4',
    cover: l('ibw-cover', 'Publicaciones de IBW Nicaragua en formato de Instagram sobre fondo azul'), fit: 'cover',
    facts: [['Rol', ['Diseñador gráfico']], ['Periodo', ['Sep. 2025 – Jun. 2026']], ['Modalidad', ['Remoto']], ['Piezas', ['Redes sociales', 'Impresos'], 'chips']],
    sections: [
      { id: 'campanas', label: 'Campañas', title: 'Del concepto a la entrega para pauta', blocks: [
        { type: 'lede', text: 'Desarrollé campañas digitales completas, desde el concepto y el layout hasta la adaptación multiformato, y preparé el material impreso del equipo de ventas.' },
        { type: 'stats', items: [{ n: 4, pre: '+', suf: '%', label: 'En ventas, con publicidad y materiales gráficos' }] },
        { type: 'posts', title: 'Internet para el hogar', text: 'Una situación cotidiana como gancho y el beneficio en grande.', images: [
          l('ibw-post-hogar-1', 'Publicación de IBW: Decile adiós a la lentitud'), l('ibw-post-hogar-2', 'Publicación de IBW: Internet confiable para todo lo que haces en casa'), { ...l('ibw-post-hogar-3', 'Publicación de IBW: Tu hogar merece un Internet que sí responda'), live: 'hogar' },
        ] },
        { type: 'posts', title: 'Televisión IPTV', text: 'Humor y entretenimiento, para mostrar la experiencia antes que el plan.', images: [
          l('ibw-post-tv-1', 'Publicación de IBW: Series, deportes y programación para toda la familia'), { ...l('ibw-post-tv-2', 'Publicación de IBW: ¿Cansado de la TV que se congela?'), live: 'tv' }, l('ibw-post-tv-3', 'Publicación de IBW: Dale un upgrade a tu forma de ver televisión'),
        ] },
        { type: 'posts', title: 'Internet para empresas', text: 'Un tono más sobrio: fondo oscuro, una sola imagen y un mensaje corto.', images: [
          l('ibw-post-pymes-1', 'Publicación de IBW Pymes: Internet estable para empresas que avanzan'), { ...l('ibw-post-pymes-2', 'Publicación de IBW Pymes: ¿Tu negocio pierde tiempo por mal Internet?'), live: 'arena' }, l('ibw-post-pymes-3', 'Publicación de IBW Pymes: Más estabilidad, más confianza para tu empresa'),
        ] },
        { type: 'posts', title: 'Promociones y servicios', text: 'Más información por pieza, ordenada para que la oferta se lea primero.', images: [
          { ...l('ibw-post-promo-1', 'Publicación de IBW: promoción VIP con más velocidad'), live: 'vip' }, l('ibw-post-promo-2', 'Publicación de IBW: Televisión IPTV con canales, películas y series'), l('ibw-post-promo-3', 'Publicación de IBW: Conectividad empresarial con fibra oscura'),
        ] },
      ] },
      { id: 'impreso', label: 'Impreso', title: 'Material para el equipo de ventas', blocks: [
        { type: 'grid', cols: 2, images: [l('ibw-impreso-hogar', 'Volante de internet hogar por ambas caras'), l('ibw-impreso-futbol', 'Volantes de la campaña de fútbol')] },
      ] },
    ],
  },
  {
    slug: 'social-media', seo: 'diseño para redes sociales', title: 'Social Media', cats: ['grafico'], year: '2025',
    kind: 'Contenido para redes sociales',
    tagline: 'Publicaciones, historias y anuncios con una idea clara en cada pieza.',
    accent: '#00077A', on: '#FFFFFF', soft: '#E4E5F5',
    cover: l('feed-cover', 'Publicaciones de Best Brand Pacas, Tecnocomp y Tecnomessages junto a un teléfono con Instagram'), fit: 'cover',
    behance: 'https://www.behance.net/gallery/232490677/Social-Media-Design-Brand-Post',
    facts: [['Marcas', ['Best Brand Pacas', 'Tecnocomp', 'Tecnomessages']], ['Año', ['2025']], ['Disciplina', ['@grafico']], ['Herramientas', ['Photoshop', 'Illustrator', 'Figma'], 'chips']],
    sections: [
      { id: 'best', label: 'Best Brand Pacas', title: 'Promociones que se entienden al instante', blocks: [
        { type: 'text', text: 'Publicaciones, historias, portadas y anuncios para potenciar la presencia en redes de Best Brand Pacas.' },
        { type: 'posts', title: 'Mes de mamá', text: 'Producto en grande y descuento a la vista, con un mismo sistema gráfico.', images: [
          l('feed-mama-1', 'Publicación de Best Brand Pacas: Porque mamá también merece mimarse, 20% de descuento en sofás'),
          { ...l('feed-mama-2', 'Publicación de Best Brand Pacas: Tostadas crujientes, mañanas felices, 50% de descuento'), live: 'tostada' },
          l('feed-mama-3', 'Publicación de Best Brand Pacas: Sabor y tecnología en un solo lugar, 50% de descuento'),
        ] },
        { type: 'posts', title: 'Mes de papá', text: 'Del saludo a la oferta y la transmisión en vivo.', images: [
          l('feed-papa-1', 'Publicación de Best Brand Pacas: Este mes celebramos a papá y sus pequeños'),
          l('feed-papa-2', 'Publicación de Best Brand Pacas: Mitad de precio, doble de cariño para papá, 50% en toda la tienda'),
          { ...l('feed-papa-3', 'Publicación de Best Brand Pacas: transmisión en vivo de pacas a las 3:00 p.m.'), live: 'vivo' },
        ] },
        { type: 'posts', title: 'Verano y descuentos', text: 'Colores intensos y un solo protagonista por pieza.', images: [
          { ...l('feed-verano-1', 'Publicación de Best Brand Pacas: Siente el sol, vive el verano'), live: 'balon' },
          l('feed-verano-2', 'Publicación de Best Brand Pacas: Lady Dresses, renueva tu estilo este verano'),
          l('feed-verano-3', 'Publicación de Best Brand Pacas: juego de sofás con 30% de descuento'),
        ] },
        { type: 'posts', title: 'Producto, servicio y evento', text: 'El mismo lenguaje de marca para vender, informar e invitar.', images: [
          l('feed-marca-1', 'Publicación de Best Brand Pacas: máquina Arcade con 50% de descuento'),
          { ...l('feed-marca-2', 'Publicación de Best Brand Pacas: Delivery gratis, te lo llevamos hasta donde estés'), live: 'delivery' },
          l('feed-marca-3', 'Publicación de Best Brand Pacas: invitación a la ceremonia de pesaje'),
        ] },
      ] },
      { id: 'tecnologia', label: 'Tecnología', title: 'Servicios técnicos en mensajes simples', blocks: [
        { type: 'posts', title: 'Tecnocomp', text: 'Un servicio por pieza, con fondo claro y una sola idea.', images: [
          l('tecno-post-1', 'Publicación de Tecnocomp: Brinda un perfil profesional a tu negocio, correos corporativos'),
          l('tecno-post-2', 'Publicación de Tecnocomp: ¿Qué prefieres?, hosting o registro de dominio'),
          l('tecno-post-3', 'Publicación de Tecnocomp: Protege la seguridad de tu sitio web con certificados SSL'),
        ] },
        { type: 'posts', title: 'Tecnomessages', text: 'El software en pantalla y el beneficio en el titular.', images: [
          l('feed-mensajes-1', 'Publicación de Tecnomessages: Sector educativo, potencia tu comunicación en WhatsApp'),
          l('feed-mensajes-2', 'Publicación de Tecnomessages: El futuro de tu marketing digital, oferta de lanzamiento'),
          l('feed-mensajes-3', 'Publicación de Tecnomessages: No pierdas tiempo, envío de mensajes masivos desde WhatsApp'),
        ] },
      ] },
    ],
  },
  {
    slug: 'editorial', seo: 'diseño de informes y catálogos', title: 'Editorial', cats: ['grafico'], year: '2024 – 2025',
    kind: 'Informes, boletines y catálogos',
    tagline: 'Publicaciones institucionales y comerciales más claras y más rápidas de producir.',
    accent: '#0E7CC9', on: '#FFFFFF', soft: '#E2F0F9',
    cover: l('editorial-cover', 'Boletín Biblioteca Informa abierto en una doble página, junto a su portada, sobre fondo amarillo'), fit: 'cover',
    facts: [['Piezas', ['Boletín institucional', 'Catálogos']], ['Año', ['2024 – 2025']], ['Disciplina', ['@grafico']], ['Herramientas', ['InDesign', 'Illustrator', 'Photoshop'], 'chips']],
    sections: [
      { id: 'catalogo', label: 'Catálogo', title: 'Catálogo de productos', blocks: [
        { type: 'lede', text: 'Publicaciones que combinan calidad visual con procesos de maquetación optimizados, reduciendo los tiempos de entrega hasta en un 40%.' },
        { type: 'stats', items: [{ n: 40, pre: '−', suf: '%', label: 'Reducción máxima en tiempos de entrega' }, { n: 6, suf: '', label: 'Primeros catálogos de Best Brand Pacas' }] },
        { type: 'image', image: l('editorial-catalogo', 'Catálogo de marzo de Best Brand Pacas abierto en una doble página, junto a su portada') },
        { type: 'image', image: l('editorial-portadas', 'Tres portadas de catálogo de Best Brand Pacas: marzo, verano y mes del padre') },
      ] },
      { id: 'informe', label: 'Informe', title: 'Boletín Biblioteca Informa', blocks: [
        { type: 'text', text: 'Diseño y diagramación del boletín de la Biblioteca Central de la UNAN‑Managua, para fortalecer su comunicación interna y externa.' },
        { type: 'image', image: l('editorial-boletin', 'Boletín Biblioteca Informa abierto en las páginas 12 y 13') },
      ] },
    ],
  },
];

module.exports = { site, projects, CATS };
