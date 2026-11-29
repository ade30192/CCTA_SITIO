/* =====================================================
   CCTA - UN RECORRIDO POR LA PALABRA (recorrido.html)
   - Cada capítulo es una pintura. Al hacer scroll, la "cámara"
     viaja de una parada a la siguiente y aparece el texto.
   - Las paradas se definen abajo, en OBRAS:
       x, y  → punto de la pintura que queda en el centro (0 a 1)
       r     → qué tan cerca: mitad del ancho visible, en fracción
               del ancho de la pintura (más pequeño = más zoom)
       null  → la pintura completa
     El orden de las paradas es el mismo de los <article class="rc-nota">.
   - Imágenes: obras de dominio público en Wikimedia Commons.
     Para alojarlas en el sitio, guardalas en fotos/arte/ y poné
     esa ruta en "local" (se usa primero).
   ===================================================== */
(function () {
  'use strict';

  var OBRAS = {
    creacion: {
      archivo: 'Michelangelo_-_Creation_of_Adam_(cropped).jpg', carpeta: '5/5b', local: '',
      vistas: [null, { x: .21, y: .42, r: .16 }, { x: .475, y: .43, r: .075 }, { x: .70, y: .38, r: .17 }]
    },
    mateo: {
      archivo: 'The_Calling_of_Saint_Matthew-Caravaggo_(1599-1600).jpg', carpeta: '4/48', local: '',
      vistas: [null, { x: .80, y: .42, r: .15 }, { x: .64, y: .25, r: .22 }, { x: .41, y: .40, r: .12 }, { x: .25, y: .60, r: .15 }]
    },
    prodigo: {
      archivo: 'Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg', carpeta: '9/93', local: '',
      vistas: [null, { x: .25, y: .83, r: .17 }, { x: .31, y: .49, r: .15 }, { x: .30, y: .31, r: .12 }, { x: .77, y: .42, r: .17 }]
    }
  };

  var cuerpo = document.body;
  var numero = document.querySelector('.rc-cap-num');
  var barra = document.querySelector('.rc-cap-barra i');
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Fuentes de cada imagen (de mejor a peor) ---------- */

  function fuentes(o) {
    var base = 'https://upload.wikimedia.org/wikipedia/commons/thumb/' + o.carpeta + '/' +
      encodeURIComponent(o.archivo) + '/';
    var lado = Math.min(screen.width || 1200, screen.height || 800);
    var lista = [];
    if (o.local) lista.push(o.local);
    if (lado > 600) lista.push(base + '3840px-' + encodeURIComponent(o.archivo));
    lista.push(base + '1920px-' + encodeURIComponent(o.archivo));
    lista.push(base + '1280px-' + encodeURIComponent(o.archivo));
    lista.push('https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(o.archivo) + '?width=1920');
    return lista;
  }

  /* ---------- Preparar capítulos ---------- */

  var caps = [];

  Array.prototype.forEach.call(document.querySelectorAll('.rc-cap'), function (sec) {
    var o = OBRAS[sec.getAttribute('data-obra')];
    if (!o) return;
    sec.style.setProperty('--pasos', o.vistas.length);

    var c = {
      sec: sec,
      obra: o,
      num: sec.getAttribute('data-num') || '',
      img: sec.querySelector('.rc-pintura'),
      cam: sec.querySelector('.rc-camara'),
      mapa: sec.querySelector('.rc-mapa'),
      mapaImg: sec.querySelector('.rc-mapa img'),
      marco: sec.querySelector('.rc-mapa i'),
      notas: sec.querySelectorAll('.rc-nota'),
      w: 0, h: 0,
      cur: null, obj: null,
      activa: -2,
      pedida: false
    };
    caps.push(c);
  });

  function cargar(c) {
    if (c.pedida) return;
    c.pedida = true;
    var lista = fuentes(c.obra);
    var i = 0;

    c.img.addEventListener('load', function () {
      c.w = c.img.naturalWidth;
      c.h = c.img.naturalHeight;
      c.img.style.width = c.w + 'px';
      c.img.style.height = c.h + 'px';
      if (c.mapaImg) c.mapaImg.src = c.img.currentSrc || c.img.src;
      c.cur = null;
      c.sec.classList.add('cargada');
      pedir();
    });

    c.img.addEventListener('error', function () {
      i++;
      if (i < lista.length) c.img.src = lista[i];
      else c.sec.classList.add('sin-imagen', 'cargada');
    });

    c.img.src = lista[0];
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        caps.forEach(function (c) { if (c.sec === e.target) cargar(c); });
        io.unobserve(e.target);
      });
    }, { rootMargin: '200% 0px' });
    caps.forEach(function (c) { io.observe(c.sec); });
  } else {
    caps.forEach(cargar);
  }

  /* ---------- Cámara ---------- */

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function suave(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  // Escala y centro de una parada, según el tamaño de la pantalla
  function vista(c, v, vw, vh) {
    var cel = vw < 700;
    if (!v) {
      // Pintura completa: centrada y un poco más arriba (abajo va el texto)
      var margen = cel ? .98 : .8;
      return { x: .5, y: .5, s: Math.min(vw / c.w, vh / c.h) * margen, ax: .5, ay: cel ? .40 : .42 };
    }
    var ventana = Math.min(vw, vh * 1.25) * .92;
    var s = ventana / (2 * v.r * c.w);
    if (cel) s = Math.max(s, vh * .7 / c.h); // en celular, que la pintura llene la pantalla
    // El detalle queda un poco a la derecha y arriba, para no taparlo con el texto
    return { x: v.x, y: v.y, s: s, ax: cel ? .5 : .58, ay: cel ? .38 : .42 };
  }

  function estadoObjetivo(c, vw, vh) {
    var rect = c.sec.getBoundingClientRect();
    var recorrido = Math.max(1, rect.height - vh);
    var p = clamp(-rect.top / recorrido, 0, 1);
    var n = c.obra.vistas.length;
    var espera = .35;
    var u = clamp(p * (n - 1 + 2 * espera) - espera, 0, n - 1);
    var i = Math.min(Math.floor(u), n - 2);
    var f = u - i;
    if (u >= n - 1) { i = n - 2; f = 1; }

    var mov = clamp((f - .32) / .58, 0, 1);
    mov = reducido ? (mov > .5 ? 1 : 0) : suave(mov);

    var A = vista(c, c.obra.vistas[i], vw, vh);
    var B = vista(c, c.obra.vistas[i + 1], vw, vh);

    // Al viajar lejos, la cámara se aleja un poco a mitad de camino
    var dist = Math.hypot(B.x - A.x, (B.y - A.y) * c.h / c.w);
    var arco = 1 - Math.min(.4, dist * 1.1) * Math.sin(Math.PI * mov);

    var nota = f < .32 ? i : (f > .9 ? i + 1 : -1);

    return {
      p: p,
      rect: rect,
      nota: nota,
      x: A.x + (B.x - A.x) * mov,
      y: A.y + (B.y - A.y) * mov,
      ax: A.ax + (B.ax - A.ax) * mov,
      ay: A.ay + (B.ay - A.ay) * mov,
      ls: Math.log(A.s) + (Math.log(B.s) - Math.log(A.s)) * mov + Math.log(arco),
      sTodo: vista(c, null, vw, vh).s
    };
  }

  function pintar(c, vw, vh, t) {
    var s = Math.exp(c.cur.ls);
    var W = c.w * s, H = c.h * s;

    var tx = vw * c.cur.ax - c.cur.x * W;
    var ty = vh * c.cur.ay - c.cur.y * H;
    tx = W >= vw ? clamp(tx, vw - W, 0) : clamp(tx, 0, vw - W);
    ty = H >= vh ? clamp(ty, vh - H, 0) : clamp(ty, 0, vh - H);

    c.img.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) scale(' + s.toFixed(5) + ')';

    // Leve inclinación al moverse y respiración, para dar profundidad
    if (!reducido) {
      var dx = (c.obj.x - c.cur.x) * W / vw;
      var dy = (c.obj.y - c.cur.y) * H / vh;
      var ry = clamp(dx * 22, -5, 5);
      var rx = clamp(-dy * 22, -5, 5);
      var resp = 1.012 + Math.sin(t / 2600) * .008;
      c.cam.style.transform = 'perspective(1400px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) scale(' + resp.toFixed(4) + ')';
    }

    // Mini mapa
    if (c.mapa) {
      var cerca = s > c.obj.sTodo * 1.35;
      c.mapa.classList.toggle('visible', cerca);
      if (cerca && c.marco) {
        var mw = c.mapa.clientWidth, mh = mw * c.h / c.w;
        var l = clamp(-tx / W, 0, 1), a = clamp(-ty / H, 0, 1);
        var w = clamp(vw / W, 0, 1 - l), h = clamp(vh / H, 0, 1 - a);
        c.marco.style.transform = 'translate(' + (l * mw).toFixed(1) + 'px,' + (a * mh).toFixed(1) + 'px)';
        c.marco.style.width = (w * mw).toFixed(1) + 'px';
        c.marco.style.height = (h * mh).toFixed(1) + 'px';
      }
    }
  }

  /* ---------- Bucle de animación ---------- */

  var corriendo = false;
  var antes = 0;

  function pedir() {
    if (corriendo) return;
    corriendo = true;
    antes = performance.now();
    requestAnimationFrame(cuadro);
  }

  function cuadro(t) {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var dt = Math.min(.1, (t - antes) / 1000);
    antes = t;
    var k = reducido ? 1 : 1 - Math.exp(-dt * 5.5);
    var seguir = false;
    var enCap = null;

    caps.forEach(function (c) {
      var rect = c.sec.getBoundingClientRect();
      if (rect.bottom < -vh * .5 || rect.top > vh * 1.5) return;

      if (rect.top <= 1 && rect.bottom >= vh - 1) enCap = { c: c, rect: rect };

      if (!c.w) {
        // Sin imagen todavía: igual se muestran los textos
        var sinImg = estadoNota(c, rect, vh);
        marcarNota(c, sinImg);
        return;
      }

      c.obj = estadoObjetivo(c, vw, vh);
      if (!c.cur) c.cur = { x: c.obj.x, y: c.obj.y, ls: c.obj.ls, ax: c.obj.ax, ay: c.obj.ay };

      c.cur.x += (c.obj.x - c.cur.x) * k;
      c.cur.y += (c.obj.y - c.cur.y) * k;
      c.cur.ls += (c.obj.ls - c.cur.ls) * k;
      c.cur.ax += (c.obj.ax - c.cur.ax) * k;
      c.cur.ay += (c.obj.ay - c.cur.ay) * k;

      if (Math.abs(c.obj.x - c.cur.x) > .0004 || Math.abs(c.obj.y - c.cur.y) > .0004 || Math.abs(c.obj.ls - c.cur.ls) > .0008) seguir = true;
      if (!reducido && rect.top <= 1 && rect.bottom >= vh - 1) seguir = true; // respiración

      pintar(c, vw, vh, t);
      marcarNota(c, c.obj.nota);
    });

    // Indicador del capítulo
    if (enCap) {
      cuerpo.classList.add('en-capitulo');
      if (numero && numero.textContent !== enCap.c.num) numero.textContent = enCap.c.num;
      var p = clamp(-enCap.rect.top / Math.max(1, enCap.rect.height - vh), 0, 1);
      if (barra) barra.style.transform = 'scaleX(' + p.toFixed(3) + ')';
    } else {
      cuerpo.classList.remove('en-capitulo');
    }

    if (seguir) requestAnimationFrame(cuadro);
    else corriendo = false;
  }

  function estadoNota(c, rect, vh) {
    var n = c.obra.vistas.length;
    var p = clamp(-rect.top / Math.max(1, rect.height - vh), 0, 1);
    var u = clamp(p * (n - 1 + .7) - .35, 0, n - 1);
    var i = Math.floor(u), f = u - i;
    return f < .32 ? i : (f > .9 ? Math.min(n - 1, i + 1) : -1);
  }

  function marcarNota(c, n) {
    if (n === c.activa) return;
    c.activa = n;
    Array.prototype.forEach.call(c.notas, function (el, j) {
      el.classList.toggle('activa', j === n);
    });
  }

  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', function () {
    caps.forEach(function (c) { c.cur = null; });
    pedir();
  });

  pedir();
})();
