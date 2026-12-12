/* =====================================================
   CCTA - IDIOMAS (Español · English · Français)
   - Se carga en el <head> de cada página pública.
   - El español es el idioma original del sitio: no se traduce nada.
   - En inglés o francés carga i18n-textos.js (todas las traducciones)
     y reemplaza los textos que coinciden exactamente con el español.
   - La elección se guarda en el dispositivo. También se puede abrir
     un enlace con ?lang=en o ?lang=fr.
   - Los anuncios se publican solo en español (a propósito).
   ===================================================== */
(function () {
  'use strict';

  var IDIOMAS = ['es', 'en', 'fr'];
  var CLAVE = 'ccta-idioma';

  function leerIdioma() {
    var url = '';
    try { url = (new URLSearchParams(location.search).get('lang') || '').toLowerCase(); } catch (e) {}
    if (IDIOMAS.indexOf(url) !== -1) {
      try { localStorage.setItem(CLAVE, url); } catch (e) {}
      return url;
    }
    var guardado = '';
    try { guardado = localStorage.getItem(CLAVE) || ''; } catch (e) {}
    return IDIOMAS.indexOf(guardado) !== -1 ? guardado : 'es';
  }

  var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  var LANG = leerIdioma();
  var POS = { en: 0, fr: 1 }[LANG];
  window.CCTA_LANG = LANG;
  document.documentElement.lang = LANG;

  /* ---------- Formatos de fecha y hora por idioma ---------- */

  var FORMATOS = {
    es: {
      dias: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
      diasPlural: ['Domingos', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábados'],
      meses: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
      mesesCortos: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
      hora: function (h, m) {
        var h12 = h % 12 === 0 ? 12 : h % 12;
        return h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + (h < 12 ? 'a. m.' : 'p. m.');
      },
      fecha: function (d) { return this.dias[d.getDay()] + ' ' + d.getDate() + ' de ' + this.meses[d.getMonth()]; },
      rango: function (a, b) {
        var mismo = a.getMonth() === b.getMonth();
        return 'Del ' + a.getDate() + (mismo ? '' : ' de ' + this.meses[a.getMonth()]) + ' al ' + b.getDate() + ' de ' + this.meses[b.getMonth()];
      }
    },
    en: {
      dias: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      diasPlural: ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'],
      meses: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      mesesCortos: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      hora: function (h, m) {
        var h12 = h % 12 === 0 ? 12 : h % 12;
        return h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + (h < 12 ? 'AM' : 'PM');
      },
      fecha: function (d) { return this.dias[d.getDay()] + ', ' + this.meses[d.getMonth()] + ' ' + d.getDate(); },
      rango: function (a, b) {
        var mismo = a.getMonth() === b.getMonth();
        return this.meses[a.getMonth()] + ' ' + a.getDate() + '–' + (mismo ? '' : this.meses[b.getMonth()] + ' ') + b.getDate();
      }
    },
    fr: {
      dias: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
      diasPlural: ['Le dimanche', 'Le lundi', 'Le mardi', 'Le mercredi', 'Le jeudi', 'Le vendredi', 'Le samedi'],
      meses: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
      mesesCortos: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
      hora: function (h, m) { return h + ' h' + (m ? ' ' + (m < 10 ? '0' + m : m) : ''); },
      fecha: function (d) { return this.dias[d.getDay()] + ' ' + d.getDate() + ' ' + this.meses[d.getMonth()]; },
      rango: function (a, b) {
        var mismo = a.getMonth() === b.getMonth();
        return 'Du ' + a.getDate() + (mismo ? '' : ' ' + this.meses[a.getMonth()]) + ' au ' + b.getDate() + ' ' + this.meses[b.getMonth()];
      }
    }
  };

  window.cctaL = FORMATOS[LANG];

  /* ---------- Traducción de textos ---------- */

  function norm(t) { return String(t).replace(/\s+/g, ' ').trim(); }

  // T('Texto en español', {n: 3}) -> texto traducido (o el original si no hay traducción)
  window.cctaT = function (texto, vars) {
    var s = String(texto);
    if (LANG !== 'es' && window.CCTA_TEXTOS) {
      var par = window.CCTA_TEXTOS[norm(s)];
      if (par && par[POS]) s = par[POS];
    }
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return k in vars ? vars[k] : m; });
    return s;
  };

  if (LANG !== 'es') {
    // Se cargan las traducciones antes de que se dibuje la página (evita ver el español un instante)
    document.write('<script src="' + BASE + 'i18n-textos.js?v=6"><\/script>');
    document.documentElement.classList.add('i18n-cargando');
    setTimeout(function () { document.documentElement.classList.remove('i18n-cargando'); }, 2500);
  }

  var ATRIBUTOS = ['aria-label', 'alt', 'title', 'placeholder'];
  var SALTAR = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1 };

  function traducirNodo(raiz) {
    if (LANG === 'es' || !window.CCTA_TEXTOS) return;
    var D = window.CCTA_TEXTOS;

    var walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        while (p && p !== raiz.parentNode) {
          if (SALTAR[p.nodeName] || (p.hasAttribute && p.hasAttribute('data-sin-traducir'))) return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var nodos = [];
    while (walker.nextNode()) nodos.push(walker.currentNode);
    nodos.forEach(function (n) {
      var par = D[norm(n.nodeValue)];
      if (!par || !par[POS]) return;
      var antes = /^\s/.test(n.nodeValue) ? ' ' : '';
      var despues = /\s$/.test(n.nodeValue) ? ' ' : '';
      n.nodeValue = antes + par[POS] + despues;
    });

    var conAtributos = raiz.querySelectorAll ? raiz.querySelectorAll('[aria-label],[alt],[title],[placeholder]') : [];
    Array.prototype.forEach.call(conAtributos, function (el) {
      if (el.closest('[data-sin-traducir]')) return;
      ATRIBUTOS.forEach(function (a) {
        var v = el.getAttribute(a);
        if (!v) return;
        var par = D[norm(v)];
        if (par && par[POS]) el.setAttribute(a, par[POS]);
      });
    });
  }

  window.cctaTraducir = traducirNodo;

  /* ---------- Botón de idioma ---------- */

  var ETIQUETAS = { es: 'Español', en: 'English', fr: 'Français' };

  function crearSelector() {
    var grupo = document.createElement('div');
    grupo.className = 'lang-switch';
    grupo.setAttribute('role', 'group');
    grupo.setAttribute('aria-label', 'Idioma · Language · Langue');
    grupo.setAttribute('data-sin-traducir', '');
    IDIOMAS.forEach(function (l) {
      var b = document.createElement('button');
      b.type = 'button';
      b.lang = l;
      b.textContent = l.toUpperCase();
      // El nombre accesible incluye el texto visible (ES/EN/FR) y el idioma completo
      b.setAttribute('aria-label', l.toUpperCase() + ', ' + ETIQUETAS[l]);
      b.title = ETIQUETAS[l];
      b.setAttribute('aria-pressed', String(l === LANG));
      b.addEventListener('click', function () {
        if (l === LANG) return;
        try { localStorage.setItem(CLAVE, l); } catch (e) {}
        // Se recuerda en qué parte de la página estaba, para volver ahí mismo
        guardarPosicion();
        // Se recarga la página en el nuevo idioma (sin ?lang= viejo, conservando la sección)
        var u = new URL(location.href);
        u.searchParams.delete('lang');
        if (l !== 'es') u.searchParams.set('lang', l);
        location.replace(u.toString());
      });
      grupo.appendChild(b);
    });
    return grupo;
  }

  function ponerSelector() {
    var barra = document.querySelector('.topbar-inner');
    // Celular: el selector también va dentro del menú ☰ (la barra superior se oculta)
    var enMenu = document.querySelector('.nav-lang');
    if (enMenu) enMenu.appendChild(crearSelector());
    if (barra) {
      barra.insertBefore(crearSelector(), barra.querySelector('.social'));
      return;
    }
    // Páginas sin barra superior: una franja delgada arriba con el selector
    var franja = document.createElement('div');
    franja.className = 'lang-bar';
    franja.setAttribute('role', 'region');
    franja.setAttribute('aria-label', 'Idioma · Language · Langue');
    var cont = document.createElement('div');
    cont.className = 'container lang-bar-inner';
    cont.appendChild(crearSelector());
    franja.appendChild(cont);
    var salto = document.querySelector('.skip-link');
    document.body.insertBefore(franja, salto ? salto.nextSibling : document.body.firstChild);
  }

  /* ---------- Botón flotante: el idioma siempre a mano ----------
     Aparece al bajar por la página (mismo estilo que "volver arriba"),
     así nadie tiene que volver hasta arriba si cambió el idioma sin querer. */

  var NOMBRES = { es: 'Español', en: 'English', fr: 'Français' };
  var TITULO = { es: 'Cambiar idioma', en: 'Change language', fr: 'Changer de langue' };

  function ponerFlotante() {
    var caja = document.createElement('div');
    caja.className = 'lang-float';
    caja.setAttribute('data-sin-traducir', '');
    if (document.getElementById('to-top')) caja.classList.add('con-arriba');

    var boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'lang-float-btn';
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', TITULO[LANG] + ' · ' + NOMBRES[LANG]);
    boton.title = TITULO[LANG];
    boton.innerHTML =
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' +
      '<span>' + LANG.toUpperCase() + '</span>';

    var menu = document.createElement('div');
    menu.className = 'lang-float-menu';
    menu.setAttribute('role', 'group');
    menu.setAttribute('aria-label', 'Idioma · Language · Langue');
    menu.hidden = true;
    var sel = crearSelector();
    Array.prototype.forEach.call(sel.querySelectorAll('button'), function (b) {
      b.textContent = NOMBRES[b.lang];
      b.removeAttribute('title');
      b.removeAttribute('aria-label');
      menu.appendChild(b);
    });
    var menuId = 'lang-float-menu';
    menu.id = menuId;
    boton.setAttribute('aria-controls', menuId);

    function abrir(si) {
      menu.hidden = !si;
      boton.setAttribute('aria-expanded', String(si));
      caja.classList.toggle('abierto', si);
      if (si) {
        var actual = menu.querySelector('[aria-pressed="true"]');
        (actual || menu.firstChild).focus();
      }
    }

    boton.addEventListener('click', function () { abrir(menu.hidden); });
    document.addEventListener('click', function (e) { if (!caja.contains(e.target) && !menu.hidden) abrir(false); });
    caja.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { abrir(false); boton.focus(); }
    });

    caja.appendChild(menu);
    caja.appendChild(boton);
    document.body.appendChild(caja);

    function mostrar(ver) {
      caja.classList.toggle('show', ver);
      if (!ver && !menu.hidden) abrir(false);
    }

    // Aparece cuando ya no se ve ni el selector de arriba ni el encabezado
    // (en celular la barra superior está oculta y el idioma está en el menú del encabezado)
    var arriba = Array.prototype.slice.call(document.querySelectorAll('.topbar .lang-switch, .lang-bar, .masthead'));
    if (arriba.length && 'IntersectionObserver' in window) {
      var visibles = arriba.map(function () { return true; });
      var io = new IntersectionObserver(function (lista) {
        lista.forEach(function (e) { visibles[arriba.indexOf(e.target)] = e.isIntersecting; });
        mostrar(visibles.indexOf(true) === -1);
      }, { threshold: 0 });
      arriba.forEach(function (el) { io.observe(el); });
    } else {
      var revisar = function () { mostrar(window.scrollY > 300); };
      window.addEventListener('scroll', revisar, { passive: true });
      revisar();
    }
  }

  function aviso() {
    // En anuncios: avisar que los anuncios se publican en español
    if (LANG === 'es') return;
    var lista = document.getElementById('anuncios-lista');
    if (!lista || document.getElementById('aviso-idioma')) return;
    var p = document.createElement('p');
    p.id = 'aviso-idioma';
    p.className = 'aviso-idioma';
    p.textContent = LANG === 'en'
      ? 'Announcements are published in Spanish.'
      : 'Les annonces sont publiées en espagnol.';
    lista.parentNode.insertBefore(p, lista);
  }

  function iniciar() {
    try {
      if (LANG !== 'es') {
        traducirNodo(document.body);
        var t = window.CCTA_TEXTOS && window.CCTA_TEXTOS[norm(document.title)];
        if (t && t[POS]) document.title = t[POS];
        aviso();
      }
      ponerSelector();
      ponerFlotante();
    } catch (e) {}
    document.documentElement.classList.remove('i18n-cargando');
  }

  /* ---------- Conservar el lugar de la página al cambiar de idioma ----------
     Se guarda la sección que se estaba viendo (no solo los píxeles, porque en
     otro idioma los textos cambian de largo) y se vuelve ahí al recargar.
     Se reintenta mientras la página termina de acomodarse (fotos, traducciones). */

  var CLAVE_POS = 'ccta-posicion';

  function arribaDe(el) {
    var y = 0;
    while (el) { y += el.offsetTop; el = el.offsetParent; }
    return y;
  }

  function guardarPosicion() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var ancla = null;
    // La última sección con id cuyo inicio ya pasó por arriba de la pantalla
    Array.prototype.forEach.call(document.querySelectorAll('main [id], main'), function (el) {
      if (el.offsetParent === null && el.tagName !== 'MAIN') return;
      if (arribaDe(el) <= y + 90) ancla = el;
    });
    var dato = { p: location.pathname, y: y };
    if (ancla && ancla.id) { dato.id = ancla.id; dato.off = y - arribaDe(ancla); }
    try { sessionStorage.setItem(CLAVE_POS, JSON.stringify(dato)); } catch (e) {}
  }

  function restaurarPosicion() {
    var dato = null;
    try { dato = JSON.parse(sessionStorage.getItem(CLAVE_POS) || 'null'); sessionStorage.removeItem(CLAVE_POS); } catch (e) {}
    if (!dato || dato.p !== location.pathname || !(dato.y > 0)) return;

    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}

    var tocado = false;
    var parar = function () { tocado = true; };
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) {
      window.addEventListener(ev, parar, { once: true, passive: true });
    });

    var root = document.documentElement;
    function ir() {
      if (tocado) return;
      var el = dato.id && document.getElementById(dato.id);
      var destino = el ? arribaDe(el) + (dato.off || 0) : dato.y;
      var antes = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';            // sin desplazamiento suave: llega directo
      window.scrollTo(0, Math.max(0, destino));
      root.style.scrollBehavior = antes;
    }

    ir();
    requestAnimationFrame(ir);
    window.addEventListener('load', function () {
      ir();
      [150, 400, 900, 1600].forEach(function (ms) { setTimeout(ir, ms); });
    }, { once: true });
  }

  document.addEventListener('DOMContentLoaded', function () { try { restaurarPosicion(); } catch (e) {} });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
