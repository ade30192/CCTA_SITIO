/* =====================================================
   CCTA · PORTADA
   1) Encabezado y menú del celular
   2) Entrada de la portada (una sola vez)
   3) Pizarra de reuniones: ordena por la próxima y la marca (hora de Costa Rica)
   4) Fichas que giran en la pizarra
   5) Copiar el número de SINPE
   Corre después de las traducciones (i18n.js), así las fichas giran en el idioma elegido.
   ===================================================== */
(function () {
  'use strict';

  var T = function (s) { return window.cctaT ? window.cctaT(s) : s; };
  var reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function iniciar() {
    var anio = document.getElementById('year');
    if (anio) anio.textContent = new Date().getFullYear();
    encabezado();
    menu();
    pizarra();
    entrada();
    copiar();
    momentos();
  }

  /* Momentos de scroll de Taste Skill: se montan después de traducir (parten el texto en palabras) */
  function momentos() {
    if (!document.querySelector('[data-moment]')) return;
    import('./assets/moments/moments.js').then(function (m) { return m.mountAll(document); }).catch(function () {
      document.documentElement.classList.add('mo-safe');
    });
  }

  /* ---------- 1) Encabezado y menú ---------- */

  function encabezado() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    var marcar = function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', marcar, { passive: true });
    marcar();
  }

  function menu() {
    var boton = document.querySelector('.nav__toggle');
    var panel = document.getElementById('menu');
    if (!boton || !panel) return;

    function abrir(si) {
      boton.setAttribute('aria-expanded', String(si));
      boton.setAttribute('aria-label', si ? T('Cerrar menú') : T('Abrir menú'));
      document.body.classList.toggle('menu-abierto', si);
      if (si) {
        panel.hidden = false;
        requestAnimationFrame(function () { requestAnimationFrame(function () { panel.classList.add('is-open'); }); });
        var primero = panel.querySelector('a');
        if (primero) setTimeout(function () { primero.focus({ preventScroll: true }); }, 60);
      } else {
        panel.classList.remove('is-open');
        setTimeout(function () { if (!panel.classList.contains('is-open')) panel.hidden = true; }, reducido ? 0 : 450);
      }
    }

    boton.addEventListener('click', function () { abrir(boton.getAttribute('aria-expanded') !== 'true'); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) abrir(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') { abrir(false); boton.focus(); }
    });
    window.matchMedia('(min-width: 1041px)').addEventListener('change', function (m) { if (m.matches) abrir(false); });
  }

  /* ---------- 2) Entrada de la portada ---------- */

  function entrada() {
    var hero = document.querySelector('.hero[data-enter]');
    if (!hero) return;
    var foto = hero.querySelector('.hero__photo img');
    var ir = function () {
      requestAnimationFrame(function () { hero.classList.add('is-in'); });
      setTimeout(function () { hero.classList.add('is-settled'); }, 1600);
    };
    if (reducido || !foto || foto.complete) { ir(); return; }
    // La foto entra con el texto; si tarda, el texto no la espera más de 600 ms
    var hecho = false;
    var una = function () { if (!hecho) { hecho = true; ir(); } };
    foto.addEventListener('load', una, { once: true });
    setTimeout(una, 600);
  }

  /* ---------- 3) Pizarra de reuniones ---------- */

  var DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var EN_CURSO_MIN = 90;

  function ahoraCR() {
    var d = new Date(Date.now() - 6 * 3600 * 1000);
    return { dia: d.getUTCDay(), min: d.getUTCHours() * 60 + d.getUTCMinutes() };
  }

  function nombreDia(i) {
    return window.cctaL && window.cctaL.dias ? window.cctaL.dias[i] : T(DIAS[i]);
  }

  function hora(h, m) {
    if (window.cctaL && window.cctaL.hora) return window.cctaL.hora(h, m);
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':' + (m < 10 ? '0' + m : m) + (h < 12 ? ' a. m.' : ' p. m.');
  }

  function pizarra() {
    var lista = document.getElementById('board-rows');
    if (!lista) return;
    var filas = Array.prototype.slice.call(lista.querySelectorAll('.board__row'));
    var now = ahoraCR();

    filas.forEach(function (f) {
      var dia = Number(f.dataset.dia), inicio = Number(f.dataset.h) * 60 + Number(f.dataset.m);
      var delta = ((dia - now.dia + 7) % 7) * 1440 + inicio - now.min;
      f._enCurso = delta <= 0 && delta > -EN_CURSO_MIN;
      if (delta <= -EN_CURSO_MIN) delta += 7 * 1440;
      f._delta = f._enCurso ? -1 : delta;
    });

    // Como una pizarra de salidas: primero la que sigue
    filas.sort(function (a, b) { return a._delta - b._delta; });
    filas.forEach(function (f) { lista.appendChild(f); });

    var prox = filas[0];
    prox.classList.add('is-next');
    var cuando;
    var d = Number(prox.dataset.dia);
    if (prox._enCurso) cuando = T('Ahora');
    else if (d === now.dia && prox._delta < 1440) cuando = T('Hoy');
    else if (d === (now.dia + 1) % 7 && prox._delta < 2880) cuando = T('Mañana');
    else cuando = T('Próxima');
    var estado = prox.querySelector('.board__state');
    if (estado) { var b = document.createElement('b'); b.textContent = cuando; estado.appendChild(b); }

    // La misma reunión en la pizarra de la portada
    var titulo = prox.querySelector('.event-title').textContent.trim();
    var hbName = document.getElementById('hb-flaps');
    var hbWhen = document.getElementById('hb-when');
    if (hbName) hbName.textContent = titulo;
    if (hbWhen) {
      var dia = (cuando === T('Próxima')) ? nombreDia(d) : cuando;
      hbWhen.textContent = dia + ' ' + hora(Number(prox.dataset.h), Number(prox.dataset.m));
    }

    fichas();
  }

  /* ---------- 4) Fichas que giran ---------- */

  var LETRAS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  function partir(el) {
    var texto = el.textContent.trim();
    el.textContent = '';
    var lector = document.createElement('span');
    lector.className = 'sr-only';
    lector.textContent = texto;
    var vista = document.createElement('span');
    vista.setAttribute('aria-hidden', 'true');
    var celdas = [];
    Array.prototype.forEach.call(texto, function (ch) {
      var c = document.createElement('span');
      c.className = ch === ' ' ? 'c sp' : 'c';
      c.textContent = ch === ' ' ? ' ' : ch;
      c._final = c.textContent;
      vista.appendChild(c);
      if (ch !== ' ') celdas.push(c);
    });
    el.appendChild(lector);
    el.appendChild(vista);
    return celdas;
  }

  function girar(celdas) {
    celdas.forEach(function (c, i) {
      var vueltas = 4 + Math.floor(Math.random() * 5);
      var n = 0;
      setTimeout(function paso() {
        if (n < vueltas) {
          c.textContent = LETRAS.charAt(Math.floor(Math.random() * LETRAS.length));
          c.classList.remove('is-flip'); void c.offsetWidth; c.classList.add('is-flip');
          n++;
          setTimeout(paso, 55);
        } else {
          c.textContent = c._final;
          c.classList.remove('is-flip');
        }
      }, i * 28);
    });
  }

  function fichas() {
    var todas = Array.prototype.slice.call(document.querySelectorAll('[data-flap]'));
    var grupos = todas.map(function (el) { return { el: el, celdas: partir(el) }; });
    if (reducido || !('IntersectionObserver' in window)) return;

    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var g = grupos.filter(function (x) { return x.el === e.target; })[0];
        if (g) girar(g.celdas);
      });
    }, { threshold: 0.6 });
    grupos.forEach(function (g) { io.observe(g.el); });
  }

  /* ---------- 5) Copiar el número de SINPE ---------- */

  function copiar() {
    document.querySelectorAll('[data-copy]').forEach(function (b) {
      var etiqueta = b.querySelector('span');
      var original = etiqueta ? etiqueta.textContent : '';
      b.addEventListener('click', function () {
        var valor = b.getAttribute('data-copy');
        var listo = function () {
          if (etiqueta) etiqueta.textContent = T('Copiado ✓');
          b.classList.add('is-done');
          var st = document.getElementById('copy-status');
          if (st) st.textContent = T('Número copiado.');
          setTimeout(function () { if (etiqueta) etiqueta.textContent = original; b.classList.remove('is-done'); }, 2200);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(valor).then(listo).catch(function () {});
        }
      });
    });
  }

  // Después de DOMContentLoaded: i18n.js traduce en ese momento y las fichas deben girar ya traducidas
  if (document.readyState === 'complete') iniciar();
  else document.addEventListener('DOMContentLoaded', iniciar);
})();
