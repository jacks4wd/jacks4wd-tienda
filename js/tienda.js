/* Jacks4WD · Tienda — lógica
 * Rutas: #/ (inicio con selector integrado), #/catalogo/:categoria,
 * #/producto/:id, #/carrito, #/admin (administrar).
 * El catálogo (marcas + productos) se carga de Supabase si existe; si no,
 * usa los datos iniciales de productos.js. El administrador puede editarlo
 * desde #/admin y guardarlo en la nube.
 */
(() => {
  'use strict';
  const CFG = typeof TIENDA_CONFIG !== 'undefined' ? TIENDA_CONFIG : null;
  const MARCAS_INICIAL = typeof MARCAS !== 'undefined' ? MARCAS : [];
  const VEHICULOS_INICIAL = typeof VEHICULOS !== 'undefined' ? VEHICULOS : [];
  const CFG_INICIAL = typeof CONFIG_INICIAL !== 'undefined' ? CONFIG_INICIAL : null;
  const CONFIG_DEF = {
    heroTitulo: 'Equipa tu 4x4 con lo mejor',
    heroSubtitulo: 'Suspensiones, accesorios y merch oficial. Elige tu vehículo y pide directo por WhatsApp.',
    fondo: '#f6f5f3',
    colorTexto: '#141517',
    colorCard: '#ffffff',
    colorAcento: '#b43a08',
    footerDescripcion: 'Especialistas en vehículos 4x4 · Suspensiones, accesorios y merch.',
    modoPrivadoIG: true,
    claveInvitado: 'jacks4wd',
    categorias: [
      { id: 'suspension', nombre: 'Kits de suspensión', shop: 'Suspension Parts', icono: '🔧', texto: 'Sistemas completos de suspensión para tu 4x4', subcategorias: [{ id: 'nitrocharger', nombre: 'Nitrocharger' }, { id: 'mt64', nombre: 'MT64' }, { id: 'bp51', nombre: 'BP-51' }] },
      { id: 'partes', nombre: 'Partes de suspensión', shop: 'Suspension Parts', icono: '⚙️', texto: 'Brazos de control, amortiguadores, resortes y repuestos por separado', subcategorias: [{ id: 'mesetas', nombre: 'Brazos de control superiores / Mesetas' }, { id: 'amortiguadores', nombre: 'Amortiguadores' }, { id: 'resortes', nombre: 'Resortes' }] },
      { id: 'accesorio', nombre: 'Accesorios', shop: 'Accesorios', icono: '🛞', texto: 'Luces, winches y más', subcategorias: [{ id: 'luces', nombre: 'Luces' }, { id: 'winches', nombre: 'Winches' }, { id: 'protecciones', nombre: 'Protecciones' }] },
      { id: 'merch', nombre: 'Merch', shop: 'Merch', icono: '👕', texto: 'Ropa y stickers del taller' },
    ],
    faqs: [
      {
        id: 'faq-mesetas',
        esMesetas: true,
        pregunta: '¿Por qué recomendamos combinar tu kit de suspensión con Brazos de Control Superiores (Mesetas)?',
        respuesta: 'Al elevar un vehículo 4x4 (especialmente a partir de 2 pulgadas), la geometría original de la suspensión delantera cambia y se pierde ángulo de avance (caster) y caída (camber). Los Brazos de Control Superiores (Mesetas / UCA) corregidos devuelven los ángulos de alineación a rango óptimo de fábrica, evitan que la rótula superior trabaje forzada en descuelgue máximo, mejoran notablemente la estabilidad en autopista y permiten aprovechar todo el recorrido real de tus nuevos amortiguadores.',
      },
      {
        id: 'faq-instalacion',
        esMesetas: false,
        pregunta: '¿Realizan la instalación y alineación en el taller Jacks4WD?',
        respuesta: 'Sí. En nuestro taller contamos con personal especializado en sistemas 4x4 para instalar tu suspensión, brazos de control superiores, bolsas de aire y accesorios, aplicando el torque exacto de fabricante. Escríbenos al cerrar tu pedido por WhatsApp para coordinar tu cita.',
      },
      {
        id: 'faq-pagos',
        esMesetas: false,
        pregunta: '¿Cuáles son los métodos de pago y entrega disponibles?',
        respuesta: 'Aceptamos Zelle, Pago Móvil y efectivo directamente en el taller. Puedes retirar tus piezas en nuestras instalaciones, agendar instalación directa o coordinar envío asegurado.',
      },
    ],
    merchTipos: [
      { id: 'franelas', nombre: 'Franelas', generos: true },
      { id: 'stickers', nombre: 'Stickers', generos: false },
      { id: 'jerseys', nombre: 'Jerseys', generos: true },
      { id: 'chaquetas', nombre: 'Chaquetas', generos: true },
    ],
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (n) => `$${Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const uid = () => 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  // ===================== CATÁLOGO (estado + carga de Supabase) =====================
  const CATALOGO_KEY = 'jacks4wd-tienda-catalogo';
  const confInicial = () => ({ ...CONFIG_DEF, ...(CFG_INICIAL || {}), categorias: (CFG_INICIAL?.categorias || CONFIG_DEF.categorias).map((c) => ({ ...c })), merchTipos: (CFG_INICIAL?.merchTipos || CONFIG_DEF.merchTipos).map((t) => ({ ...t })) });
  // Los productos viven en Supabase: sin conexión se usa la última copia guardada en este navegador.
  let catalogo = { config: confInicial(), marcas: MARCAS_INICIAL.map((m) => ({ ...m })), productos: [], vehiculos: VEHICULOS_INICIAL.map((v) => ({ ...v })) };
  const NUBE = typeof TIENDA_NUBE !== 'undefined' ? TIENDA_NUBE : null;
  // true solo si en esta visita se leyó el catálogo de la nube; protege "Guardar en la nube"
  // para no sobrescribir Supabase con una copia local vieja o vacía.
  let catalogoDeNube = false;

  function catalogoLocal() { try { return JSON.parse(localStorage.getItem(CATALOGO_KEY) || 'null'); } catch { return null; } }
  function guardarCatalogoLocal() { try { localStorage.setItem(CATALOGO_KEY, JSON.stringify(catalogo)); } catch { /* sin almacenamiento */ } }

  // Carga el catálogo de Supabase (lectura pública); si no hay, usa el local/inicial.
  async function cargarCatalogo() {
    if (!NUBE || !NUBE.url || !NUBE.clave) return;
    try {
      const r = await fetch(`${NUBE.url}/rest/v1/tienda?select=data&id=eq.catalogo`, {
        headers: { apikey: NUBE.clave, 'Content-Type': 'application/json' },
      });
      if (!r.ok) throw new Error('nube');
      const filas = await r.json();
      // La nube respondió sin catálogo (tienda nueva): guardar no pisa nada
      if (Array.isArray(filas) && !filas.length) catalogoDeNube = true;
      if (Array.isArray(filas) && filas.length && filas[0].data) {
        const d = filas[0].data;
        if (Array.isArray(d.marcas) && Array.isArray(d.productos)) {
          catalogoDeNube = true;
          catalogo = {
            config: d.config ? { ...confInicial(), ...d.config, categorias: (d.config.categorias || confInicial().categorias).map((c) => ({ ...c })) } : confInicial(),
            marcas: d.marcas,
            productos: d.productos,
            vehiculos: Array.isArray(d.vehiculos) ? d.vehiculos : VEHICULOS_INICIAL.map((v) => ({ ...v })),
          };
          guardarCatalogoLocal();
          return true;
        }
      }
    } catch { /* sin conexión: se usa el local */ }
    const local = catalogoLocal();
    if (local && Array.isArray(local.marcas) && Array.isArray(local.productos)) catalogo = {
      config: local.config ? { ...confInicial(), ...local.config, categorias: (local.config.categorias || confInicial().categorias).map((c) => ({ ...c })) } : confInicial(),
      marcas: local.marcas, productos: local.productos,
      vehiculos: Array.isArray(local.vehiculos) ? local.vehiculos : VEHICULOS_INICIAL.map((v) => ({ ...v })),
    };
    return false;
  }

  const marcas = () => catalogo.marcas || [];
  // Productos "en revisión" (revision: true) solo existen para el panel #/admin: los clientes no los
  // ven en catálogo, búsqueda, ficha ni pop-ups hasta que el dueño los aprueba.
  const todosLosProductos = () => catalogo.productos || [];
  const enPanelAdmin = () => String(location.hash || '').startsWith('#/admin');
  const productos = () => (enPanelAdmin() ? todosLosProductos() : todosLosProductos().filter((p) => !p.revision));
  // Una categoría cuyos productos están todos en revisión no se muestra al público.
  const categoriaPublica = (c) => enPanelAdmin() || !todosLosProductos().some((p) => p.categoria === c.id) || productos().some((p) => p.categoria === c.id);
  const vehiculos = () => catalogo.vehiculos || [];
  const config = () => catalogo.config || confInicial();
  const categorias = () => config().categorias || confInicial().categorias;
  const marcaPorNombre = (n) => marcas().find((m) => m.nombre === n);

  // ===================== CARRITO =====================
  const CARRITO_KEY = 'jacks4wd-carrito';
  let carrito = leerCarrito();
  function leerCarrito() { try { return JSON.parse(localStorage.getItem(CARRITO_KEY) || '[]'); } catch { return []; } }
  function guardarCarrito() { try { localStorage.setItem(CARRITO_KEY, JSON.stringify(carrito)); } catch { /* sin almacenamiento */ } pintarBadge(); }
  function pintarBadge() {
    const n = carrito.reduce((a, x) => a + x.cant, 0);
    const b = $('#cart-count'); if (!b) return;
    b.hidden = n === 0; b.textContent = n;
  }

  // ===================== DESCUENTO CLIENTE =====================
  const CLIENTE_KEY = 'jacks4wd-cliente';
  let cliente = leerCliente();
  function leerCliente() { try { return JSON.parse(localStorage.getItem(CLIENTE_KEY) || 'null'); } catch { return null; } }
  function guardarCliente() { try { localStorage.setItem(CLIENTE_KEY, JSON.stringify(cliente)); } catch { /* sin almacenamiento */ } }
  function clienteRegistrado() { return cliente && cliente.desc ? cliente : null; }
  function tokenDeURL() {
    const m = location.hash.match(/[?&]cliente=([A-Za-z0-9]+)/);
    if (m) return m[1];
    return new URLSearchParams(location.search).get('cliente');
  }
  async function validarCliente(token) {
    if (!NUBE || !NUBE.url || !NUBE.clave || !token) return null;
    try {
      const r = await fetch(`${NUBE.url}/rest/v1/rpc/cliente_descuento`, {
        method: 'POST', headers: { apikey: NUBE.clave, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_token: token }),
      });
      if (!r.ok) return null;
      const d = await r.json();
      if (d && d.valido) return { token, desc: CFG.descuentoCliente, nombre: d.nombre || '' };
      return null;
    } catch { return null; }
  }
  async function detectarCliente() {
    const token = tokenDeURL(); if (!token) return;
    const ok = await validarCliente(token);
    cliente = ok; guardarCliente();
    rutear();
  }

  // ===================== NAVEGACIÓN =====================

  // Listener de cierre de los menús (se reutiliza para poder removeEventListener)
  let _cerrarShop = null;

  // WhatsApp del taller con un saludo listo para escribir
  const SVG_WA = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
  function enlaceContactoWA() {
    return `https://wa.me/${CFG?.whatsapp || ''}?text=${encodeURIComponent('Hola Jacks4WD, quisiera información.')}`;
  }
  function pintarNav() {
    $('#nav').innerHTML = `
      <a href="#/" data-ruta="#/">Inicio</a>
      <a href="#/faq" data-ruta="#/faq">FAQ</a>
      <a class="nav-contacto" href="${esc(enlaceContactoWA())}" target="_blank" rel="noopener">${SVG_WA} Contáctanos</a>`;
    // Sin enlace "Administrar" a la vista: la tienda es pública. El panel se abre escribiendo
    // #/admin al final de la dirección (https://jacks4wd.com/#/admin).
    pintarCatBar();
  }

  const hrefCat = (id, q) => `#/catalogo/${id}${q ? '?' + q : ''}`;

  // Marcas disponibles para kits de suspensión (todas las que tengan productos en suspensión + marcas automotrices registradas)
  function marcasSuspension() {
    // Solo marcas que tienen kits de suspensión: las de luces, tapas, alfombras o tren delantero
    // (Nacho, BAKFlip, WeatherTech, MOOG…) no van en este menú.
    const deProds = productos().filter((p) => p.categoria === 'suspension').map((p) => p.marca).filter(Boolean);
    const orden = marcas().map((m) => m.nombre);
    return [...new Set(deProds)].sort((a, b) => (orden.indexOf(a) + 1 || 999) - (orden.indexOf(b) + 1 || 999));
  }

  // Enlaces desplegables de una categoría (sin "Ver todo")
  // compacto = versión para "Todas las categorías": sin sub-líneas, para que el mega-menú quepa en pantalla
  function enlacesCategoria(c, compacto = false) {
    if (c.id === 'merch') {
      return merchTipos().map((t) =>
        `<a href="${hrefCat('merch', 'tipo=' + encodeURIComponent(t.id))}">${esc(t.nombre)}</a>` +
        (t.generos && !compacto ? GENEROS.map((g) => `<a class="sub" href="${hrefCat('merch', 'tipo=' + encodeURIComponent(t.id) + '&gen=' + g)}">${g}</a>`).join('') : '')
      ).join('');
    }
    if (c.id === 'suspension' && compacto) {
      return marcasSuspension().map((m) => `<a href="${hrefCat('suspension', 'marca=' + encodeURIComponent(m))}">${esc(m)}</a>`).join('');
    }
    if (c.id === 'suspension') {
      const subs = c.subcategorias || [];
      const ms = marcasSuspension();
      return ms.map((m) => {
        // Cada marca muestra solo sus propias líneas (OME: Nitrocharger/MT64/BP-51; Dobinsons: Twintube/IMS/MRA)
        const subsMarca = subs.filter((s) => productos().some((p) => p.categoria === 'suspension' && p.marca === m && p.subcategoria === s.id));
        const subLinks = subsMarca
          .map((s) => `<a class="sub" href="${hrefCat('suspension', 'marca=' + encodeURIComponent(m) + '&sub=' + encodeURIComponent(s.id))}">${esc(s.nombre)}</a>`).join('');
        // Cada marca va en su propio bloque para que, en menús de varias columnas, no se separe de sus líneas
        return `<div class="menu-sub-grupo"><a href="${hrefCat('suspension', 'marca=' + encodeURIComponent(m))}">${esc(m)}</a>${subLinks}</div>`;
      }).join('');
    }
    const subs = c.subcategorias || [];
    if (subs.length) return subs.map((s) => `<a href="${hrefCat(c.id, 'sub=' + encodeURIComponent(s.id))}">${esc(s.nombre)}</a>`).join('');
    const ms = [...new Set(productos().filter((p) => p.categoria === c.id).map((p) => p.marca).filter(Boolean))];
    return ms.map((m) => `<a href="${hrefCat(c.id, 'marca=' + encodeURIComponent(m))}">${esc(m)}</a>`).join('');
  }

  // Barra de categorías (debajo de la barra principal), al estilo "All categories / Lift kits / ..." de Mudify
  function pintarCatBar() {
    const bar = $('#catbar'); if (!bar) return;
    const cats = categorias().filter(categoriaPublica);
    // Menús con muchos enlaces se reparten en 2 o 3 columnas en lugar de una lista larga que no cabe en pantalla
    const enlaces = new Map(cats.map((c) => [c.id, enlacesCategoria(c)]));
    const cuenta = (html) => (html.match(/<a /g) || []).length;
    const columnas = (n) => (n > 10 ? ' cols-3' : n > 6 ? ' cols-2' : '');
    bar.innerHTML = `
      <div class="nav-drop drop-todas">
        <button type="button" class="nav-drop-btn">Todas las categorías <span class="flecha">▾</span></button>
        <div class="nav-drop-menu mega">
          ${cats.map((c) => { const html = enlacesCategoria(c, true); return `<div class="menu-grupo${cuenta(html) > 9 ? ' grupo-largo' : ''}"><a class="menu-grupo-titulo" href="${hrefCat(c.id)}">${esc(c.nombre)}</a>${html}</div>`; }).join('')}
        </div>
      </div>
      ${cats.map((c) => `
        <div class="nav-drop">
          <a class="nav-drop-btn" href="${hrefCat(c.id)}">${esc(c.nombre)} <span class="flecha">▾</span></a>
          <div class="nav-drop-menu${columnas(cuenta(enlaces.get(c.id)))}">
            <a class="ver-todo" href="${hrefCat(c.id)}">Ver todo</a>
            ${enlaces.get(c.id)}
          </div>
        </div>`).join('')}
      <div class="menu-movil-extra">
        <a href="#/">Inicio</a>
        <a href="#/faq">Preguntas frecuentes</a>
        <a class="menu-contacto" href="${esc(enlaceContactoWA())}" target="_blank" rel="noopener">${SVG_WA} Contáctanos por WhatsApp</a>
      </div>`;

    // En el celular (menú desplegable) cada categoría se abre y cierra con un toque, como un acordeón
    const tactilDisp = window.matchMedia && window.matchMedia('(hover: none)').matches;
    const drops = $$('#catbar .nav-drop');
    drops.forEach((d) => {
      const btn = d.querySelector('.nav-drop-btn');
      // Escritorio: el menú se abre con el ratón (CSS). Táctil o menú del celular: el toque abre/cierra.
      btn.onclick = (e) => {
        const tactil = tactilDisp || document.body.classList.contains('menu-abierto');
        if (btn.tagName === 'A' && !tactil) return;      // enlace normal
        if (btn.tagName === 'A') e.preventDefault();
        e.stopPropagation();
        drops.forEach((x) => { if (x !== d) x.classList.remove('abierto'); });
        d.classList.toggle('abierto');
      };
      // Al elegir una opción, el menú se cierra aunque el ratón siga encima
      d.querySelector('.nav-drop-menu').onclick = (e) => { if (e.target.closest('a')) { d.classList.add('cerrado'); d.classList.remove('abierto'); } };
      d.onmouseleave = () => d.classList.remove('cerrado');
    });

    if (_cerrarShop) document.removeEventListener('click', _cerrarShop);
    _cerrarShop = (e) => { if (!e.target.closest('#catbar') && !e.target.closest('#menu-btn')) drops.forEach((x) => x.classList.remove('abierto')); };
    document.addEventListener('click', _cerrarShop);
    // Menú del celular: al elegir un destino se cierra
    bar.querySelectorAll('.nav-drop-menu a, .menu-movil-extra a').forEach((a) => a.addEventListener('click', () => menuMovil(false)));
  }

  // ===================== MENÚ DEL CELULAR (botón ☰) =====================
  // En pantallas angostas la barra de categorías se oculta y el botón la abre como panel.
  function menuMovil(abrir) {
    const btn = $('#menu-btn'); const bar = $('#catbar'); if (!btn || !bar) return;
    const abierto = typeof abrir === 'boolean' ? abrir : !document.body.classList.contains('menu-abierto');
    const fijarTop = () => { bar.style.top = `${Math.max(0, Math.round($('.topbar').getBoundingClientRect().bottom))}px`; };
    if (abierto) fijarTop();
    document.body.classList.toggle('menu-abierto', abierto);
    if (abierto) requestAnimationFrame(fijarTop); // al bloquear el scroll la cabecera puede moverse
    btn.setAttribute('aria-expanded', String(abierto));
    btn.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    if (!abierto) $$('#catbar .nav-drop').forEach((x) => x.classList.remove('abierto'));
  }
  function iniciarMenuMovil() {
    const btn = $('#menu-btn'); if (!btn) return;
    btn.onclick = () => menuMovil();
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-abierto')) { menuMovil(false); btn.focus(); } });
    window.addEventListener('hashchange', () => menuMovil(false));
    // Si la pantalla se agranda (girar el teléfono, ventana), el panel no queda abierto
    window.matchMedia('(min-width: 901px)').addEventListener?.('change', (m) => { if (m.matches) menuMovil(false); });
  }

  // Parámetros del hash: #/catalogo/merch?tipo=franelas&gen=Hombres
  function hashQuery() { return new URLSearchParams((location.hash.split('?')[1]) || ''); }
  function productoPorId(id) { return productos().find((p) => p.id === id); }

  function logoMarca(nombre) {
    const m = marcaPorNombre(nombre);
    if (m && m.logo) return `<img src="${esc(m.logo)}" alt="${esc(m.nombre)}" loading="lazy">`;
    return `<span class="sin-foto" style="font-size:1.3rem">${esc((nombre || '?').slice(0, 2).toUpperCase())}</span>`;
  }
  // Iconos SVG de trazo uniforme para el escaparate (sin depender de emojis genéricos)
  const SVG_ICONOS = {
    truck: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15v-3l2.2-4.2A2 2 0 0 1 7 6.7h6.6a2 2 0 0 1 1.7 1l1.8 3.3H20a1 1 0 0 1 1 1v3h-2"/><circle cx="7" cy="16.5" r="2.2"/><circle cx="17" cy="16.5" r="2.2"/><path d="M9.2 16.5h5.6"/></svg>',
    shock: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="3" rx="1"/><rect x="9" y="18.5" width="6" height="3" rx="1"/><path d="M12 5.5v13"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h7"/></svg>',
    gear: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    shirt: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3.5l5 3-2 3.8-2.5-1.2V20.5h-7V9.1L6 10.3 4 6.5l5-3a3 3 0 0 0 6 0z"/></svg>',
    shield: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    wrench: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    chat: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    garage: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-2v-7H6v7H4a1 1 0 0 1-1-1z"/><path d="M9 17h6"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    filter: '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="7" y1="12" x2="17" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg>',
    arrowRight: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
  };

  // ===================== VEHÍCULO ACTIVO (persistencia estilo ARB USA) =====================
  const VEH_KEY = 'jacks4wd-vehiculo-activo';
  function leerVehActivo() {
    try {
      const v = JSON.parse(localStorage.getItem(VEH_KEY) || 'null');
      return v && v.marca && v.modelo ? v : null;
    } catch { return null; }
  }
  function guardarVehActivo(v) {
    try {
      if (v && v.marca && v.modelo) localStorage.setItem(VEH_KEY, JSON.stringify(v));
      else localStorage.removeItem(VEH_KEY);
    } catch { /* sin almacenamiento */ }
  }
  function sincronizarVehDesdeURL() {
    const q = hashQuery();
    const marca = q.get('vMarca');
    const modelo = q.get('vModelo');
    if (!marca || !modelo) return leerVehActivo();
    const genNombre = q.get('vGen') || '';
    const vDef = vehiculos().find((x) => x.marca === marca && x.modelo === modelo);
    const gDef = genNombre ? (vDef?.generaciones || []).find((g) => g.nombre === genNombre) : null;
    const activo = {
      marca,
      modelo,
      genNombre: gDef ? gDef.nombre : genNombre,
      anios: gDef?.anios || [],
    };
    guardarVehActivo(activo);
    return activo;
  }
  function urlCatalogoConVeh(catId, veh) {
    const params = new URLSearchParams();
    if (veh && veh.marca && veh.modelo) {
      params.set('vMarca', veh.marca);
      params.set('vModelo', veh.modelo);
      if (veh.genNombre) params.set('vGen', veh.genNombre);
    }
    const qs = params.toString();
    return `#/catalogo/${catId}${qs ? '?' + qs : ''}`;
  }
  // Productos de un vehículo: los que son SOLO para él y los compartidos con otros vehículos
  function productosDeVehiculo(v) {
    const esDeV = (c) => c.marca === v.marca && c.modelo === v.modelo;
    const conV = productos().filter((p) => Array.isArray(p.compatibles) && p.compatibles.some(esDeV));
    return {
      soloEste: conV.filter((p) => p.compatibles.every(esDeV)),
      compartidos: conV.filter((p) => !p.compatibles.every(esDeV)),
    };
  }
  // Elimina el vehículo, los productos que eran solo suyos y su compatibilidad en los compartidos
  function eliminarVehiculoEnCascada(v) {
    const { soloEste, compartidos } = productosDeVehiculo(v);
    const fuera = new Set(soloEste.map((p) => p.id));
    catalogo.productos = productos().filter((p) => !fuera.has(p.id));
    compartidos.forEach((p) => { p.compatibles = p.compatibles.filter((c) => !(c.marca === v.marca && c.modelo === v.modelo)); });
    catalogo.vehiculos = vehiculos().filter((x) => x !== v);
    return { eliminados: soloEste.length, compartidos: compartidos.length };
  }

  function productoCompatibleConVeh(p, veh) {
    if (!veh) return true;
    // Con un vehículo elegido solo cuentan los productos asociados a él: los que no tienen
    // vehículo (faros y accesorios universales) se ven al navegar sin filtro de vehículo.
    if (!Array.isArray(p.compatibles) || !p.compatibles.length) return false;
    // Solo marca elegida (filtro instantáneo del catálogo): cualquier modelo de esa marca
    if (!veh.modelo) return p.compatibles.some((c) => c.marca === veh.marca);
    const vDef = vehiculos().find((v) => v.marca === veh.marca && v.modelo === veh.modelo);
    const gensValidas = new Set((vDef?.generaciones || []).map((g) => String(g.nombre || '').trim().toLowerCase()));
    return p.compatibles.some((c) => {
      if (c.marca !== veh.marca || c.modelo !== veh.modelo) return false;
      const vg = String(veh.genNombre || '').trim().toLowerCase();
      const cg = String(c.genNombre || '').trim().toLowerCase();
      if (vg && cg && gensValidas.has(cg)) return cg === vg;
      if (!c.anios || !c.anios.length) return true;
      if (!veh.anios || !veh.anios.length) return true;
      return c.anios.some((a) => veh.anios.includes(a));
    });
  }
  function etiquetaVehiculo(marca, modelo, genNombre = '') {
    if (!genNombre) return `${marca} ${modelo}`.trim();
    if (genNombre.toLowerCase().includes(String(modelo || '').toLowerCase())) return `${marca} ${genNombre}`.trim();
    return `${marca} ${modelo} · ${genNombre}`.trim();
  }
  function coincideAltura(alturaProd, filtroAlt) {
    if (!filtroAlt) return true;
    const a = String(alturaProd || '').trim();
    if (!a) return false;
    if (a === filtroAlt) return true;
    const m = a.match(/^(\d+(?:\.\d+)?)"?\s*-\s*(\d+(?:\.\d+)?)"?$/);
    const f = parseFloat(filtroAlt);
    if (m && Number.isFinite(f)) return f >= parseFloat(m[1]) && f <= parseFloat(m[2]);
    return false;
  }
  function extraerOpcionesAltura(listaProds) {
    const set = new Set();
    listaProds.forEach((p) => {
      const a = String(p.altura || '').trim();
      if (!a) return;
      const m = a.match(/^(\d+)\s*"?\s*-\s*(\d+)\s*"?$/);
      if (m) {
        for (let x = Number(m[1]); x <= Number(m[2]); x++) set.add(`${x}"`);
      } else {
        set.add(a);
      }
    });
    return [...set].sort((x, y) => (parseFloat(x) || 99) - (parseFloat(y) || 99));
  }

  // Renderiza el icono de una categoría: si es imagen subida → <img>, si no → SVG técnico
  function renderIconoCat(icono, catId = '') {
    if (icono && (icono.startsWith('data:image') || icono.startsWith('http') || icono.startsWith('/'))) {
      return `<img src="${esc(icono)}" style="width:28px;height:28px;object-fit:cover;border-radius:6px;vertical-align:middle" loading="lazy">`;
    }
    if (catId === 'merch') return SVG_ICONOS.shirt;
    if (catId === 'suspension') return SVG_ICONOS.shock;
    return SVG_ICONOS.gear;
  }
  // Varias fotos por producto: p.foto es la principal (tarjetas, carrito, pop-up) y p.fotosExtra las demás
  const MAX_FOTOS = 8;
  // Precio según la opción elegida (opciones.precios = { valor: precio }); si no, el precio base.
  function precioDe(p, variante) {
    const v = p?.opciones?.precios?.[variante];
    return Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : Number(p?.precio) || 0;
  }
  // Elevación en pulgadas que trae el texto de una opción: '3"' → [3,3], '2-3"' → [2,3], 'HD' → null
  function pulgadasDe(texto) {
    const m = String(texto || '').match(/(\d+(?:[.,]\d+)?)\s*(?:["”]?\s*[-–]\s*(\d+(?:[.,]\d+)?))?\s*["”]/);
    if (!m) return null;
    const a = parseFloat(m[1].replace(',', '.')); const b = m[2] ? parseFloat(m[2].replace(',', '.')) : a;
    return [Math.min(a, b), Math.max(a, b)];
  }
  // Línea corta que explica qué trae cada variante. Usa la descripción cargada en Administrar
  // (opciones.descripciones[valor]) y, si no hay, la deduce del nombre de la variante.
  function descripcionOpcion(p, v) {
    const propia = p?.opciones?.descripciones?.[v];
    if (propia) return String(propia);
    const t = String(v || '');
    const partes = [];
    const pul = p?.categoria === 'suspension' ? pulgadasDe(t) : null;
    if (pul) partes.push(pul[0] === pul[1] ? `Eleva ${pul[0]}"` : `Eleva ${pul[0]}"–${pul[1]}"`);
    if (/m[oó]dulo/i.test(t)) partes.push('bolsas de aire con módulo de control y kit de inflado');
    else if (/bolsas?\s+de\s+aire/i.test(t)) partes.push('incluye bolsas de aire traseras para carga variable');
    else if (/est[aá]ndar/i.test(t)) partes.push('kit base, sin extras');
    if (/\bsoft\b/i.test(t) && /\bmedium\b/i.test(t)) partes.push('peso original o accesorios livianos, andar cómodo');
    else if (/\blight\b|\bsoft\b/i.test(t)) partes.push('vehículo sin accesorios pesados');
    else if (/\bmedium\b/i.test(t)) partes.push('accesorios moderados (parachoques, rack)');
    else if (/\bHD\b|heavy/i.test(t)) partes.push('carga pesada: parachoques de acero, winche, equipaje');
    if (/hybrid|h[ií]brido|i-force/i.test(t)) partes.push('motor híbrido');
    else if (/di[eé]sel/i.test(t)) partes.push('motor diésel');
    if (!partes.length) return '';
    const s = partes.join(' · ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  // Rango de elevación de una lista de opciones: '2"' o '2"–5"' (vacío si ninguna dice pulgadas)
  function rangoElevacion(valores) {
    const rs = (valores || []).map(pulgadasDe).filter(Boolean);
    if (!rs.length) return '';
    const min = Math.min(...rs.map((r) => r[0])); const max = Math.max(...rs.map((r) => r[1]));
    return min === max ? `${min}"` : `${min}"–${max}"`;
  }
  // Rango de precios de un producto con opciones de distinto precio: [mínimo, máximo]
  function rangoPrecios(p) {
    const vals = (p?.opciones?.valores || []).map((v) => precioDe(p, v));
    if (!vals.length) return [Number(p?.precio) || 0, Number(p?.precio) || 0];
    return [Math.min(...vals), Math.max(...vals)];
  }
  function fotosDe(p) {
    const extra = Array.isArray(p?.fotosExtra) ? p.fotosExtra.filter(Boolean) : [];
    return [p?.foto, ...extra].filter(Boolean).filter((f, i, a) => a.indexOf(f) === i);
  }
  // ---- Fotos buscadas automáticamente (js/fotos-sugeridas.js) que esperan aprobación ----
  // La sugerencia no se muestra a los clientes: al aprobarla pasa a ser la foto del producto.
  // El resultado (aprobada / rechazada) queda en config.fotosRevision para no volver a proponerla.
  const FOTOS_SUG = typeof FOTOS_SUGERIDAS !== 'undefined' && Array.isArray(FOTOS_SUGERIDAS) ? FOTOS_SUGERIDAS : [];
  function estadosRevision() {
    const c = config();
    if (!c.fotosRevision || typeof c.fotosRevision !== 'object') c.fotosRevision = {};
    return c.fotosRevision;
  }
  function sugerenciaFoto(id) {
    const s = FOTOS_SUG.find((x) => x && x.id === id && typeof x.foto === 'string');
    const p = s && productoPorId(id);
    if (!p || p.foto) return null; // ya tiene foto (aprobada o puesta a mano)
    const e = estadosRevision()[id];
    if (e && e.foto === s.foto) return null; // esta misma foto ya fue revisada
    return s;
  }
  function fotosEnRevision() { return FOTOS_SUG.map((s) => sugerenciaFoto(s.id)).filter(Boolean); }

  function fotoHTML(p, prioridad = false) {
    // prioridad: la foto grande del producto se pide primero; las de las tarjetas, al acercarse
    if (p.foto) return prioridad
      ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" fetchpriority="high" decoding="async">`
      : `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy" decoding="async">`;
    const cat = categorias().find((c) => c.id === p.categoria);
    return `<span class="sin-foto">${renderIconoCat(cat?.icono, p.categoria)}</span>`;
  }
  function nombreSubcategoria(p) {
    if (!p || !p.subcategoria) return '';
    const cat = categorias().find((c) => c.id === p.categoria);
    return (cat?.subcategorias || []).find((s) => s.id === p.subcategoria)?.nombre || '';
  }
  // Ofertas (kits completos): precioAntes es la suma de las piezas por separado; se muestra tachado
  // y la foto lleva el sticker naranja "10% OFF".
  const enOferta = (p) => Number(p?.precioAntes) > Number(p?.precio);
  function stickerOferta(p) {
    if (!enOferta(p)) return '';
    const pct = Math.round((1 - Number(p.precio) / Number(p.precioAntes)) * 100);
    return `<span class="sticker-oferta">${esc(p.oferta || pct + '% OFF')}</span>`;
  }
  function precioAntesHTML(p) {
    return enOferta(p) ? `<s class="precio-antes" aria-label="Antes ${fmt(p.precioAntes)} USD">${fmt(p.precioAntes)}</s> ` : '';
  }
  // Esquina superior izquierda de la tarjeta: logo de la marca + etiqueta de elevación
  function etiquetasTarjeta(p) {
    const m = p.marca ? marcaPorNombre(p.marca) : null;
    const logo = m && m.logo ? `<span class="card-marca"><img src="${esc(m.logo)}" alt="${esc(m.nombre)}" loading="lazy"></span>` : '';
    const elev = p.altura ? `<span class="card-badge">Elevación ${esc(p.altura)}</span>` : '';
    return logo || elev ? `<span class="card-etiquetas">${logo}${elev}</span>` : '';
  }
  // "Aplica para": se arma con los vehículos compatibles configurados en cada producto
  // (modelo + generación, o modelo + años). aplicaA, si existe, lo reemplaza.
  function aplicaParaTexto(p) {
    if (String(p.aplicaA || '').trim()) return String(p.aplicaA).trim();
    if (!Array.isArray(p.compatibles) || !p.compatibles.length) return '';
    const partes = p.compatibles.map((c) => {
      const modelo = String(c.modelo || '').trim();
      const gen = String(c.genNombre || '').replace(/\s+/g, ' ').trim();
      if (gen) return gen.toLowerCase().includes(modelo.toLowerCase()) ? gen : `${modelo} ${gen}`;
      const anios = rangoAnios(c.anios);
      return anios ? `${modelo} ${anios}` : modelo;
    }).filter(Boolean);
    return [...new Set(partes)].join(' · ');
  }
  // Garantía por marca (dato del taller): Old Man Emu 3 años; Dobinsons, Bilstein y Eibach 2 años
  const GARANTIA_MARCA = { 'old man emu': '3 años', dobinsons: '2 años', bilstein: '2 años', eibach: '2 años' };
  function garantiaDe(p) { return GARANTIA_MARCA[String(p.marca || '').trim().toLowerCase()] || ''; }

  function tarjetaProducto(p) {
    const aplica = aplicaParaTexto(p);
    const tieneOpciones = Boolean(p.opciones && Array.isArray(p.opciones.valores) && p.opciones.valores.length);
    const [pMin, pMax] = rangoPrecios(p);
    return `<article class="card">
      <div class="foto-wrap">
        <a class="foto" href="#/producto/${esc(p.id)}" aria-label="${esc(p.nombre)}">
          ${etiquetasTarjeta(p)}
          ${stickerOferta(p)}
          ${fotoHTML(p)}
        </a>
        ${tieneOpciones
          ? `<a class="card-quick-btn" href="#/producto/${esc(p.id)}">Elegir ${esc((p.opciones.nombre || 'opción').toLowerCase())}</a>`
          : `<button type="button" class="card-quick-btn" data-quick-add="${esc(p.id)}">+ Añadir al pedido</button>`}
      </div>
      <a class="cuerpo" href="#/producto/${esc(p.id)}">
        <span class="nombre">${esc(p.nombre)}</span>
        ${aplica ? `<span class="aplica-para">Para ${esc(aplica)}</span>` : ''}
        <div class="card-pie">
          <span class="precio">${precioAntesHTML(p)}${pMin !== pMax ? '<small class="desde">Desde</small> ' : ''}${fmt(pMin)} <small class="moneda">USD</small></span>
          <span class="card-flecha" aria-hidden="true">${SVG_ICONOS.arrowRight}</span>
        </div>
      </a>
    </article>`;
  }

  // ===================== BARRA DE VEHÍCULO ESTILO ARB USA =====================
  function htmlBarraVehiculo(vehActivo, modo = 'home') {
    const marcasVeh = [...new Set(vehiculos().map((v) => v.marca).filter(Boolean))];
    const etiquetaActiva = vehActivo
      ? `${vehActivo.marca} ${vehActivo.modelo}${vehActivo.genNombre ? ' · ' + vehActivo.genNombre : ''}`
      : '';
    return `
      <div class="arb-veh-bar ${modo === 'home' ? 'en-home' : 'en-catalogo'}">
        <div class="arb-veh-top">
          <div class="arb-veh-titulo">
            <span class="arb-veh-icono">${SVG_ICONOS.truck}</span>
            <span>${vehActivo ? 'Vehículo seleccionado:' : 'Compra piezas para tu vehículo'}</span>
            ${vehActivo ? `<strong class="arb-veh-activo-pill">${esc(etiquetaActiva)}</strong>` : ''}
          </div>
          ${vehActivo ? `<button type="button" class="arb-veh-limpiar" id="vb-limpiar">Ver catálogo sin filtro ✕</button>` : ''}
        </div>
        <form class="arb-veh-form" id="vb-form">
          <label class="arb-veh-campo">
            <span class="arb-veh-label">Marca</span>
            <select id="vb-marca" aria-label="Marca del vehículo">
              <option value="">Selecciona marca</option>
              ${marcasVeh.map((m) => `<option value="${esc(m)}" ${vehActivo?.marca === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
            </select>
          </label>
          <label class="arb-veh-campo">
            <span class="arb-veh-label">Modelo</span>
            <select id="vb-modelo" aria-label="Modelo del vehículo" ${vehActivo?.marca ? '' : 'disabled'}>
              <option value="">Selecciona modelo</option>
            </select>
          </label>
          <label class="arb-veh-campo">
            <span class="arb-veh-label">Año / Generación</span>
            <select id="vb-gen" aria-label="Año o generación del vehículo" ${vehActivo?.modelo ? '' : 'disabled'}>
              <option value="">Todas las generaciones</option>
            </select>
          </label>
          <button type="submit" class="btn arb-veh-submit">${modo === 'home' ? 'Buscar piezas' : 'Filtrar piezas'}</button>
        </form>
      </div>`;
  }

  function activarBarraVehiculo(vehInicial, alCambiar, { auto = false } = {}) {
    const form = $('#vb-form');
    if (!form) return;
    const selMarca = $('#vb-marca');
    const selModelo = $('#vb-modelo');
    const selGen = $('#vb-gen');

    const poblarModelos = (marca, modeloSel = '') => {
      const modelos = vehiculos().filter((v) => v.marca === marca).map((v) => v.modelo);
      selModelo.innerHTML = '<option value="">Selecciona modelo</option>' +
        modelos.map((m) => `<option value="${esc(m)}" ${m === modeloSel ? 'selected' : ''}>${esc(m)}</option>`).join('');
      selModelo.disabled = !marca || !modelos.length;
      if (marca && !modeloSel && modelos.length === 1) selModelo.value = modelos[0];
    };

    const poblarGens = (marca, modelo, genSel = '') => {
      const v = vehiculos().find((x) => x.marca === marca && x.modelo === modelo);
      const gens = v?.generaciones || [];
      selGen.innerHTML = '<option value="">Todas las generaciones</option>' +
        gens.map((g) => {
          // Igual que en el carrusel del inicio: nombre de la generación y sus años
          const anios = rangoAnios(g.anios);
          return `<option value="${esc(g.nombre)}" ${g.nombre === genSel ? 'selected' : ''}>${esc(String(g.nombre).trim())}${anios ? ` (${esc(anios)})` : ''}</option>`;
        }).join('');
      selGen.disabled = !modelo || !gens.length;
      if (modelo && !genSel && gens.length === 1) selGen.value = gens[0].nombre;
    };

    if (vehInicial?.marca) {
      poblarModelos(vehInicial.marca, vehInicial.modelo || '');
      if (vehInicial.modelo) poblarGens(vehInicial.marca, vehInicial.modelo, vehInicial.genNombre || '');
    }

    // En el catálogo (auto) cada cambio filtra al instante; en el inicio se espera al botón.
    const aplicarAhora = (enfocar) => {
      const marca = selMarca.value;
      const modelo = selModelo.value;
      if (!marca) { guardarVehActivo(null); alCambiar(null); }
      else {
        const genNombre = modelo ? (selGen.value || '') : '';
        const vDef = vehiculos().find((x) => x.marca === marca && x.modelo === modelo);
        const gDef = genNombre ? (vDef?.generaciones || []).find((g) => g.nombre === genNombre) : null;
        const nuevo = { marca, modelo, genNombre, anios: gDef?.anios || [] };
        guardarVehActivo(nuevo); // solo se recuerda si hay modelo
        alCambiar(nuevo);
      }
      // La barra se vuelve a pintar: devolver el foco al siguiente paso
      const sig = enfocar && document.getElementById(enfocar);
      if (sig && !sig.disabled) sig.focus();
    };

    selMarca.onchange = () => {
      poblarModelos(selMarca.value, '');
      poblarGens(selMarca.value, selModelo.value, '');
      if (auto) aplicarAhora('vb-modelo');
    };
    selModelo.onchange = () => {
      poblarGens(selMarca.value, selModelo.value, '');
      if (auto) aplicarAhora('vb-gen');
    };
    selGen.onchange = () => {
      if (auto) aplicarAhora('vb-gen');
    };

    form.onsubmit = (e) => {
      e.preventDefault();
      const marca = selMarca.value;
      const modelo = selModelo.value;
      if (!marca) { toast('Selecciona la marca de tu vehículo'); selMarca.focus(); return; }
      if (!modelo) { toast('Selecciona el modelo de tu vehículo'); selModelo.focus(); return; }
      const genNombre = selGen.value || '';
      const vDef = vehiculos().find((x) => x.marca === marca && x.modelo === modelo);
      const gDef = genNombre ? (vDef?.generaciones || []).find((g) => g.nombre === genNombre) : null;
      const nuevo = { marca, modelo, genNombre, anios: gDef?.anios || [] };
      guardarVehActivo(nuevo);
      alCambiar(nuevo);
    };

    const btnLimpiar = $('#vb-limpiar');
    if (btnLimpiar) {
      btnLimpiar.onclick = () => {
        guardarVehActivo(null);
        alCambiar(null);
      };
    }
  }

  function productosDestacados() {
    const todos = productos();
    if (todos.length <= 8) return todos;
    const usados = new Set();
    const out = [];
    const tomar = (fn, max) => {
      for (const p of todos) {
        if (out.length >= 8 || max <= 0) break;
        if (!usados.has(p.id) && fn(p)) { usados.add(p.id); out.push(p); max--; }
      }
    };
    tomar((p) => p.subcategoria === 'bp51', 3);
    tomar((p) => p.subcategoria === 'mt64', 2);
    tomar((p) => p.subcategoria === 'nitrocharger', 2);
    tomar((p) => p.categoria === 'merch', 1);
    tomar(() => true, 8 - out.length);
    return out;
  }

  // ===================== INICIO (etapa superior oscura + destacados en estudio claro) =====================
  function vistaInicio() {
    const cfg = config();
    const vehs = vehiculos();
    const vehActivo = leerVehActivo();
    const catSusp = (categorias().find((c) => c.id === 'suspension') || categorias().find((c) => c.id !== 'merch') || categorias()[0] || {}).id || 'suspension';
    const heroStyle = cfg.heroFoto ? `style="--hero-bg-img: url('${esc(cfg.heroFoto)}')"` : '';
    // Se recuerda la portada para que index.html la precargue en la próxima visita (mejora el LCP)
    try { cfg.heroFoto ? localStorage.setItem('jacks4wd-portada', cfg.heroFoto) : localStorage.removeItem('jacks4wd-portada'); } catch { /* sin almacenamiento */ }
    const marcasVeh = [...new Set(vehs.map((v) => v.marca).filter(Boolean))];
    let marcaVehActiva = ''; // el carrusel arranca en "Todas"

    const htmlTarjetasVeh = (lista) => lista.map((v) => {
      const gens = v.generaciones || [];
      return `
      <article class="build-card">
        ${v.foto
          ? `<img src="${esc(v.foto)}" alt="${esc(v.marca)} ${esc(v.modelo)}" loading="lazy" decoding="async">`
          : `<span class="build-placeholder">${SVG_ICONOS.truck}</span>`}
        <div class="build-titulo-overlay">
          <span class="build-marca">${esc(v.marca)}</span>
          <span class="build-modelo">${esc(v.modelo)}</span>
        </div>
        <div class="build-drawer" aria-label="Año o generación de ${esc(v.marca)} ${esc(v.modelo)}">
          ${gens.length
            ? gens.map((g, gi) => {
              const anios = rangoAnios(g.anios);
              return `
              <button type="button" class="build-gen-btn" data-marca="${esc(v.marca)}" data-modelo="${esc(v.modelo)}" data-gen="${gi}">
                <span class="build-gen-nombre">${esc(g.nombre)}</span>
                ${anios ? `<span class="build-gen-anios">${esc(anios)}</span>` : `<span class="build-gen-flecha" aria-hidden="true">${SVG_ICONOS.arrowRight}</span>`}
              </button>`;
            }).join('')
            : `<button type="button" class="build-gen-btn" data-marca="${esc(v.marca)}" data-modelo="${esc(v.modelo)}" data-gen="-1">
                <span class="build-gen-nombre">Ver kits</span>
                <span class="build-gen-flecha" aria-hidden="true">${SVG_ICONOS.arrowRight}</span>
              </button>`}
        </div>
      </article>`;
    }).join('') || '<p class="vacio">Aún no hay vehículos configurados.</p>';

    const vehsIniciales = marcaVehActiva ? vehs.filter((v) => v.marca === marcaVehActiva) : vehs;

    $('#vista').innerHTML = `
      <div class="home-oscuro">
        <div class="home-contenedor">
          <section class="hero" ${heroStyle}>
            <div class="hero-contenido">
              <h1>${esc(cfg.heroTitulo)}</h1>
              <p>${esc(cfg.heroSubtitulo)}</p>
              <div class="hero-acciones">
                <a class="btn-hero-primary" href="#/" data-scroll="seccion-shop">Elegir mi vehículo</a>
                <a class="btn-hero-ghost" href="#/catalogo/${esc(catSusp)}">Ver suspensiones</a>
              </div>
            </div>
          </section>

          <div class="trust-band">
            <div class="trust-item">
              <div class="trust-icono">${SVG_ICONOS.wrench}</div>
              <div>
                <div class="trust-titulo">Especialistas 4x4</div>
                <div class="trust-desc">Asesoría real, no bots</div>
              </div>
            </div>
            <div class="trust-item">
              <div class="trust-icono">${SVG_ICONOS.shield}</div>
              <div>
                <div class="trust-titulo">Producto garantizado</div>
                <div class="trust-desc">Solo marcas reconocidas</div>
              </div>
            </div>
            <div class="trust-item">
              <div class="trust-icono">${SVG_ICONOS.chat}</div>
              <div>
                <div class="trust-titulo">Pedidos por WhatsApp</div>
                <div class="trust-desc">Respuesta rápida y directa</div>
              </div>
            </div>
            <div class="trust-item">
              <div class="trust-icono">${SVG_ICONOS.garage}</div>
              <div>
                <div class="trust-titulo">Instalación disponible</div>
                <div class="trust-desc">Retiro e instalación en el taller</div>
              </div>
            </div>
          </div>

          <section class="seccion" id="seccion-shop">
            <div class="seccion-head">
              <h2>Compra por vehículo</h2>
              <a href="#/catalogo/${esc(catSusp)}">Ver catálogo de suspensiones →</a>
            </div>
            ${marcasVeh.length > 1 ? `
            <div class="build-marcas-tabs" id="veh-marcas-tabs" role="tablist" aria-label="Marca del vehículo">
              <button type="button" class="build-marca-tab ${!marcaVehActiva ? 'on' : ''}" data-vmarca="">
                <span>Todas</span><span class="build-marca-cnt">${vehs.length}</span>
              </button>
              ${marcasVeh.map((m) => {
                const cnt = vehs.filter((v) => v.marca === m).length;
                return `<button type="button" class="build-marca-tab ${m === marcaVehActiva ? 'on' : ''}" data-vmarca="${esc(m)}">
                  <span>${esc(m)}</span><span class="build-marca-cnt">${cnt}</span>
                </button>`;
              }).join('')}
            </div>` : ''}
            <div class="build-carrusel">
              <button type="button" class="build-flecha build-flecha-prev" id="veh-prev" aria-label="Vehículos anteriores" aria-controls="vehiculos-home">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <div class="build-track" id="vehiculos-home" role="region" aria-label="Vehículos" tabindex="0">
                ${htmlTarjetasVeh(vehsIniciales)}
              </div>
              <button type="button" class="build-flecha build-flecha-next" id="veh-next" aria-label="Más vehículos" aria-controls="vehiculos-home">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </section>
        </div>
      </div>

      <div class="home-claro">
        <div class="home-contenedor">
          <section class="seccion home-destacados">
            <div class="seccion-head"><h2>Productos destacados</h2><a href="#/catalogo/all">Ver todo →</a></div>
            <div class="grid">${productosDestacados().map((p) => tarjetaProducto(p, vehActivo)).join('') || '<p class="vacio">No hay productos todavía.</p>'}</div>
          </section>
        </div>
      </div>`;

    const tabsMarcas = $('#veh-marcas-tabs');
    if (tabsMarcas) {
      tabsMarcas.onclick = (e) => {
        const b = e.target.closest('[data-vmarca]');
        if (!b) return;
        marcaVehActiva = b.dataset.vmarca || '';
        $$('#veh-marcas-tabs .build-marca-tab').forEach((x) => x.classList.toggle('on', x === b));
        const filtrados = marcaVehActiva ? vehs.filter((v) => v.marca === marcaVehActiva) : vehs;
        const track = $('#vehiculos-home');
        track.innerHTML = htmlTarjetasVeh(filtrados);
        track.scrollLeft = 0;
        actualizarFlechasVeh();
      };
    }

    // ---- Carrusel de vehículos: flechas que avanzan una "página" visible ----
    const trackVeh = $('#vehiculos-home');
    const btnPrev = $('#veh-prev');
    const btnNext = $('#veh-next');
    function actualizarFlechasVeh() {
      if (!trackVeh) return;
      const max = trackVeh.scrollWidth - trackVeh.clientWidth;
      const hayDesborde = max > 4;
      trackVeh.parentElement.classList.toggle('con-desborde', hayDesborde);
      btnPrev.disabled = !hayDesborde || trackVeh.scrollLeft <= 4;
      btnNext.disabled = !hayDesborde || trackVeh.scrollLeft >= max - 4;
    }
    if (trackVeh) {
      const paso = (dir) => {
        const card = trackVeh.querySelector('.build-card');
        const gap = parseFloat(getComputedStyle(trackVeh).columnGap) || 0;
        const ancho = card ? card.getBoundingClientRect().width + gap : trackVeh.clientWidth;
        const visibles = Math.max(1, Math.floor((trackVeh.clientWidth + gap) / ancho));
        trackVeh.scrollBy({ left: dir * ancho * visibles, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      };
      btnPrev.onclick = () => paso(-1);
      btnNext.onclick = () => paso(1);
      let raf = 0;
      trackVeh.addEventListener('scroll', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(actualizarFlechasVeh);
      }, { passive: true });
      if (window.__vehResize) window.removeEventListener('resize', window.__vehResize);
      window.__vehResize = actualizarFlechasVeh;
      window.addEventListener('resize', actualizarFlechasVeh, { passive: true });
      trackVeh.querySelectorAll('img').forEach((im) => im.addEventListener('load', actualizarFlechasVeh, { once: true }));
      actualizarFlechasVeh();
    }

    const gridVeh = trackVeh;
    if (gridVeh) {
      gridVeh.onclick = (e) => {
        const btn = e.target.closest('.build-gen-btn');
        if (!btn) {
          const card = e.target.closest('.build-card');
          if (card) {
            const yaAbierta = card.classList.contains('abierto');
            $$('#vehiculos-home .build-card').forEach((c) => c.classList.remove('abierto'));
            if (!yaAbierta) card.classList.add('abierto');
          }
          return;
        }
        const v = vehiculos().find((x) => x.marca === btn.dataset.marca && x.modelo === btn.dataset.modelo);
        const gi = Number(btn.dataset.gen);
        const g = gi >= 0 ? v?.generaciones?.[gi] : null;
        const elegido = {
          marca: btn.dataset.marca,
          modelo: btn.dataset.modelo,
          genNombre: g?.nombre || '',
          anios: g?.anios || [],
        };
        guardarVehActivo(elegido);
        location.hash = urlCatalogoConVeh(catSusp, elegido);
      };
    }

    $$('[data-scroll]').forEach((a) => {
      a.onclick = (e) => {
        e.preventDefault();
        document.getElementById(a.dataset.scroll)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  }

  function rangoAnios(anios) {
    const a = [...(anios || [])].sort((x, y) => x - y);
    if (!a.length) return '';
    if (a.length === 1) return String(a[0]);
    const rangos = []; let ini = a[0], prev = a[0];
    for (let i = 1; i < a.length; i++) {
      if (a[i] === prev + 1) { prev = a[i]; continue; }
      rangos.push(ini === prev ? String(ini) : `${ini}–${prev}`); ini = a[i]; prev = a[i];
    }
    rangos.push(ini === prev ? String(ini) : `${ini}–${prev}`);
    return rangos.join(', ');
  }

  // ===================== CATÁLOGO (2 columnas estilo ARB USA) =====================
  function vistaCatalogo(categoria) {
    if (categoria === 'merch') { vistaMerch(); return; }
    const cats = categorias().filter(categoriaPublica);
    const catsAutomotriz = cats.filter((c) => c.id !== 'merch');
    const esTodo = categoria === 'all' || !cats.some((c) => c.id === categoria);
    const cat = esTodo ? null : cats.find((c) => c.id === categoria);

    const q = hashQuery();
    // Desde el menú por marca (…?marca=X sin vehículo en la URL) se muestra TODO el catálogo de esa
    // marca: el vehículo recordado no se aplica, o la marca se descartaba si no tenía kits para él.
    const vistaPorMarca = Boolean(q.get('marca')) && !q.get('vMarca');
    let vehActivo = vistaPorMarca ? null : sincronizarVehDesdeURL();
    let selSub = q.get('sub') || '';
    let selMarca = q.get('marca') || '';
    let selAltura = q.get('altura') || '';
    let orden = 'destacados';
    let sidebarAbiertoMovil = false;

    const subDefInicial = selSub && cat ? (cat.subcategorias || []).find((s) => s.id === selSub) : null;
    if (selSub && cat && !subDefInicial) selSub = '';

    const titulo = esTodo ? 'Catálogo 4x4' : (cat?.nombre || 'Catálogo');
    const subTexto = esTodo
      ? 'Suspensiones, repuestos y accesorios de alto rendimiento para tu 4x4.'
      : (cat?.texto || 'Piezas garantizadas e instalación especializada en nuestro taller.');

    $('#vista').innerHTML = `
      <nav class="breadcrumb" id="cat-breadcrumb"></nav>
      <div class="cat-hero">
        <h1 id="cat-titulo">${esc(titulo)}</h1>
        <p>${esc(subTexto)}</p>
      </div>

      <div id="cat-veh-slot"></div>

      <div class="arb-plp">
        <button type="button" class="btn ghost arb-toggle-filtros" id="btn-toggle-filtros">
          ${SVG_ICONOS.filter} <span>Filtrar productos</span>
        </button>
        <aside class="arb-sidebar" id="arb-sidebar" aria-label="Filtros de catálogo"></aside>
        <div class="arb-main">
          <div class="arb-toolbar">
            <div class="arb-toolbar-izq">
              <span class="arb-conteo" id="arb-conteo">0 resultados</span>
              <div class="arb-chips-activos" id="arb-chips"></div>
            </div>
            <label class="arb-orden-wrap">
              <span>Ordenar por</span>
              <select id="arb-orden" aria-label="Ordenar productos">
                <option value="destacados">Destacados</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="nombre-asc">Nombre: A–Z</option>
              </select>
            </label>
          </div>
          <div id="arb-resultados"></div>
        </div>
      </div>`;

    const baseCategoriaVeh = () => productos().filter((p) => {
      if (esTodo) {
        if (p.categoria === 'merch') return false;
      } else if (p.categoria !== categoria) {
        return false;
      }
      return productoCompatibleConVeh(p, vehActivo);
    });

    const renderBarraSuperior = () => {
      const subObj = selSub && cat ? (cat.subcategorias || []).find((s) => s.id === selSub) : null;
      const vehTxt = vehActivo ? etiquetaVehiculo(vehActivo.marca, vehActivo.modelo, vehActivo.genNombre) : '';
      $('#cat-breadcrumb').innerHTML = `
        <a href="#/">Inicio</a><span>›</span>
        ${subObj
          ? `<a href="${urlCatalogoConVeh(categoria, vehActivo)}">${esc(titulo)}</a><span>›</span><strong>${esc(subObj.nombre)}</strong>`
          : `<strong>${esc(titulo)}</strong>`}
        ${vehTxt ? `<span>›</span><strong>${esc(vehTxt)}</strong>` : ''}`;

      $('#cat-titulo').textContent = vehTxt ? `${titulo} · ${vehTxt}` : titulo;
      $('#cat-veh-slot').innerHTML = htmlBarraVehiculo(vehActivo, 'catalogo');
      activarBarraVehiculo(vehActivo, (nuevoVeh) => {
        vehActivo = nuevoVeh;
        renderTodo();
      }, { auto: true });
    };

    const renderSidebarYResultados = () => {
      const poolBase = baseCategoriaVeh();
      const subsCat = cat?.subcategorias || [];

      // Conteos por categoría (respetando el vehículo activo)
      const conteoTodo = productos().filter((p) => p.categoria !== 'merch' && productoCompatibleConVeh(p, vehActivo)).length;
      const conteosCat = Object.fromEntries(catsAutomotriz.map((c) => [
        c.id,
        productos().filter((p) => p.categoria === c.id && productoCompatibleConVeh(p, vehActivo)).length,
      ]));

      // Pool tras subcategoría para calcular marcas y elevaciones disponibles
      const poolSub = selSub ? poolBase.filter((p) => p.subcategoria === selSub) : poolBase;
      const marcasDisp = [...new Set(poolSub.map((p) => p.marca).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
      const alturasDisp = extraerOpcionesAltura(poolSub);

      if (selMarca && !marcasDisp.includes(selMarca)) selMarca = '';
      if (selAltura && !alturasDisp.includes(selAltura)) selAltura = '';

      const hayFiltrosFacet = Boolean(selSub || selMarca || selAltura);

      $('#arb-sidebar').innerHTML = `
        <div class="arb-sidebar-head">
          <span>Filtrar por</span>
          ${hayFiltrosFacet ? '<button type="button" class="arb-reset-link" id="arb-limpiar-facets">Limpiar</button>' : ''}
        </div>

        <div class="arb-facet">
          <div class="arb-facet-titulo">Categoría</div>
          <div class="arb-facet-lista">
            <a class="arb-cat-link ${esTodo ? 'on' : ''}" href="${urlCatalogoConVeh('all', vehActivo)}">
              <span>Todas las piezas</span><span class="arb-count">${conteoTodo}</span>
            </a>
            ${catsAutomotriz.map((c) => `
              <a class="arb-cat-link ${!esTodo && c.id === categoria ? 'on' : ''}" href="${urlCatalogoConVeh(c.id, vehActivo)}">
                <span>${esc(c.nombre)}</span><span class="arb-count">${conteosCat[c.id] || 0}</span>
              </a>`).join('')}
            ${cats.some((c) => c.id === 'merch') ? `
              <a class="arb-cat-link" href="#/catalogo/merch">
                <span>Merch oficial</span><span class="arb-count">${productos().filter((p) => p.categoria === 'merch').length}</span>
              </a>` : ''}
          </div>
        </div>

        ${marcasDisp.length ? `
        <div class="arb-facet">
          <div class="arb-facet-titulo">Marca</div>
          <div class="arb-facet-lista">
            ${marcasDisp.map((m) => {
              const cnt = poolSub.filter((p) => coincideAltura(p.altura, selAltura) && p.marca === m).length;
              const activo = selMarca === m;
              return `<button type="button" class="arb-check-btn ${activo ? 'on' : ''}" data-f-marca="${esc(m)}">
                <span class="arb-box">${activo ? SVG_ICONOS.check : ''}</span>
                <span class="arb-check-txt">${esc(m)}</span>
                <span class="arb-count">${cnt}</span>
              </button>`;
            }).join('')}
          </div>
        </div>` : ''}

        ${subsCat.length ? `
        <div class="arb-facet">
          <div class="arb-facet-titulo">${categoria === 'suspension' ? 'Línea' : 'Subcategoría'}</div>
          <div class="arb-facet-lista">
            ${subsCat.map((s) => {
              const cnt = poolBase.filter((p) => (!selMarca || p.marca === selMarca) && coincideAltura(p.altura, selAltura) && p.subcategoria === s.id).length;
              const activo = selSub === s.id;
              return `<button type="button" class="arb-check-btn ${activo ? 'on' : ''}" data-f-sub="${esc(s.id)}">
                <span class="arb-box">${activo ? SVG_ICONOS.check : ''}</span>
                <span class="arb-check-txt">${esc(s.nombre)}</span>
                <span class="arb-count">${cnt}</span>
              </button>`;
            }).join('')}
          </div>
        </div>` : ''}

        ${alturasDisp.length ? `
        <div class="arb-facet">
          <div class="arb-facet-titulo">Elevación</div>
          <div class="arb-facet-lista">
            ${alturasDisp.map((alt) => {
              const cnt = poolSub.filter((p) => (!selMarca || p.marca === selMarca) && coincideAltura(p.altura, alt)).length;
              const activo = selAltura === alt;
              return `<button type="button" class="arb-check-btn ${activo ? 'on' : ''}" data-f-altura="${esc(alt)}">
                <span class="arb-box">${activo ? SVG_ICONOS.check : ''}</span>
                <span class="arb-check-txt">${esc(alt)}</span>
                <span class="arb-count">${cnt}</span>
              </button>`;
            }).join('')}
          </div>
        </div>` : ''}`;

      // Filtrado final y ordenamiento
      let lista = poolSub.slice();
      if (selMarca) lista = lista.filter((p) => p.marca === selMarca);
      if (selAltura) lista = lista.filter((p) => coincideAltura(p.altura, selAltura));

      if (orden === 'precio-asc') lista.sort((a, b) => (Number(a.precio) || 0) - (Number(b.precio) || 0));
      else if (orden === 'precio-desc') lista.sort((a, b) => (Number(b.precio) || 0) - (Number(a.precio) || 0));
      else if (orden === 'nombre-asc') lista.sort((a, b) => String(a.nombre || '').localeCompare(String(b.nombre || ''), 'es'));

      $('#arb-conteo').textContent = `${lista.length} ${lista.length === 1 ? 'resultado' : 'resultados'}`;

      // Chips activos
      const chips = [];
      if (vehActivo) {
        chips.push(`<button type="button" class="arb-chip" data-quitar="veh">${esc(vehActivo.marca + ' ' + vehActivo.modelo + (vehActivo.genNombre ? ' · ' + vehActivo.genNombre : ''))} ✕</button>`);
      }
      if (selSub) {
        const sn = subsCat.find((s) => s.id === selSub)?.nombre || selSub;
        chips.push(`<button type="button" class="arb-chip" data-quitar="sub">${esc(sn)} ✕</button>`);
      }
      if (selMarca) chips.push(`<button type="button" class="arb-chip" data-quitar="marca">${esc(selMarca)} ✕</button>`);
      if (selAltura) chips.push(`<button type="button" class="arb-chip" data-quitar="altura">Elevación ${esc(selAltura)} ✕</button>`);
      $('#arb-chips').innerHTML = chips.join('');

      // Grilla de resultados
      const caja = $('#arb-resultados');
      if (!lista.length) {
        caja.innerHTML = `
          <div class="arb-vacio">
            <h3>No encontramos piezas con estos filtros</h3>
            <p>${vehActivo
              ? `Aún no hemos cargado piezas en ${esc(titulo.toLowerCase())} para ${esc(vehActivo.marca + ' ' + vehActivo.modelo + (vehActivo.genNombre ? ' ' + vehActivo.genNombre : ''))}. Consúltanos por WhatsApp o revisa el catálogo general.`
              : 'Prueba quitando alguno de los filtros seleccionados o escríbenos directo por WhatsApp.'}</p>
            <div class="arb-vacio-acciones">
              ${(vehActivo || hayFiltrosFacet) ? '<button type="button" class="btn" id="arb-vacio-reset">Ver todos los productos</button>' : ''}
              <a class="btn wa" href="https://wa.me/${esc(CFG?.whatsapp || '')}" target="_blank" rel="noopener">Consultar por WhatsApp</a>
            </div>
          </div>`;
        const btnReset = $('#arb-vacio-reset');
        if (btnReset) {
          btnReset.onclick = () => {
            selSub = ''; selMarca = ''; selAltura = '';
            vehActivo = null; guardarVehActivo(null);
            renderTodo();
          };
        }
      } else {
        caja.innerHTML = `<div class="arb-grid">${lista.map((p) => tarjetaProducto(p, vehActivo)).join('')}</div>`;
      }
    };

    const renderTodo = () => {
      renderBarraSuperior();
      renderSidebarYResultados();
    };

    $('#arb-sidebar').onclick = (e) => {
      if (e.target.closest('#arb-limpiar-facets')) {
        selSub = ''; selMarca = ''; selAltura = '';
        renderSidebarYResultados();
        return;
      }
      const bSub = e.target.closest('[data-f-sub]');
      if (bSub) { selSub = selSub === bSub.dataset.fSub ? '' : bSub.dataset.fSub; renderSidebarYResultados(); return; }
      const bMarca = e.target.closest('[data-f-marca]');
      if (bMarca) { selMarca = selMarca === bMarca.dataset.fMarca ? '' : bMarca.dataset.fMarca; renderSidebarYResultados(); return; }
      const bAlt = e.target.closest('[data-f-altura]');
      if (bAlt) { selAltura = selAltura === bAlt.dataset.fAltura ? '' : bAlt.dataset.fAltura; renderSidebarYResultados(); }
    };

    $('#arb-chips').onclick = (e) => {
      const c = e.target.closest('[data-quitar]');
      if (!c) return;
      if (c.dataset.quitar === 'veh') { vehActivo = null; guardarVehActivo(null); renderTodo(); return; }
      if (c.dataset.quitar === 'sub') selSub = '';
      if (c.dataset.quitar === 'marca') selMarca = '';
      if (c.dataset.quitar === 'altura') selAltura = '';
      renderSidebarYResultados();
    };

    $('#arb-orden').onchange = (e) => {
      orden = e.target.value;
      renderSidebarYResultados();
    };

    $('#btn-toggle-filtros').onclick = () => {
      sidebarAbiertoMovil = !sidebarAbiertoMovil;
      $('#arb-sidebar').classList.toggle('abierto', sidebarAbiertoMovil);
    };

    renderTodo();
    // La sugerencia de mesetas ya no salta al elegir vehículo: aparece al elegir un kit (ficha o carrito).
  }

  // ===================== MERCH (menú lateral por tipo + Hombres/Mujeres) =====================
  const GENEROS = ['Hombres', 'Mujeres'];
  const MERCH_TIPOS_DEF = [
    { id: 'franelas', nombre: 'Franelas', generos: true },
    { id: 'stickers', nombre: 'Stickers', generos: false },
    { id: 'jerseys', nombre: 'Jerseys', generos: true },
    { id: 'chaquetas', nombre: 'Chaquetas', generos: true },
  ];
  function merchTipos() {
    const c = config();
    if (!Array.isArray(c.merchTipos)) c.merchTipos = MERCH_TIPOS_DEF.map((t) => ({ ...t }));
    return c.merchTipos;
  }

  function vistaMerch() {
    const tipos = merchTipos();
    const todos = productos().filter((p) => p.categoria === 'merch');
    const qm = hashQuery();
    let selTipo = tipos.some((t) => t.id === qm.get('tipo')) ? qm.get('tipo') : '';   // id del tipo ('' = todo)
    let selGen = selTipo && GENEROS.includes(qm.get('gen')) ? qm.get('gen') : '';    // 'Hombres' | 'Mujeres' | ''
    const abiertos = new Set(); // grupos con submenú desplegado
    if (selTipo && tipos.find((t) => t.id === selTipo)?.generos) abiertos.add(selTipo);

    $('#vista').innerHTML = `
      <nav class="breadcrumb"><a href="#/">Inicio</a><span>›</span><strong>Merch</strong></nav>
      <div class="cat-hero">
        <h1>Merch</h1>
        <p>${esc(categorias().find((c) => c.id === 'merch')?.texto || 'Ropa y stickers del taller')}</p>
      </div>
      <div class="merch-layout">
        <aside class="merch-menu" id="merch-menu">
          <div class="merch-menu-titulo">Tipo de producto</div>
          <button type="button" class="merch-item on" data-tipo="" data-gen="">Todo</button>
          ${tipos.map((t) => `
            <div class="merch-grupo" data-grupo="${esc(t.id)}">
              <button type="button" class="merch-item" data-tipo="${esc(t.id)}" data-gen="">
                <span>${esc(t.nombre)}</span>${t.generos ? '<span class="merch-flecha">▾</span>' : ''}
              </button>
              ${t.generos ? `<div class="merch-sub">${GENEROS.map((g) => `<button type="button" class="merch-item sub" data-tipo="${esc(t.id)}" data-gen="${g}">${g}</button>`).join('')}</div>` : ''}
            </div>`).join('')}
        </aside>
        <div class="merch-contenido">
          <div class="seccion-head"><h2 id="merch-titulo">Todo el merch</h2></div>
          <div id="merch-lista"></div>
        </div>
      </div>`;

    const pintar = () => {
      let lista = todos;
      if (selTipo) lista = lista.filter((p) => p.tipo === selTipo);
      if (selGen) lista = lista.filter((p) => !p.genero || p.genero === 'Unisex' || p.genero === selGen);
      const t = tipos.find((x) => x.id === selTipo);
      $('#merch-titulo').textContent = t ? `${t.nombre}${selGen ? ' · ' + selGen : ''}` : 'Todo el merch';
      $('#merch-lista').innerHTML = lista.length
        ? `<div class="grid">${lista.map((p) => tarjetaProducto(p, null)).join('')}</div>`
        : '<p class="vacio">Aún no hay productos en esta sección.</p>';
      $$('#merch-menu .merch-item').forEach((b) => b.classList.toggle('on', (b.dataset.tipo || '') === selTipo && (b.dataset.gen || '') === selGen));
      $$('#merch-menu .merch-grupo').forEach((g) => g.classList.toggle('abierto', abiertos.has(g.dataset.grupo)));
    };

    $('#merch-menu').onclick = (e) => {
      const b = e.target.closest('.merch-item'); if (!b) return;
      const tipo = b.dataset.tipo || '';
      const gen = b.dataset.gen || '';
      const def = tipos.find((t) => t.id === tipo);
      if (def && def.generos) {
        // Clic en el título: abre o repliega el submenú. Clic en Hombres/Mujeres: lo mantiene abierto.
        if (!gen && abiertos.has(tipo)) abiertos.delete(tipo); else abiertos.add(tipo);
      } else {
        abiertos.clear();
      }
      selTipo = tipo;
      selGen = gen;
      pintar();
    };
    pintar();
  }

  // ===================== DETALLE =====================
  // Ficha técnica: lista p.specs ([{ k, v }]) + garantía de la marca si la ficha no la trae
  function fichaTecnicaHTML(p) {
    const filas = (Array.isArray(p.specs) ? p.specs : []).filter((s) => s && String(s.k || '').trim() && String(s.v || '').trim());
    const garantia = garantiaDe(p);
    if (garantia && (p.categoria === 'suspension' || p.categoria === 'partes') && !filas.some((s) => /garant/i.test(s.k))) {
      filas.push({ k: 'Garantía', v: garantia });
    }
    if (!filas.length) return '';
    return `<div class="ficha-tecnica">
      <div class="tabla-compat-titulo">Especificaciones técnicas</div>
      <dl class="ficha-tecnica-lista">
        ${filas.map((s) => `<div class="ficha-tecnica-fila"><dt>${esc(s.k)}</dt><dd>${esc(s.v)}</dd></div>`).join('')}
      </dl>
    </div>`;
  }

  function vistaProducto(id) {
    const p = productoPorId(id);
    if (!p) { $('#vista').innerHTML = '<p class="vacio">Producto no encontrado.</p>'; return; }
    const cat = categorias().find((c) => c.id === p.categoria);
    const vehActivo = leerVehActivo();
    const subNom = nombreSubcategoria(p);
    const esCompatVeh = vehActivo && Array.isArray(p.compatibles) && p.compatibles.length && productoCompatibleConVeh(p, vehActivo);
    // Variantes como tarjetas seleccionables (radio): nombre, precio y una línea que explica la versión
    const opciones = p.opciones && p.opciones.valores && p.opciones.valores.length
      ? `<fieldset class="opciones">
          <legend>${esc(p.opciones.nombre || 'Opción')}</legend>
          <div class="opciones-grid ${p.opciones.valores.some((v) => descripcionOpcion(p, v)) ? '' : 'compacta'}">
          ${p.opciones.valores.map((v, i) => {
            const desc = descripcionOpcion(p, v);
            return `<label class="opcion-card">
              <input type="radio" name="opcion" value="${esc(v)}" ${i === 0 ? 'checked' : ''}>
              <span class="opcion-cuerpo">
                <span class="opcion-fila"><span class="opcion-nombre">${esc(v)}</span>${p.opciones.precios?.[v] ? `<span class="opcion-precio">${fmt(precioDe(p, v))}</span>` : ''}</span>
                ${desc ? `<span class="opcion-desc">${esc(desc)}</span>` : ''}
              </span>
            </label>`;
          }).join('')}
          </div>
        </fieldset>`
      : '';
    const compat = (p.compatibles && p.compatibles.length)
      ? `<div class="tabla-compat-wrap">
          <div class="tabla-compat-titulo">Compatibilidad de vehículo</div>
          <div class="tabla-compat">
            ${p.compatibles.map((c) => `
              <div class="tabla-compat-fila">
                <span class="tabla-compat-veh">${esc(c.marca)} ${esc(c.modelo)}</span>
                <span class="tabla-compat-anios">${esc(c.genNombre || rangoAnios(c.anios) || 'Todas las generaciones')}</span>
              </div>`).join('')}
          </div>
        </div>`
      : '';
    $('#vista').innerHTML = `
      <nav class="breadcrumb"><a href="#/">Inicio</a><span>›</span><a href="${p.categoria === 'merch' ? '#/catalogo/merch' : urlCatalogoConVeh(p.categoria, vehActivo)}">${esc(cat?.nombre || p.categoria)}</a><span>›</span><strong>${esc(p.nombre)}</strong></nav>
      <div class="detalle seccion">
        <div class="detalle-galeria">
          <div class="foto" id="detalle-foto-principal">${stickerOferta(p)}${fotoHTML(p, true)}</div>
          ${fotosDe(p).length > 1 ? `
          <div class="detalle-miniaturas" role="group" aria-label="Fotos del producto">
            ${fotosDe(p).map((src, i) => `
              <button type="button" class="detalle-mini ${i === 0 ? 'on' : ''}" data-foto-idx="${i}" aria-label="Ver foto ${i + 1} de ${fotosDe(p).length}" aria-pressed="${i === 0}">
                <img src="${esc(src)}" alt="" loading="lazy">
              </button>`).join('')}
          </div>` : ''}
        </div>
        <div>
          <h1>${esc(p.nombre)}</h1>
          ${aplicaParaTexto(p) ? `<p class="aplica-para aplica-para-detalle">Para ${esc(aplicaParaTexto(p))}</p>` : ''}
          ${(p.marca || subNom || p.altura || esCompatVeh) ? `<div class="detalle-specs">
            ${p.marca ? `<span class="spec-tag">Marca: ${esc(p.marca)}</span>` : ''}
            ${subNom ? `<span class="spec-tag">Línea: ${esc(subNom)}</span>` : ''}
            ${p.altura ? `<span class="spec-tag" id="spec-elevacion">Elevación: ${esc(rangoElevacion([p.opciones?.valores?.[0]]) || p.altura)}</span>` : ''}
            ${esCompatVeh ? `<span class="spec-tag spec-ok">Compatible: ${esc(vehActivo.marca + ' ' + vehActivo.modelo + (vehActivo.genNombre ? ' ' + vehActivo.genNombre : ''))}</span>` : ''}
          </div>` : ''}
          <div class="precio" id="detalle-precio">${precioAntesHTML(p)}${fmt(precioDe(p, p.opciones?.valores?.[0]))} <small class="moneda">USD</small></div>
          ${enOferta(p) ? `<p class="ahorro-oferta">Ahorras ${fmt(p.precioAntes - p.precio)} USD comprando el kit completo</p>` : ''}
          ${opciones}
          ${String(p.descripcion || '').trim() ? `<div class="desc">${String(p.descripcion).trim().split(/\n{2,}/).map((par) => `<p>${esc(par).replace(/\n/g, '<br>')}</p>`).join('')}</div>` : ''}
          ${fichaTecnicaHTML(p)}
          ${compat}
          <button class="btn grande" id="btn-add">Añadir al pedido</button>
        </div>
      </div>`;
    const opcionElegida = () => $('#vista input[name="opcion"]:checked')?.value;
    $('#btn-add').onclick = () => agregarAlCarrito(p.id, opcionElegida());
    $$('#vista input[name="opcion"]').forEach((r) => (r.onchange = () => {
      const v = opcionElegida();
      $('#detalle-precio').innerHTML = `${precioAntesHTML(p)}${fmt(precioDe(p, v))} <small class="moneda">USD</small>`;
      const tag = $('#spec-elevacion');
      if (tag) tag.textContent = `Elevación: ${rangoElevacion([v]) || p.altura}`;
    }));
    // Galería: las miniaturas cambian la foto grande
    const listaFotos = fotosDe(p);
    $$('#vista .detalle-mini').forEach((b) => (b.onclick = () => {
      const i = Number(b.dataset.fotoIdx);
      const img = $('#detalle-foto-principal img');
      if (img && listaFotos[i]) img.src = listaFotos[i];
      $$('#vista .detalle-mini').forEach((x) => {
        const on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-pressed', String(on));
      });
    }));
    if (p.categoria === 'suspension' && !/con\s+mesetas/i.test(p.nombre || '')) {
      evaluarPopupMesetas({ modo: 'producto', prod: p, veh: vehActivo });
    }
  }

  // ===================== PREGUNTAS FRECUENTES (FAQ) & POP-UP DE MESETAS =====================
  function faqs() {
    const c = config();
    if (!Array.isArray(c.faqs) || !c.faqs.length) {
      c.faqs = CONFIG_DEF.faqs.map((f) => ({ ...f }));
    }
    return c.faqs;
  }
  function faqMesetasId() {
    const lista = faqs();
    return (lista.find((f) => f.esMesetas) || lista.find((f) => f.id === 'faq-mesetas') || lista[0] || {}).id || '';
  }
  function vistaFAQ() {
    const lista = faqs();
    const q = hashQuery();
    const focoId = q.get('tema') === 'mesetas' ? faqMesetasId() : (q.get('id') || '');
    $('#vista').innerHTML = `
      <nav class="breadcrumb"><a href="#/">Inicio</a><span>›</span><strong>Preguntas frecuentes</strong></nav>
      <div class="cat-hero">
        <h1>Preguntas frecuentes</h1>
        <p>Respuestas técnicas de nuestro taller sobre suspensiones, geometría de alineación, instalación y pedidos.</p>
      </div>
      <div class="faq-lista" id="faq-lista">
        ${lista.map((f, idx) => {
          const abierto = focoId ? f.id === focoId : idx === 0;
          const destacado = focoId && f.id === focoId;
          return `
          <details class="faq-item ${destacado ? 'destacado' : ''}" id="faq-${esc(f.id)}" ${abierto ? 'open' : ''}>
            <summary class="faq-pregunta">
              <span>${esc(f.pregunta)}</span>
              <span class="faq-icono" aria-hidden="true">+</span>
            </summary>
            <div class="faq-respuesta">
              <p>${esc(f.respuesta).replace(/\n/g, '<br>')}</p>
            </div>
          </details>`;
        }).join('') || '<p class="vacio">Aún no hay preguntas frecuentes registradas.</p>'}
      </div>`;

    if (focoId && document.getElementById && typeof setTimeout === 'function') {
      setTimeout(() => {
        document.getElementById('faq-' + focoId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }

  const _mesetasOmitidas = new Set();
  // Minimizado: se recuerda durante la visita para no tapar la página en cada vista
  const MESETAS_MIN_KEY = 'jacks4wd-mesetas-min';
  // '1' = minimizado, '0' = el cliente lo abrió a propósito, sin valor = según la pantalla
  const mesetasEstadoGuardado = () => { try { return sessionStorage.getItem(MESETAS_MIN_KEY); } catch { return null; } };
  const guardarMesetasMinimizado = (v) => { try { sessionStorage.setItem(MESETAS_MIN_KEY, v ? '1' : '0'); } catch { /* sin almacenamiento */ } };
  // La sugerencia flotante empieza siempre como una pestaña pequeña para no tapar la ficha;
  // solo se abre sola si el cliente ya la abrió antes en esta visita.
  function mesetasMinimizado(modo) {
    if (modo === 'carrito') return false; // en el carrito va dentro de la página, no flota
    return mesetasEstadoGuardado() !== '0';
  }
  function cerrarPopupMesetas() {
    const el = document.getElementById ? document.getElementById('mesetas-popup') : null;
    if (el && typeof el.remove === 'function') el.remove();
    if (document.body && document.body.classList) document.body.classList.remove('con-mesetas');
  }
  // Escape minimiza la sugerencia abierta (no la descarta)
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const caja = document.getElementById('mesetas-popup');
      if (caja && !caja.classList.contains('minimizado') && !caja.classList.contains('en-linea')) document.getElementById('mesetas-minimizar')?.click();
    });
  }
  function carritoTieneMesetas() {
    return carrito.some((x) => {
      const p = productoPorId(x.id);
      return p && (p.subcategoria === 'mesetas' || /mesetas\s+superiores|brazos\s+de\s+control\s+superiores/i.test(p.nombre || ''));
    });
  }
  // Mesetas superiores sugeridas para el kit: primero las de la misma marca del kit (OME con OME,
  // Dobinsons con Dobinsons…); si esa marca no tiene mesetas para el vehículo, todas las opciones
  // disponibles para ese carro. Devuelve una lista (vacía si el vehículo no usa mesetas cargadas).
  function buscarMesetasSugeridas({ prod = null, veh = null, prodsCarrito = [] } = {}) {
    // Cualquier meseta nueva entra sola: basta con subcategoría "Mesetas" (o el nombre lo dice),
    // la marca y los vehículos compatibles cargados en Administrar.
    const esMeseta = (p) => p.subcategoria === 'mesetas' ||
      (p.categoria === 'partes' && /mesetas|brazos\s+de\s+control\s+superiores/i.test(p.nombre || ''));
    const mesetas = productos().filter((p) => esMeseta(p) && p.categoria !== 'suspension' &&
      Array.isArray(p.compatibles) && p.compatibles.length && !/inferior/i.test(p.nombre || ''));
    if (!mesetas.length) return [];
    // El vehículo activo solo cuenta si el kit elegido (o alguno del carrito) es para ese vehículo;
    // si no, se sugieren las mesetas de los vehículos del propio kit.
    const kits = prod ? [prod] : prodsCarrito;
    if (veh && kits.length && !kits.some((k) => Array.isArray(k.compatibles) && k.compatibles.length && productoCompatibleConVeh(k, veh))) veh = null;
    let candidatas = veh ? mesetas.filter((m) => productoCompatibleConVeh(m, veh)) : [];
    if (!candidatas.length) {
      const norm = (s) => String(s || '').trim().toLowerCase();
      candidatas = mesetas.filter((m) => kits.some((k) => (k.compatibles || []).some((comp) => m.compatibles.some((mc) =>
        mc.marca === comp.marca && mc.modelo === comp.modelo &&
        (!mc.genNombre || !comp.genNombre || norm(mc.genNombre) === norm(comp.genNombre))))));
    }
    // Marca normalizada: ignora mayúsculas, espacios y signos, y entiende "OME" = "Old Man Emu".
    const ALIAS_MARCA = { ome: 'oldmanemu', arb: 'oldmanemu', dobinson: 'dobinsons' };
    const marcaNorm = (s) => { const n = String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); return ALIAS_MARCA[n] || n; };
    const marcasKit = new Set(kits.map((k) => marcaNorm(k.marca)).filter(Boolean));
    // Camburg no fabrica kits de suspensión: sus mesetas son una segunda opción para cualquier kit
    // del vehículo, sin importar la marca del kit. Van siempre al final.
    const UNIVERSALES = new Set(['camburg']);
    const universales = candidatas.filter((m) => UNIVERSALES.has(marcaNorm(m.marca)));
    const propias = candidatas.filter((m) => !UNIVERSALES.has(marcaNorm(m.marca)));
    const mismaMarca = propias.filter((m) => marcasKit.has(marcaNorm(m.marca)));
    return [...(mismaMarca.length ? mismaMarca : propias), ...universales];
  }

  function evaluarPopupMesetas(ctx = {}) {
    cerrarPopupMesetas();
    if (carritoTieneMesetas()) return;
    const { modo, prod = null, veh = null } = ctx;
    let claveOmitir = '';
    let prodsSusp = [];

    if (modo === 'carrito') {
      prodsSusp = carrito.map((x) => productoPorId(x.id)).filter((p) => p && p.categoria === 'suspension' && !/con\s+mesetas/i.test(p.nombre || ''));
      if (!prodsSusp.length) return;
      claveOmitir = 'carrito::' + prodsSusp.map((p) => p.id).sort().join(',');
    } else if (modo === 'producto' && prod) {
      claveOmitir = 'prod::' + prod.id;
    } else if (modo === 'catalogo' && veh) {
      claveOmitir = `cat::${veh.marca}::${veh.modelo}::${veh.genNombre || ''}`;
    } else {
      return;
    }

    if (_mesetasOmitidas.has(claveOmitir)) return;

    const sugeridas = buscarMesetasSugeridas({ prod, veh, prodsCarrito: prodsSusp });
    if (!sugeridas.length) return; // solo se sugiere en vehículos que tienen mesetas cargadas
    const tieneOpciones = (m) => !!(m.opciones && Array.isArray(m.opciones.valores) && m.opciones.valores.length);
    const vehRef = veh
      ? etiquetaVehiculo(veh.marca, veh.modelo, veh.genNombre)
      : (prod?.compatibles?.length === 1 ? `${prod.compatibles[0].marca} ${prod.compatibles[0].modelo}` : '');

    if (!document.body || !document.createElement) return;
    const caja = document.createElement('aside');
    caja.id = 'mesetas-popup';
    caja.className = 'mesetas-popup' + (mesetasMinimizado(modo) ? ' minimizado' : '');
    caja.setAttribute('role', 'dialog');
    caja.setAttribute('aria-label', 'Sugerencia de brazos de control superiores');
    caja.innerHTML = `
      <button type="button" class="mesetas-pestana" id="mesetas-expandir" aria-expanded="false" aria-controls="mesetas-cuerpo">
        <span class="mesetas-icono">${SVG_ICONOS.wrench}</span>
        <span>Mesetas recomendadas</span>
        <span class="mesetas-pestana-cant">${sugeridas.length}</span>
        <svg class="mesetas-pestana-flecha" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
      </button>
      <div class="mesetas-cuerpo" id="mesetas-cuerpo">
      <div class="mesetas-controles">
        <button type="button" class="mesetas-cerrar" id="mesetas-minimizar" aria-label="Minimizar sugerencia" title="Minimizar">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>
        </button>
        <button type="button" class="mesetas-cerrar" id="mesetas-cerrar" aria-label="Cerrar sugerencia" title="Cerrar">✕</button>
      </div>
      <div class="mesetas-encabezado">
        <span class="mesetas-icono">${SVG_ICONOS.wrench}</span>
        <strong>Mesetas recomendadas</strong>
      </div>
      <p class="mesetas-texto">Con el kit elevado${vehRef ? ` en tu <strong>${esc(vehRef)}</strong>` : ''}, las mesetas superiores corrigen la alineación y protegen las rótulas.</p>
      <div class="mesetas-lista">
      ${sugeridas.map((m, i) => {
        const [pMin, pMax] = rangoPrecios(m);
        const precioTxt = pMin !== pMax ? `Desde ${fmt(pMin)} USD` : `${fmt(pMin)} USD`;
        // Separador antes de la primera meseta Camburg cuando hay mesetas de la marca del kit antes
        const esCamburg = /camburg/i.test(m.marca || '');
        const separador = esCamburg && i > 0 && !/camburg/i.test(sugeridas[i - 1].marca || '')
          ? '<p class="mesetas-texto mesetas-opciones-titulo mesetas-otra">Otra opción: Camburg</p>' : '';
        return `${separador}
        <div class="mesetas-prod">
          <a class="mesetas-prod-foto" href="#/producto/${esc(m.id)}" tabindex="-1" aria-hidden="true">${fotoHTML(m)}</a>
          <div class="mesetas-prod-info">
            <a class="mesetas-prod-nombre" href="#/producto/${esc(m.id)}">${esc(m.nombre)}</a>
            <span class="mesetas-prod-precio">${precioTxt}</span>
          </div>
          ${tieneOpciones(m)
            ? `<a class="btn small mesetas-prod-btn" href="#/producto/${esc(m.id)}">Elegir</a>`
            : `<button type="button" class="btn small mesetas-prod-btn" data-meseta-add="${esc(m.id)}" aria-label="Añadir ${esc(m.nombre)} al carrito">+ Añadir</button>`}
        </div>`;
      }).join('')}
      </div>
      <div class="mesetas-acciones">
        <button type="button" class="btn small ghost" id="mesetas-btn-faq">¿Por qué?</button>
      </div>
      </div>`;
    // En el carrito la sugerencia va debajo del resumen (no tapa "Pedir por WhatsApp");
    // en las demás vistas flota en la esquina.
    const vistaEl = modo === 'carrito' ? document.getElementById('vista') : null;
    if (vistaEl) {
      caja.classList.add('en-linea');
      caja.querySelector('#mesetas-minimizar')?.setAttribute('hidden', '');
      vistaEl.appendChild(caja);
    } else {
      document.body.appendChild(caja);
      document.body.classList.add('con-mesetas');
    }

    const btnExpandir = document.getElementById('mesetas-expandir');
    const btnMinimizar = document.getElementById('mesetas-minimizar');
    const fijarMinimizado = (min, guardar = true) => {
      caja.classList.toggle('minimizado', min);
      btnExpandir.setAttribute('aria-expanded', String(!min));
      if (guardar) guardarMesetasMinimizado(min);
    };
    fijarMinimizado(caja.classList.contains('minimizado'), false);
    btnMinimizar.onclick = () => { fijarMinimizado(true); btnExpandir.focus(); };
    btnExpandir.onclick = () => { fijarMinimizado(false); btnMinimizar.focus(); };

    const btnCerrar = document.getElementById('mesetas-cerrar');
    if (btnCerrar) {
      btnCerrar.onclick = () => {
        _mesetasOmitidas.add(claveOmitir);
        cerrarPopupMesetas();
      };
    }
    caja.querySelectorAll('[data-meseta-add]').forEach((b) => {
      b.onclick = () => {
        agregarAlCarrito(b.dataset.mesetaAdd);
        cerrarPopupMesetas();
        if (modo === 'carrito') vistaCarrito();
      };
    });
    caja.querySelectorAll('.mesetas-prod a').forEach((a) => { a.addEventListener('click', () => cerrarPopupMesetas()); });
    const btnFaq = document.getElementById('mesetas-btn-faq');
    if (btnFaq) {
      btnFaq.onclick = () => {
        cerrarPopupMesetas();
        location.hash = '#/faq?tema=mesetas';
      };
    }
  }

  // ===================== CARRITO =====================
  function agregarAlCarrito(id, variante) {
    const p = productoPorId(id); if (!p) return;
    const clave = id + (variante ? '::' + variante : '');
    const existente = carrito.find((x) => x.clave === clave);
    if (existente) existente.cant++;
    else carrito.push({ clave, id, variante: variante || '', cant: 1 });
    guardarCarrito();
    toast('Añadido al carrito');
    // Al elegir un kit de suspensión, sugerir sus mesetas (si el vehículo las usa)
    if (p.categoria === 'suspension' && !/con\s+mesetas/i.test(p.nombre || '')) {
      evaluarPopupMesetas({ modo: 'producto', prod: p, veh: leerVehActivo() });
    }
  }
  function vistaCarrito() {
    const desc = clienteRegistrado();
    if (!carrito.length) {
      $('#vista').innerHTML = `<h1>Tu pedido</h1><p class="vacio">Tu pedido está vacío.</p><div style="text-align:center"><a class="btn" href="#/catalogo/all">Ver productos</a></div>`;
      return;
    }
    const total = carrito.reduce((a, x) => { const p = productoPorId(x.id); return a + (p ? precioDe(p, x.variante) : 0) * x.cant; }, 0);
    const conDesc = desc ? total * (1 - desc.desc / 100) : total;
    $('#vista').innerHTML = `
      <h1>Tu pedido</h1>
      ${desc ? `<div class="banner-descuento">Hola${desc.nombre ? ' ' + esc(desc.nombre) : ''}: eres cliente registrado, ${desc.desc}% de descuento aplicado.</div>` : ''}
      <div class="carrito-lista">
        ${carrito.map((x) => {
          const p = productoPorId(x.id);
          if (!p) return '';
          return `<div class="carrito-item">
            <div class="foto">${fotoHTML(p)}</div>
            <div class="info">
              <div class="nombre">${esc(p.nombre)}</div>
              ${x.variante ? `<div class="var">${esc(x.variante)}</div>` : ''}
              <div class="cant">
                <button type="button" data-dec="${esc(x.clave)}" aria-label="Disminuir cantidad">−</button><span>${x.cant}</span><button type="button" data-inc="${esc(x.clave)}" aria-label="Aumentar cantidad">+</button>
              </div>
            </div>
            <div class="precio">${fmt(precioDe(p, x.variante) * x.cant)}</div>
            <button type="button" class="carrito-quitar" data-del="${esc(x.clave)}" aria-label="Eliminar ${esc(p.nombre)} del carrito" title="Eliminar del carrito">✕</button>
          </div>`;
        }).join('')}
      </div>
      <div class="resumen">
        <div class="fila"><span>Subtotal</span><span>${fmt(total)}</span></div>
        ${desc ? `<div class="fila"><span>Descuento (${desc.desc}%)</span><span>−${fmt(total - conDesc)}</span></div>` : ''}
        <div class="total"><span>Total</span><span>${fmt(conDesc)}</span></div>
        <fieldset class="pago-opciones" style="margin-top:12px">
          <legend>Forma de pago</legend>
          <label><input type="radio" name="pago" value="Pago Móvil" checked> Pago Móvil</label>
          <label><input type="radio" name="pago" value="Zelle"> Zelle</label>
          <label><input type="radio" name="pago" value="Efectivo al retirar"> Efectivo al retirar en el taller</label>
        </fieldset>
        <button class="btn wa grande" id="btn-pedir" style="width:100%">Pedir por WhatsApp</button>
      </div>`;
    $$('#vista .cant button').forEach((b) => (b.onclick = () => {
      const x = carrito.find((i) => i.clave === b.dataset.dec || i.clave === b.dataset.inc);
      if (!x) return;
      if (b.dataset.dec !== undefined) { x.cant = Math.max(0, x.cant - 1); if (x.cant === 0) carrito = carrito.filter((i) => i !== x); }
      else x.cant++;
      guardarCarrito(); vistaCarrito();
    }));
    $$('#vista [data-del]').forEach((b) => (b.onclick = () => {
      carrito = carrito.filter((i) => i.clave !== b.dataset.del);
      guardarCarrito();
      vistaCarrito();
    }));
    $('#btn-pedir').onclick = () => pedirWhatsApp(conDesc);
    evaluarPopupMesetas({ modo: 'carrito', veh: leerVehActivo() });
  }
  function pedirWhatsApp(total) {
    const pago = $('input[name="pago"]:checked')?.value || 'Pago Móvil';
    const desc = clienteRegistrado();
    const lineas = carrito.map((x) => {
      const p = productoPorId(x.id);
      return `• ${p.nombre}${x.variante ? ' (' + x.variante + ')' : ''} x${x.cant} — ${fmt(precioDe(p, x.variante) * x.cant)}`;
    }).join('\n');
    const mensaje = `Hola ${CFG.nombre}! Quiero hacer un pedido:\n\n${lineas}\n\nTotal: ${fmt(total)} USD\nPago: ${pago}\n${desc ? 'Cliente registrado (descuento aplicado).\n' : ''}\nMi nombre es: `;
    window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener');
  }

  // ===================== ADMINISTRACIÓN =====================
  let sesionAdmin = null;
  // El buscador y el filtro de productos del admin se recuerdan entre redibujados (al guardar un
  // producto se vuelve a pintar el panel; antes se vaciaban y había que buscar de nuevo).
  const filtroProdAdmin = { q: '', filtro: '' };
  function refrescarAdmin() {
    const y = window.scrollY;
    vistaAdmin();
    window.scrollTo(0, y);
  }

  async function loginAdmin(email, clave) {
    if (!NUBE || !NUBE.url || !NUBE.clave) throw new Error('No hay conexión configurada.');
    const r = await fetch(`${NUBE.url}/auth/v1/token?grant_type=password`, {
      method: 'POST', headers: { apikey: NUBE.clave, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: clave }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error_description || d.msg || 'No se pudo iniciar sesión');
    // Verificar que sea admin
    const perfil = await fetch(`${NUBE.url}/rest/v1/perfiles?select=rol&id=eq.${d.user.id}`, {
      headers: { apikey: NUBE.clave, Authorization: 'Bearer ' + d.access_token, 'Content-Type': 'application/json' },
    }).then((x) => x.json());
    if (!perfil.length || perfil[0].rol !== 'admin') throw new Error('Este usuario no es administrador.');
    return { access_token: d.access_token, refresh_token: d.refresh_token, expira: Date.now() + (Number(d.expires_in) || 3600) * 1000, email: d.user.email };
  }
  // La sesión de Supabase dura ~1 hora: antes de guardar se renueva si está por vencer,
  // para que un administrador que deja la página abierta no vea guardados que fallan.
  async function asegurarSesion() {
    if (!sesionAdmin) throw new Error('Inicia sesión primero.');
    if (sesionAdmin.expira && sesionAdmin.expira - Date.now() > 120000) return;
    if (!sesionAdmin.refresh_token) return;
    const r = await fetch(`${NUBE.url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST', headers: { apikey: NUBE.clave, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: sesionAdmin.refresh_token }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.access_token) throw new Error('La sesión venció. Sal y vuelve a entrar en Administrar para guardar.');
    Object.assign(sesionAdmin, { access_token: d.access_token, refresh_token: d.refresh_token || sesionAdmin.refresh_token, expira: Date.now() + (Number(d.expires_in) || 3600) * 1000 });
  }

  // ===================== FOTOS EN SUPABASE STORAGE =====================
  // Las fotos van como archivos en el bucket "tienda-fotos" (supabase/tienda-fotos.sql) y el
  // catálogo solo guarda su enlace. Así el catálogo pesa poco y cada foto carga cuando se ve.
  const BUCKET_FOTOS = 'tienda-fotos';
  let storageNoDisponible = false; // se marca si falta ejecutar el SQL del bucket
  const esFotoIncrustada = (s) => typeof s === 'string' && s.startsWith('data:image/');
  const urlFotoNube = (ruta) => `${NUBE.url}/storage/v1/object/public/${BUCKET_FOTOS}/${ruta}`;
  async function huellaTexto(s) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, '0')).join('');
  }
  function dataUrlABlob(d) {
    const [cab, b64] = d.split(',');
    const mime = (cab.match(/^data:(image\/[a-z+]+);base64$/i) || [])[1] || 'image/jpeg';
    const bin = atob(b64 || '');
    const u = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return new Blob([u], { type: mime });
  }
  async function subirFotoNube(dataUrl, carpeta) {
    const blob = dataUrlABlob(dataUrl);
    const ext = blob.type === 'image/png' ? 'png' : blob.type === 'image/webp' ? 'webp' : 'jpg';
    // Nombre por contenido: la misma foto nunca se sube dos veces y el enlace no cambia
    const ruta = `${carpeta}/${await huellaTexto(dataUrl)}.${ext}`;
    const r = await fetch(`${NUBE.url}/storage/v1/object/${BUCKET_FOTOS}/${ruta}`, {
      method: 'POST',
      headers: { apikey: NUBE.clave, Authorization: 'Bearer ' + sesionAdmin.access_token, 'Content-Type': blob.type, 'x-upsert': 'true', 'cache-control': 'max-age=31536000' },
      body: blob,
    });
    if (!r.ok) {
      const t = await r.text().catch(() => '');
      // Sesión vencida ≠ almacenamiento no disponible (antes se confundían y las fotos se quedaban incrustadas)
      if (/jwt|expired|token/i.test(t)) throw new Error('La sesión venció. Sal y vuelve a entrar en Administrar para guardar.');
      if (/bucket not found|row-level security/i.test(t) || r.status === 404) storageNoDisponible = true;
      throw new Error(t || `Error ${r.status} al subir la foto`);
    }
    return urlFotoNube(ruta);
  }
  // Sube a Storage todas las fotos que sigan incrustadas en el catálogo y las cambia por su enlace
  async function moverFotosANube(alAvanzar = () => {}) {
    const tareas = [];
    const anotar = (obj, clave, carpeta) => { if (obj && esFotoIncrustada(obj[clave])) tareas.push({ obj, clave, carpeta }); };
    (catalogo.productos || []).forEach((p) => {
      anotar(p, 'foto', 'productos');
      (Array.isArray(p.fotosExtra) ? p.fotosExtra : []).forEach((_, i) => anotar(p.fotosExtra, i, 'productos'));
    });
    (catalogo.vehiculos || []).forEach((v) => anotar(v, 'foto', 'vehiculos'));
    (catalogo.marcas || []).forEach((m) => anotar(m, 'logo', 'marcas'));
    anotar(catalogo.config, 'heroFoto', 'portada');
    if (!tareas.length || storageNoDisponible) return { subidas: 0, pendientes: tareas.length };
    // La misma foto (mismo contenido) se sube una sola vez aunque aparezca en varios productos
    const enCurso = new Map();
    const subir = (dato, carpeta) => {
      if (!enCurso.has(dato)) enCurso.set(dato, subirFotoNube(dato, carpeta));
      return enCurso.get(dato);
    };
    let subidas = 0;
    let errorSesion = null;
    // Hasta 4 fotos a la vez: más rápido sin saturar la conexión
    let i = 0;
    const trabajador = async () => {
      while (i < tareas.length && !storageNoDisponible && !errorSesion) {
        const t = tareas[i++];
        const dato = t.obj[t.clave];
        try {
          const url = await subir(dato, t.carpeta);
          if (t.obj[t.clave] === dato) t.obj[t.clave] = url; // si se cambió mientras subía, no se pisa
          subidas++;
          alAvanzar(subidas, tareas.length);
        } catch (e) {
          if (/sesión venció/i.test(e.message)) errorSesion = e;
        }
      }
    };
    await Promise.all([trabajador(), trabajador(), trabajador(), trabajador()]);
    if (errorSesion) throw errorSesion;
    return { subidas, pendientes: tareas.length - subidas };
  }

  // ---- Sección "Cambios en revisión": lotes preparados fuera de la tienda (js/cambios-pendientes.js) ----
  // Cada lote trae precios, nombres, "aplica para", descripciones, fichas técnicas, productos y
  // vehículos nuevos. Nada se aplica hasta que el administrador lo revisa y pulsa "Aplicar".
  // Lo ya aplicado queda en config.cambiosAplicados[idLote].
  const LOTES_CAMBIOS = typeof CAMBIOS_PENDIENTES !== 'undefined' && Array.isArray(CAMBIOS_PENDIENTES) ? CAMBIOS_PENDIENTES : [];
  const CAMPOS_CAMBIO = ['nombre', 'aplicaA', 'precio', 'altura', 'descripcion', 'specs'];
  function lotesPendientes() {
    const hechos = config().cambiosAplicados || {};
    return LOTES_CAMBIOS.filter((l) => l && l.id && !hechos[l.id]);
  }
  function filasDeLote(l) {
    const filas = [];
    const texto = (v) => (Array.isArray(v) ? v.map((s) => `${s.k}: ${s.v}`).join(' · ') : String(v ?? ''));
    (l.vehiculos || []).forEach((v) => {
      if (!vehiculos().some((x) => x.marca === v.marca && x.modelo === v.modelo)) filas.push({ prod: `${v.marca} ${v.modelo}`, campo: 'Vehículo nuevo', antes: '—', despues: (v.generaciones || []).map((g) => g.nombre).join(', ') || 'Sí' });
    });
    (l.productos || []).forEach((c) => {
      const p = productoPorId(c.id);
      if (!p) { filas.push({ prod: c.id, campo: '⚠ Producto no encontrado', antes: '', despues: '' }); return; }
      CAMPOS_CAMBIO.forEach((k) => {
        if (c[k] === undefined) return;
        if (texto(p[k]) === texto(c[k])) return;
        filas.push({ prod: p.nombre, campo: k === 'aplicaA' ? 'Aplica para' : k === 'specs' ? 'Ficha técnica' : k.charAt(0).toUpperCase() + k.slice(1), antes: texto(p[k]) || '—', despues: texto(c[k]) });
      });
      Object.entries(c.precios || {}).forEach(([op, val]) => {
        const actual = p.opciones?.precios?.[op];
        if (actual === undefined) { filas.push({ prod: p.nombre, campo: `⚠ Opción "${op}" no existe`, antes: '', despues: fmt(val) }); return; }
        if (Number(actual) !== Number(val)) filas.push({ prod: p.nombre, campo: `Precio · ${op}`, antes: fmt(actual), despues: fmt(val) });
      });
    });
    (l.nuevos || []).forEach((n) => {
      if (!productoPorId(n.id)) filas.push({ prod: n.nombre, campo: 'Producto nuevo', antes: '—', despues: `${fmt(n.precio)} USD${n.aplicaA ? ' · Para ' + n.aplicaA : ''}` });
    });
    return filas;
  }
  function aplicarLote(l) {
    (l.vehiculos || []).forEach((v) => {
      if (!vehiculos().some((x) => x.marca === v.marca && x.modelo === v.modelo)) catalogo.vehiculos.push(JSON.parse(JSON.stringify(v)));
    });
    (l.productos || []).forEach((c) => {
      const p = productoPorId(c.id);
      if (!p) return;
      CAMPOS_CAMBIO.forEach((k) => { if (c[k] !== undefined) p[k] = JSON.parse(JSON.stringify(c[k])); });
      const precios = Object.entries(c.precios || {});
      if (precios.length && p.opciones && p.opciones.precios) {
        precios.forEach(([op, val]) => { if (p.opciones.precios[op] !== undefined) p.opciones.precios[op] = Number(val); });
        p.precio = Math.min(...Object.values(p.opciones.precios).map(Number).filter((n) => n > 0));
      }
    });
    (l.nuevos || []).forEach((n) => { if (!productoPorId(n.id)) catalogo.productos.push(JSON.parse(JSON.stringify(n))); });
    const c = config();
    if (!c.cambiosAplicados || typeof c.cambiosAplicados !== 'object') c.cambiosAplicados = {};
    c.cambiosAplicados[l.id] = new Date().toISOString().slice(0, 10);
  }
  function pintarCambiosPendientes() {
    const sec = $('#sec-cambios');
    if (!sec) return;
    const lotes = lotesPendientes();
    sec.hidden = !lotes.length;
    if (!lotes.length) { sec.innerHTML = ''; return; }
    sec.innerHTML = `
      <div class="seccion-head"><h2>Cambios en revisión</h2></div>
      <p class="hint" style="margin-top:-6px">Preparados fuera de la tienda. Los clientes no ven nada hasta que pulses <strong>Aplicar</strong>.</p>
      ${lotes.map((l) => {
        const filas = filasDeLote(l);
        return `<div class="card cambios-lote">
          <div class="cambios-lote-cab">
            <div><strong>${esc(l.titulo || l.id)}</strong><span class="hint"> · ${filas.length} cambio(s)${l.fecha ? ' · ' + esc(l.fecha) : ''}</span>
            ${l.nota ? `<p class="hint" style="margin:4px 0 0">${esc(l.nota)}</p>` : ''}</div>
            <button type="button" class="btn small" data-aplicar-lote="${esc(l.id)}">Aplicar todo</button>
          </div>
          <details class="cambios-detalle"><summary>Ver el detalle</summary>
            <div class="cambios-tabla-wrap"><table class="cambios-tabla">
              <thead><tr><th>Producto</th><th>Qué cambia</th><th>Antes</th><th>Después</th></tr></thead>
              <tbody>${filas.map((f) => `<tr><td>${esc(f.prod)}</td><td>${esc(f.campo)}</td><td>${esc(f.antes)}</td><td>${esc(f.despues)}</td></tr>`).join('')}</tbody>
            </table></div>
          </details>
        </div>`;
      }).join('')}`;
    $$('#sec-cambios [data-aplicar-lote]').forEach((b) => (b.onclick = async () => {
      const l = LOTES_CAMBIOS.find((x) => x.id === b.dataset.aplicarLote);
      if (!l) return;
      b.disabled = true; b.textContent = 'Aplicando…';
      aplicarLote(l);
      guardarCatalogoLocal();
      refrescarAdmin();
      const st = $('#admin-estado');
      try { await guardarCatalogoNube(); if (st) st.textContent = `✅ Cambios aplicados y guardados: ${l.titulo || l.id}`; }
      catch (err) { if (st) st.textContent = '❌ No se pudo guardar en la nube: ' + err.message; }
    }));
  }

  // ---- Sección "Fotos en revisión" del administrador ----
  function pintarRevisionFotos() {
    const sec = $('#sec-revision');
    if (!sec) return;
    const lista = fotosEnRevision();
    sec.hidden = !lista.length;
    if (!lista.length) { sec.innerHTML = ''; return; }
    const enlaceSeguro = (u) => (/^https?:\/\//i.test(String(u || '')) ? u : '');
    sec.innerHTML = `
      <div class="seccion-head"><h2>Fotos en revisión</h2></div>
      <p class="hint" style="margin-top:-6px">${lista.length} foto(s) buscadas automáticamente. Los clientes no las ven hasta que las apruebes. Abre las fuentes para comparar.</p>
      <div class="revision-grid">
        ${lista.map((s) => {
          const p = productoPorId(s.id);
          const veh = (p.compatibles || []).map((c) => `${c.marca} ${c.modelo}${c.genNombre ? ' · ' + String(c.genNombre).trim() : ''}`).join(', ') || 'Sin vehículo asociado';
          const fuentes = (Array.isArray(s.fuentes) ? s.fuentes : []).map(enlaceSeguro).filter(Boolean);
          return `
          <article class="revision-card">
            <a class="revision-foto" href="${esc(s.foto)}" target="_blank" rel="noopener" title="Ver en grande">
              <img src="${esc(s.foto)}" alt="Foto sugerida para ${esc(p.nombre)}" loading="lazy">
            </a>
            <div class="revision-info">
              <span class="badge-revision">En revisión</span>
              <strong>${esc(p.nombre)}</strong>
              <span class="hint">${esc(p.marca || '')} · ${esc(veh)}</span>
              ${s.nota ? `<p class="revision-nota">${esc(s.nota)}</p>` : ''}
              ${fuentes.length ? `<div class="revision-fuentes">Fuentes: ${fuentes.map((u, i) => `<a href="${esc(u)}" target="_blank" rel="noopener nofollow">${i + 1}</a>`).join(' · ')}</div>` : ''}
            </div>
            <div class="revision-acciones">
              <button type="button" class="btn small" data-aprobar-foto="${esc(s.id)}">Aprobar</button>
              <button type="button" class="btn small ghost" data-rechazar-foto="${esc(s.id)}">Rechazar</button>
            </div>
          </article>`;
        }).join('')}
      </div>`;

    const hoy = new Date().toISOString().slice(0, 10);
    const guardar = async (msg) => {
      guardarCatalogoLocal();
      refrescarAdmin();
      try { await guardarCatalogoNube(); const st = $('#admin-estado'); if (st) st.textContent = msg; }
      catch (err) { const st = $('#admin-estado'); if (st) st.textContent = '❌ No se pudo guardar en la nube: ' + err.message; }
    };
    $$('#sec-revision [data-aprobar-foto]').forEach((b) => (b.onclick = async () => {
      const id = b.dataset.aprobarFoto;
      const s = sugerenciaFoto(id); const p = productoPorId(id);
      if (!s || !p) return;
      b.disabled = true; b.textContent = 'Aprobando…';
      try {
        // Se copia la imagen al producto; al guardar se sube a Storage como cualquier otra foto.
        // Primero desde la propia tienda; si está abierta desde un archivo de la computadora
        // (file://, donde el navegador bloquea la lectura), desde la dirección pública.
        const bajar = async (url) => { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.blob(); };
        let blob;
        try { blob = await bajar(s.foto); }
        catch { blob = await bajar(new URL(s.foto, CFG?.urlPublica || 'https://jacks4wd.com/').href); }
        if (!blob.type.startsWith('image/')) throw new Error('El archivo sugerido no es una imagen.');
        p.foto = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(new Error('No se pudo leer la imagen.')); fr.readAsDataURL(blob); });
        estadosRevision()[id] = { estado: 'aprobada', foto: s.foto, fecha: hoy };
        await guardar(`✅ Foto aprobada: ${p.nombre}`);
      } catch (err) { b.disabled = false; b.textContent = 'Aprobar'; alert(err.message); }
    }));
    $$('#sec-revision [data-rechazar-foto]').forEach((b) => (b.onclick = async () => {
      const id = b.dataset.rechazarFoto;
      const s = sugerenciaFoto(id); const p = productoPorId(id);
      if (!s || !p) return;
      estadosRevision()[id] = { estado: 'rechazada', foto: s.foto, fuentes: s.fuentes || [], fecha: hoy };
      await guardar(`Foto rechazada: ${p.nombre}. No se volverá a proponer.`);
    }));
  }

  // Los guardados van en fila: si se pide guardar mientras otro está en curso (p. ej. aprobar
  // varias fotos seguidas), se hace UN guardado más al terminar, que incluye todos los cambios.
  // Antes se lanzaban en paralelo, se pisaban y el contador de fotos no terminaba nunca.
  let colaGuardado = Promise.resolve();
  let guardadoEnEspera = null;
  function guardarCatalogoNube() {
    if (guardadoEnEspera) return guardadoEnEspera;
    const p = colaGuardado.catch(() => {}).then(() => { guardadoEnEspera = null; return guardarCatalogoNubeAhora(); });
    guardadoEnEspera = p;
    colaGuardado = p;
    return p;
  }
  async function guardarCatalogoNubeAhora() {
    if (!sesionAdmin) throw new Error('Inicia sesión primero.');
    if (!catalogoDeNube) throw new Error('No se pudo leer el catálogo de la nube al abrir la tienda. Recarga la página con conexión antes de guardar, para no sobrescribir los productos de la nube.');
    await asegurarSesion();
    storageNoDisponible = false; // se vuelve a comprobar en cada guardado
    const estado = () => document.getElementById('admin-estado');
    const { pendientes } = await moverFotosANube((n, total) => { const s = estado(); if (s) s.textContent = `⏳ Subiendo fotos al almacenamiento: ${n} de ${total}…`; });
    const s0 = estado();
    if (storageNoDisponible) {
      if (s0) s0.textContent = 'ℹ️ Las fotos se guardan dentro del catálogo porque falta activar el almacenamiento de fotos (supabase/tienda-fotos.sql).';
    } else if (s0) {
      s0.textContent = pendientes ? `⏳ Guardando el catálogo (${pendientes} foto(s) no se pudieron subir; se reintentará en el próximo guardado)…` : '⏳ Guardando el catálogo…';
    }
    const r = await fetch(`${NUBE.url}/rest/v1/tienda`, {
      method: 'POST',
      headers: { apikey: NUBE.clave, Authorization: 'Bearer ' + sesionAdmin.access_token, 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates' },
      body: JSON.stringify({ id: 'catalogo', data: { config: catalogo.config, marcas: catalogo.marcas, productos: catalogo.productos, vehiculos: catalogo.vehiculos } }),
    });
    if (!r.ok) { const t = await r.text(); throw new Error(t || 'No se pudo guardar'); }
    guardarCatalogoLocal();
  }

  function vistaAdmin() {
    const pintarLogin = () => {
      $('#vista').innerHTML = `
        <h1>Administrar tienda</h1>
        <p class="hint">Inicia sesión con la cuenta de administrador para editar marcas y productos.</p>
        <div class="card" style="padding:20px;max-width:420px">
          <form id="form-admin-login">
            <label style="display:block;margin-bottom:10px">Usuario
              <input name="usuario" autocomplete="username" placeholder="admin" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
            </label>
            <label style="display:block;margin-bottom:12px">Contraseña
              <input name="clave" type="password" autocomplete="current-password" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
            </label>
            <p id="admin-msg" class="hint" style="color:var(--bad)"></p>
            <button class="btn" type="submit">Entrar</button>
          </form>
        </div>`;
      $('#form-admin-login').onsubmit = async (e) => {
        e.preventDefault();
        const f = e.target; const btn = f.querySelector('button');
        let usuario = f.usuario.value.trim().toLowerCase();
        if (!usuario.includes('@')) usuario += '@' + (CFG.dominioUsuarios || 'jacks4wd.app');
        btn.disabled = true;
        try { sesionAdmin = await loginAdmin(usuario, f.clave.value); pintarPanel(); }
        catch (err) { $('#admin-msg').textContent = err.message; }
        finally { btn.disabled = false; }
      };
    };

    const pintarPanel = () => {
      $('#vista').innerHTML = `
        <div class="seccion-head">
          <h1>Administrar tienda</h1>
          <div style="display:flex;gap:8px">
            <button class="btn ghost" id="admin-salir">Salir</button>
            <button class="btn" id="admin-guardar">💾 Guardar en la nube</button>
          </div>
        </div>
        <p id="admin-estado" class="hint"></p>

        <nav class="admin-rapido" aria-label="Acciones rápidas">
          <div class="admin-rapido-grupo">
            <span class="admin-rapido-label">Añadir</span>
            ${categorias().map((c) => `<button type="button" class="btn small" data-nuevo-cat="${esc(c.id)}">+ ${esc(c.nombre)}</button>`).join('')}
          </div>
          <div class="admin-rapido-grupo">
            <span class="admin-rapido-label">Ir a</span>
            ${lotesPendientes().length ? `<a href="#" class="admin-rapido-link admin-rapido-revision" data-ir="sec-cambios">Cambios en revisión (${lotesPendientes().length})</a>` : ''}
            ${fotosEnRevision().length ? `<a href="#" class="admin-rapido-link admin-rapido-revision" data-ir="sec-revision">Fotos en revisión (${fotosEnRevision().length})</a>` : ''}
            ${todosLosProductos().some((p) => p.revision) ? `<a href="#" class="admin-rapido-link admin-rapido-revision" data-ir="sec-productos" data-filtro-prod="prod-revision">Productos en revisión (${todosLosProductos().filter((p) => p.revision).length})</a>` : ''}
            <a href="#" class="admin-rapido-link" data-ir="sec-productos">Productos</a>
            <a href="#" class="admin-rapido-link" data-ir="sec-vehiculos">Vehículos</a>
            <a href="#" class="admin-rapido-link" data-ir="sec-marcas">Marcas</a>
            <a href="#" class="admin-rapido-link" data-ir="sec-categorias">Categorías</a>
          </div>
        </nav>

        <section class="seccion" id="sec-cambios" ${lotesPendientes().length ? '' : 'hidden'}></section>
        <section class="seccion" id="sec-revision" ${fotosEnRevision().length ? '' : 'hidden'}></section>

        <section class="seccion">
          <div class="seccion-head"><h2>Configuración de la página</h2></div>
          <div class="card" style="padding:16px">
            <div class="grid" style="grid-template-columns:2fr 1fr;gap:10px">
              <label style="font-size:.88rem;font-weight:600">Título del hero
                <input id="cfg-hero-titulo" value="${esc(config().heroTitulo)}" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit;margin-top:4px">
              </label>
              <label style="display:flex;flex-direction:column;gap:4px;font-size:.88rem;font-weight:600">Color acento de marca
                <input id="cfg-color-acento" type="color" value="${esc(config().colorAcento || '#b43a08')}" style="width:100%;height:40px;padding:2px;border:1px solid var(--linea);border-radius:8px;cursor:pointer">
              </label>
            </div>
            <label style="display:block;margin-top:10px;font-size:.88rem;font-weight:600">Subtítulo del hero
              <input id="cfg-hero-sub" value="${esc(config().heroSubtitulo)}" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit;margin-top:4px">
            </label>
            <label style="display:block;margin-top:10px;font-size:.88rem;font-weight:600">Descripción del pie de página
              <input id="cfg-footer" value="${esc(config().footerDescripcion)}" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit;margin-top:4px">
            </label>
            <div style="margin-top:14px;padding:14px;border:1px solid var(--linea);border-radius:8px;background:var(--bg)">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
                <label style="display:flex;align-items:center;gap:8px;font-size:.9rem;font-weight:700;cursor:pointer">
                  <input type="checkbox" id="cfg-modo-ig" ${config().modoPrivadoIG !== false ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--primary)">
                  Modo pre-lanzamiento: redirigir público general a Instagram
                </label>
                <button type="button" class="btn small" id="btn-copiar-invitado">Copiar link de invitado</button>
              </div>
              <div style="display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap">
                <label style="font-size:.84rem;font-weight:600;color:var(--texto-suave)">Clave de invitado:
                  <input id="cfg-clave-invitado" value="${esc(config().claveInvitado || 'jacks4wd')}" style="padding:7px 10px;border:1px solid var(--linea-fuerte);border-radius:6px;font:inherit;margin-left:6px;width:160px">
                </label>
                <span class="hint" style="font-size:.82rem">Quien abra tu enlace de invitado podrá ver y probar toda la tienda desde cualquier teléfono o computadora; el resto irá directo a Instagram.</span>
              </div>
            </div>
            <div style="margin-top:14px">
              <label style="display:block;font-weight:700;margin-bottom:8px;font-size:.9rem">Foto del hero (banner principal)</label>
              <div class="foto-box" id="hero-foto-box">
                <div id="hero-foto-preview">${config().heroFoto ? `<img src="${esc(config().heroFoto)}" style="max-height:130px;border-radius:8px">` : '<div class="sin-foto" style="font-size:1rem;height:auto;background:transparent;color:var(--muted)">Sin foto de portada</div>'}</div>
                <button type="button" class="btn small primary" id="cfg-hero-buscar">Buscar en Google</button>
                <label class="btn small ghost">Elegir archivo<input id="cfg-hero-foto-input" type="file" accept="image/*" hidden></label>
                <button type="button" class="btn tiny ghost" id="cfg-hero-quitar" ${config().heroFoto ? '' : 'hidden'}>Quitar</button>
              </div>
              <p class="hint pasos-foto" style="margin-top:6px">Ctrl+V tras copiar imagen, o arrastra/elige archivo. Las superficies del catálogo se mantienen siempre en blanco estudio para preservar la nitidez de las piezas.</p>
            </div>
          </div>
        </section>

        <section class="seccion">
          <div class="seccion-head"><h2>Preguntas frecuentes (FAQ)</h2><button class="btn ghost" id="faq-nueva">+ Nueva pregunta</button></div>
          <p class="hint" style="margin:-6px 0 12px">Personaliza las respuestas de la página FAQ. La pregunta marcada para Mesetas se abrirá automáticamente cuando un cliente toque “¿Por qué?” en la sugerencia de Brazos de Control Superiores.</p>
          <div style="display:flex;flex-direction:column;gap:12px" id="lista-faqs"></div>
        </section>

        <section class="seccion" id="sec-categorias">
          <div class="seccion-head"><h2>Categorías</h2><button class="btn ghost" id="cat-nueva">+ Nueva categoría</button></div>
          <div class="grid" id="lista-categorias"></div>
        </section>

        <section class="seccion">
          <div class="seccion-head"><h2>Tipos de merch</h2><button class="btn ghost" id="merch-tipo-nuevo">+ Nuevo tipo</button></div>
          <p class="hint" style="margin:-6px 0 12px">Aparecen en el menú izquierdo de Merch. Marca “Hombres / Mujeres” para que el tipo tenga submenú. Luego asigna el tipo en cada producto de categoría Merch.</p>
          <div class="grid" id="lista-merch-tipos"></div>
        </section>

        <section class="seccion" id="sec-marcas">
          <div class="seccion-head"><h2>Marcas</h2><button class="btn ghost" id="marca-nueva">+ Nueva marca</button></div>
          <div class="grid" id="lista-marcas"></div>
        </section>

        <section class="seccion" id="sec-vehiculos">
          <div class="seccion-head"><h2>Vehículos</h2><button class="btn ghost" id="veh-nuevo">+ Nuevo vehículo</button></div>
          <p class="hint" style="margin:-6px 0 12px">Tip rápido: haz clic o arrastra una foto directamente sobre el recuadro de cualquier vehículo para cambiar su imagen sin abrir el editor.</p>
          <div class="grid" id="lista-vehiculos"></div>
        </section>

        <section class="seccion" id="sec-productos">
          <div class="seccion-head"><h2>Productos</h2><button class="btn ghost" id="prod-nuevo">+ Nuevo producto</button></div>
          <div class="card" style="padding:16px;margin-bottom:16px" id="lote-foto-card">
            <div style="font-weight:700;font-size:.95rem;margin-bottom:6px">Carga rápida de foto por línea o marca</div>
            <p class="hint" style="margin:0 0 12px;font-size:.84rem">¿Muchos kits comparten la misma foto de referencia (por ejemplo Nitrocharger, MT64 o BP-51)? Elige el grupo y sube o pega una sola imagen para aplicarla a todos de una vez. También puedes hacer clic o arrastrar una imagen directo sobre la miniatura de cada producto abajo.</p>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <select id="lote-grupo" style="padding:9px 12px;border:1px solid var(--linea-fuerte);border-radius:6px;font:inherit;min-width:220px">
                <option value="sub:nitrocharger">Línea: Kits Nitrocharger</option>
                <option value="sub:mt64">Línea: Kits MT64</option>
                <option value="sub:bp51">Línea: Kits BP-51</option>
                <option value="sub:mesetas">Subcategoría: Brazos / Mesetas</option>
                ${marcas().map((m) => `<option value="marca:${esc(m.nombre)}">Marca: ${esc(m.nombre)}</option>`).join('')}
              </select>
              <label class="btn small primary" style="cursor:pointer">Elegir foto para el grupo<input type="file" id="lote-foto-input" accept="image/*" hidden></label>
              <label style="display:flex;align-items:center;gap:6px;font-size:.84rem;font-weight:600;cursor:pointer">
                <input type="checkbox" id="lote-solo-vacios" checked style="accent-color:var(--primary)"> Solo productos sin foto
              </label>
              <span id="lote-estado" class="hint" style="font-size:.84rem;font-weight:700;color:var(--ok)"></span>
            </div>
          </div>
          <div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap">
            <input id="admin-buscar-prod" type="search" value="${esc(filtroProdAdmin.q)}" placeholder="Buscar producto por nombre, vehículo, marca o altura…" style="flex:1;min-width:220px;padding:10px 12px;border:1px solid var(--linea-fuerte);border-radius:8px;font:inherit">
            <select id="admin-filtro-prod" style="padding:10px 12px;border:1px solid var(--linea-fuerte);border-radius:8px;font:inherit">
              <option value="">Todos los productos</option>
              <option value="sin-foto" ${filtroProdAdmin.filtro === 'sin-foto' ? 'selected' : ''}>Solo sin foto</option>
              <option value="revision" ${filtroProdAdmin.filtro === 'revision' ? 'selected' : ''}>Con foto en revisión</option>
              <option value="prod-revision" ${filtroProdAdmin.filtro === 'prod-revision' ? 'selected' : ''}>Productos en revisión (ocultos)</option>
              ${categorias().map((c) => `<option value="cat:${esc(c.id)}" ${filtroProdAdmin.filtro === 'cat:' + c.id ? 'selected' : ''}>${esc(c.nombre)}</option>`).join('')}
            </select>
          </div>
          <div class="grid" id="lista-productos"></div>
        </section>`;
      pintarCambiosPendientes();
      pintarRevisionFotos();
      pintarListaFAQs();
      pintarListaCategorias();
      pintarListaMerchTipos();
      pintarListaMarcas();
      pintarListaVehiculos();
      pintarListaProductos();
      // Guardar configuración de página al salir de esos campos
      ['cfg-hero-titulo', 'cfg-hero-sub', 'cfg-footer', 'cfg-color-acento', 'cfg-modo-ig', 'cfg-clave-invitado'].forEach((id) => {
        const el = $('#' + id); if (!el) return;
        el.oninput = el.onchange = () => {
          const c = config();
          if (id === 'cfg-hero-titulo') c.heroTitulo = el.value;
          else if (id === 'cfg-hero-sub') c.heroSubtitulo = el.value;
          else if (id === 'cfg-footer') c.footerDescripcion = el.value;
          else if (id === 'cfg-color-acento') c.colorAcento = el.value;
          else if (id === 'cfg-modo-ig') {
            c.modoPrivadoIG = el.checked;
            try { localStorage.setItem('jacks4wd-modo-publico', el.checked ? '0' : '1'); } catch {}
          } else if (id === 'cfg-clave-invitado') {
            c.claveInvitado = el.value.trim() || 'jacks4wd';
          }
          guardarCatalogoLocal();
          aplicarConfig();
        };
      });

      const btnCopiarInv = $('#btn-copiar-invitado');
      if (btnCopiarInv) {
        btnCopiarInv.onclick = () => {
          const clave = encodeURIComponent((config().claveInvitado || 'jacks4wd').trim());
          // Abierta desde internet: su propia dirección. Desde un archivo (file://) o pruebas locales:
          // la dirección pública configurada, nunca una ruta de la computadora.
          const enLinea = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname);
          const base = enLinea ? location.origin + location.pathname : (CFG?.urlPublica || 'https://jacks4wd.com/');
          const link = `${base}?invitado=${clave}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).then(() => toast('Link de invitado copiado')).catch(() => prompt('Copia este link de invitado:', link));
          } else {
            prompt('Copia este link de invitado:', link);
          }
        };
      }

      // --- Carga masiva de foto por línea o marca ---
      const aplicarFotoLote = async (file) => {
        if (!file || !file.type.startsWith('image/')) return;
        try {
          const dataUrl = await redimensionarImagen(file, 500);
          const criterio = $('#lote-grupo').value;
          const soloVacios = $('#lote-solo-vacios').checked;
          let aplicados = 0;
          productos().forEach((p) => {
            if (soloVacios && p.foto) return;
            const coincide = criterio.startsWith('sub:')
              ? p.subcategoria === criterio.slice(4)
              : p.marca === criterio.slice(6);
            if (coincide) { p.foto = dataUrl; aplicados++; }
          });
          guardarCatalogoLocal();
          pintarListaProductos();
          $('#lote-estado').textContent = aplicados
            ? `Foto aplicada a ${aplicados} producto(s). Recuerda pulsar "Guardar en la nube".`
            : 'Ningún producto coincidió (desmarca "Solo productos sin foto" si deseas reemplazarlas).';
        } catch (err) { alert(err.message); }
      };
      $('#lote-foto-input').onchange = (e) => aplicarFotoLote(e.target.files[0]);
      const loteCard = $('#lote-foto-card');
      loteCard.ondragover = (e) => { e.preventDefault(); loteCard.classList.add('soltar'); };
      loteCard.ondragleave = () => loteCard.classList.remove('soltar');
      loteCard.ondrop = (e) => { e.preventDefault(); loteCard.classList.remove('soltar'); aplicarFotoLote(e.dataTransfer.files[0]); };

      $('#admin-buscar-prod').oninput = (e) => { filtroProdAdmin.q = e.target.value; pintarListaProductos(); };
      $('#admin-filtro-prod').onchange = (e) => { filtroProdAdmin.filtro = e.target.value; pintarListaProductos(); };

      // --- Foto del hero ---
      const pintarHeroPreview = () => {
        const f = config().heroFoto;
        $('#hero-foto-preview').innerHTML = f
          ? `<img src="${esc(f)}" style="max-height:130px;border-radius:8px">`
          : '<div class="sin-foto" style="font-size:1rem;height:auto;background:transparent;color:var(--muted)">Sin foto de portada</div>';
        $('#cfg-hero-quitar').hidden = !f;
      };
      const usarFotoHero = async (file) => {
        if (!file || !file.type.startsWith('image/')) return;
        try {
          config().heroFoto = await redimensionarImagen(file, 1600);
          guardarCatalogoLocal(); pintarHeroPreview();
        } catch (e) { alert(e.message); }
      };
      const alPegarHero = (e) => {
        const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
        if (item && document.getElementById('hero-foto-box')) { e.preventDefault(); usarFotoHero(item.getAsFile()); }
      };

      // --- Zona del hero ---
      const heroFotoZona = $('#hero-foto-box');
      heroFotoZona.ondragover = (e) => { e.preventDefault(); heroFotoZona.classList.add('soltar'); };
      heroFotoZona.ondragleave = () => heroFotoZona.classList.remove('soltar');
      heroFotoZona.ondrop = (e) => { e.preventDefault(); heroFotoZona.classList.remove('soltar'); usarFotoHero(e.dataTransfer.files[0]); };

      $('#cfg-hero-foto-input').onchange = (e) => usarFotoHero(e.target.files[0]);
      $('#cfg-hero-buscar').onclick = () => window.open('https://www.google.com/search?tbm=isch&q=4x4+offroad+4runner+prado+adventure+landscape+wide', '_blank', 'noopener');
      $('#cfg-hero-quitar').onclick = () => { config().heroFoto = ''; guardarCatalogoLocal(); pintarHeroPreview(); };

      const alPegarPanel = (e) => {
        if (document.getElementById('modal')?.open) return;
        alPegarHero(e);
      };
      document.addEventListener('paste', alPegarPanel);
      // Limpiar listener de paste al salir del admin
      $('#admin-salir').onclick = () => { document.removeEventListener('paste', alPegarPanel); sesionAdmin = null; pintarLogin(); };
      $('#admin-guardar').onclick = async () => {
        try { await guardarCatalogoNube(); $('#admin-estado').textContent = '✅ Guardado en la nube.'; }
        catch (e) { $('#admin-estado').textContent = '❌ ' + e.message; }
      };
      $('#marca-nueva').onclick = () => editarMarca(null);
      $('#veh-nuevo').onclick = () => editarVehiculo(null);
      $('#prod-nuevo').onclick = () => editarProducto(null);
      // Barra superior: nuevo producto con la categoría ya elegida, y saltos a cada sección
      $$('[data-nuevo-cat]').forEach((b) => (b.onclick = () => editarProducto(null, { categoria: b.dataset.nuevoCat })));
      $$('[data-ir]').forEach((a) => (a.onclick = (e) => {
        e.preventDefault();
        if (a.dataset.filtroProd && $('#admin-filtro-prod')) {
          $('#admin-filtro-prod').value = a.dataset.filtroProd;
          $('#admin-filtro-prod').dispatchEvent(new Event('change'));
        }
        document.getElementById(a.dataset.ir)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }));
      $('#cat-nueva').onclick = () => {
        const c = categorias();
        const id = 'cat' + Date.now().toString(36);
        c.push({ id, nombre: 'Nueva categoría', shop: 'Nueva categoría', icono: '📦', texto: '' });
        guardarCatalogoLocal();
        pintarListaCategorias();
      };
    };

    const pintarListaFAQs = () => {
      const lista = faqs();
      const caja = $('#lista-faqs');
      if (!caja) return;
      caja.innerHTML = lista.map((f) => `
        <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px">
          <input data-faq="${esc(f.id)}" data-f="pregunta" value="${esc(f.pregunta)}" placeholder="Escribe la pregunta frecuente" style="width:100%;padding:9px 11px;border:1px solid var(--linea-fuerte);border-radius:8px;font:inherit;font-weight:700">
          <textarea data-faq="${esc(f.id)}" data-f="respuesta" rows="3" placeholder="Escribe la respuesta detallada" style="width:100%;padding:9px 11px;border:1px solid var(--linea);border-radius:8px;font:inherit">${esc(f.respuesta)}</textarea>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <label style="display:flex;align-items:center;gap:8px;font-size:.85rem;font-weight:600;cursor:pointer">
              <input type="radio" name="faq-mesetas-sel" data-faq="${esc(f.id)}" data-f="esMesetas" ${f.esMesetas ? 'checked' : ''} style="accent-color:var(--primary)">
              Abrir esta respuesta al tocar "¿Por qué?" en el pop-up de Mesetas
            </label>
            <button type="button" class="btn tiny ghost" data-faq-borrar="${esc(f.id)}" style="color:var(--bad)">✕ Eliminar</button>
          </div>
        </div>`).join('') || '<p class="vacio">Sin preguntas frecuentes.</p>';

      caja.oninput = caja.onchange = (e) => {
        const el = e.target.closest('[data-faq]'); if (!el) return;
        const item = lista.find((x) => x.id === el.dataset.faq); if (!item) return;
        if (el.dataset.f === 'esMesetas') {
          lista.forEach((x) => { x.esMesetas = (x.id === item.id); });
        } else {
          item[el.dataset.f] = el.value;
        }
        guardarCatalogoLocal();
      };
      caja.onclick = (e) => {
        const b = e.target.closest('[data-faq-borrar]'); if (!b) return;
        if (!confirm('¿Eliminar esta pregunta frecuente?')) return;
        const idx = lista.findIndex((x) => x.id === b.dataset.faqBorrar);
        if (idx >= 0) lista.splice(idx, 1);
        if (lista.length && !lista.some((x) => x.esMesetas)) lista[0].esMesetas = true;
        guardarCatalogoLocal();
        pintarListaFAQs();
      };
      const btnNueva = $('#faq-nueva');
      if (btnNueva) {
        btnNueva.onclick = () => {
          lista.push({ id: 'faq-' + Date.now().toString(36), pregunta: 'Nueva pregunta frecuente', respuesta: '', esMesetas: lista.length === 0 });
          guardarCatalogoLocal();
          pintarListaFAQs();
        };
      }
    };

    const pintarListaCategorias = () => {
      $('#lista-categorias').innerHTML = categorias().map((c) => `
        <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
              <div class="cat-icono-preview" data-cat-id="${esc(c.id)}" style="width:56px;height:56px;border:2px dashed var(--linea);border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;font-size:var(--fs-title);background:var(--bg-suave)" title="Clic para cambiar icono/imagen">
                ${c.icono && (c.icono.startsWith('data:image') || c.icono.startsWith('http')) ? `<img src="${esc(c.icono)}" style="width:100%;height:100%;object-fit:cover">` : `<span>${c.icono || '📦'}</span>`}
              </div>
              <span style="font-size:var(--fs-2xs);color:var(--muted)">Icono</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;flex:1;min-width:200px">
              <input data-cat="${esc(c.id)}" data-f="nombre" value="${esc(c.nombre)}" placeholder="Nombre" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit" title="Nombre de la categoría">
              <input data-cat="${esc(c.id)}" data-f="texto" value="${esc(c.texto || '')}" placeholder="Descripción corta" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit" title="Descripción corta">
              ${c.id === 'merch' ? '<span style="font-size:.78rem;color:var(--muted)">Los submenús de Merch se administran en “Tipos de merch”.</span>' : `<input data-cat="${esc(c.id)}" data-f="subs" value="${esc((c.subcategorias || []).map((s) => s.nombre).join(', '))}" placeholder="Subcategorías del menú (separadas por coma)" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit" title="Subcategorías del menú superior, separadas por coma">`}
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
              <button type="button" class="btn tiny ghost" data-cat-borrar="${esc(c.id)}" style="color:var(--bad)">✕ Eliminar</button>
            </div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            <span style="font-size:.8rem;font-weight:600;color:var(--muted)">Emoji:</span>
            <input data-cat="${esc(c.id)}" data-f="icono" value="${c.icono && !c.icono.startsWith('data:') && !c.icono.startsWith('http') ? esc(c.icono) : ''}" placeholder="🔧" style="width:60px;padding:7px;border:1px solid var(--linea);border-radius:8px;font:inherit;text-align:center;font-size:1.2rem" title="Escribe un emoji">
            <span style="font-size:.8rem;color:var(--muted)">o</span>
            <label class="btn small ghost" style="cursor:pointer">📁 Subir imagen<input type="file" accept="image/*" data-cat-foto="${esc(c.id)}" hidden></label>
            ${c.icono && (c.icono.startsWith('data:image') || c.icono.startsWith('http')) ? `<button type="button" class="btn tiny ghost" data-cat-quitar-foto="${esc(c.id)}" style="color:var(--bad)">Quitar imagen</button>` : ''}
          </div>
        </div>`).join('');

      $('#lista-categorias').oninput = (e) => {
        const i = e.target.closest('[data-cat]'); if (!i || !i.dataset.f) return;
        const c = categorias().find((x) => x.id === i.dataset.cat); if (!c) return;
        if (i.dataset.f === 'subs') {
          // Conserva los id existentes para no desvincular productos al editar nombres
          const prev = c.subcategorias || [];
          const nombres = i.value.split(',').map((x) => x.trim()).filter(Boolean);
          const usados = new Set();
          const out = nombres.map((n) => { const m = prev.find((s) => s.nombre === n && !usados.has(s.id)); if (m) usados.add(m.id); return m; });
          out.forEach((m, k) => {
            if (m) return;
            const p2 = prev[k];
            if (p2 && !usados.has(p2.id) && !nombres.includes(p2.nombre)) { usados.add(p2.id); out[k] = { id: p2.id, nombre: nombres[k] }; }
            else out[k] = { id: 's' + Math.random().toString(36).slice(2, 8), nombre: nombres[k] };
          });
          c.subcategorias = out;
        } else c[i.dataset.f] = i.value;
        guardarCatalogoLocal();
      };

      // Manejar subida de imagen para icono
      $$('#lista-categorias [data-cat-foto]').forEach((input) => {
        input.onchange = async (e) => {
          const file = e.target.files[0]; if (!file) return;
          const catId = input.dataset.catFoto;
          const c = categorias().find((x) => x.id === catId); if (!c) return;
          try {
            c.icono = await redimensionarImagen(file, 120);
            guardarCatalogoLocal();
            pintarListaCategorias();
          } catch (err) { alert(err.message); }
        };
      });

      $('#lista-categorias').onclick = (e) => {
        // Quitar imagen de icono
        const q = e.target.closest('[data-cat-quitar-foto]');
        if (q) {
          const c = categorias().find((x) => x.id === q.dataset.catQuitarFoto); if (!c) return;
          c.icono = '📦'; guardarCatalogoLocal(); pintarListaCategorias(); return;
        }
        // Eliminar categoría
        const b = e.target.closest('[data-cat-borrar]'); if (!b) return;
        if (!confirm('¿Eliminar esta categoría?')) return;
        const idx = categorias().findIndex((x) => x.id === b.dataset.catBorrar);
        if (idx >= 0) categorias().splice(idx, 1);
        guardarCatalogoLocal();
        pintarListaCategorias();
      };
    };

    const pintarListaMerchTipos = () => {
      const tipos = merchTipos();
      $('#lista-merch-tipos').innerHTML = tipos.map((t) => `
        <div class="card" style="padding:14px;display:flex;flex-direction:column;gap:10px">
          <input data-mt="${esc(t.id)}" data-f="nombre" value="${esc(t.nombre)}" placeholder="Nombre (ej. Franelas)" style="width:100%;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit">
          <label style="display:flex;gap:8px;align-items:center;font-size:.88rem;font-weight:600;cursor:pointer">
            <input type="checkbox" data-mt="${esc(t.id)}" data-f="generos" ${t.generos ? 'checked' : ''}> Submenú Hombres / Mujeres
          </label>
          <button type="button" class="btn tiny ghost" data-mt-borrar="${esc(t.id)}" style="color:var(--bad);align-self:flex-start">✕ Eliminar</button>
        </div>`).join('') || '<p class="vacio">Sin tipos de merch.</p>';
      const caja = $('#lista-merch-tipos');
      caja.oninput = caja.onchange = (e) => {
        const i = e.target.closest('[data-mt]'); if (!i) return;
        const t = tipos.find((x) => x.id === i.dataset.mt); if (!t) return;
        if (i.dataset.f === 'nombre') t.nombre = i.value;
        else if (i.dataset.f === 'generos') t.generos = i.checked;
        guardarCatalogoLocal();
      };
      caja.onclick = (e) => {
        const b = e.target.closest('[data-mt-borrar]'); if (!b) return;
        const t = tipos.find((x) => x.id === b.dataset.mtBorrar); if (!t) return;
        if (!confirm(`¿Eliminar el tipo "${t.nombre}"? Los productos asociados quedarán sin tipo.`)) return;
        productos().forEach((p) => { if (p.tipo === t.id) p.tipo = ''; });
        tipos.splice(tipos.indexOf(t), 1);
        guardarCatalogoLocal();
        pintarListaMerchTipos();
      };
      $('#merch-tipo-nuevo').onclick = () => {
        tipos.push({ id: 'mt' + Date.now().toString(36), nombre: 'Nuevo tipo', generos: false });
        guardarCatalogoLocal();
        pintarListaMerchTipos();
      };
    };

    const pintarListaMarcas = () => {
      $('#lista-marcas').innerHTML = marcas().map((m) => `
        <div class="card" style="padding:14px;display:flex;gap:12px;align-items:center">
          <div class="v-logo" style="width:56px;height:56px;flex:none;border-radius:10px;overflow:hidden;border:1px solid var(--linea);display:flex;align-items:center;justify-content:center">${logoMarca(m.nombre)}</div>
          <div style="flex:1;min-width:0">
            <div class="nombre">${esc(m.nombre)}</div>
            <div class="hint">${esc(m.descripcion || '')}</div>
          </div>
          <button class="btn ghost" data-editar-marca="${esc(m.id)}">Editar</button>
        </div>`).join('') || '<p class="vacio">Sin marcas.</p>';
      $$('#lista-marcas [data-editar-marca]').forEach((b) => (b.onclick = () => editarMarca(b.dataset.editarMarca)));
    };

    const pintarListaVehiculos = () => {
      $('#lista-vehiculos').innerHTML = vehiculos().map((v) => `
        <div class="card" style="padding:14px;display:flex;gap:12px;align-items:center">
          <label data-drop-veh="${esc(v.id)}" title="Clic o arrastra imagen aquí para cambiar foto rápido" style="width:76px;height:56px;flex:none;border-radius:8px;overflow:hidden;border:1.5px dashed var(--linea-fuerte);display:flex;align-items:center;justify-content:center;background:var(--bg);cursor:pointer;position:relative">
            ${v.foto ? `<img src="${esc(v.foto)}" style="width:100%;height:100%;object-fit:cover">` : `<span class="sin-foto" style="padding:4px">${SVG_ICONOS.truck}</span>`}
            <input type="file" accept="image/*" data-veh-foto-rapida="${esc(v.id)}" hidden>
          </label>
          <div style="flex:1;min-width:0">
            <div class="nombre">${esc(v.marca)} ${esc(v.modelo)}</div>
            <div class="hint">${(v.generaciones || []).map((g) => esc(g.nombre)).join(' · ') || 'Sin generaciones'}</div>
          </div>
          <button class="btn ghost" data-editar-veh="${esc(v.id)}">Editar</button>
        </div>`).join('') || '<p class="vacio">Sin vehículos.</p>';
      $$('#lista-vehiculos [data-editar-veh]').forEach((b) => (b.onclick = () => editarVehiculo(b.dataset.editarVeh)));
      const subirRapidoVeh = async (vId, file) => {
        if (!file || !file.type.startsWith('image/')) return;
        const v = vehiculos().find((x) => x.id === vId); if (!v) return;
        try {
          v.foto = await redimensionarImagen(file, 600);
          guardarCatalogoLocal();
          pintarListaVehiculos();
          toast(`Foto actualizada: ${v.marca} ${v.modelo}`);
        } catch (err) { alert(err.message); }
      };
      $$('#lista-vehiculos [data-veh-foto-rapida]').forEach((inp) => {
        inp.onchange = (e) => subirRapidoVeh(inp.dataset.vehFotoRapida, e.target.files[0]);
      });
      $$('#lista-vehiculos [data-drop-veh]').forEach((zona) => {
        zona.ondragover = (e) => { e.preventDefault(); zona.style.borderColor = 'var(--primary)'; };
        zona.ondragleave = () => { zona.style.borderColor = ''; };
        zona.ondrop = (e) => { e.preventDefault(); zona.style.borderColor = ''; subirRapidoVeh(zona.dataset.dropVeh, e.dataTransfer.files[0]); };
      });
    };

    const pintarListaProductos = () => {
      const qTxt = ($('#admin-buscar-prod')?.value || '').trim().toLowerCase();
      const filtro = $('#admin-filtro-prod')?.value || '';
      const filtrados = productos().filter((p) => {
        if (filtro === 'sin-foto' && p.foto) return false;
        if (filtro === 'revision' && !sugerenciaFoto(p.id)) return false;
        if (filtro === 'prod-revision' && !p.revision) return false;
        if (filtro.startsWith('cat:') && p.categoria !== filtro.slice(4)) return false;
        if (!qTxt) return true;
        const compTxt = (p.compatibles || []).map((c) => `${c.marca} ${c.modelo} ${c.genNombre || ''}`).join(' ');
        return `${p.nombre} ${p.aplicaA || ''} ${p.marca || ''} ${p.altura || ''} ${p.codigoLista || ''} ${compTxt}`.toLowerCase().includes(qTxt);
      });
      const enRevisionFiltrados = filtrados.filter((p) => p.revision);

      $('#lista-productos').innerHTML = (enRevisionFiltrados.length ? `
        <div class="aviso-revision">
          <span><strong>${enRevisionFiltrados.length}</strong> producto(s) de esta lista están <strong>en revisión</strong>: los clientes no los ven hasta que los apruebes. Revisa nombre, precio, vehículos y foto antes de aprobar.</span>
          <button type="button" class="btn small" id="aprobar-todos-prod">Aprobar los ${enRevisionFiltrados.length}</button>
        </div>` : '') + filtrados.map((p) => `
        <div class="card" style="padding:14px;display:flex;gap:12px;align-items:center">
          <label data-drop-prod="${esc(p.id)}" title="Clic o arrastra imagen aquí para cambiar foto sin abrir editor" style="width:60px;height:60px;flex:none;border-radius:8px;overflow:hidden;border:1.5px dashed var(--linea-fuerte);display:flex;align-items:center;justify-content:center;background:#ffffff;cursor:pointer">
            ${fotoHTML(p)}
            <input type="file" accept="image/*" data-prod-foto-rapida="${esc(p.id)}" hidden>
          </label>
          <div style="flex:1;min-width:0">
            <div class="nombre">${esc(p.nombre)}${p.revision ? ' <span class="badge-revision badge-prod-revision">Producto en revisión · oculto</span>' : ''}${sugerenciaFoto(p.id) ? ' <span class="badge-revision">Foto en revisión</span>' : ''}</div>
            <div class="hint">${esc(categorias().find((c) => c.id === p.categoria)?.nombre || p.categoria)} · ${esc(p.marca || '—')}${p.altura ? ' · Elev. ' + esc(p.altura) : ''} · ${enOferta(p) ? `<s>${fmt(p.precioAntes)}</s> ` : ''}${fmt(p.precio)}${p.opciones?.valores?.length ? ' (' + p.opciones.valores.map((v) => esc(v) + ': ' + fmt(precioDe(p, v))).join(' · ') + ')' : ''} · ${(p.compatibles || []).length ? p.compatibles.map((c) => esc(c.modelo + (c.genNombre ? ' (' + c.genNombre + ')' : '') + (!c.genNombre && c.anios?.length ? ' ' + rangoAnios(c.anios) : ''))).join(', ') : 'universal'}${p.codigoLista ? ` · Lista: ${esc(p.codigoLista)}` : ''}</div>
          </div>
          ${p.revision ? `<button class="btn small" data-aprobar-prod="${esc(p.id)}">Aprobar</button>` : ''}
          <button class="btn ghost" data-editar-prod="${esc(p.id)}">Editar</button>
        </div>`).join('') || '<p class="vacio">No hay productos que coincidan con el filtro.</p>';
      $$('#lista-productos [data-editar-prod]').forEach((b) => (b.onclick = () => editarProducto(b.dataset.editarProd)));
      // Aprobar productos en revisión: pasan a verse en la tienda al pulsar "Guardar en la nube"
      const aprobarProductos = (lista) => {
        lista.forEach((p) => { delete p.revision; });
        guardarCatalogoLocal();
        pintarListaProductos();
        toast(`${lista.length} producto(s) aprobado(s). Pulsa "Guardar en la nube" para publicarlos.`);
      };
      $$('#lista-productos [data-aprobar-prod]').forEach((b) => (b.onclick = () => {
        const p = productoPorId(b.dataset.aprobarProd); if (p) aprobarProductos([p]);
      }));
      const btnTodos = $('#aprobar-todos-prod');
      if (btnTodos) btnTodos.onclick = () => {
        if (!confirm(`¿Aprobar ${enRevisionFiltrados.length} producto(s)? Quedarán visibles para los clientes al guardar en la nube.`)) return;
        aprobarProductos(enRevisionFiltrados);
      };
      const subirRapidoProd = async (pId, file) => {
        if (!file || !file.type.startsWith('image/')) return;
        const prod = productoPorId(pId); if (!prod) return;
        try {
          prod.foto = await redimensionarImagen(file, 500);
          guardarCatalogoLocal();
          pintarListaProductos();
          toast('Foto de producto actualizada');
        } catch (err) { alert(err.message); }
      };
      $$('#lista-productos [data-prod-foto-rapida]').forEach((inp) => {
        inp.onchange = (e) => subirRapidoProd(inp.dataset.prodFotoRapida, e.target.files[0]);
      });
      $$('#lista-productos [data-drop-prod]').forEach((zona) => {
        zona.ondragover = (e) => { e.preventDefault(); zona.style.borderColor = 'var(--primary)'; };
        zona.ondragleave = () => { zona.style.borderColor = ''; };
        zona.ondrop = (e) => { e.preventDefault(); zona.style.borderColor = ''; subirRapidoProd(zona.dataset.dropProd, e.dataTransfer.files[0]); };
      });
    };

    if (sesionAdmin) pintarPanel();
    else pintarLogin();
  }

  // ---------- Editor de marca ----------
  function editarMarca(id) {
    const m = id ? marcas().find((x) => x.id === id) : { id: uid(), nombre: '', logo: '', descripcion: '' };
    const nuevo = !id;
    abrirModal(`
      <h3>${nuevo ? 'Nueva marca' : 'Editar marca'}</h3>
      <form id="form-marca">
        <div class="foto-box" id="logo-box">
          <div id="logo-preview">${m.logo ? `<img src="${esc(m.logo)}">` : '<div class="sin-foto">Sin logo</div>'}</div>
          <button type="button" class="btn small primary" id="logo-buscar">🔍 Buscar en Google</button>
          <label class="btn small ghost">Elegir archivo<input id="logo-input" type="file" accept="image/*" hidden></label>
          <button type="button" class="btn tiny ghost" id="logo-quitar">Quitar logo</button>
        </div>
        <p class="hint pasos-foto">1) pulsa <em>Buscar en Google</em> → 2) clic derecho en la imagen → <em>Copiar imagen</em> → 3) vuelve aquí y pulsa <strong>Ctrl + V</strong>. También puedes arrastrar o elegir archivo.</p>
        <label style="display:block;margin-top:12px">Nombre *
          <input name="nombre" required value="${esc(m.nombre)}" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
        </label>
        <label style="display:block;margin-top:10px">Descripción
          <textarea name="descripcion" rows="2" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">${esc(m.descripcion)}</textarea>
        </label>
        <div class="actions" style="margin-top:14px;display:flex;gap:8px">
          ${nuevo ? '' : '<button type="button" class="btn ghost" id="marca-borrar" style="margin-right:auto;color:var(--bad)">Eliminar</button>'}
          <button type="button" class="btn ghost" data-act="cerrar">Cancelar</button>
          <button class="btn primary" type="submit">Guardar</button>
        </div>
      </form>`);

    let logo = m.logo || '';
    const pintar = () => {
      $('#logo-preview').innerHTML = logo ? `<img src="${esc(logo)}">` : '<div class="sin-foto">Sin logo</div>';
      $('#logo-quitar').hidden = !logo;
    };
    const usarImagen = async (f) => {
      if (!f || !f.type.startsWith('image/')) return;
      try { logo = await redimensionarImagen(f, 240); pintar(); } catch (e) { alert(e.message); }
    };
    const alPegar = (e) => {
      const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
      if (item) { e.preventDefault(); usarImagen(item.getAsFile()); }
    };
    document.addEventListener('paste', alPegar);
    $('#logo-input').onchange = (e) => usarImagen(e.target.files[0]);
    $('#logo-buscar').onclick = () => window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(`${m.nombre || 'suspension'} logo png`), '_blank', 'noopener');
    $('#logo-quitar').onclick = () => { logo = ''; pintar(); };
    const zona = $('#logo-box');
    zona.ondragover = (e) => { e.preventDefault(); zona.classList.add('soltar'); };
    zona.ondragleave = () => zona.classList.remove('soltar');
    zona.ondrop = (e) => { e.preventDefault(); zona.classList.remove('soltar'); usarImagen(e.dataTransfer.files[0]); };

    $('#form-marca').onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const nombre = f.nombre.value.trim();
      if (!nombre) { alert('Escribe el nombre de la marca.'); return; }
      m.nombre = nombre; m.logo = logo; m.descripcion = f.descripcion.value.trim();
      document.removeEventListener('paste', alPegar);
      const lista = marcas();
      if (nuevo) catalogo.marcas.push(m);
      cerrarModal(); guardarCatalogoLocal(); refrescarAdmin();
    };
    $('#marca-borrar')?.addEventListener('click', async () => {
      if (!confirm('¿Eliminar esta marca?')) return;
      catalogo.marcas = catalogo.marcas.filter((x) => x.id !== m.id);
      document.removeEventListener('paste', alPegar);
      cerrarModal(); guardarCatalogoLocal(); refrescarAdmin();
    });
    const cancelar = $('#form-marca [data-act="cerrar"]');
    cancelar.onclick = () => { document.removeEventListener('paste', alPegar); cerrarModal(); };
  }

  // ---------- Editor de vehículo ----------
  function editarVehiculo(id) {
    const v = id ? vehiculos().find((x) => x.id === id) : { id: uid(), marca: '', modelo: '', foto: '', generaciones: [{ nombre: '', anios: [] }] };
    const nuevo = !id;
    const gens = (v.generaciones || []).map((g) => ({ nombre: g.nombre || '', anios: g.anios || [] }));

    const pintarGens = () => {
      $('#veh-gens').innerHTML = gens.map((g, i) => `
        <div class="card" style="padding:10px;display:flex;gap:8px;align-items:center">
          <input data-g="${i}" data-f="nombre" value="${esc(g.nombre)}" placeholder="Generación (ej. 2010+)" style="flex:1;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit">
          <input data-g="${i}" data-f="anios" value="${esc((g.anios || []).join(', '))}" placeholder="2010-2026" style="flex:1;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit">
          <button type="button" class="btn tiny ghost" data-gen-quitar="${i}" title="Quitar">✕</button>
        </div>`).join('') || '<p class="hint">Sin generaciones.</p>';
    };

    abrirModal(`
      <h3>${nuevo ? 'Nuevo vehículo' : 'Editar vehículo'}</h3>
      <form id="form-veh">
        <div class="foto-box" id="foto-box">
          <div id="foto-preview">${v.foto ? `<img src="${esc(v.foto)}">` : '<div class="sin-foto">🚙 Sin foto</div>'}</div>
          <button type="button" class="btn small primary" id="foto-buscar">🔍 Buscar en Google</button>
          <label class="btn small ghost">Elegir archivo<input id="foto-input" type="file" accept="image/*" hidden></label>
          <button type="button" class="btn tiny ghost" id="foto-quitar">Quitar foto</button>
        </div>
        <p class="hint pasos-foto">1) <em>Buscar en Google</em> → 2) clic derecho → <em>Copiar imagen</em> → 3) <strong>Ctrl + V</strong>. O arrastra / elige archivo.</p>

        <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:12px">
          <label>Marca *
            <input name="marca" required value="${esc(v.marca)}" placeholder="Toyota" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
          </label>
          <label>Modelo *
            <input name="modelo" required value="${esc(v.modelo)}" placeholder="4Runner" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
          </label>
        </div>

        <div style="margin-top:12px">
          <div class="seccion-head" style="margin-bottom:8px"><strong>Generaciones</strong><button type="button" class="btn tiny ghost" id="gen-agregar">+ Agregar generación</button></div>
          <div id="veh-gens" style="display:flex;flex-direction:column;gap:6px"></div>
          <p class="hint" style="margin-top:6px">Cada generación es un rango de años. Ej: "2010+" con años 2010-2026, y "2003-2009" con 2003-2009.</p>
        </div>

        <div class="actions" style="margin-top:14px;display:flex;gap:8px">
          ${nuevo ? '' : '<button type="button" class="btn ghost" id="veh-borrar" style="margin-right:auto;color:var(--bad)">Eliminar</button>'}
          <button type="button" class="btn ghost" data-act="cerrar">Cancelar</button>
          <button class="btn primary" type="submit">Guardar</button>
        </div>
      </form>`);

    let foto = v.foto || '';
    const pintar = () => {
      $('#foto-preview').innerHTML = foto ? `<img src="${esc(foto)}">` : '<div class="sin-foto">🚙 Sin foto</div>';
      $('#foto-quitar').hidden = !foto;
    };
    const usarImagen = async (f) => {
      if (!f || !f.type.startsWith('image/')) return;
      try { foto = await redimensionarImagen(f, 600); pintar(); } catch (e) { alert(e.message); }
    };
    const alPegar = (e) => {
      const item = [...(e.clipboardData?.items || [])].find((i) => i.type.startsWith('image/'));
      if (item) { e.preventDefault(); usarImagen(item.getAsFile()); }
    };
    document.addEventListener('paste', alPegar);
    $('#foto-input').onchange = (e) => usarImagen(e.target.files[0]);
    $('#foto-buscar').onclick = () => window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(`${v.marca || ''} ${v.modelo || ''} 4x4`), '_blank', 'noopener');
    $('#foto-quitar').onclick = () => { foto = ''; pintar(); };
    const zona = $('#foto-box');
    zona.ondragover = (e) => { e.preventDefault(); zona.classList.add('soltar'); };
    zona.ondragleave = () => zona.classList.remove('soltar');
    zona.ondrop = (e) => { e.preventDefault(); zona.classList.remove('soltar'); usarImagen(e.dataTransfer.files[0]); };

    pintarGens();
    $('#gen-agregar').onclick = () => { gens.push({ nombre: '', anios: [] }); pintarGens(); };
    $('#veh-gens').onclick = (e) => {
      const q = e.target.closest('[data-gen-quitar]');
      if (q) { gens.splice(Number(q.dataset.genQuitar), 1); pintarGens(); }
    };
    $('#veh-gens').oninput = (e) => {
      const i = e.target.closest('[data-g]'); if (!i) return;
      const g = gens[Number(i.dataset.g)]; if (!g) return;
      if (i.dataset.f === 'nombre') g.nombre = i.value;
      else g.anios = parseAnios(i.value);
    };

    $('#form-veh').onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target;
      const marca = f.marca.value.trim();
      const modelo = f.modelo.value.trim();
      if (!marca || !modelo) { alert('Escribe la marca y el modelo.'); return; }
      const marcaAnt = v.marca;
      const modeloAnt = v.modelo;
      v.marca = marca; v.modelo = modelo;
      v.foto = foto;
      // Guardar generaciones que tengan al menos nombre (años son opcionales)
      v.generaciones = gens.filter((g) => g.nombre.trim());
      // Si se renombró marca o modelo de un vehículo existente, actualizar automáticamente los productos asociados
      if (!nuevo && marcaAnt && modeloAnt && (marcaAnt !== marca || modeloAnt !== modelo)) {
        productos().forEach((prod) => {
          (prod.compatibles || []).forEach((c) => {
            if (c.marca === marcaAnt && c.modelo === modeloAnt) {
              c.marca = marca;
              c.modelo = modelo;
            }
          });
        });
      }
      document.removeEventListener('paste', alPegar);
      if (nuevo) catalogo.vehiculos.push(v);
      cerrarModal(); guardarCatalogoLocal(); refrescarAdmin();
    };
    $('#veh-borrar')?.addEventListener('click', async () => {
      // Borrado en cascada: los productos que son SOLO para este vehículo se eliminan con él;
      // los que también sirven para otros vehículos se conservan sin este vehículo.
      const { soloEste, compartidos } = productosDeVehiculo(v);
      const lista = soloEste.slice(0, 10).map((p) => '• ' + p.nombre).join('\n') + (soloEste.length > 10 ? `\n… y ${soloEste.length - 10} más` : '');
      const msg = `¿Eliminar ${v.marca} ${v.modelo}?\n\n`
        + (soloEste.length ? `También se eliminarán ${soloEste.length} producto(s) que son solo para este vehículo:\n${lista}\n` : 'No hay productos que sean solo para este vehículo.\n')
        + (compartidos.length ? `\n${compartidos.length} producto(s) que también sirven para otros vehículos se conservan (dejan de aparecer para este).\n` : '')
        + '\nSe guarda en la nube y no se puede deshacer.';
      if (!confirm(msg)) return;
      eliminarVehiculoEnCascada(v);
      document.removeEventListener('paste', alPegar);
      cerrarModal(); guardarCatalogoLocal(); refrescarAdmin();
      guardarCatalogoNube()
        .then(() => { const s = $('#admin-estado'); if (s) s.textContent = `✅ ${v.marca} ${v.modelo} eliminado${soloEste.length ? ` junto con ${soloEste.length} producto(s)` : ''}.`; })
        .catch((err) => { const s = $('#admin-estado'); if (s) s.textContent = '❌ No se pudo guardar en la nube: ' + err.message; });
    });
    $('#form-veh [data-act="cerrar"]').onclick = () => { document.removeEventListener('paste', alPegar); cerrarModal(); };
  }

  // Parsea "2010-2026" o "2010, 2012, 2015" a una lista de años
  function parseAnios(txt) {
    const out = new Set();
    String(txt || '').split(',').forEach((parte) => {
      parte = parte.trim();
      const rango = parte.match(/^(\d{4})\s*-\s*(\d{4})$/);
      if (rango) {
        const a = Number(rango[1]), b = Number(rango[2]);
        for (let y = Math.min(a, b); y <= Math.max(a, b); y++) out.add(y);
      } else if (/^\d{4}$/.test(parte)) {
        out.add(Number(parte));
      }
    });
    return [...out].sort((a, b) => a - b);
  }

  // ---------- Editor de producto ----------
  function editarProducto(id, preset = {}) {
    const catNueva = preset.categoria || 'suspension';
    // La merch nueva arranca con la marca del taller; el resto con la primera marca de la lista
    const marcaNueva = (catNueva === 'merch' && marcas().find((m) => /jacks4wd/i.test(m.nombre))?.nombre) || marcas()[0]?.nombre || '';
    const p = id ? productos().find((x) => x.id === id) : { id: uid(), nombre: '', categoria: catNueva, marca: marcaNueva, altura: '', precio: '', descripcion: '', foto: '', compatibles: [], opciones: null };
    const nuevo = !id;
    const catOpciones = categorias().map((c) => `<option ${c.id === p.categoria ? 'selected' : ''} value="${c.id}">${esc(c.nombre)}</option>`).join('');
    const marcaOpciones = marcas().map((m) => `<option ${m.nombre === p.marca ? 'selected' : ''}>${esc(m.nombre)}</option>`).join('');
    abrirModal(`
      <h3>${nuevo ? 'Nuevo producto' : 'Editar producto'}</h3>
      <form id="form-prod">
        <div class="foto-box" id="foto-box">
          <div id="foto-preview">${p.foto ? `<img src="${esc(p.foto)}">` : '<div class="sin-foto">Sin foto</div>'}</div>
          <button type="button" class="btn small primary" id="foto-buscar">🔍 Buscar en Google</button>
          <label class="btn small ghost">Añadir fotos<input id="foto-input" type="file" accept="image/*" multiple hidden></label>
          <button type="button" class="btn tiny ghost" id="foto-quitar">Quitar foto principal</button>
        </div>
        <div class="fotos-galeria-admin" id="fotos-galeria" aria-label="Fotos del producto"></div>
        <p class="hint pasos-foto">1) <em>Buscar en Google</em> → 2) clic derecho → <em>Copiar imagen</em> → 3) <strong>Ctrl + V</strong>. O arrastra / elige archivos. Puedes añadir hasta ${MAX_FOTOS} fotos: la primera es la principal (la de la tarjeta); pulsa ★ en otra para hacerla principal.</p>

        <label style="display:block;margin-top:12px">Nombre *
          <input name="nombre" required value="${esc(p.nombre)}" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
        </label>
        <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:10px">
          <label>Categoría<select name="categoria" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">${catOpciones}</select></label>
          <label>Marca<select name="marca" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">${marcaOpciones}</select></label>
        </div>
        <div id="sub-campo" style="margin-top:10px" hidden>
          <label>Subcategoría (menú superior)<select name="subcategoria" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit"></select></label>
        </div>
        <div id="merch-campos" class="grid" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:10px" ${p.categoria === 'merch' ? '' : 'hidden'}>
          <label>Tipo de merch<select name="tipo" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit"><option value="">— Sin tipo —</option>${merchTipos().map((t) => `<option value="${esc(t.id)}" ${t.id === p.tipo ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></label>
          <label>Género<select name="genero" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit"><option value="">Unisex / no aplica</option>${GENEROS.map((g) => `<option ${g === p.genero ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
        </div>
        <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px;margin-top:10px">
          <label>Precio (USD) *<input name="precio" inputmode="decimal" required value="${esc(p.precio)}" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit"></label>
          <label>Altura (solo suspensión)<input name="altura" value="${esc(p.altura || '')}" placeholder='2"' style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit"></label>
        </div>
        <label style="display:block;margin-top:10px">Descripción
          <textarea name="descripcion" rows="3" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">${esc(p.descripcion)}</textarea>
        </label>
        <div class="grid" style="grid-template-columns:1fr 3fr;gap:10px;margin-top:10px">
          <label>Nombre de la opción<input name="opcionesNombre" value="${esc(p.opciones?.nombre || '')}" placeholder="Talla, Color, Elevación…" style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit"></label>
          <label>Opciones, separadas por coma. Si una cuesta distinto: <em>valor = precio</em>. Vacío si no aplica
            <input name="opciones" value="${esc((p.opciones?.valores || []).map((v) => (p.opciones.precios?.[v] ? `${v} = ${p.opciones.precios[v]}` : v)).join(', '))}" placeholder='S, M, L — o — 2" = 1496, 3" = 1521' style="width:100%;padding:10px;border:1px solid var(--linea);border-radius:8px;font:inherit">
          </label>
        </div>

        <div style="margin-top:16px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <strong style="font-size:.9rem">Compatible con vehículos</strong>
            <span style="font-size:.8rem;color:var(--muted)">Dejar vacío = compatible con todo</span>
          </div>
          <div id="compat-lista" style="display:flex;flex-direction:column;gap:6px"></div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <select id="compat-veh" style="flex:1;min-width:140px;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit">
              <option value="">— Vehículo —</option>
              ${vehiculos().map((v) => `<option value="${esc(v.id)}">${esc(v.marca)} ${esc(v.modelo)}</option>`).join('')}
            </select>
            <select id="compat-gen" style="flex:1;min-width:120px;padding:9px;border:1px solid var(--linea);border-radius:8px;font:inherit">
              <option value="">— Generación —</option>
            </select>
            <button type="button" class="btn ghost" id="compat-agregar">+ Añadir</button>
          </div>
        </div>

        <div class="actions" style="margin-top:14px;display:flex;gap:8px">
          ${nuevo ? '' : '<button type="button" class="btn ghost" id="prod-borrar" style="margin-right:auto;color:var(--bad)">Eliminar</button>'}
          <button type="button" class="btn ghost" data-act="cerrar">Cancelar</button>
          <button class="btn primary" type="submit">Guardar</button>
        </div>
      </form>`);

    const pintarSubs = () => {
      const f = $('#form-prod');
      const c = categorias().find((x) => x.id === f.categoria.value);
      const subs = f.categoria.value === 'merch' ? [] : (c?.subcategorias || []);
      $('#sub-campo').hidden = !subs.length;
      f.subcategoria.innerHTML = '<option value="">— Sin subcategoría —</option>' + subs.map((s) => `<option value="${esc(s.id)}" ${s.id === p.subcategoria ? 'selected' : ''}>${esc(s.nombre)}</option>`).join('');
    };
    $('#form-prod').categoria.onchange = (e) => { $('#merch-campos').hidden = e.target.value !== 'merch'; pintarSubs(); };
    pintarSubs();
    // Fotos: la [0] es la principal (p.foto); el resto se guarda en p.fotosExtra
    let fotos = fotosDe(p);
    const pintar = () => {
      const principal = fotos[0] || '';
      $('#foto-preview').innerHTML = principal ? `<img src="${esc(principal)}">` : '<div class="sin-foto">Sin foto</div>';
      $('#foto-quitar').hidden = !principal;
      $('#fotos-galeria').innerHTML = fotos.length > 1
        ? fotos.map((src, i) => `
          <div class="foto-mini ${i === 0 ? 'principal' : ''}">
            <img src="${esc(src)}" alt="Foto ${i + 1}">
            ${i === 0
              ? '<span class="foto-mini-etiqueta">Principal</span>'
              : `<button type="button" class="foto-mini-btn" data-foto-principal="${i}" title="Hacer principal" aria-label="Hacer principal la foto ${i + 1}">★</button>`}
            <button type="button" class="foto-mini-btn quitar" data-foto-quitar="${i}" title="Quitar" aria-label="Quitar la foto ${i + 1}">✕</button>
          </div>`).join('')
        : '';
    };
    pintar();
    $('#fotos-galeria').onclick = (e) => {
      const bp = e.target.closest('[data-foto-principal]');
      const bq = e.target.closest('[data-foto-quitar]');
      if (bp) { const [f] = fotos.splice(Number(bp.dataset.fotoPrincipal), 1); fotos.unshift(f); pintar(); }
      if (bq) { fotos.splice(Number(bq.dataset.fotoQuitar), 1); pintar(); }
    };
    const usarImagenes = async (lista) => {
      const imgs = [...(lista || [])].filter((f) => f && f.type && f.type.startsWith('image/'));
      for (const f of imgs) {
        if (fotos.length >= MAX_FOTOS) { alert(`Máximo ${MAX_FOTOS} fotos por producto.`); break; }
        try { fotos.push(await redimensionarImagen(f, 500)); } catch (e) { alert(e.message); }
      }
      pintar();
    };
    const alPegar = (e) => {
      const items = [...(e.clipboardData?.items || [])].filter((i) => i.type.startsWith('image/'));
      if (items.length) { e.preventDefault(); usarImagenes(items.map((i) => i.getAsFile())); }
    };
    document.addEventListener('paste', alPegar);
    $('#foto-input').onchange = (e) => { usarImagenes(e.target.files); e.target.value = ''; };
    $('#foto-buscar').onclick = () => window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(`${p.nombre || p.marca} suspension`), '_blank', 'noopener');
    $('#foto-quitar').onclick = () => { fotos.shift(); pintar(); };
    const zona = $('#foto-box');
    zona.ondragover = (e) => { e.preventDefault(); zona.classList.add('soltar'); };
    zona.ondragleave = () => zona.classList.remove('soltar');
    zona.ondrop = (e) => { e.preventDefault(); zona.classList.remove('soltar'); usarImagenes(e.dataTransfer.files); };

    // --- Lógica de compatibles ---
    let compatibles = (p.compatibles || []).map((c) => ({ ...c }));

    const pintarCompat = () => {
      const lista = $('#compat-lista');
      if (!lista) return;
      lista.innerHTML = compatibles.length
        ? compatibles.map((c, ci) => `
            <div class="card" style="padding:8px 12px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span style="font-weight:700;font-size:.88rem">${esc(c.marca)} ${esc(c.modelo)}</span>
              ${c.genNombre ? `<span style="font-size:.8rem;background:var(--bg-suave);padding:2px 8px;border-radius:999px">${esc(c.genNombre)}</span>` : '<span style="font-size:.8rem;color:var(--muted)">Todas las generaciones</span>'}
              ${c.anios?.length ? `<span style="font-size:.8rem;color:var(--muted)">(${c.anios[0]}–${c.anios[c.anios.length-1]})</span>` : ''}
              <button type="button" class="btn tiny ghost" data-compat-quitar="${ci}" style="margin-left:auto;color:var(--bad)">✕</button>
            </div>`).join('')
        : '<p class="hint" style="margin:0;font-size:.85rem">Sin restricciones — aparece para cualquier vehículo.</p>';
      // Reasignar onclick cada vez que se repinta
      lista.onclick = (e) => {
        const b = e.target.closest('[data-compat-quitar]'); if (!b) return;
        compatibles.splice(Number(b.dataset.compatQuitar), 1);
        pintarCompat();
      };
    };

    // Inicializar la lista con los compatibles existentes
    pintarCompat();

    // Cuando cambia el vehículo, actualizar generaciones
    $('#compat-veh').onchange = () => {
      const vId = $('#compat-veh').value;
      const veh = vehiculos().find((x) => x.id === vId);
      const sel = $('#compat-gen');
      sel.innerHTML = '<option value="">— Todas las generaciones —</option>' +
        (veh?.generaciones || []).map((g, gi) => `<option value="${gi}">${esc(g.nombre)}</option>`).join('');
    };

    const agregarCompat = (silencioso) => {
      const vId = $('#compat-veh').value;
      if (!vId) { if (!silencioso) alert('Selecciona un vehículo primero.'); return; }
      const veh = vehiculos().find((x) => x.id === vId); if (!veh) return;
      const genIdx = $('#compat-gen').value;
      if (genIdx !== '') {
        const g = veh.generaciones[Number(genIdx)];
        if (!g) return;
        // Evitar duplicado por generación específica
        if (compatibles.some((c) => c.marca === veh.marca && c.modelo === veh.modelo && c.genNombre === g.nombre)) {
          if (!silencioso) alert('Este vehículo y generación ya está en la lista.'); return;
        }
        compatibles.push({ marca: veh.marca, modelo: veh.modelo, genNombre: g.nombre, anios: g.anios || [] });
      } else {
        // Todas las generaciones del vehículo
        if (compatibles.some((c) => c.marca === veh.marca && c.modelo === veh.modelo && !c.genNombre)) {
          if (!silencioso) alert('Este vehículo (todas las generaciones) ya está en la lista.'); return;
        }
        compatibles.push({ marca: veh.marca, modelo: veh.modelo, anios: [] });
      }
      pintarCompat();
    };
    $('#compat-agregar').onclick = () => agregarCompat(false);

    $('#form-prod').onsubmit = async (e) => {
      e.preventDefault();
      // Si dejó un vehículo elegido sin pulsar "+ Añadir", se añade automáticamente al guardar
      agregarCompat(true);
      const f = e.target;
      const nombre = f.nombre.value.trim();
      const precio = Number(f.precio.value);
      if (!nombre) { alert('Escribe el nombre.'); return; }
      if (!Number.isFinite(precio) || precio < 0) { alert('Precio inválido.'); return; }
      p.nombre = nombre;
      p.categoria = f.categoria.value;
      p.marca = f.marca.value;
      p.precio = precio;
      p.altura = f.altura.value.trim();
      p.descripcion = f.descripcion.value.trim();
      p.foto = fotos[0] || '';
      p.fotosExtra = fotos.slice(1);
      if (!p.fotosExtra.length) delete p.fotosExtra;
      p.compatibles = compatibles;
      p.tipo = p.categoria === 'merch' ? f.tipo.value : '';
      p.subcategoria = p.categoria === 'merch' ? '' : f.subcategoria.value;
      p.genero = p.categoria === 'merch' ? f.genero.value : '';
      // Opciones: "valor" o "valor = precio" separadas por coma (p. ej. 2" = 1496, 3" = 1521)
      const opc = f.opciones.value.split(',').map((x) => x.trim()).filter(Boolean).map((x) => {
        const m = x.match(/^(.*?)\s*=\s*([\d.]+)\s*$/);
        return m ? { v: m[1].trim(), precio: Number(m[2]) } : { v: x, precio: null };
      }).filter((o) => o.v);
      if (opc.length) {
        const precios = {};
        opc.forEach((o) => { if (Number.isFinite(o.precio) && o.precio > 0) precios[o.v] = o.precio; });
        p.opciones = { nombre: f.opcionesNombre.value.trim() || 'Opción', valores: opc.map((o) => o.v) };
        if (Object.keys(precios).length) p.opciones.precios = precios;
      } else p.opciones = null;
      document.removeEventListener('paste', alPegar);
      if (nuevo) catalogo.productos.push(p);
      cerrarModal(); guardarCatalogoLocal(); refrescarAdmin();
      // Guardado automático en la nube (si no, al recargar se pierde el cambio)
      guardarCatalogoNube()
        .then(() => { const s = $('#admin-estado'); if (s) s.textContent = '✅ Producto guardado en la nube.'; })
        .catch((err) => { const s = $('#admin-estado'); if (s) s.textContent = '❌ No se pudo guardar en la nube: ' + err.message; });
    };
    $('#prod-borrar')?.addEventListener('click', async () => {
      if (!confirm('¿Eliminar este producto?')) return;
      catalogo.productos = catalogo.productos.filter((x) => x.id !== p.id);
      document.removeEventListener('paste', alPegar);
      cerrarModal(); guardarCatalogoLocal(); refrescarAdmin();
    });
    $('#form-prod [data-act="cerrar"]').onclick = () => { document.removeEventListener('paste', alPegar); cerrarModal(); };
  }

  // ===================== UTILIDADES =====================
  function redimensionarImagen(file, max = 500) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        res(c.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => rej(new Error('No se pudo leer la imagen'));
      img.src = URL.createObjectURL(file);
    });
  }
  function abrirModal(html) {
    let m = $('#modal');
    if (!m) { m = document.createElement('dialog'); m.id = 'modal'; document.body.appendChild(m); }
    const body = $('#modal-body') || (() => { const b = document.createElement('div'); b.id = 'modal-body'; m.appendChild(b); return b; })();
    body.innerHTML = html;
    if (!m.open) m.showModal();
  }
  function cerrarModal() { $('#modal')?.close(); }
  let toastTimer;
  function toast(msg) {
    let el = $('#toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.className = 'mostrar';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.className = ''), 1800);
  }

  // ===================== ROUTER =====================
  function rutear() {
    cerrarPopupMesetas();
    const hash = (location.hash || '#/').split('?')[0];
    const partes = hash.slice(2).split('/').filter(Boolean);
    const [raiz, arg] = partes;
    const vista = $('#vista');
    const esInicio = !raiz || !['catalogo', 'producto', 'carrito', 'admin', 'faq'].includes(raiz);
    if (vista && vista.classList) vista.classList.toggle('es-inicio', esInicio);
    if (raiz === 'catalogo') vistaCatalogo(arg || 'all');
    else if (raiz === 'producto') vistaProducto(arg);
    else if (raiz === 'carrito') vistaCarrito();
    else if (raiz === 'faq') vistaFAQ();
    else if (raiz === 'admin') {
      // Los datos solo para el administrador (fotos en revisión, datos MOOG) se cargan al abrir el panel:
      // si se entró a #/admin desde la tienda pública, se recarga para traerlos.
      if (!window.__datosAdminCargados) { location.reload(); return; }
      vistaAdmin();
    }
    else vistaInicio();
    actualizarSEO(raiz, arg);
    $$('#nav > a').forEach((a) => a.classList.toggle('active', a.dataset.ruta === hash));
    window.scrollTo(0, 0);
  }

  // ===================== SEO POR VISTA =====================
  // Título, descripción, canonical y datos estructurados (JSON-LD) según la vista. Google ejecuta
  // el JavaScript, así que cada ficha muestra su propio título y su Product con precio en USD.
  const SEO_BASE_TITULO = 'Jacks4WD · Suspensiones y accesorios 4x4 en Venezuela';
  const SEO_BASE_DESC = 'Kits de suspensión Old Man Emu, Bilstein, Dobinsons y Eibach, partes de tren delantero, accesorios 4x4 y merch oficial. Elige tu vehículo, pide por WhatsApp e instala en el taller Jacks4WD.';
  function fijarMeta(selector, crear, attr, valor) {
    let el = document.head.querySelector(selector);
    if (!el) { el = document.createElement(crear.tag); Object.entries(crear.attrs).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el); }
    el.setAttribute(attr, valor);
  }
  function actualizarSEO(raiz, arg) {
    if (!document.head || !document.head.querySelector) return;
    const base = (CFG && CFG.urlPublica) || 'https://jacks4wd.com/';
    const recortar = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; };
    let titulo = SEO_BASE_TITULO;
    let desc = SEO_BASE_DESC;
    let datos = null;
    if (raiz === 'producto') {
      const p = productoPorId(arg);
      if (p) {
        const [pMin, pMax] = rangoPrecios(p);
        const aplicaSEO = aplicaParaTexto(p);
        titulo = `${p.nombre}${aplicaSEO ? " para " + aplicaSEO : ""} · Jacks4WD`;
        desc = recortar(p.descripcion || `${p.nombre}${p.marca ? ' de ' + p.marca : ''}. Precio ${pMin !== pMax ? 'desde ' : ''}${fmt(pMin)} USD. Pide por WhatsApp e instala en el taller Jacks4WD.`, 158);
        datos = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.nombre,
          ...(p.foto ? { image: [p.foto] } : {}),
          ...(p.descripcion ? { description: recortar(p.descripcion, 500) } : {}),
          ...(p.marca ? { brand: { '@type': 'Brand', name: p.marca } } : {}),
          sku: p.id,
          offers: {
            '@type': pMin !== pMax ? 'AggregateOffer' : 'Offer',
            priceCurrency: 'USD',
            ...(pMin !== pMax ? { lowPrice: pMin, highPrice: pMax } : { price: pMin }),
            availability: 'https://schema.org/InStock',
            url: `${base}#/producto/${p.id}`,
            seller: { '@type': 'Organization', name: 'Jacks4WD' },
          },
        };
      }
    } else if (raiz === 'catalogo') {
      const cat = categorias().find((c) => c.id === arg);
      if (cat) { titulo = `${cat.nombre} · Jacks4WD`; desc = recortar(`${cat.texto || cat.nombre}. ${SEO_BASE_DESC}`, 158); }
      else titulo = 'Catálogo 4x4 · Jacks4WD';
    } else if (raiz === 'faq') {
      titulo = 'Preguntas frecuentes · Jacks4WD';
    } else if (raiz === 'carrito') {
      titulo = 'Tu pedido · Jacks4WD';
    }
    document.title = titulo;
    fijarMeta('meta[name="description"]', { tag: 'meta', attrs: { name: 'description' } }, 'content', desc);
    fijarMeta('meta[property="og:title"]', { tag: 'meta', attrs: { property: 'og:title' } }, 'content', titulo);
    fijarMeta('meta[property="og:description"]', { tag: 'meta', attrs: { property: 'og:description' } }, 'content', desc);
    let ld = document.getElementById('ld-vista');
    if (datos) {
      if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld-vista'; document.head.appendChild(ld); }
      ld.textContent = JSON.stringify(datos);
    } else if (ld) ld.remove();
  }

  // ===================== ARRANQUE =====================
  async function iniciar() {
    if (!CFG) { $('#vista').innerHTML = '<p class="vacio">Falta la configuración de la tienda.</p>'; return; }
    // Redes sociales / contacto en el header y footer
    $('#link-instagram').href = CFG.instagram || '#';
    $('#link-youtube').href = CFG.youtube || '#';
    $('#link-youtube').style.display = CFG.youtube ? '' : 'none';
    $('#link-whatsapp').href = `https://wa.me/${CFG.whatsapp}`;
    // Footer: duplicados de los links de contacto
    const fwa = document.getElementById('footer-link-wa');
    const fig = document.getElementById('footer-link-ig');
    if (fwa) fwa.href = `https://wa.me/${CFG.whatsapp}`;
    if (fig) { fig.href = CFG.instagram || '#'; if (!CFG.instagram) fig.style.display = 'none'; }
    // Acción rápida "+ Añadir al pedido" delegada en todas las tarjetas de producto
    document.addEventListener('click', (e) => {
      const btn = e.target?.closest?.('[data-quick-add]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      agregarAlCarrito(btn.dataset.quickAdd);
    });
    pintarNav();
    iniciarMenuMovil();
    pintarBadge();
    window.addEventListener('hashchange', rutear);
    await cargarCatalogo();
    aplicarConfig();

    // Verificación de modo pre-lanzamiento (redirección a Instagram si no entró con link de invitado)
    try { localStorage.setItem('jacks4wd-modo-publico', config().modoPrivadoIG === false ? '1' : '0'); } catch {}
    if (typeof window !== 'undefined' && window.__jacksVerificarAccesoPublico) {
      if (config().modoPrivadoIG !== false) {
        location.replace(CFG.instagram || 'https://instagram.com/jacks4wd');
        return;
      }
      if (document.documentElement && document.documentElement.style) {
        document.documentElement.style.visibility = '';
      }
    }

    pintarNav(); // repintar con las categorías y marcas ya cargadas
    rutear();
    detectarCliente();
  }

  // Contraste relativo contra blanco (#ffffff) para garantizar WCAG AA (>= 4.5:1)
  function contrasteConBlanco(hex) {
    if (!/^#[0-9a-fA-F]{6}$/.test(hex || '')) return 0;
    const lin = (c) => {
      const s = parseInt(c, 16) / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const L = 0.2126 * lin(hex.slice(1, 3)) + 0.7152 * lin(hex.slice(3, 5)) + 0.0722 * lin(hex.slice(5, 7));
    return 1.05 / (L + 0.05);
  }

  // Aplica la configuración visual (acento de marca, foto del hero, footer)
  // preservando siempre el lienzo claro y las tarjetas blanco estudio estilo ARB USA.
  function aplicarConfig() {
    const cfg = config();
    // Categorías duplicadas (mismo nombre): se conserva la primera y sus productos pasan a ella
    const vistos = new Map();
    cfg.categorias = (cfg.categorias || []).filter((c) => {
      const k = String(c.nombre || '').trim().toLowerCase();
      if (!vistos.has(k)) { vistos.set(k, c.id); return true; }
      productos().forEach((p) => { if (p.categoria === c.id) p.categoria = vistos.get(k); });
      return false;
    });
    // Asegurar siempre subcategoría "Brazos de control superiores / Mesetas" en Partes de suspensión y FAQs base
    const catPartes = (cfg.categorias || []).find((c) => c.id === 'partes');
    if (catPartes) {
      catPartes.subcategorias = Array.isArray(catPartes.subcategorias) ? catPartes.subcategorias : [];
      if (!catPartes.subcategorias.some((s) => s.id === 'mesetas')) {
        catPartes.subcategorias.unshift({ id: 'mesetas', nombre: 'Brazos de control superiores / Mesetas' });
      }
    }
    if (!Array.isArray(cfg.faqs) || !cfg.faqs.length) {
      cfg.faqs = CONFIG_DEF.faqs.map((f) => ({ ...f }));
    }
    if (cfg.modoPrivadoIG === undefined) cfg.modoPrivadoIG = true;
    if (!cfg.claveInvitado) cfg.claveInvitado = 'jacks4wd';

    // Migración (una vez, 25-11-2026): generaciones exactas, duplicado y kits Eibach.
    // Queda fija en Supabase al pulsar "Guardar en la nube" (o al guardar cualquier producto).
    if (!cfg.migradoEibach1) {
      const prods = (catalogo.productos = Array.isArray(catalogo.productos) ? catalogo.productos : []);
      const porId = (id) => prods.find((p) => p.id === id);
      const vehDe = (marca, modelo) => (catalogo.vehiculos || []).find((v) => v.marca === marca && v.modelo === modelo);
      const genReal = (marca, modelo, pista) => {
        const g = (vehDe(marca, modelo)?.generaciones || []).find((x) => String(x.nombre || '').toLowerCase().includes(pista));
        return g ? g.nombre : '';
      };

      // 1) Duplicados: los 3 kits de ejemplo "Kit Suspensión OME …" (4Runner 5ta / Prado S150) repetían
      //    a los kits reales con el mismo precio y vehículo (Nitrocharger 2010-2024 Medium +,
      //    BP-51 4Runner 2010-2024/FJ, MT64 4Runner 10-24 / Prado 150 / FJ).
      ['susp-ome-nitrocharger-plus', 'susp-ome-bp51', 'susp-ome-mt64'].forEach((id) => {
        const i = prods.findIndex((p) => p.id === id);
        if (i >= 0) prods.splice(i, 1);
      });

      // 2) Kits cuyo nombre indica la generación pero estaban asociados al modelo completo
      //    (salían en todas las generaciones y parecían repetidos).
      const GENS = [
        ['Toyota', '4Runner', '4ta', ['ome-nitrocharger-4runner-fj-2006-2010', 'ome-mt64-4runner-2003-fj-2006-2009']],
        ['Toyota', '4Runner', '5ta', ['ome-bp51-4runner-2010-2024-fj-2010-2016', 'ome-mt64-4runner-10-24-prado-150-fj-2010', 'pmwtzi6brfjd0im']],
        ['Toyota', '4Runner', '6ta', ['ome-nitrocharger-4runner-2025-con-mesetas-superiores', 'ome-bp51-4runner-2025-con-mesetas-superiores', 'ome-mt64-4runner-2025-con-mesetas-superiores']],
        ['Toyota', 'Tundra', '2007', ['ome-bp51-tundra', 'ome-nitrocharger-tundra']],
        ['Toyota', 'Tundra', '2022', ['ome-bp51-tundra-2022', 'ome-mt64-tundra-22', 'ome-nitrocharger-tundra-3-2022']],
        ['Toyota', 'Fortuner', '2da', ['ome-nitrocharger-fortuner-dubai-2016-on-medium']],
      ];
      GENS.forEach(([marca, modelo, pista, ids]) => {
        const gen = genReal(marca, modelo, pista);
        if (!gen) return;
        ids.forEach((id) => (porId(id)?.compatibles || []).forEach((c) => {
          if (c.marca === marca && c.modelo === modelo) { c.genNombre = gen; c.anios = []; }
        }));
      });

      // 3) 4Runner 3ra generación (1996-2002), necesaria para el kit Eibach 1999-2001
      const v4r = vehDe('Toyota', '4Runner');
      if (v4r) {
        v4r.generaciones = Array.isArray(v4r.generaciones) ? v4r.generaciones : [];
        if (!v4r.generaciones.some((g) => /3r?a/i.test(g.nombre))) {
          v4r.generaciones.unshift({ nombre: '3ra Generacion', anios: [1996, 1997, 1998, 1999, 2000, 2001, 2002] });
        }
      }

      // 4) Marca Eibach, sus líneas y los 6 kits de suspensión (lista Partech, precio sugerido)
      catalogo.marcas = Array.isArray(catalogo.marcas) ? catalogo.marcas : [];
      if (!catalogo.marcas.some((m) => m.nombre.toLowerCase() === 'eibach')) {
        catalogo.marcas.push({ id: 'eibach', nombre: 'Eibach', logo: '', descripcion: 'Resortes y kits de suspensión de alto rendimiento, fabricados en Alemania y EE. UU.' });
      }
      const catSusp = (cfg.categorias || []).find((c) => c.id === 'suspension');
      if (catSusp) {
        catSusp.subcategorias = Array.isArray(catSusp.subcategorias) ? catSusp.subcategorias : [];
        [{ id: 'pro-truck-lift', nombre: 'Pro-Truck Lift' }, { id: 'all-terrain-lift', nombre: 'All-Terrain Lift' }].forEach((l) => {
          if (!catSusp.subcategorias.some((s) => s.id === l.id)) catSusp.subcategorias.push(l);
        });
      }
      const C = (marca, modelo, pista) => {
        const c = { marca, modelo, anios: [] };
        const g = pista ? genReal(marca, modelo, pista) : '';
        if (g) c.genNombre = g;
        return c;
      };
      const EIBACH = [
        { id: 'eibach-all-terrain-grand-cherokee-wk2', nombre: 'Kit de Suspensión Eibach All-Terrain Lift Grand Cherokee WK2 2011+', subcategoria: 'all-terrain-lift', altura: '2"', precio: 1700,
          descripcion: 'Kit de suspensión Eibach All-Terrain Lift Kit para Jeep Grand Cherokee WK2 2011 en adelante. Eleva 2" adelante y 0,5" atrás. SKU 28108-980.',
          compatibles: [C('Jeep', 'Grand Cherokee', 'wk2')] },
        { id: 'eibach-pro-truck-lift-4runner-1999-2001-meru-prado', nombre: 'Kit de Suspensión Eibach Pro-Truck Lift 4Runner 1999-2001 / Merú / Prado', subcategoria: 'pro-truck-lift', altura: '2.5"', precio: 1840.72,
          descripcion: 'Kit de suspensión Eibach Pro-Truck Lift para Toyota 4Runner 1999-2001 y Land Cruiser Merú / Prado. Eleva 2,5" adelante y 1" atrás. SKU E80-82-005-01-22.',
          compatibles: [C('Toyota', '4Runner', '3r'), C('Toyota', 'Land Cruiser Serie 90')] },
        { id: 'eibach-pro-truck-lift-stage2-hilux-revo', nombre: 'Kit de Suspensión Eibach Pro-Truck Lift Stage 2 Hilux Revo 2016+', subcategoria: 'pro-truck-lift', altura: '2.5"', precio: 1955,
          descripcion: 'Kit de suspensión Eibach Pro-Truck Lift Stage 2 para Toyota Hilux 2016-2026 4WD (N80). Eleva de 0 a 2,5" adelante y de 0 a 1,5" atrás. SKU E86-82-070-01-22.',
          compatibles: [C('Toyota', 'Hilux', 'revo')] },
        { id: 'eibach-pro-truck-lift-stage1-roraima-s200', nombre: 'Kit de Suspensión Eibach Pro-Truck Lift Stage 1 Roraima Serie 200', subcategoria: 'pro-truck-lift', altura: '1.75"', precio: 1790,
          descripcion: 'Kit de suspensión Eibach Pro-Truck Lift Stage 1 para Toyota Roraima (Land Cruiser Serie 200). Eleva 1,75" adelante y 1" atrás. SKU E80-82-072-03-22.',
          compatibles: [C('Toyota', 'Roraima Serie 200')] },
        { id: 'eibach-pro-truck-lift-stage1-tundra-2007-2015', nombre: 'Kit de Suspensión Eibach Pro-Truck Lift Stage 1 Tundra 2007-2015', subcategoria: 'pro-truck-lift', altura: '2"', precio: 1600,
          descripcion: 'Kit de suspensión Eibach Pro-Truck Lift Stage 1 para Toyota Tundra 2007-2015. Eleva 2" adelante y de 0 a 1,5" atrás. SKU E80-82-067-01-22.',
          compatibles: [C('Toyota', 'Tundra', '2007')] },
        { id: 'eibach-pro-truck-lift-stage2-lc250-4runner-2025', nombre: 'Kit de Suspensión Eibach Pro-Truck Lift Stage 2 Land Cruiser 250 / 4Runner 2025+', subcategoria: 'pro-truck-lift', altura: '3"', precio: 2415,
          descripcion: 'Kit de suspensión Eibach Pro-Truck Lift Stage 2 para Toyota Land Cruiser Prado 250 (2024-2026, 2.4L turbo híbrido 4WD) y 4Runner 6ta generación 2025+. Eleva de 0 a 3" adelante y 1,5" atrás. SKU E86-82-108-01-22.',
          compatibles: [C('Toyota', 'Land Cruiser LC250'), C('Toyota', '4Runner', '6ta')] },
      ];
      EIBACH.forEach((k) => {
        if (!porId(k.id)) catalogo.productos.push({ ...k, categoria: 'suspension', marca: 'Eibach', foto: '' });
      });

      cfg.migradoEibach1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 25-11-2026): el admin eliminó la Chevrolet Tahoe, pero volvía a aparecer
    // al recargar (la lista de arranque la recreaba). Se elimina junto con sus productos.
    if (!cfg.migradoBorrarTahoe1) {
      const tahoe = vehiculos().find((v) => v.marca === 'Chevrolet' && v.modelo === 'Tahoe');
      if (tahoe) eliminarVehiculoEnCascada(tahoe);
      cfg.migradoBorrarTahoe1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 26-11-2026): mesetas Camburg y tapas de cajón (BAKFlip, Roll-N-Lock,
    // Rugged Liner) de la lista "Precios Mayor 2026 V2". Precio = costo x 1,22 redondeado a 5.
    // Se crean las generaciones de Tacoma y Ranger, que esas listas distinguen por años.
    if (!cfg.migradoCamburgBedcovers1) {
      const prods = (catalogo.productos = Array.isArray(catalogo.productos) ? catalogo.productos : []);
      const porId = (id) => prods.find((p) => p.id === id);
      const vehDe = (marca, modelo) => vehiculos().find((v) => v.marca === marca && v.modelo === modelo);
      const anios = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

      // 1) Generaciones nuevas (solo si el vehículo aún no tiene)
      const ponerGens = (marca, modelo, gens) => {
        const v = vehDe(marca, modelo);
        if (v && !(v.generaciones || []).length) v.generaciones = gens;
      };
      ponerGens('Toyota', 'Tacoma', [
        { nombre: 'Tacoma 2005–2015', anios: anios(2005, 2015) },
        { nombre: 'Tacoma 2016–2023', anios: anios(2016, 2023) },
        { nombre: 'Tacoma 2024 en adelante', anios: anios(2024, 2026) },
      ]);
      ponerGens('Ford', 'Ranger', [
        { nombre: 'Ranger PX3 2012–2022', anios: anios(2012, 2022) },
        { nombre: 'Ranger MY22 2023 en adelante', anios: anios(2023, 2026) },
      ]);
      const gen = (marca, modelo, pista) => (vehDe(marca, modelo)?.generaciones || []).find((g) => String(g.nombre).toLowerCase().includes(pista))?.nombre || '';
      // Kits ya cargados cuyo nombre indica la generación de Tacoma / Ranger
      [
        ['Toyota', 'Tacoma', '2016', ['ome-nitrocharger-tacoma-16-on', 'ome-bp51-tacoma-16']],
        ['Toyota', 'Tacoma', '2024', ['ome-nitrocharger-tacoma-2024-3', 'ome-bp51-tacoma-2024', 'ome-mt64-tacoma-3-2024']],
        ['Ford', 'Ranger', 'px3', ['ome-nitrocharger-ford-ranger-2011-2023', 'ome-bp51-ranger-px3']],
        ['Ford', 'Ranger', 'my22', ['ome-nitrocharger-ford-ranger-my22-2024', 'ome-bp51-ranger-my22', 'ome-mt64-ranger-my22-2023', 'pmwtzdwplcyptap']],
      ].forEach(([marca, modelo, pista, ids]) => {
        const g = gen(marca, modelo, pista);
        if (!g) return;
        ids.forEach((id) => (porId(id)?.compatibles || []).forEach((c) => {
          if (c.marca === marca && c.modelo === modelo) { c.genNombre = g; c.anios = []; }
        }));
      });

      // 2) Marcas y subcategoría de tapas de cajón
      catalogo.marcas = Array.isArray(catalogo.marcas) ? catalogo.marcas : [];
      [
        { id: 'camburg', nombre: 'Camburg', descripcion: 'Brazos de control (mesetas) de competición off-road, fabricados en EE. UU.' },
        { id: 'bakflip', nombre: 'BAKFlip', descripcion: 'Tapas duras plegables de aluminio para cajón de pickup.' },
        { id: 'roll-n-lock', nombre: 'Roll-N-Lock', descripcion: 'Tapas enrollables de aluminio con cerradura, manuales y eléctricas.' },
        { id: 'rugged-liner', nombre: 'Rugged Liner', descripcion: 'Protectores y lonas para cajón de pickup.' },
      ].forEach((m) => { if (!catalogo.marcas.some((x) => x.nombre.toLowerCase() === m.nombre.toLowerCase())) catalogo.marcas.push({ ...m, logo: '' }); });
      const catAcc = (cfg.categorias || []).find((c) => c.id === 'accesorio');
      if (catAcc) {
        catAcc.subcategorias = Array.isArray(catAcc.subcategorias) ? catAcc.subcategorias : [];
        if (!catAcc.subcategorias.some((s) => s.id === 'bedcovers')) catAcc.subcategorias.push({ id: 'bedcovers', nombre: 'Tapas de cajón (Bedcovers)' });
      }

      // 3) Compatibilidades (nombres exactos de los vehículos de la tienda)
      const T = (modelo, pista) => { const c = { marca: 'Toyota', modelo, anios: [] }; const g = pista ? gen('Toyota', modelo, pista) : ''; if (g) c.genNombre = g; return c; };
      const V = {
        tacA: T('Tacoma', '2005'), tacB: T('Tacoma', '2016'), tacC: T('Tacoma', '2024'),
        r4ta: T('4Runner', '4ta'), r5ta: T('4Runner', '5ta'), r6ta: T('4Runner', '6ta'),
        fj: T('FJ Cruiser'), fortuner: T('Fortuner'),
        kavak: T('Hilux', 'kavak'), revo: T('Hilux', 'revo'), gr: T('Hilux', 'gr'),
        tunA: T('Tundra', '2007'), tunB: T('Tundra', '2022'),
        lc200: T('Roraima Serie 200'), lc250: T('Land Cruiser LC250'), lc300: T('Land Cruiser 300'), meru: T('Land Cruiser Serie 90'),
        f250: { marca: 'Ford', modelo: 'F-250 / F-350', anios: [] },
        l200: { marca: 'Mitsubishi', modelo: 'L200', genNombre: gen('Mitsubishi', 'L200', '2015') || undefined, anios: [] },
        px3: { marca: 'Ford', modelo: 'Ranger', genNombre: gen('Ford', 'Ranger', 'px3') || undefined, anios: [] },
        my22: { marca: 'Ford', modelo: 'Ranger', genNombre: gen('Ford', 'Ranger', 'my22') || undefined, anios: [] },
      };
      Object.values(V).forEach((c) => { if (!c.genNombre) delete c.genNombre; });
      const toyota2005 = [V.fortuner, V.kavak, V.revo, V.r4ta, V.r5ta, V.fj, V.tacA, V.tacB];
      const kinetic0523 = [V.tacA, V.tacB, V.r4ta, V.r5ta, V.fortuner, V.revo, V.fj];

      // 4) Mesetas Camburg (Partes de suspensión → Mesetas)
      const MES = 'Mesetas superiores (brazos de control) Camburg';
      const camburg = [
        ['CAM-310041', `${MES} Uniball 1.50" Tundra 2007-2021 (par)`, 1335, [V.tunA], 'Uniball de 1,50". Corrigen caída y avance tras levantar la suspensión.'],
        ['CAM-310036', `${MES} Uniball 1.25" Fortuner / Hilux / 4Runner / FJ / Tacoma 2005-2019 (par)`, 1335, toyota2005, 'Uniball de 1,25" (Performance). Corrigen caída y avance tras levantar la suspensión.'],
        ['CAM-310130', `${MES} Uniball 1.25" con tapas guardapolvo Fortuner / Hilux / 4Runner / FJ / Tacoma 2005-2019 (par)`, 1350, toyota2005, 'Versión nueva del 310036 con tapas guardapolvo a presión en la rótula Uniball de 1,25".'],
        ['CAM-310043', `${MES} Uniball 1.25" Hilux y Fortuner 2005-2019 (par)`, 1350, [V.kavak, V.revo, V.fortuner], 'Uniball de 1,25". Corrigen caída y avance tras levantar la suspensión.'],
        ['CAM-310042', `${MES} Uniball 1.25" Roraima LC200 2007-2021 (par)`, 1455, [V.lc200], 'Uniball de 1,25". Corrigen caída y avance tras levantar la suspensión.'],
        ['CAM-310184-GRY', `${MES} KINETIC Gris Tacoma / 4Runner / Fortuner / Revo / FJ 2005-2023 (par)`, 2075, kinetic0523, 'Línea KINETIC, acabado gris.'],
        ['CAM-310184-BLU', `${MES} KINETIC Azul Tacoma / 4Runner / Fortuner / Revo / FJ 2005-2023 (par)`, 2180, kinetic0523, 'Línea KINETIC, acabado azul.'],
        ['CAM-310184-GLD', `${MES} KINETIC Amarilla Tacoma / 4Runner / Fortuner / Revo / FJ 2005-2023 (par)`, 2180, kinetic0523, 'Línea KINETIC, acabado amarillo.'],
        ['CAM-310187', `${MES} KINETIC Tundra 2007-2021 (par)`, 2180, [V.tunA], 'Línea KINETIC.'],
        ['CAM-310189', `${MES} KINETIC Tundra 2022+ (par)`, 2180, [V.tunB], 'Línea KINETIC.'],
        ['CAM-310193-GRY', `${MES} KINETIC Gris Roraima LC200 2007-2021 (par)`, 2180, [V.lc200], 'Línea KINETIC, acabado gris.'],
        ['CAM-310194-GRY', `${MES} KINETIC Gris LC300 / LC250 / Tacoma 2024+ (par)`, 2385, [V.lc300, V.lc250, V.tacC], 'Línea KINETIC, acabado gris.'],
        ['CAM-310194-BLU', `${MES} KINETIC Azul LC300 / LC250 / Tacoma 2024+ (par)`, 2490, [V.lc300, V.lc250, V.tacC], 'Línea KINETIC, acabado azul.'],
        ['CAM-310194-GLD', `${MES} KINETIC Amarilla LC300 / LC250 / Tacoma 2024+ (par)`, 2490, [V.lc300, V.lc250, V.tacC], 'Línea KINETIC, acabado amarillo.'],
        ['CAM-310196', `${MES} Uniball 1.25" LC300 / LC250 / 4Runner 2025+ / Tacoma 2024+ (par)`, 1555, [V.lc300, V.lc250, V.r6ta, V.tacC], 'Uniball de 1,25".'],
        ['CAM-310005', `${MES} Uniball 1.00" Merú / Prado (par)`, 1245, [V.meru], 'Uniball de 1,00".'],
        ['CAM-310167', 'Mesetas inferiores (brazos de control) Camburg 4Runner 2010-2024 / FJ 2010-2016 (par)', 2855, [V.r5ta, V.fj], 'Únicamente para vehículos con coilovers.'],
      ];
      camburg.forEach(([sku, nombre, precio, compat, extra]) => {
        const id = 'camburg-' + sku.toLowerCase();
        if (porId(id)) return;
        prods.push({ id, nombre, categoria: 'partes', subcategoria: 'mesetas', marca: 'Camburg', altura: '', precio, foto: '',
          descripcion: `${extra} SKU ${sku}.`, compatibles: compat.map((c) => ({ ...c })) });
      });

      // 5) Tapas de cajón (Accesorios → Tapas de cajón)
      const TIPO = {
        mx4: ['BAKFlip', 'Tapa dura plegable BAKFlip MX4', 'Tapa dura plegable de aluminio con acabado texturizado mate; se pliega hacia la cabina.'],
        g2: ['BAKFlip', 'Tapa dura plegable BAKFlip G2', 'Tapa dura plegable de aluminio; se pliega hacia la cabina.'],
        a: ['Roll-N-Lock', 'Tapa enrollable Roll-N-Lock A-Series (manual)', 'Tapa enrollable de aluminio con cerradura, de apertura manual.'],
        e: ['Roll-N-Lock', 'Tapa enrollable eléctrica Roll-N-Lock E-Series', 'Tapa enrollable de aluminio con motor eléctrico y control remoto.'],
        m: ['Roll-N-Lock', 'Tapa enrollable Roll-N-Lock M-Series', 'Tapa enrollable de vinilo y aluminio con cerradura.'],
        lona: ['Rugged Liner', 'Lona plegable Rugged Liner con luz interna', 'Lona suave plegable en 3 piezas, con luz interna y batería.'],
      };
      const bed = [
        ['448426', 'mx4', 'Tacoma 2016-2023 (5 pies)', 1450, [V.tacB]],
        ['BT530A', 'a', 'Tacoma 2016-2023', 2190, [V.tacB]],
        ['RC530E', 'e', 'Tacoma 2016-2023', 3000, [V.tacB]],
        ['448446', 'mx4', 'Tacoma 2024+ (5 pies)', 1450, [V.tacC]],
        ['LG532M', 'm', 'Tacoma 2024+ (5 pies)', 1995, [V.tacC]],
        ['BT532A', 'a', 'Tacoma 2024+ (5 pies)', 2400, [V.tacC]],
        ['448409T', 'mx4', 'Tundra 2007-2021 Crew Max y TRD PRO (5\'5")', 1490, [V.tunA]],
        ['448410T', 'mx4', 'Tundra 2007-2021 Double Cab (6\'5")', 1580, [V.tunA]],
        ['BT570A', 'a', 'Tundra 2007-2021 Crew Max y TRD PRO (5\'5")', 2360, [V.tunA]],
        ['BT571A', 'a', 'Tundra 2007-2021 Double Cab (6\'5")', 2360, [V.tunA]],
        ['RC570E', 'e', 'Tundra 2007-2021 Crew Max y TRD PRO (5\'5")', 3100, [V.tunA]],
        ['RC571E', 'e', 'Tundra 2007-2021 Double Cab (6\'5")', 3100, [V.tunA]],
        ['448440', 'mx4', 'Tundra 2022+ Crew Max y TRD PRO (5\'5")', 1600, [V.tunB]],
        ['448441', 'mx4', 'Tundra 2022+ Double Cab (6\'5")', 1620, [V.tunB]],
        ['BT575A', 'a', 'Tundra 2022+ Crew Max y TRD PRO (5\'7")', 2425, [V.tunB]],
        ['BT576A', 'a', 'Tundra 2022+ Double Cab (6\'7")', 2425, [V.tunB]],
        ['RC575E', 'e', 'Tundra 2022+ Crew Max y TRD PRO (5\'7")', 3100, [V.tunB]],
        ['RC576E', 'e', 'Tundra 2022+ Double Cab (6\'7")', 3100, [V.tunB]],
        ['226414', 'g2', 'Hilux Kavak', 1275, [V.kavak]],
        ['448434', 'mx4', 'Hilux Revo sin ganchos', 1600, [V.revo, V.gr]],
        ['LG511M', 'm', 'Hilux Kavak 2005-2020 doble cabina sin ganchos', 2000, [V.kavak]],
        ['LG517M', 'm', 'Hilux Revo 2015-2024 doble cabina con ganchos', 2000, [V.revo, V.gr]],
        ['LG518M', 'm', 'Hilux Revo 2015-2024 doble cabina sin ganchos', 2000, [V.revo, V.gr]],
        ['RC518E', 'e', 'Hilux Revo 2015-2024 doble cabina sin ganchos', 3100, [V.revo, V.gr]],
        ['FCTHV506', 'lona', 'Hilux Kavak (5 pies)', 380, [V.kavak]],
        ['448310', 'mx4', 'Ford F-250 (6\'9")', 1550, [V.f250]],
        ['LG614M', 'm', 'Mitsubishi L200 2019-2024 doble cabina', 2000, [V.l200]],
        ['448318', 'mx4', 'Ford Ranger PX3 2012-2023 (5 pies)', 1450, [V.px3]],
        ['LG122M', 'm', 'Ford Ranger PX3 2012-2023 doble cabina', 2000, [V.px3]],
        ['448342', 'mx4', 'Ford Ranger MY22 2024+ (5 pies)', 1500, [V.my22]],
        ['LG124M', 'm', 'Ford Ranger MY22 2024+ doble cabina', 2050, [V.my22]],
        ['BT124A', 'a', 'Ford Ranger MY22 2024+ doble cabina', 2400, [V.my22]],
      ];
      bed.forEach(([sku, tipo, veh, precio, compat]) => {
        const [marca, nombre, desc] = TIPO[tipo];
        const id = `${marca.toLowerCase().replace(/[^a-z0-9]+/g, '')}-${sku.toLowerCase()}`;
        if (porId(id)) return;
        prods.push({ id, nombre: `${nombre} ${veh}`, categoria: 'accesorio', subcategoria: 'bedcovers', marca, altura: '', precio, foto: '',
          descripcion: `${desc} SKU ${sku}.`, compatibles: compat.map((c) => ({ ...c })) });
      });

      cfg.migradoCamburgBedcovers1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 26-11-2026): se eliminan las tapas de cajón que quedaron sin foto
    // (sin foto encontrada o foto rechazada en Administrar).
    if (!cfg.migradoBedcoversSinFoto1) {
      const sinFoto = new Set([
        'rollnlock-rc530e', 'rollnlock-bt532a', 'rollnlock-lg532m', 'bakflip-448410t',
        'rollnlock-bt570a', 'rollnlock-bt571a', 'rollnlock-rc570e', 'rollnlock-rc571e',
        'rollnlock-bt575a', 'rollnlock-bt576a', 'bakflip-226414', 'ruggedliner-fcthv506',
        'bakflip-448310', 'rollnlock-lg614m', 'bakflip-448318', 'rollnlock-lg122m',
        'rollnlock-lg124m', 'rollnlock-bt124a',
      ]);
      if (Array.isArray(catalogo.productos)) {
        // Solo se borra si de verdad sigue sin foto (por si se le subió una a mano)
        catalogo.productos = catalogo.productos.filter((p) => !(sinFoto.has(p.id) && !p.foto && !(p.fotosExtra || []).length));
      }
      cfg.migradoBedcoversSinFoto1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 26-11-2026): alfombras WeatherTech de la lista "Precios Mayor 2026 V2"
    // (precio de detal de la lista). Solo vehículos que existen en la tienda; los universales van
    // sin vehículo. Se ignoran los de vehículos que no están (Corolla, Camry, Gladiator, etc.).
    if (!cfg.migradoWeatherTech1) {
      const prods = (catalogo.productos = Array.isArray(catalogo.productos) ? catalogo.productos : []);
      const porId = (id) => prods.find((p) => p.id === id);
      const vehDe = (marca, modelo) => vehiculos().find((v) => v.marca === marca && v.modelo === modelo);
      const gen = (marca, modelo, pista) => (vehDe(marca, modelo)?.generaciones || []).find((g) => String(g.nombre).toLowerCase().includes(pista))?.nombre || '';
      const C = (marca, modelo, pista) => {
        if (!vehDe(marca, modelo)) return null;
        const c = { marca, modelo, anios: [] };
        const g = pista ? gen(marca, modelo, pista) : '';
        if (g) c.genNombre = g;
        return c;
      };
      const V = {
        fortA: C('Toyota', 'Fortuner', '1era'), fortB: C('Toyota', 'Fortuner', '2da'),
        kavak: C('Toyota', 'Hilux', 'kavak'), revo: C('Toyota', 'Hilux', 'revo'), gr: C('Toyota', 'Hilux', 'gr'),
        r4ta: C('Toyota', '4Runner', '4ta'), r5ta: C('Toyota', '4Runner', '5ta'), r6ta: C('Toyota', '4Runner', '6ta'),
        lc250: C('Toyota', 'Land Cruiser LC250'), prado150: C('Toyota', 'Prado S150'),
        meru: C('Toyota', 'Land Cruiser Serie 90', 'meru'), prado90: C('Toyota', 'Land Cruiser Serie 90', 'prado'),
        tunA: C('Toyota', 'Tundra', '2007'), tunB: C('Toyota', 'Tundra', '2022'),
        tacB: C('Toyota', 'Tacoma', '2016'), tacC: C('Toyota', 'Tacoma', '2024'),
        lc200: C('Toyota', 'Roraima Serie 200'), lc300: C('Toyota', 'Land Cruiser 300'),
        s76: C('Toyota', 'Land Cruiser 70 series', 's76'), s79: C('Toyota', 'Land Cruiser 70 series', 's79'),
        autana: C('Toyota', 'Land Cruiser S80'), fj: C('Toyota', 'FJ Cruiser'), seqB: C('Toyota', 'Sequoia', '2022'),
        montSport: C('Mitsubishi', 'Montero / Pajero', 'sport'), l200: C('Mitsubishi', 'L200', '2015'),
        explorer: C('Ford', 'Explorer'), f250: C('Ford', 'F-250 / F-350'), bronco: C('Ford', 'Bronco'),
        px3: C('Ford', 'Ranger', 'px3'), my22: C('Ford', 'Ranger', 'my22'),
        kk: C('Jeep', 'Cherokee', 'kk'), wk: C('Jeep', 'Grand Cherokee', '3era'), wk2: C('Jeep', 'Grand Cherokee', '4ta'),
        jk: C('Jeep', 'Rubicon / Wrangler JK'), jl: C('Jeep', 'Rubicon / Wrangler JL'),
        jimny: C('Suzuki', 'Jimny'), luv: C('Chevrolet', 'Luv D-Max'), kaicene: C('Changan', 'Kaicene F70'),
      };

      // Marca y subcategorías
      catalogo.marcas = Array.isArray(catalogo.marcas) ? catalogo.marcas : [];
      if (!catalogo.marcas.some((x) => x.nombre.toLowerCase() === 'weathertech')) {
        catalogo.marcas.push({ id: 'weathertech', nombre: 'WeatherTech', descripcion: 'Alfombras y protectores de maletero a la medida de cada vehículo, fabricados en EE. UU.', logo: '' });
      }
      const catAcc = (cfg.categorias || []).find((c) => c.id === 'accesorio');
      if (catAcc) {
        catAcc.subcategorias = Array.isArray(catAcc.subcategorias) ? catAcc.subcategorias : [];
        if (!catAcc.subcategorias.some((s) => s.id === 'alfombras')) catAcc.subcategorias.push({ id: 'alfombras', nombre: 'Alfombras y cargoliners' });
        if (!catAcc.subcategorias.some((s) => s.id === 'interior')) catAcc.subcategorias.push({ id: 'interior', nombre: 'Accesorios de interior' });
      }

      const DESC = {
        combo: 'Combo WeatherTech a la medida: alfombras delanteras y traseras FloorLiner + protector de maletero Cargoliner.',
        floor: 'Alfombras WeatherTech FloorLiner a la medida (delanteras y traseras), con bordes altos que retienen agua y barro.',
        floorhp: 'Alfombras WeatherTech FloorLiner HP a la medida (delanteras y traseras), de material más flexible y con mejor agarre.',
        cargo: 'Protector de maletero WeatherTech Cargoliner a la medida, con bordes altos.',
        fila3: 'Alfombra WeatherTech FloorLiner a la medida para la tercera fila.',
      };
      // [código, tipo, nombre visible, precio detal, vehículos, piezas]
      const wt = [
        ['WTFortunerVzla', 'combo', 'Combo Fortuner 2012-2020 3 filas beige', 450, ['fortA'], '455121+451003+451004+41382'],
        ['WTFortunerVzlaNeg', 'combo', 'Combo Fortuner 2012-2020 3 filas negro', 450, ['fortA'], '445121+441003+441004+40382'],
        ['WTFortuner2005', 'combo', 'Combo Fortuner 2005-2011 2 filas beige (sin 3.ª fila)', 370, ['fortA'], '451001+451003+41319'],
        ['WTFortunerDubai', 'combo', 'Combo Fortuner Dubai 3 filas negro', 440, ['fortB'], '448771+448773+448774+40894'],
        ['WTKavak2005-11', 'floor', 'Alfombras Hilux Kavak 2005-2010 grises', 250, ['kavak'], '461001+465122'],
        ['WTKavak2012-17', 'floor', 'Alfombras Hilux Kavak 2011-2020 grises', 250, ['kavak'], '465121-2'],
        ['WTKavak2012-17Neg', 'floor', 'Alfombras Hilux Kavak 2011-2020 negras', 250, ['kavak'], '445121-2'],
        ['WTRevo', 'floor', 'Alfombras Hilux Revo 2015+ negras', 250, ['revo', 'gr'], '448771-2'],
        ['WT4runner2004Beige', 'combo', 'Combo 4Runner 2003-2009 beige', 380, ['r4ta'], '450111-2+41230'],
        ['WT4runner2004Gris', 'combo', 'Combo 4Runner 2003-2009 gris', 380, ['r4ta'], '460111-2+42230'],
        ['WT4runner2004Negro', 'combo', 'Combo 4Runner 2003-2009 negro', 380, ['r4ta'], '440111-2+40230'],
        ['WT4runner2010-18', 'combo', 'Combo 4Runner 2010-2024 negro (no TRD Pro)', 380, ['r5ta'], '444931+442862+40486'],
        ['WT4runner2010-18TRD', 'combo', 'Combo 4Runner 2014-2024 TRD Pro negro', 380, ['r5ta'], '444931+442862+40440'],
        ['WT4runner2010+HP', 'floorhp', 'Alfombras HP 4Runner 2010-2024 negras', 270, ['r5ta'], '444931IM+442862IM'],
        ['40486', 'cargo', 'Cargoliner 4Runner 2010-2024 negro (no TRD Pro)', 150, ['r5ta'], '40486'],
        ['40440', 'cargo', 'Cargoliner 4Runner 2010-2024 TRD Pro negro', 150, ['r5ta'], '40440'],
        ['WT4runner2025+', 'floor', 'Alfombras 4Runner 2025+ negras (no híbrida)', 250, ['r6ta'], '4419191-2'],
        ['WT4runner2025+Iforce', 'floor', 'Alfombras 4Runner 2025+ negras (híbrida i-FORCE MAX)', 250, ['r6ta'], '441919-1-4'],
        ['WT4runner2025+HP', 'floorhp', 'Alfombras HP 4Runner 2025+ negras (no híbrida)', 270, ['r6ta'], '441919-1-2IM'],
        ['4419193', 'fila3', 'Alfombra tercera fila 4Runner 2025+', 105, ['r6ta'], '4419193'],
        ['401828', 'cargo', 'Cargoliner 4Runner 2025+ 2 filas negro', 165, ['r6ta'], '401828'],
        ['401829', 'cargo', 'Cargoliner 4Runner 2025+ 3 filas negro', 165, ['r6ta'], '401829'],
        ['401831', 'cargo', 'Cargoliner 4Runner 2025+ híbrida 2 filas negro', 160, ['r6ta'], '401831'],
        ['WTLC250/GX-COOL', 'floorhp', 'Alfombras HP Land Cruiser LC250 2024+ 2 filas negras (con Cooling System)', 270, ['lc250'], '441874-1-2IM'],
        ['WTLC250/GX-NOCOOL', 'floorhp', 'Alfombras HP Land Cruiser LC250 2024+ 2 filas negras (sin Cooling System)', 270, ['lc250'], '441874-1-3IM'],
        ['401773', 'cargo', 'Cargoliner Land Cruiser LC250 2024+ 2 filas (modelo americano)', 165, ['lc250'], '401773'],
        ['401774', 'cargo', 'Cargoliner Land Cruiser LC250 2024+ 2 filas (modelo japonés)', 165, ['lc250'], '401774'],
        ['401775', 'cargo', 'Cargoliner Land Cruiser LC250 2024+ 3 filas, 3.ª fila recogida (modelo japonés)', 165, ['lc250'], '401775'],
        ['401776', 'cargo', 'Cargoliner Land Cruiser LC250 2024+ 3 filas, corto (modelo japonés)', 160, ['lc250'], '401776'],
        ['4418745IM', 'fila3', 'Alfombra tercera fila Land Cruiser LC250 negra', 115, ['lc250'], '4418745IM'],
        ['WTPrado2018-2021', 'combo', 'Combo Prado 2018-2023 negro', 380, ['prado150'], '4415461+442862+40457'],
        ['WTMeru', 'combo', 'Combo Merú gris', 380, ['meru'], '461011-2+42320'],
        ['WTMeruNeg', 'combo', 'Combo Merú negro', 380, ['meru'], '441011-2+40320'],
        ['WTPrado2000', 'floor', 'Alfombras Prado 2000-2007 grises', 250, ['prado90'], '460771-2'],
        ['WTPrado2000Cargo2g', 'cargo', 'Cargoliner Prado 2000-2007 2 filas gris', 160, ['prado90'], '42103'],
        ['WTTundra2014+5.5', 'floor', 'Alfombras Tundra 2014-2021 negras (cajón de 5,5 pies)', 270, ['tunA'], '444081+440938'],
        ['WTTundra2014+6.5', 'floor', 'Alfombras Tundra 2014-2021 negras (cajón de 6,5 pies)', 270, ['tunA'], '444081+440939'],
        ['WTTundra2022Crew', 'floor', 'Alfombras Tundra 2022+ negras (Crew Max, cajón de 5,5 pies)', 270, ['tunB'], '4417081-2'],
        ['WTTundra2022Dobl', 'floor', 'Alfombras Tundra 2022+ negras (Double Cab, cajón de 6,5 pies)', 270, ['tunB'], '4417081-3'],
        ['WTTacoma16-17', 'floor', 'Alfombras Tacoma 2016-2017 negras', 240, ['tacB'], '448671+448722'],
        ['WTTacoma', 'floor', 'Alfombras Tacoma 2018-2023 negras', 240, ['tacB'], '4412991+448722'],
        ['WTTacoma2024+HP', 'floorhp', 'Alfombras HP Tacoma 2024+ negras', 260, ['tacC'], '441846-1-3IM'],
        ['WTRoraima', 'combo', 'Combo Roraima 2007-2021 negro', 400, ['lc200'], '444231+441572+40356'],
        ['WTRoraimaBeige', 'combo', 'Combo Roraima 2007-2021 beige', 400, ['lc200'], '454231+451572+41356'],
        ['WTLC300', 'combo', 'Combo Land Cruiser 300 2022+ 3 filas negro', 490, ['lc300'], '4417131-2-3+401521'],
        ['WTLC300Beige', 'combo', 'Combo Land Cruiser 300 2022+ 3 filas beige', 490, ['lc300'], '4517131-2-3+411521'],
        ['WTSerie76/79', 'floor', 'Alfombras Land Cruiser Serie 76 / 79 2010-2025 negras', 250, ['s76', 's79'], '441899-1-2V'],
        ['WTSerie76/79Be', 'floor', 'Alfombras Land Cruiser Serie 76 / 79 2010-2025 beige', 250, ['s76', 's79'], '451899-1-2V'],
        ['WTAutana', 'combo', 'Combo Autana 1993-2007 beige', 390, ['autana'], '45533-1-2+41010'],
        ['WTAutanaNeg', 'combo', 'Combo Autana 1993-2007 negro', 390, ['autana'], '44533-1-2+40010'],
        ['WTMontSportFloor', 'floor', 'Alfombras Montero Sport 2014-2018 negras', 240, ['montSport'], '447551-2'],
        ['WTMontSportCargo', 'cargo', 'Cargoliner Montero Sport 2014-2018 negro', 150, ['montSport'], '40489'],
        ['WTMontSport2019', 'combo', 'Combo Montero Sport 2019+ 3 filas negro', 465, ['montSport'], '44970-1-2-3+40914'],
        ['WTL200', 'floor', 'Alfombras Mitsubishi L200 2015-2024 negras', 240, ['l200'], '44879-1-2'],
        ['WTExplorer11-14', 'combo', 'Combo Explorer 2011-2014 3 filas negro', 465, ['explorer'], '443591-2-3+40489'],
        ['WTExplorer15-20', 'combo', 'Combo Explorer 2015-2020 3 filas negro', 465, ['explorer'], '447041+443592-3+40489'],
        ['WTExplorerST2021', 'combo', 'Combo Explorer ST 2021+ 3 filas negro', 465, ['explorer'], '4415751-2-4+401304'],
        ['WTF250-2ptas', 'floor', 'Alfombras F-250 2011-2016 2 puertas negras', 150, ['f250'], '443211'],
        ['WTF250-4ptas', 'floor', 'Alfombras F-250 2011-2013 4 puertas negras', 260, ['f250'], '443211+443052'],
        ['WTLibertyKK', 'combo', 'Combo Cherokee KK 2008-2015 negro', 360, ['kk'], '443881+441402+40366'],
        ['WTWK05-10', 'combo', 'Combo Grand Cherokee WK 2005-2010 negro', 360, ['wk'], '440131+440132+40280'],
        ['WTWK2-11-13', 'combo', 'Combo Grand Cherokee WK2 2011-2013 negro', 365, ['wk2'], '443241+443242+40469'],
        ['WTWK2-14-18', 'combo', 'Combo Grand Cherokee WK2 2014-2020 negro', 365, ['wk2'], '444851+443242+40469'],
        ['WTFJCruiser', 'combo', 'Combo FJ Cruiser 2007-2024 negro', 360, ['fj'], '443111+443112+40300'],
        ['WTSequoia2023', 'combo', 'Combo Sequoia 2023+ negro', 480, ['seqB'], '441784-1-2-3+401571'],
        ['WTKaiceneHunter', 'floor', 'Alfombras Kaicene F70 2020+ negras', 250, ['kaicene'], '4416881-2'],
        ['WTLuvD-MAX', 'floor', 'Alfombras Luv D-Max 2005-2014 negras', 250, ['luv'], '440991-2'],
        ['WTRanger2020', 'floor', 'Alfombras Ranger 2020-2023 negras', 250, ['px3'], '4416401+4415182'],
        ['WTRanger2024', 'floor', 'Alfombras Ranger MY22 / Raptor 2024+ negras', 240, ['my22'], '4418361-2'],
        ['WTBronco2022', 'floor', 'Alfombras Bronco 2022+ 4 puertas negras', 240, ['bronco'], '4416951-3'],
        ['WTBronco2022cargo', 'cargo', 'Cargoliner Bronco 2022+ 4 puertas negro', 150, ['bronco'], '401477'],
        ['WTJeepJK14-18', 'floor', 'Alfombras Jeep Wrangler JK 2014-2017 4 puertas', 240, ['jk'], '445731-2'],
        ['WTJeepJL42018+', 'floor', 'Alfombras Jeep Wrangler JL 2018+ 4 puertas', 240, ['jl'], '4413131-2'],
        ['WTJimny2ptasAuto', 'floor', 'Alfombras Jimny 2 puertas 2020+ (automático)', 240, ['jimny'], '4416911+4415272'],
        ['WTJimny2ptasSinc', 'floor', 'Alfombras Jimny 2 puertas 2020+ (sincrónico)', 240, ['jimny'], '4415271-2'],
        ['401494', 'cargo', 'Cargoliner Jimny 2 puertas 2020+', 150, ['jimny'], '401494'],
      ];
      const idWT = (cod) => 'weathertech-' + cod.toLowerCase().replace(/\+/g, 'plus').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      wt.forEach(([cod, tipo, nombre, precio, vehs, piezas]) => {
        const id = idWT(cod);
        if (porId(id)) return;
        const compat = vehs.map((k) => V[k]).filter(Boolean).map((c) => ({ ...c }));
        if (!compat.length) return; // el vehículo ya no está en la tienda
        prods.push({ id, nombre: `${nombre} WeatherTech`, categoria: 'accesorio', subcategoria: 'alfombras', marca: 'WeatherTech', altura: '', precio, foto: '',
          descripcion: `${DESC[tipo]} Piezas ${piezas}.`, compatibles: compat });
      });

      // Universales (sin vehículo)
      [
        ['11AVMSB', 'alfombras', 'Alfombras universales WeatherTech negras (4 piezas)', 65, 'Alfombras universales recortables, para cualquier vehículo.'],
        ['11AVMST', 'alfombras', 'Alfombras universales WeatherTech beige (4 piezas)', 65, 'Alfombras universales recortables, para cualquier vehículo.'],
        ['11AVMSG', 'alfombras', 'Alfombras universales WeatherTech grises (4 piezas)', 65, 'Alfombras universales recortables, para cualquier vehículo.'],
        ['11AVMOTHSB', 'alfombras', 'Alfombras universales WeatherTech negras corridas (3 piezas)', 65, 'Juego universal con alfombra trasera de una sola pieza.'],
        ['11AVMOTHST', 'alfombras', 'Alfombras universales WeatherTech beige corridas (3 piezas)', 65, 'Juego universal con alfombra trasera de una sola pieza.'],
        ['11AVMOTHSG', 'alfombras', 'Alfombras universales WeatherTech grises corridas (3 piezas)', 65, 'Juego universal con alfombra trasera de una sola pieza.'],
        ['11AVMCB', 'alfombras', 'Cargoliner universal WeatherTech negro', 65, 'Protector de maletero universal recortable.'],
        ['11AVMCT', 'alfombras', 'Cargoliner universal WeatherTech beige', 65, 'Protector de maletero universal recortable.'],
        ['11AVMCG', 'alfombras', 'Cargoliner universal WeatherTech gris', 65, 'Protector de maletero universal recortable.'],
        ['11AVMSBHD', 'alfombras', 'Alfombras universales WeatherTech Heavy Duty negras', 80, 'Alfombras universales de uso pesado, recortables.'],
        ['8LTC36KPB', 'interior', 'Kit de limpieza y protector para alfombras WeatherTech', 40, 'Limpiador y protector para alfombras y cargoliners WeatherTech.'],
        ['8ACF3XLE+81CF15', 'interior', 'Porta celular WeatherTech CupFone XL con extensión', 70, 'Porta celular que se fija en el portavasos, con brazo de extensión.'],
        ['81BS1BX', 'interior', 'BumpStep WeatherTech (protector de parachoques trasero)', 60, 'Protector de parachoques que se instala en el enganche (hitch) y absorbe golpes al estacionar.'],
        ['81BS1XL', 'interior', 'BumpStep XL WeatherTech (protector de parachoques trasero)', 120, 'Versión XL del protector de parachoques para enganche (hitch).'],
        ['8DP22Ch', 'interior', 'Protector de puertas traseras para perros WeatherTech 22" negro (par)', 70, 'Protege el panel interior de las puertas traseras de las uñas de las mascotas.'],
        ['8DP26Ch', 'interior', 'Protector de puertas traseras para perros WeatherTech 26" negro (par)', 70, 'Protege el panel interior de las puertas traseras de las uñas de las mascotas.'],
        ['81CSPO1BK', 'interior', 'Protector de asiento para silla de bebé WeatherTech negro', 60, 'Protege el tapizado debajo de la silla de bebé.'],
        ['81CSPOICO', 'interior', 'Protector de asiento para silla de bebé WeatherTech cocoa', 60, 'Protege el tapizado debajo de la silla de bebé.'],
        ['81CSPOITN', 'interior', 'Protector de asiento para silla de bebé WeatherTech beige', 60, 'Protege el tapizado debajo de la silla de bebé.'],
        ['81CSPOIGY', 'interior', 'Protector de asiento para silla de bebé WeatherTech gris', 60, 'Protege el tapizado debajo de la silla de bebé.'],
      ].forEach(([cod, sub, nombre, precio, desc]) => {
        const id = idWT(cod);
        if (porId(id)) return;
        prods.push({ id, nombre, categoria: 'accesorio', subcategoria: sub, marca: 'WeatherTech', altura: '', precio, foto: '',
          descripcion: `${desc} SKU ${cod}.`, compatibles: [] });
      });

      cfg.migradoWeatherTech1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 26-11-2026): WeatherTech con fotos de estudio uniformes (combos con todas
    // sus piezas). Se quitan las fotos aprobadas de la primera tanda para que las nuevas pasen por
    // "Fotos en revisión", y se quitan de los nombres autos que no están en la tienda.
    if (!cfg.migradoWeatherTech2) {
      const rev = cfg.fotosRevision || {};
      const nombres = {
        'weathertech-wtlc300': 'Combo Land Cruiser 300 2022+ 3 filas negro WeatherTech',
        'weathertech-wtlc300beige': 'Combo Land Cruiser 300 2022+ 3 filas beige WeatherTech',
        'weathertech-wtlibertykk': 'Combo Cherokee KK 2008-2015 negro WeatherTech',
        'weathertech-wtwk05-10': 'Combo Grand Cherokee WK 2005-2010 negro WeatherTech',
        'weathertech-wtkaicenehunter': 'Alfombras Kaicene F70 2020+ negras WeatherTech',
        'weathertech-wtautana': 'Combo Autana 1993-2007 beige WeatherTech',
        'weathertech-wtautananeg': 'Combo Autana 1993-2007 negro WeatherTech',
      };
      (catalogo.productos || []).forEach((p) => {
        if (p.marca !== 'WeatherTech') return;
        if (nombres[p.id]) p.nombre = nombres[p.id];
        const e = rev[p.id];
        if (e && e.estado === 'aprobada' && /img\/productos\/weathertech-[^/]+\.jpg$/.test(e.foto || '')) {
          p.foto = '';
          p.fotosExtra = [];
        }
      });
      cfg.migradoWeatherTech2 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 27-11-2026): limpieza del catálogo.
    // 1) Variantes casi iguales (elevación, color, versión, cabina…) se unen en UN producto con
    //    selector; cada opción conserva su precio (opciones.precios). 2) Duplicados exactos fuera.
    // 3) Nombres más claros. 4) Se eliminan los productos que siguen sin foto (ni foto en revisión).
    if (!cfg.migradoLimpieza1) {
      const prods = (catalogo.productos = Array.isArray(catalogo.productos) ? catalogo.productos : []);
      const porId = (id) => prods.find((p) => p.id === id);
      const quitar = new Set();
      // WeatherTech: fuera las fotos aprobadas de la primera tanda (estilo mezclado); quedan las
      // nuevas de estudio (-v2) en revisión. Las fotos subidas a mano no se tocan.
      const revWT = cfg.fotosRevision || {};
      prods.forEach((p) => {
        if (p.marca !== 'WeatherTech') return;
        const e = revWT[p.id];
        if (e && e.estado === 'aprobada' && /img\/productos\/weathertech-[^/]+\.jpg$/.test(e.foto || '') && !/-v2\.jpg$/.test(e.foto)) {
          p.foto = '';
          p.fotosExtra = [];
        }
      });
      // [id que se queda, nombre nuevo, nombre de la opción, [[id, etiqueta], ...]]
      const grupos = [
        ['ome-nitrocharger-2-autana', 'Kit de Suspensión Nitrocharger Autana', 'Elevación', [['ome-nitrocharger-2-autana', '2"'], ['ome-nitrocharger-2-autana-light', '2" Light'], ['ome-nitrocharger-3-autana', '3"'], ['ome-nitrocharger-4-autana', '4"'], ['ome-nitrocharger-5-autana', '5"']]],
        ['ome-nitrocharger-lc300-soft-medium', 'Kit de Suspensión Nitrocharger LC300', 'Versión', [['ome-nitrocharger-lc300-soft-medium', 'Soft / Medium'], ['ome-nitrocharger-lc300-hd', 'HD']]],
        ['ome-nitrocharger-lc250-2-2-8-diesel-medium', 'Kit de Suspensión Nitrocharger LC250', 'Versión', [['ome-nitrocharger-lc250-2-2-8-diesel-medium', '2" 2.8 Diesel Medium'], ['ome-nitrocharger-lc250-3-hybrid-i-forcemax', '3" Hybrid i-FORCE MAX']]],
        ['ome-nitrocharger-machito-78-y-79-con-bolsas-de-aire', 'Kit de Suspensión Nitrocharger Machito 78 y 79 con bolsas de aire', 'Versión', [['ome-nitrocharger-machito-78-y-79-con-bolsas-de-aire', 'Con bolsas de aire'], ['ome-nitrocharger-machito-78-y-79-con-bolsas-de-aire-modulo-y-kit', 'Con bolsas de aire, módulo y kit espiche']]],
        ['ome-nitrocharger-hilux-revo-2016-on', 'Kit de Suspensión Nitrocharger Hilux Revo 2016+', 'Versión', [['ome-nitrocharger-hilux-revo-2016-on', 'Estándar'], ['ome-nitrocharger-hilux-revo-2016-on-con-bolsas-de-aire', 'Con bolsas de aire'], ['ome-nitrocharger-hilux-revo-2016-on-con-bolsas-de-aire-modulo-y', 'Con bolsas de aire, módulo y kit espiche']]],
        ['ome-nitrocharger-patrol-3', 'Kit de Suspensión Nitrocharger Patrol', 'Elevación', [['ome-nitrocharger-patrol-3', '3"'], ['ome-nitrocharger-patrol-4-hd-400kg', '4" HD (400 kg)']]],
        ['ome-bp51-autana-2-3', 'Kit de Suspensión BP-51 Autana', 'Elevación', [['ome-bp51-autana-2-3', '2-3"'], ['ome-bp51-autana-4', '4"']]],
        ['ome-bp51-lc250-2-2-8-diesel-medium', 'Kit de Suspensión BP-51 LC250', 'Versión', [['ome-bp51-lc250-2-2-8-diesel-medium', '2" 2.8 Diesel Medium'], ['ome-bp51-lc250-3-hybrid-i-forcemax', '3" Hybrid i-FORCE MAX']]],
        ['ome-mt64-roraima-lc200-2007-2021-hd', 'Kit de Suspensión MT64 Roraima LC200 2007-2021', 'Versión', [['ome-mt64-roraima-lc200-2007-2021', 'Estándar'], ['ome-mt64-roraima-lc200-2007-2021-hd', 'HD']]],
        ['dob-ims-3in-autana-serie-80', 'Kit de Suspensión IMS Autana Serie 80', 'Elevación', [['dob-ims-3in-autana-serie-80', '3"'], ['dob-ims-4in-autana-serie-80', '4"'], ['dob-ims-6in-autana-serie-80', '6"']]],
        ['dob-mra-3in-autana-serie-80', 'Kit de Suspensión MRA Autana Serie 80', 'Elevación', [['dob-mra-3in-autana-serie-80', '3"'], ['dob-mra-4in-autana-serie-80', '4"'], ['dob-mra-6in-autana-serie-80', '6"']]],
        ['dob-mra-3in-nissan-patrol', 'Kit de Suspensión MRA Nissan Patrol', 'Elevación', [['dob-mra-3in-nissan-patrol', '3"'], ['dob-mra-4in-nissan-patrol', '4"'], ['dob-mra-6in-nissan-patrol', '6"']]],
        ['dob-twintube-3in-autana-serie-80', 'Kit de Suspensión Twintube Autana Serie 80', 'Elevación', [['dob-twintube-3in-autana-serie-80', '3"'], ['dob-twintube-3in-hd-autana-serie-80', '3" HD'], ['dob-twintube-4in-autana-serie-80', '4"'], ['dob-twintube-6in-autana-serie-80', '6"']]],
        ['camburg-cam-310130', 'Mesetas superiores (brazos de control) Camburg Uniball 1.25" Fortuner / Hilux / 4Runner / FJ / Tacoma 2005-2019 (par)', 'Versión', [['camburg-cam-310130', 'Con tapas guardapolvo (310130)'], ['camburg-cam-310036', 'Sin tapas guardapolvo (310036)']]],
        ['camburg-cam-310184-gry', 'Mesetas superiores (brazos de control) Camburg KINETIC Tacoma / 4Runner / Fortuner / Revo / FJ 2005-2023 (par)', 'Color', [['camburg-cam-310184-gry', 'Gris'], ['camburg-cam-310184-blu', 'Azul'], ['camburg-cam-310184-gld', 'Amarillo']]],
        ['camburg-cam-310194-gry', 'Mesetas superiores (brazos de control) Camburg KINETIC LC300 / LC250 / Tacoma 2024+ (par)', 'Color', [['camburg-cam-310194-gry', 'Gris'], ['camburg-cam-310194-blu', 'Azul'], ['camburg-cam-310194-gld', 'Amarillo']]],
        ['bakflip-448440', 'Tapa dura plegable BAKFlip MX4 Tundra 2022+', 'Cabina', [['bakflip-448440', 'Crew Max / TRD PRO (cajón 5\'5")'], ['bakflip-448441', 'Double Cab (cajón 6\'5")']]],
        ['rollnlock-rc575e', 'Tapa enrollable eléctrica Roll-N-Lock E-Series Tundra 2022+', 'Cabina', [['rollnlock-rc575e', 'Crew Max / TRD PRO (cajón 5\'7")'], ['rollnlock-rc576e', 'Double Cab (cajón 6\'7")']]],
        ['rollnlock-lg517m', 'Tapa enrollable Roll-N-Lock M-Series Hilux Revo 2015-2024 doble cabina', 'Versión', [['rollnlock-lg517m', 'Con ganchos'], ['rollnlock-lg518m', 'Sin ganchos']]],
        // WeatherTech
        ['weathertech-wtfortunervzlaneg', 'Combo Fortuner 2012-2020 3 filas WeatherTech', 'Color', [['weathertech-wtfortunervzlaneg', 'Negro'], ['weathertech-wtfortunervzla', 'Beige']]],
        ['weathertech-wtkavak2012-17', 'Alfombras Hilux Kavak 2011-2020 WeatherTech', 'Color', [['weathertech-wtkavak2012-17', 'Gris'], ['weathertech-wtkavak2012-17neg', 'Negro']]],
        ['weathertech-wt4runner2004negro', 'Combo 4Runner 2003-2009 WeatherTech', 'Color', [['weathertech-wt4runner2004negro', 'Negro'], ['weathertech-wt4runner2004gris', 'Gris'], ['weathertech-wt4runner2004beige', 'Beige']]],
        ['weathertech-wt4runner2010-18', 'Combo 4Runner 2010-2024 negro WeatherTech', 'Versión', [['weathertech-wt4runner2010-18', 'Estándar'], ['weathertech-wt4runner2010-18trd', 'TRD Pro']]],
        ['weathertech-40486', 'Cargoliner 4Runner 2010-2024 negro WeatherTech', 'Versión', [['weathertech-40486', 'Estándar'], ['weathertech-40440', 'TRD Pro']]],
        ['weathertech-wt4runner2025plus', 'Alfombras 4Runner 2025+ negras WeatherTech', 'Versión', [['weathertech-wt4runner2025plus', 'Gasolina'], ['weathertech-wt4runner2025plusiforce', 'Híbrida i-FORCE MAX'], ['weathertech-wt4runner2025plushp', 'HP, gasolina']]],
        ['weathertech-401828', 'Cargoliner 4Runner 2025+ negro WeatherTech', 'Versión', [['weathertech-401828', '2 filas'], ['weathertech-401829', '3 filas'], ['weathertech-401831', 'Híbrida, 2 filas']]],
        ['weathertech-wtlc250-gx-cool', 'Alfombras HP Land Cruiser LC250 2024+ 2 filas negras WeatherTech', 'Versión', [['weathertech-wtlc250-gx-cool', 'Con Cooling System'], ['weathertech-wtlc250-gx-nocool', 'Sin Cooling System']]],
        ['weathertech-401773', 'Cargoliner Land Cruiser LC250 2024+ WeatherTech', 'Versión', [['weathertech-401773', 'Modelo americano, 2 filas'], ['weathertech-401774', 'Modelo japonés, 2 filas'], ['weathertech-401775', 'Modelo japonés, 3 filas (3.ª fila recogida)'], ['weathertech-401776', 'Modelo japonés, 3 filas (corto)']]],
        ['weathertech-wtmeruneg', 'Combo Merú WeatherTech', 'Color', [['weathertech-wtmeruneg', 'Negro'], ['weathertech-wtmeru', 'Gris']]],
        ['weathertech-wttundra2014plus5-5', 'Alfombras Tundra 2014-2021 negras WeatherTech', 'Cajón', [['weathertech-wttundra2014plus5-5', '5,5 pies'], ['weathertech-wttundra2014plus6-5', '6,5 pies']]],
        ['weathertech-wttundra2022dobl', 'Alfombras Tundra 2022+ negras WeatherTech', 'Cabina', [['weathertech-wttundra2022dobl', 'Double Cab (cajón 6,5 pies)'], ['weathertech-wttundra2022crew', 'Crew Max (cajón 5,5 pies)']]],
        ['weathertech-wttacoma', 'Alfombras Tacoma 2016-2023 negras WeatherTech', 'Año', [['weathertech-wttacoma', '2018-2023'], ['weathertech-wttacoma16-17', '2016-2017']]],
        ['weathertech-wtroraima', 'Combo Roraima 2007-2021 WeatherTech', 'Color', [['weathertech-wtroraima', 'Negro'], ['weathertech-wtroraimabeige', 'Beige']]],
        ['weathertech-wtlc300', 'Combo Land Cruiser 300 2022+ 3 filas WeatherTech', 'Color', [['weathertech-wtlc300', 'Negro'], ['weathertech-wtlc300beige', 'Beige']]],
        ['weathertech-wtserie76-79', 'Alfombras Land Cruiser Serie 76 / 79 2010-2025 WeatherTech', 'Color', [['weathertech-wtserie76-79', 'Negro'], ['weathertech-wtserie76-79be', 'Beige']]],
        ['weathertech-wtautananeg', 'Combo Autana 1993-2007 WeatherTech', 'Color', [['weathertech-wtautananeg', 'Negro'], ['weathertech-wtautana', 'Beige']]],
        ['weathertech-wtexplorerst2021', 'Combo Explorer 3 filas negro WeatherTech', 'Año', [['weathertech-wtexplorerst2021', 'ST 2021+'], ['weathertech-wtexplorer15-20', '2015-2020'], ['weathertech-wtexplorer11-14', '2011-2014']]],
        ['weathertech-wtf250-4ptas', 'Alfombras F-250 2011-2016 negras WeatherTech', 'Cabina', [['weathertech-wtf250-2ptas', '2 puertas'], ['weathertech-wtf250-4ptas', '4 puertas (2011-2013)']]],
        ['weathertech-wtwk2-14-18', 'Combo Grand Cherokee WK2 negro WeatherTech', 'Año', [['weathertech-wtwk2-11-13', '2011-2013'], ['weathertech-wtwk2-14-18', '2014-2020']]],
        ['weathertech-wtjimny2ptasauto', 'Alfombras Jimny 2 puertas 2020+ WeatherTech', 'Transmisión', [['weathertech-wtjimny2ptasauto', 'Automática'], ['weathertech-wtjimny2ptassinc', 'Sincrónica']]],
        ['weathertech-11avmsb', 'Alfombras universales WeatherTech (4 piezas)', 'Color', [['weathertech-11avmsb', 'Negro'], ['weathertech-11avmsg', 'Gris'], ['weathertech-11avmst', 'Beige']]],
        ['weathertech-11avmothsb', 'Alfombras universales WeatherTech con trasera corrida (3 piezas)', 'Color', [['weathertech-11avmothsb', 'Negro'], ['weathertech-11avmothsg', 'Gris'], ['weathertech-11avmothst', 'Beige']]],
        ['weathertech-11avmcb', 'Cargoliner universal WeatherTech', 'Color', [['weathertech-11avmcb', 'Negro'], ['weathertech-11avmcg', 'Gris'], ['weathertech-11avmct', 'Beige']]],
        ['weathertech-81cspo1bk', 'Protector de asiento para silla de bebé WeatherTech', 'Color', [['weathertech-81cspo1bk', 'Negro'], ['weathertech-81cspoigy', 'Gris'], ['weathertech-81cspoico', 'Cocoa'], ['weathertech-81cspoitn', 'Beige']]],
        ['weathertech-8dp22ch', 'Protector de puertas traseras para perros WeatherTech negro (par)', 'Tamaño', [['weathertech-8dp22ch', '22"'], ['weathertech-8dp26ch', '26"']]],
      ];
      grupos.forEach(([idQueda, nombre, nomOpc, vars]) => {
        const base = porId(idQueda);
        const miembros = vars.map(([id, etq]) => ({ p: porId(id), etq })).filter((x) => x.p);
        if (!base || miembros.length < 2) return;
        const precios = {};
        miembros.forEach(({ p, etq }) => { precios[etq] = Number(p.precio) || 0; });
        const extras = [];
        miembros.forEach(({ p }) => {
          if (p === base) return;
          // Las fotos de las variantes pasan como fotos extra (salvo WeatherTech: una sola foto de estudio)
          if (base.marca !== 'WeatherTech') {
            [p.foto, ...(p.fotosExtra || [])].filter(Boolean).forEach((f) => { if (f !== base.foto && !extras.includes(f)) extras.push(f); });
          }
          quitar.add(p.id);
        });
        base.nombre = nombre;
        base.altura = '';
        base.precio = Math.min(...Object.values(precios));
        base.opciones = { nombre: nomOpc, valores: miembros.map((m) => m.etq), precios };
        if (extras.length) base.fotosExtra = [...(base.fotosExtra || []), ...extras].slice(0, 7);
        // Referencias del proveedor (solo si los productos traían SKU o piezas en la descripción)
        const skus = miembros.map(({ p, etq }) => {
          const ref = (String(p.descripcion || '').match(/(?:SKU|Piezas) ([^ ]+)\.$/) || [])[1];
          return ref ? `${etq}: ${ref}` : '';
        }).filter(Boolean);
        base.descripcion = String(base.descripcion || '').replace(/\s*(SKU|Piezas) [^ ]+\.$/, '') + (skus.length === miembros.length ? ` Referencias — ${skus.join(' · ')}.` : '');
      });
      // Duplicados exactos (mismo kit, mismo vehículo y precio)
      ['pmwtzdwplcyptap', 'ome-nitrocharger-grand-cherokee-commander'].forEach((id) => quitar.add(id));
      // Nombres más claros
      const renombrar = {
        pmwtzi6brfjd0im: 'Kit de Suspensión Bilstein 5100 4Runner 2010-2024 / Prado S150',
        pmwu5q0qsl90cvj: 'Kit de Suspensión Dobinsons MRR Land Cruiser 300',
        pmwwczcjy8buxbn: 'Mesetas superiores (brazos de control) Old Man Emu 4Runner / FJ Cruiser / Prado S150',
        pmwwcvbp1tb4h55: 'Mesetas superiores (brazos de control) Old Man Emu Roraima Serie 200',
        pmwwcxzbu30stlg: 'Mesetas superiores (brazos de control) Old Man Emu Hilux Kavak / Fortuner / Hilux Revo',
        pmwwd0wlxz2iew7: 'Mesetas superiores (brazos de control) Old Man Emu Tacoma',
        'ome-nitrocharger-grand-cherokee-wk-06-10': 'Kit de Suspensión Nitrocharger Grand Cherokee WK 2006-2010',
      };
      prods.forEach((p) => { if (renombrar[p.id]) p.nombre = renombrar[p.id]; });
      catalogo.productos = prods.filter((p) => !quitar.has(p.id));
      // Sin foto y sin foto pendiente de aprobar → fuera
      catalogo.productos = catalogo.productos.filter((p) => p.foto || (p.fotosExtra || []).length || sugerenciaFoto(p.id));
      cfg.migradoLimpieza1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 27-11-2026): al unir variantes en un producto con selector se perdió el
    // campo "altura" (recuadro "Elevación" de la tarjeta). Se recupera como rango de las opciones.
    if (!cfg.migradoElevacion1) {
      (catalogo.productos || []).forEach((p) => {
        if (p.categoria !== 'suspension' || String(p.altura || '').trim() || !p.opciones?.valores?.length) return;
        const r = rangoElevacion(p.opciones.valores);
        if (r) p.altura = r;
      });
      cfg.migradoElevacion1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 27-11-2026): elevación de los kits que nunca la tuvieron (recuadro de la
    // tarjeta). Valores del fabricante / distribuidores (OME-ARB, Dobinsons, Bilstein); los rangos
    // dependen de la carga y los resortes elegidos. Solo se llena si el campo está vacío.
    if (!cfg.migradoElevacion2) {
      const E = {
        // Bilstein / Dobinsons sueltos
        pmwtzi6brfjd0im: '0"–2.5"', pmwu5q0qsl90cvj: '2"–3"',
        // Old Man Emu Nitrocharger
        'ome-nitrocharger-meru-prado': '2"', 'ome-nitrocharger-fortuner-2006-2020-nacional-medium': '2"',
        'ome-nitrocharger-fortuner-dubai-2016-on-medium': '2"', 'ome-nitrocharger-4runner-fj-2006-2010': '2"',
        'ome-nitrocharger-4runner-2010-2024-prado-s150-medium': '2"–2.5"', 'ome-nitrocharger-4runner-2025-con-mesetas-superiores': '2"–3"',
        'ome-nitrocharger-lc300-soft-medium': '2"', 'ome-nitrocharger-hilux-nacional-kavak': '2"', 'ome-nitrocharger-hilux-revo-2016-on': '2"',
        'ome-nitrocharger-tundra': '2"–2.5"', 'ome-nitrocharger-tacoma-16-on': '2"–2.5"', 'ome-nitrocharger-machito-78-y-79-con-bolsas-de-aire': '2"',
        'ome-nitrocharger-cherokee-liberty-kj': '2"', 'ome-nitrocharger-cherokee-liberty-kk': '2"', 'ome-nitrocharger-grand-cherokee-wk2-10-16': '1.5"',
        'ome-nitrocharger-grand-cherokee-wk-06-10': '2"', 'ome-nitrocharger-montero-sport-2004-2007': '2"', 'ome-nitrocharger-luv-dmax': '2"',
        'ome-nitrocharger-ford-ranger-2011-2023': '2"', 'ome-nitrocharger-ford-ranger-my22-2024': '2"',
        'ome-nitrocharger-jimny-2-puertas-2018': '1.5"', 'ome-nitrocharger-jimny-4-puertas-2023': '1.5"',
        // Old Man Emu BP-51 y MT64
        'ome-bp51-fortuner-nacional': '2"', 'ome-bp51-fortuner-dubai': '2"', 'ome-bp51-4runner-2010-2024-fj-2010-2016': '2"–2.5"',
        'ome-bp51-4runner-2025-con-mesetas-superiores': '2"–3"', 'ome-bp51-prado-s150': '2"', 'ome-bp51-land-cruiser-s200-roraima': '2"',
        'ome-bp51-lc300-soft': '2"', 'ome-bp51-land-cruiser-s300': '2"', 'ome-bp51-tundra-2022': '2"–3"',
        'ome-mt64-4runner-2003-fj-2006-2009': '2"', 'ome-mt64-4runner-10-24-prado-150-fj-2010': '2"–2.5"', 'ome-mt64-roraima-lc200-2007-2021-hd': '2"',
        // Dobinsons (Twintube, IMS, MRA y Quick Ride): 2"–3" según resortes; Jeep JL/JT 3"; WK2 2"
        'dob-ims-grand-cherokee-wk2': '2"', 'dob-mra-jeep-gladiator-jt': '3"', 'dob-mra-jeep-rubicon-jl': '3"',
      };
      (catalogo.productos || []).forEach((p) => {
        if (p.categoria !== 'suspension' || String(p.altura || '').trim()) return;
        if (E[p.id]) p.altura = E[p.id];
        else if (p.marca === 'Dobinsons') p.altura = '2"–3"';
      });
      cfg.migradoElevacion2 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 27-11-2026): se vacían las descripciones de todos los productos
    // (muchas eran genéricas); el dueño las escribe a mano desde Administrar.
    if (!cfg.migradoSinDescripciones1) {
      (catalogo.productos || []).forEach((p) => { p.descripcion = ''; });
      cfg.migradoSinDescripciones1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 27-11-2026): categoría "Tren delantero" y productos MOOG (piezas + kits).
    // Entran con revision: true → ocultos al público hasta que el dueño los aprueba en Administrar.
    if (!cfg.migradoMoog1 && Array.isArray(window.MOOG_PRODUCTOS)) {
      if (!(cfg.categorias || []).some((c) => c.id === 'tren')) {
        const idxPartes = cfg.categorias.findIndex((c) => c.id === 'partes');
        cfg.categorias.splice(idxPartes >= 0 ? idxPartes + 1 : cfg.categorias.length, 0, {
          id: 'tren', nombre: 'Tren delantero', shop: 'Front End', icono: '🔩',
          texto: 'Kits completos de tren delantero y mesetas MOOG',
          subcategorias: [
            { id: 'kits-tren', nombre: 'Kits de tren delantero' },
            { id: 'mesetas-sup', nombre: 'Mesetas superiores' },
            { id: 'mesetas-inf', nombre: 'Mesetas inferiores' },
          ],
        });
      }
      if (!(catalogo.marcas || []).some((m) => String(m.nombre).toLowerCase() === 'moog')) {
        catalogo.marcas.push({ id: 'moog', nombre: 'MOOG', descripcion: 'Partes de tren delantero y dirección de calidad original.' });
      }
      const existentes = new Set((catalogo.productos || []).map((p) => p.id));
      window.MOOG_PRODUCTOS.forEach((p) => { if (!existentes.has(p.id)) catalogo.productos.push(JSON.parse(JSON.stringify(p))); });
      cfg.migradoMoog1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 28-11-2026): 1) descripciones de kits MOOG con cantidades por kit completo
    // ("2 × Meseta superior" en vez de "1 × piloto / 1 × copiloto"); 2) la Grand Cherokee WJ no se vende:
    // fuera sus piezas, su kit y la generación del vehículo.
    if (!cfg.migradoMoog2 && Array.isArray(window.MOOG_PRODUCTOS)) {
      const nuevos = new Map(window.MOOG_PRODUCTOS.map((p) => [p.id, p]));
      (catalogo.productos || []).forEach((p) => {
        const n = nuevos.get(p.id);
        if (n && p.subcategoria === 'kits-tren' && n.descripcion) p.descripcion = n.descripcion;
      });
      catalogo.productos = (catalogo.productos || []).filter((p) => !/^moog-(kit-)?wj(-|$)/.test(p.id));
      (catalogo.vehiculos || []).forEach((v) => {
        if (v.marca === 'Jeep' && v.modelo === 'Grand Cherokee' && Array.isArray(v.generaciones)) {
          v.generaciones = v.generaciones.filter((g) => !/\bWJ\b/.test(g.nombre || ''));
        }
      });
      cfg.migradoMoog2 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 28-11-2026): "Barras estabilizadoras" y "Bujes y rótulas" salen de Partes de
    // suspensión porque ya están en Tren delantero (huesos, gomas, bujes, muñones). No tenían productos.
    if (!cfg.migradoPartesSinTren1) {
      const partes = (cfg.categorias || []).find((c) => c.id === 'partes');
      if (partes && Array.isArray(partes.subcategorias)) {
        const quitar = new Set(['barras', 'bujes']);
        const enUso = new Set((catalogo.productos || []).filter((p) => p.categoria === 'partes').map((p) => p.subcategoria));
        partes.subcategorias = partes.subcategorias.filter((s) => !quitar.has(s.id) || enUso.has(s.id));
        if (/bujes|rótulas|barras/i.test(partes.texto || '')) partes.texto = 'Brazos de control (mesetas), amortiguadores y resortes por separado';
      }
      cfg.migradoPartesSinTren1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 30-11-2026): foco en vehículos con rotación.
    // 1) Fuera la Chevrolet Luv D-Max (vehículo, kit de suspensión y tren delantero).
    // 2) Fuera las piezas MOOG de Explorer 2006-2010; las gomas 2006-2015 quedan solo para 2011-2015.
    // 3) Kits de suspensión mal asociados: Fortuner Nacional sin la 2da gen., Gladiator JT (no está en la
    //    tienda) fuera, FJ por años en kits de 4Runner, Eibach Tundra 2007-2015 por años, nombre WK2 2011-2016.
    if (!cfg.migradoRotacion1) {
      const esDmax = (c) => c.marca === 'Chevrolet' && /d-?max/i.test(c.modelo || '');
      const quitar = new Set(['dob-mra-jeep-gladiator-jt']);
      (catalogo.productos || []).forEach((p) => {
        if (/^moog-(kit-)?explorer-06(-|$)/.test(p.id) || /^moog-(kit-)?dmax(-|$)/.test(p.id)) quitar.add(p.id);
        if (p.categoria === 'suspension' && (p.compatibles || []).length && p.compatibles.every(esDmax)) quitar.add(p.id);
      });
      catalogo.productos = (catalogo.productos || []).filter((p) => !quitar.has(p.id));
      (catalogo.productos || []).forEach((p) => {
        if (Array.isArray(p.compatibles)) p.compatibles = p.compatibles.filter((c) => !esDmax(c));
      });
      catalogo.vehiculos = (catalogo.vehiculos || []).filter((v) => !esDmax(v));
      const prod = (id) => (catalogo.productos || []).find((p) => p.id === id);
      const rango = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
      const gomasExp = prod('moog-explorer-gomas');
      if (gomasExp) {
        gomasExp.compatibles = (gomasExp.compatibles || []).filter((c) => !(c.modelo === 'Explorer' && (c.anios || []).includes(2006)));
        gomasExp.nombre = 'Gomas de barra estabilizadora MOOG Explorer 2011-2015 (par)';
      }
      const fortNac = prod('ome-nitrocharger-fortuner-2006-2020-nacional-medium');
      if (fortNac) fortNac.compatibles = (fortNac.compatibles || []).filter((c) => !/2da/i.test(c.genNombre || ''));
      const fjAnios = { 'ome-nitrocharger-4runner-fj-2006-2010': rango(2006, 2009), 'ome-mt64-4runner-2003-fj-2006-2009': rango(2006, 2009),
        'ome-bp51-4runner-2010-2024-fj-2010-2016': rango(2010, 2016), 'ome-mt64-4runner-10-24-prado-150-fj-2010': rango(2010, 2016) };
      Object.entries(fjAnios).forEach(([id, anios]) => {
        (prod(id)?.compatibles || []).forEach((c) => { if (c.modelo === 'FJ Cruiser') c.anios = anios; });
      });
      const eibTundra = prod('eibach-pro-truck-lift-stage1-tundra-2007-2015');
      if (eibTundra) (eibTundra.compatibles || []).forEach((c) => { if (c.modelo === 'Tundra') c.anios = rango(2007, 2015); });
      const wk2 = prod('ome-nitrocharger-grand-cherokee-wk2-10-16');
      if (wk2) wk2.nombre = 'Kit de Suspensión Nitrocharger Grand Cherokee WK2 2011-2016';
      const bil = prod('pmwtzi6brfjd0im');
      if (bil) (bil.compatibles || []).forEach((c) => { if (c.modelo === 'Prado S150' && c.genNombre === '2010+') delete c.genNombre; });
      cfg.migradoRotacion1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 30-11-2026): la "Roraima" es la Toyota Land Cruiser Serie 200.
    // El vehículo pasa a llamarse "Land Cruiser Serie 200" y los productos "... Land Cruiser Serie 200 (Roraima)"
    // (así quien busca "Roraima" igual los encuentra). Además salen los tripoides y el terminal de la Autana.
    if (!cfg.migradoLC200) {
      const NUEVO = 'Land Cruiser Serie 200';
      const esRoraima = (m) => /roraima/i.test(m || '');
      (catalogo.vehiculos || []).forEach((v) => { if (v.marca === 'Toyota' && esRoraima(v.modelo)) v.modelo = NUEVO; });
      const nombreLC200 = (n) => String(n || '')
        .replace(/Land Cruiser S200 Roraima|Roraima (LC200|Serie 200|S200)|Roraima/gi, `${NUEVO} (Roraima)`)
        .replace(/\(Roraima\)\s*\(Roraima\)/g, '(Roraima)');
      (catalogo.productos || []).forEach((p) => {
        (p.compatibles || []).forEach((c) => { if (c.marca === 'Toyota' && esRoraima(c.modelo)) c.modelo = NUEVO; });
        if (/roraima/i.test(p.nombre || '')) p.nombre = nombreLC200(p.nombre);
      });
      const fuera = new Set(['moog-tripoide-4runner', 'moog-tripoide-meru', 'moog-autana-terminal-ext']);
      catalogo.productos = (catalogo.productos || []).filter((p) => !fuera.has(p.id) && p.subcategoria !== 'tripoides');
      const tren = (cfg.categorias || []).find((c) => c.id === 'tren');
      if (tren) tren.subcategorias = (tren.subcategorias || []).filter((s) => s.id !== 'tripoides');
      cfg.migradoLC200 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 30-11-2026): kits OME de la lista "Lista de precios Taller OME" que faltaban
    // (se habían borrado en la limpieza de productos sin foto). Precio = precio detal. Sin medio kits.
    if (!cfg.migradoOMEFaltantes1) {
      const V = (modelo, gen, a1, a2) => {
        const v = (catalogo.vehiculos || []).find((x) => x.modelo === modelo);
        const g = gen ? (v?.generaciones || []).find((x) => String(x.nombre || '').toLowerCase().includes(gen.toLowerCase())) : null;
        const c = { marca: v?.marca || 'Toyota', modelo };
        if (g) c.genNombre = g.nombre;
        c.anios = a1 ? Array.from({ length: a2 - a1 + 1 }, (_, i) => a1 + i) : [];
        return c;
      };
      const op = (nombre, pares) => ({ nombre, valores: pares.map((p) => p[0]), precios: Object.fromEntries(pares) });
      const K = (id, sub, nombre, precio, altura, compatibles, opciones = null) =>
        ({ id: `ome-${id}`, nombre: `Kit de Suspensión ${nombre}`, categoria: 'suspension', subcategoria: sub, marca: 'Old Man Emu', altura, precio, foto: '', fotosExtra: [], descripcion: '', compatibles, opciones });
      const bolsas = (a, b, c) => [['Estándar', a], ['Con bolsas de aire', b], ['Con bolsas de aire, módulo y kit espiche', c]];
      const nuevos = [
        // Nitrocharger
        K('nitrocharger-lc200', 'nitrocharger', 'Nitrocharger Land Cruiser Serie 200 (Roraima)', 1405, '2"', [V('Land Cruiser Serie 200')]),
        K('nitrocharger-grand-cherokee-wk2-2016', 'nitrocharger', 'Nitrocharger Grand Cherokee WK2 2016+', 1725, '1.5"', [V('Grand Cherokee', 'WK2', 2016, 2021), V('Grand Cherokee', '4G')]),
        K('nitrocharger-commander', 'nitrocharger', 'Nitrocharger Jeep Commander 2006-2010', 1268, '2"', [V('Grand Cherokee', 'Commander', 2006, 2010)]),
        K('nitrocharger-rubicon-jk', 'nitrocharger', 'Nitrocharger Rubicon / Wrangler JK 2010-2016 (2 y 4 puertas)', 1419, '2"', [V('Rubicon / Wrangler JK', '', 2010, 2016)]),
        K('nitrocharger-rubicon-jl-4', 'nitrocharger', 'Nitrocharger 4" Rubicon / Wrangler JL (2 y 4 puertas)', 2552, '4"', [V('Rubicon / Wrangler JL')]),
        K('nitrocharger-montero-dakar', 'nitrocharger', 'Nitrocharger Montero Dakar', 1608, '2"', [V('Montero / Pajero', 'Dakar')], op('Versión', [['Estándar', 1608], ['Con gemelos', 1803]])),
        K('nitrocharger-montero-sport-14-23', 'nitrocharger', 'Nitrocharger Montero Sport 2014-2023 Medium', 1335, '2"', [V('Montero / Pajero', 'Sport', 2014, 2023)]),
        K('nitrocharger-montero-limited', 'nitrocharger', 'Nitrocharger Montero Limited', 1400, '2"', [V('Montero / Pajero', 'Limited')]),
        K('nitrocharger-l200-soft', 'nitrocharger', 'Nitrocharger Mitsubishi L200 Soft', 2219, '2"', [V('L200', '2015')]),
        K('nitrocharger-pathfinder', 'nitrocharger', 'Nitrocharger Nissan Pathfinder', 1380, '2"', [V('Pathfinder')]),
        K('nitrocharger-f250-f350', 'nitrocharger', 'Nitrocharger 2" F-250 / F-350 2005-2015', 1035, '2"', [V('F-250 / F-350', '', 2005, 2015)]),
        K('nitrocharger-bronco', 'nitrocharger', 'Nitrocharger Ford Bronco 2021+', 2081, '2"', [V('Bronco', '', 2021, 2026)]),
        K('nitrocharger-bt50', 'nitrocharger', 'Nitrocharger Mazda BT-50 2006-2011', 1595, '2"', [V('BT-50', '', 2006, 2011)]),
        K('nitrocharger-kaicene-f70', 'nitrocharger', 'Nitrocharger Changan Kaicene F70', 2163, '2"', [V('Kaicene F70')]),
        K('nitrocharger-dongfeng', 'nitrocharger', 'Nitrocharger Dongfeng Pick-up 2021+', 1964, '2"', [V('Dongfeng Pick-up')]),
        // BP-51
        K('bp51-machito-s71', 'bp51', 'BP-51 Machito Serie 71 2002-2009', 4763, '2"', [V('Land Cruiser 70 series', 'S71', 2002, 2009)]),
        K('bp51-machito-s76', 'bp51', 'BP-51 Machito Serie 76 (4 puertas)', 5063, '2"', [V('Land Cruiser 70 series', 'S76')]),
        K('bp51-hembrita-78-79', 'bp51', 'BP-51 Hembrita Serie 78/79', 5171, '2"', [V('Land Cruiser 70 series', 'S79')], op('Versión', bolsas(5171, 6131, 6586))),
        K('bp51-hilux-kavak', 'bp51', 'BP-51 Hilux Kavak 2006-2015', 4812, '2"', [V('Hilux', 'Kavak')]),
        K('bp51-hilux-revo', 'bp51', 'BP-51 Hilux Revo 2016+', 5258, '2"', [V('Hilux', 'Revo')], op('Versión', bolsas(5258, 6148, 6604))),
        K('bp51-tacoma-16-23', 'bp51', 'BP-51 Tacoma 2016-2023', 4927, '2"', [V('Tacoma', '2016')]),
        K('bp51-tacoma-2024', 'bp51', 'BP-51 Tacoma 2024+', 5157, '2"', [V('Tacoma', '2024')]),
        K('bp51-tundra-07-21', 'bp51', 'BP-51 Tundra 2007-2021', 5306, '2"', [V('Tundra', '2007')]),
        K('bp51-patrol-y61', 'bp51', 'BP-51 4" Nissan Patrol Y61', 4220, '4"', [V('Patrol Y61')]),
        K('bp51-rubicon-jl', 'bp51', 'BP-51 Rubicon / Wrangler JL 4 puertas 2018-2023', 4980, '2.5"', [V('Rubicon / Wrangler JL', '', 2018, 2023)]),
        K('bp51-ranger-px3', 'bp51', 'BP-51 Ford Ranger PX3 2012-2022', 5125, '2"', [V('Ranger', 'PX3')]),
        K('bp51-ranger-my22', 'bp51', 'BP-51 Ford Ranger MY22 2023+', 5282, '2"', [V('Ranger', 'MY22')]),
        // MT64
        K('mt64-fortuner-dubai', 'mt64', 'MT64 Fortuner Dubai', 2597, '2"', [V('Fortuner', '2da')]),
        K('mt64-4runner-2025-con-mesetas', 'mt64', 'MT64 4Runner 2025+ con Mesetas Superiores', 3896, '2"–3"', [V('4Runner', '6ta')]),
        K('mt64-lc250', 'mt64', 'MT64 LC250', 2702, '2"–3"', [V('Land Cruiser LC250')], op('Versión', [['2" 2.8 Diesel Medium', 2702], ['3" Hybrid i-FORCE MAX', 3882]])),
        K('mt64-lc300', 'mt64', 'MT64 Land Cruiser 300 2022+', 2610, '2"', [V('Land Cruiser 300')], op('Versión', [['Estándar', 2610], ['HD', 2695]])),
        K('mt64-hilux-revo', 'mt64', 'MT64 Hilux Revo 2016+', 3488, '2"', [V('Hilux', 'Revo')], op('Versión', [['Estándar', 3488], ['HD', 3607], ['Con bolsas de aire', 4378], ['Con bolsas de aire, módulo y kit espiche', 4833]])),
        K('mt64-tacoma-16-23', 'mt64', 'MT64 Tacoma 2016-2023', 3251, '2"', [V('Tacoma', '2016')]),
        K('mt64-tacoma-2024', 'mt64', 'MT64 3" Tacoma 2024+', 4270, '3"', [V('Tacoma', '2024')]),
        K('mt64-tundra-2022', 'mt64', 'MT64 Tundra 2022+', 3602, '2"', [V('Tundra', '2022')]),
        K('mt64-machito-s71', 'mt64', 'MT64 Machito Serie 71 2002-2009', 3699, '2"', [V('Land Cruiser 70 series', 'S71', 2002, 2009)]),
        K('mt64-machito-s76', 'mt64', 'MT64 Machito Serie 76 2010-2024', 3999, '2"', [V('Land Cruiser 70 series', 'S76')]),
        K('mt64-machito-78-79', 'mt64', 'MT64 Machito Serie 78/79 2010-2024', 4106, '2"', [V('Land Cruiser 70 series', 'S79')], op('Versión', bolsas(4106, 5066, 5521))),
        K('mt64-ranger-my22', 'mt64', 'MT64 Ford Ranger MY22 2023+', 3661, '2"', [V('Ranger', 'MY22')]),
        K('mt64-everest-con-mesetas', 'mt64', 'MT64 Ford Everest con Mesetas Superiores', 3440, '2"', [V('Everest')]),
      ];
      const existentes = new Set((catalogo.productos || []).map((p) => p.id));
      nuevos.forEach((p) => { if (!existentes.has(p.id)) catalogo.productos.push(p); });
      cfg.migradoOMEFaltantes1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 30-11-2026): Tren delantero solo con kits completos y mesetas completas.
    // Fuera las piezas sueltas (muñones, terminales, huesos, gomas, bujes, rolineras, dirección, tren trasero…).
    if (!cfg.migradoTrenSoloKits1) {
      const quedan = new Set(['kits-tren', 'mesetas-sup', 'mesetas-inf']);
      catalogo.productos = (catalogo.productos || []).filter((p) => p.categoria !== 'tren' || quedan.has(p.subcategoria));
      const tren = (cfg.categorias || []).find((c) => c.id === 'tren');
      if (tren) {
        tren.subcategorias = (tren.subcategorias || []).filter((s) => quedan.has(s.id));
        tren.texto = 'Kits completos de tren delantero y mesetas MOOG';
      }
      cfg.migradoTrenSoloKits1 = true;
      guardarCatalogoLocal();
    }

    // Migración (una vez, 30-11-2026): logos legibles en tamaño pequeño (tarjetas de producto).
    // Old Man Emu: logo actual (emú geométrico) en horizontal; Dobinsons: logo oficial horizontal (dobinsons.com).
    if (!cfg.migradoLogosMarcas2) {
      const nuevos = { 'Old Man Emu': 'img/marcas/ome.png', 'Dobinsons': 'img/marcas/dobinsons.svg' };
      (catalogo.marcas || []).forEach((m) => { if (nuevos[m.nombre]) m.logo = nuevos[m.nombre]; });
      cfg.migradoLogosMarcas2 = true;
      guardarCatalogoLocal();
    }

    // Normalizador permanente de variantes/duplicados de modelos:
    // - "Autana" -> "Land Cruiser S80" (veh-toyota-autana)
    // - "Merú / Prado" / "Prado / Meru" / "Land Cruiser S90" -> "Land Cruiser Serie 90" (veh-toyota-meru-prado)
    // - "Land Cruiser 300 series" / "LC300" -> "Land Cruiser 300" (veh-toyota-lc300)
    // - Respeta también nombres personalizados en la nube (ej. "Land Cruiser 70 series", "Montero / Pajero") por id de vehículo.
    const resolverAliasVeh = (marca, modelo, genNombre = '') => {
      const mk = String(marca || '').trim();
      const md = String(modelo || '').trim();
      const ml = md.toLowerCase().replace(/\s+/g, ' ');
      if (ml === 'autana' || ml === 'land cruiser s80' || ml === 'land cruiser serie 80' || ml === 'land cruiser 80 series') {
        return { vehId: 'veh-toyota-autana', marca: 'Toyota', modelo: 'Land Cruiser S80', genToken: '', genNombre, forzarModelo: true };
      }
      if (ml.includes('meru') || ml.includes('merú') || ml === 'land cruiser s90' || ml === 'land cruiser serie 90' || ml === 'land cruiser 90 series') {
        return { vehId: 'veh-toyota-meru-prado', marca: 'Toyota', modelo: 'Land Cruiser Serie 90', genToken: '', genNombre, forzarModelo: true };
      }
      if (ml === 'fortuner nacional') return { vehId: 'veh-toyota-fortuner', marca: 'Toyota', modelo: 'Fortuner', genToken: 'nacional', genNombre: 'Fortuner Nacional' };
      if (ml === 'fortuner dubai') return { vehId: 'veh-toyota-fortuner', marca: 'Toyota', modelo: 'Fortuner', genToken: 'dubai', genNombre: 'Fortuner Dubai' };
      if (ml === 'fortuner') return { vehId: 'veh-toyota-fortuner', marca: 'Toyota', modelo: 'Fortuner', genToken: '', genNombre };
      if (ml === 'hilux kavak' || ml === 'hilux nacional') return { vehId: 'veh-toyota-hilux', marca: 'Toyota', modelo: 'Hilux', genToken: 'nacional', genNombre: 'Hilux Nacional' };
      if (ml === 'hilux revo') return { vehId: 'veh-toyota-hilux', marca: 'Toyota', modelo: 'Hilux', genToken: 'revo', genNombre: 'Hilux Revo' };
      if (ml === 'hilux') return { vehId: 'veh-toyota-hilux', marca: 'Toyota', modelo: 'Hilux', genToken: '', genNombre };
      if (ml === 'machito serie 71' || ml === 'machito s71') return { vehId: 'veh-toyota-machito', marca: 'Toyota', modelo: 'Machito', genToken: 's71', genNombre: 'Machito S71' };
      if (ml === 'machito serie 76' || ml === 'machito s76') return { vehId: 'veh-toyota-machito', marca: 'Toyota', modelo: 'Machito', genToken: 's76', genNombre: 'Machito S76' };
      if (ml.includes('hembrita') || ml.includes('78') || ml.includes('79') || ml === 'machito s79') return { vehId: 'veh-toyota-machito', marca: 'Toyota', modelo: 'Machito', genToken: 's79', genNombre: 'Machito S79' };
      if (ml === 'machito' || ml.includes('70 series') || ml.includes('serie 70')) return { vehId: 'veh-toyota-machito', marca: 'Toyota', modelo: md, genToken: '', genNombre };
      if (ml === 'cherokee liberty kj' || ml === 'cherokee kj') return { vehId: 'veh-jeep-cherokee', marca: 'Jeep', modelo: 'Cherokee', genToken: 'kj', genNombre: 'Cherokee KJ' };
      if (ml === 'cherokee liberty kk' || ml === 'cherokee kk') return { vehId: 'veh-jeep-cherokee', marca: 'Jeep', modelo: 'Cherokee', genToken: 'kk', genNombre: 'Cherokee KK' };
      if (ml === 'grand cherokee wk') return { vehId: 'veh-jeep-grand-cherokee', marca: 'Jeep', modelo: 'Grand Cherokee', genToken: 'wk', genNombre: 'Grand Cherokee WK' };
      if (ml === 'grand cherokee wk2') return { vehId: 'veh-jeep-grand-cherokee', marca: 'Jeep', modelo: 'Grand Cherokee', genToken: 'wk2', genNombre: 'Grand Cherokee WK2' };
      if (ml === 'grand cherokee commander' || ml === 'commander') return { vehId: 'veh-jeep-grand-cherokee', marca: 'Jeep', modelo: 'Grand Cherokee', genToken: 'commander', genNombre: 'Commander' };
      if (ml === 'grand cherokee wj millenium' || ml === 'grand cherokee wj') return { vehId: 'veh-jeep-grand-cherokee', marca: 'Jeep', modelo: 'Grand Cherokee', genToken: 'wj', genNombre: 'WJ Millenium' };
      if (ml === 'montero sport') return { vehId: 'veh-mitsubishi-montero', marca: 'Mitsubishi', modelo: 'Montero', genToken: 'sport', genNombre: 'Montero Sport' };
      if (ml === 'montero limited') return { vehId: 'veh-mitsubishi-montero', marca: 'Mitsubishi', modelo: 'Montero', genToken: 'limited', genNombre: 'Montero Limited' };
      if (ml === 'montero dakar') return { vehId: 'veh-mitsubishi-montero', marca: 'Mitsubishi', modelo: 'Montero', genToken: 'dakar', genNombre: 'Montero Dakar' };
      if (ml === 'montero' || ml.includes('pajero')) return { vehId: 'veh-mitsubishi-montero', marca: 'Mitsubishi', modelo: md, genToken: '', genNombre };
      // La "Roraima" es la Land Cruiser Serie 200 (LC200 / S200)
      if (ml.includes('roraima') || ml.includes('lc200') || ml.includes('s200') || ((ml.includes('land cruiser') || ml.includes('landcruiser')) && /\b200\b/.test(ml))) {
        return { vehId: 'veh-toyota-roraima-s200', marca: 'Toyota', modelo: 'Land Cruiser Serie 200', genToken: '', genNombre, forzarModelo: true };
      }
      if (ml.includes('lc300') || ml.includes('s300') || ((ml.includes('land cruiser') || ml.includes('landcruiser')) && /\b300\b/.test(ml))) {
        return { vehId: 'veh-toyota-lc300', marca: 'Toyota', modelo: 'Land Cruiser 300', genToken: '', genNombre, forzarModelo: true };
      }
      return { vehId: '', marca: mk, modelo: md, genToken: '', genNombre };
    };

    const adaptarGenAVeh = (vehObj, genNombre, genToken = '') => {
      const gens = vehObj?.generaciones || [];
      if (!gens.length) return genNombre || '';
      const gn = String(genNombre || '').trim();
      const gl = gn.toLowerCase();
      const exacto = gens.find((g) => String(g.nombre || '').trim().toLowerCase() === gl);
      if (exacto) return exacto.nombre;
      const tok = genToken || (
        gl.includes('nacional') || gl.includes('kavak') ? 'nacional' :
        gl.includes('dubai') ? 'dubai' :
        gl.includes('revo') ? 'revo' :
        gl.includes('s71') ? 's71' :
        gl.includes('s76') ? 's76' :
        gl.includes('s79') || gl.includes('78') ? 's79' :
        gl.includes('wk2') ? 'wk2' :
        gl.includes('commander') || /\bwk\b/.test(gl) ? 'wk' :
        gl.includes('wj') || gl.includes('millenium') ? 'wj' :
        gl.includes('sport') ? 'sport' :
        gl.includes('limited') ? 'limited' :
        gl.includes('dakar') ? 'dakar' :
        gl.includes('kj') ? 'kj' :
        gl.includes('kk') ? 'kk' : ''
      );
      if (!tok) return gn;
      const buscar = (fn) => gens.find((g) => fn(String(g.nombre || '').toLowerCase()))?.nombre;
      if (tok === 'nacional') return buscar((s) => s.includes('nacional') || s.includes('kavak') || s.includes('1era') || s.includes('(ve)')) || gn;
      if (tok === 'dubai') return buscar((s) => s.includes('dubai') || s.includes('2da')) || gn;
      if (tok === 'revo') return buscar((s) => s.includes('revo')) || gn;
      if (tok === 's71') return buscar((s) => s.includes('s71') || s.includes('71')) || gn;
      if (tok === 's76') return buscar((s) => s.includes('s76') || s.includes('76')) || gn;
      if (tok === 's79') return buscar((s) => s.includes('s79') || s.includes('79') || s.includes('78')) || gn;
      if (tok === 'wk2') return buscar((s) => s.includes('wk2')) || gn;
      if (tok === 'wk') return buscar((s) => (s.includes('wk') && !s.includes('wk2')) || s.includes('commander')) || gn;
      if (tok === 'wj') return buscar((s) => s.includes('wj') || s.includes('millenium')) || gn;
      if (tok === 'sport') return buscar((s) => s.includes('sport')) || gn;
      if (tok === 'limited') return buscar((s) => s.includes('limited')) || gn;
      if (tok === 'dakar') return buscar((s) => s.includes('dakar')) || gn;
      if (tok === 'kj') return buscar((s) => s.includes('kj')) || gn;
      if (tok === 'kk') return buscar((s) => s.includes('kk')) || gn;
      return gn;
    };

    // Asegurar marcas iniciales (incluyendo Dobinsons) y todas las marcas presentes en productos
    catalogo.marcas = Array.isArray(catalogo.marcas) ? catalogo.marcas : [];
    MARCAS_INICIAL.forEach((m) => {
      if (!catalogo.marcas.some((x) => x.nombre.toLowerCase() === m.nombre.toLowerCase())) catalogo.marcas.push({ ...m });
    });
    (catalogo.productos || []).forEach((p) => {
      if (p.marca && !catalogo.marcas.some((x) => x.nombre.toLowerCase() === p.marca.toLowerCase())) {
        catalogo.marcas.push({ id: 'm-' + uid(), nombre: p.marca, logo: '', descripcion: '' });
      }
    });

    // Fusionar vehículos por id canónico primero (respetando fotos y nombres personalizados de la nube,
    // y aplicando los renombres explícitos Land Cruiser S80, Land Cruiser Serie 90 y Land Cruiser 300).
    {
      const previos = Array.isArray(catalogo.vehiculos) ? catalogo.vehiculos : [];
      const porId = new Map();
      const porClaveNombre = new Map();
      const resultado = [];

      const registrar = (v, desdeNube = false) => {
        const al = resolverAliasVeh(v.marca, v.modelo);
        const idCanon = al.vehId || v.id || '';
        const claveNom = `${al.marca.toLowerCase()}::${al.modelo.toLowerCase()}`;
        let dest = (idCanon && porId.get(idCanon)) || porClaveNombre.get(claveNom);
        if (!dest) {
          dest = {
            id: idCanon || ('veh-' + uid()),
            marca: al.marca,
            modelo: al.forzarModelo ? al.modelo : (desdeNube ? v.modelo : al.modelo),
            foto: v.foto || '',
            generaciones: (v.generaciones || []).map((g) => ({ ...g })),
          };
          if (dest.id) porId.set(dest.id, dest);
          porClaveNombre.set(`${dest.marca.toLowerCase()}::${dest.modelo.toLowerCase()}`, dest);
          porClaveNombre.set(claveNom, dest);
          resultado.push(dest);
        } else {
          if (al.forzarModelo) dest.modelo = al.modelo;
          else if (desdeNube && v.modelo && v.id === dest.id) dest.modelo = v.modelo;
          if (v.foto) dest.foto = v.foto;
          if (desdeNube && Array.isArray(v.generaciones) && v.generaciones.length) {
            dest.generaciones = v.generaciones.map((g) => ({ ...g }));
          } else {
            (v.generaciones || []).forEach((g) => {
              if (g && g.nombre && !dest.generaciones.some((x) => x.nombre.trim().toLowerCase() === g.nombre.trim().toLowerCase())) {
                dest.generaciones.push({ ...g });
              }
            });
          }
          porClaveNombre.set(`${dest.marca.toLowerCase()}::${dest.modelo.toLowerCase()}`, dest);
        }
      };

      // La lista de arranque solo se usa si no hay vehículos guardados: si se mezclara siempre,
      // los vehículos que el admin elimina (p. ej. la Tahoe) volverían a aparecer al recargar.
      if (!previos.length) VEHICULOS_INICIAL.forEach((vIni) => registrar(vIni, false));
      previos.forEach((vPrev) => registrar(vPrev, true));
      catalogo.vehiculos = resultado;
    }

    // Sincronizar compatibles de todos los productos con los nombres reales de cada vehículo y sus generaciones
    {
      const vehPorId = new Map((catalogo.vehiculos || []).map((v) => [v.id, v]));
      const vehPorNom = new Map((catalogo.vehiculos || []).map((v) => [`${v.marca.toLowerCase()}::${v.modelo.toLowerCase()}`, v]));
      (catalogo.productos || []).forEach((p) => {
        if (Array.isArray(p.compatibles) && p.compatibles.length) {
          const vistosC = new Set();
          p.compatibles = p.compatibles.map((c) => {
            const al = resolverAliasVeh(c.marca, c.modelo, c.genNombre || '');
            const vDest = (al.vehId && vehPorId.get(al.vehId)) || vehPorNom.get(`${al.marca.toLowerCase()}::${al.modelo.toLowerCase()}`);
            const marcaFinal = vDest ? vDest.marca : al.marca;
            const modeloFinal = vDest ? vDest.modelo : al.modelo;
            const genFinal = adaptarGenAVeh(vDest, al.genNombre, al.genToken);
            const nuevoC = { ...c, marca: marcaFinal, modelo: modeloFinal };
            if (genFinal) nuevoC.genNombre = genFinal;
            return nuevoC;
          }).filter((c) => {
            const k = `${c.marca}::${c.modelo}::${c.genNombre || ''}::${(c.anios || []).join(',')}`;
            if (vistosC.has(k)) return false;
            vistosC.add(k);
            return true;
          });
        }
      });

      const vAct = leerVehActivo();
      if (vAct) {
        const al = resolverAliasVeh(vAct.marca, vAct.modelo, vAct.genNombre || '');
        const vDest = (al.vehId && vehPorId.get(al.vehId)) || vehPorNom.get(`${al.marca.toLowerCase()}::${al.modelo.toLowerCase()}`);
        const marcaFinal = vDest ? vDest.marca : al.marca;
        const modeloFinal = vDest ? vDest.modelo : al.modelo;
        const genFinal = adaptarGenAVeh(vDest, al.genNombre, al.genToken);
        if (marcaFinal !== vAct.marca || modeloFinal !== vAct.modelo || genFinal !== (vAct.genNombre || '')) {
          guardarVehActivo({ ...vAct, marca: marcaFinal, modelo: modeloFinal, genNombre: genFinal });
        }
      }

      guardarCatalogoLocal();
    }

    // Limpiar cualquier color oscuro heredado en nube/localStorage que corrompía fondos y tarjetas
    cfg.fondo = '#f6f5f3';
    cfg.colorCard = '#ffffff';
    cfg.colorTexto = '#141517';
    cfg.fondoFoto = '';

    const body = document.body;
    const root = document.documentElement;

    if (body && body.style) {
      body.style.backgroundImage = '';
      body.style.backgroundColor = '';
      body.style.backgroundSize = '';
      body.style.backgroundPosition = '';
      body.style.backgroundAttachment = '';
    }
    if (root && root.style && typeof root.style.removeProperty === 'function') {
      root.style.removeProperty('--texto');
      root.style.removeProperty('--card');
      root.style.removeProperty('--bg-suave');

      if (cfg.colorAcento && contrasteConBlanco(cfg.colorAcento) >= 4.5) {
        root.style.setProperty('--primary', cfg.colorAcento);
        const hex = cfg.colorAcento.replace('#', '');
        const r = Math.round(parseInt(hex.slice(0, 2), 16) * 0.78).toString(16).padStart(2, '0');
        const g = Math.round(parseInt(hex.slice(2, 4), 16) * 0.78).toString(16).padStart(2, '0');
        const b2 = Math.round(parseInt(hex.slice(4, 6), 16) * 0.78).toString(16).padStart(2, '0');
        root.style.setProperty('--primary-dark', `#${r}${g}${b2}`);
      } else {
        root.style.removeProperty('--primary');
        root.style.removeProperty('--primary-dark');
      }
    }

    // --- Foto del hero ---
    const hero = document.querySelector('.hero');
    if (hero && hero.style && typeof hero.style.setProperty === 'function') {
      if (cfg.heroFoto) {
        hero.style.setProperty('--hero-bg-img', `url("${cfg.heroFoto}")`);
        try { localStorage.setItem('jacks4wd-portada', cfg.heroFoto); } catch { /* sin almacenamiento */ }
      }
      else hero.style.removeProperty('--hero-bg-img');
    }

    // --- Descripción del footer ---
    const footerDesc = document.getElementById ? document.getElementById('footer-desc') : null;
    if (footerDesc && cfg.footerDescripcion) footerDesc.textContent = cfg.footerDescripcion;
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();