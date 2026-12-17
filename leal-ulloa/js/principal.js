/* Construimos Leal Ulloa S.A. — comportamiento del sitio */
(function () {
  "use strict";

  var WHATSAPP = "50687404915";
  var reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var NOMBRES_TIPO = {
    "vivienda": "Vivienda",
    "remodelacion": "Remodelación",
    "comercial": "Comercial",
    "obra-civil": "Obra civil"
  };
  var TIPO_A_FORMULARIO = {
    "vivienda": "Casa nueva",
    "remodelacion": "Remodelación o ampliación",
    "comercial": "Local comercial o bodega",
    "obra-civil": "Obra civil (muros, losas, drenajes)"
  };

  /* Siluetas de plano para obras que todavía no tienen foto */
  var SILUETAS = {
    "vivienda": '<svg viewBox="0 0 200 140" aria-hidden="true"><path d="M10 130h180M30 130V62l70-44 70 44v68M22 67l78-50 78 50M84 130V92h32v38M48 84h22v20H48zM130 84h22v20h-22z"/></svg>',
    "remodelacion": '<svg viewBox="0 0 200 140" aria-hidden="true"><path d="M10 130h180M24 130V70h96v60M18 70l54-40 54 40M60 130V100h24v30M120 130V58h60v72" /><path d="M120 58h60M134 76h32v22h-32z" stroke-dasharray="6 5"/></svg>',
    "comercial": '<svg viewBox="0 0 200 140" aria-hidden="true"><path d="M10 130h180M24 130V40h152v90M18 40h164M24 58h152M40 130V76h52v54M108 76h52v36h-52zM66 76v54"/></svg>',
    "obra-civil": '<svg viewBox="0 0 200 140" aria-hidden="true"><path d="M10 120h46M56 120V30h20v74h36v16H56M112 120h78M76 46c30 4 60 14 96 40M76 64c26 4 52 14 84 34M76 82c22 4 44 10 70 24M20 120l-8 10M36 120l-8 10M52 120l-8 10M68 120l-8 10M84 120l-8 10M100 120l-8 10M116 120l-8 10M132 120l-8 10M148 120l-8 10M164 120l-8 10M180 120l-8 10M196 120l-8 10"/><path d="M60 40v60M66 40v60M72 40v60" stroke-dasharray="3 6"/></svg>'
  };

  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); }
  function crear(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto != null) el.textContent = texto;
    return el;
  }

  /* ---------- Cabecera y menú ---------- */
  var cabecera = $("[data-cabecera]");
  var menu = $("[data-menu]");
  var menuBoton = $("[data-menu-boton]");

  function alDesplazar() {
    cabecera.classList.toggle("es-desplazada", window.scrollY > 8);
  }
  window.addEventListener("scroll", alDesplazar, { passive: true });
  alDesplazar();

  function cerrarMenu(devolverFoco) {
    menu.classList.remove("esta-abierto");
    menuBoton.setAttribute("aria-expanded", "false");
    if (devolverFoco) menuBoton.focus();
  }
  menuBoton.addEventListener("click", function () {
    var abierto = menuBoton.getAttribute("aria-expanded") === "true";
    if (abierto) { cerrarMenu(false); return; }
    menu.classList.add("esta-abierto");
    menuBoton.setAttribute("aria-expanded", "true");
    var primero = $("a", menu);
    if (primero) primero.focus();
  });
  $$("a", menu).forEach(function (a) {
    a.addEventListener("click", function () { cerrarMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("esta-abierto")) cerrarMenu(true);
  });

  /* Marca la sección visible en el menú */
  if ("IntersectionObserver" in window) {
    var enlaces = $$(".menu__lista a");
    var porId = {};
    enlaces.forEach(function (a) { porId[a.getAttribute("href").slice(1)] = a; });
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        var a = porId[entrada.target.id];
        if (!a) return;
        if (entrada.isIntersecting) {
          enlaces.forEach(function (x) { x.removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(porId).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) observador.observe(s);
    });
  }

  /* ---------- Plano de la portada ---------- */
  var plano = $("[data-plano]");
  if (plano) {
    var duracion = 15 * 110 + 1100;
    if (!reducirMovimiento) {
      plano.classList.add("va-a-dibujar");
      setTimeout(function () { plano.classList.add("esta-dibujado"); }, duracion);
    } else {
      plano.classList.add("esta-dibujado");
    }
    var foto = $("[data-plano-foto]", plano);
    if (foto && foto.dataset.src) {
      var prueba = new Image();
      prueba.onload = function () {
        foto.src = foto.dataset.src;
        foto.hidden = false;
        var rotulo = $(".plano__rotulo", plano);
        var partes = rotulo ? $$("span", rotulo) : [];
        if (partes.length === 2) {
          partes[0].textContent = rotulo.dataset.fotoIzq || "";
          partes[1].textContent = rotulo.dataset.fotoDer || "";
        }
        // Un cuadro de espera para que la transición de recorte se vea
        requestAnimationFrame(function () { plano.classList.add("tiene-foto"); });
      };
      prueba.src = foto.dataset.src;
    }
  }

  /* ---------- Obras ---------- */
  var obras = (window.OBRAS || []).filter(function (o) { return o && o.titulo; });
  var rejilla = $("[data-obras]");
  var vacio = $("[data-obras-vacio]");
  var filtroActual = "todas";
  var tarjetas = [];

  function marcador(tipo, conTexto) {
    var div = crear("div", "marcador");
    div.innerHTML = SILUETAS[tipo] || SILUETAS.vivienda;
    if (conTexto) div.appendChild(crear("span", "marcador__texto", "Foto pendiente"));
    return div;
  }

  function imagenOMarcador(src, alt, tipo, perezosa) {
    if (!src) return marcador(tipo, true);
    var img = crear("img");
    img.src = src;
    img.alt = alt;
    img.decoding = "async";
    if (perezosa) img.loading = "lazy";
    img.addEventListener("error", function () {
      img.replaceWith(marcador(tipo, true));
    });
    return img;
  }

  function lineaDatos(o) {
    return [NOMBRES_TIPO[o.tipo], o.ubicacion].filter(Boolean).join(", ");
  }

  function pintarObras() {
    if (!rejilla) return;
    rejilla.textContent = "";
    tarjetas = obras.map(function (o, i) {
      var li = crear("li", "obra" + (o.destacada ? " obra--destacada" : ""));
      li.dataset.tipo = o.tipo;

      var boton = crear("button", "obra__boton");
      boton.type = "button";
      boton.setAttribute("aria-haspopup", "dialog");
      boton.setAttribute("aria-label", o.titulo + ". Ver ficha de la obra");

      var media = crear("div", "obra__media");
      media.appendChild(imagenOMarcador(o.fotos && o.fotos[0], "", o.tipo, !o.destacada));
      if (o.ejemplo) media.appendChild(crear("span", "obra__ejemplo", "Ejemplo"));

      var pie = crear("div", "obra__pie");
      var textos = crear("div");
      textos.appendChild(crear("h3", "obra__titulo", o.titulo));
      textos.appendChild(crear("p", "obra__datos", lineaDatos(o)));
      pie.appendChild(textos);
      if (o.anio) pie.appendChild(crear("span", "obra__anio", String(o.anio)));

      boton.appendChild(media);
      boton.appendChild(pie);
      boton.addEventListener("click", function () { abrirFicha(i, boton); });
      li.appendChild(boton);
      rejilla.appendChild(li);
      return li;
    });
    contar();
    filtrar(filtroActual);
  }

  function contar() {
    $$("[data-cuenta]").forEach(function (span) {
      var tipo = span.dataset.cuenta;
      var n = tipo === "todas" ? obras.length : obras.filter(function (o) { return o.tipo === tipo; }).length;
      span.textContent = n;
    });
  }

  function visibles() {
    return obras.map(function (o, i) { return i; }).filter(function (i) {
      return filtroActual === "todas" || obras[i].tipo === filtroActual;
    });
  }

  function filtrar(tipo) {
    filtroActual = tipo;
    var hay = 0;
    tarjetas.forEach(function (li, i) {
      var mostrar = tipo === "todas" || obras[i].tipo === tipo;
      li.classList.toggle("esta-oculta", !mostrar);
      if (mostrar) hay++;
    });
    $$("[data-filtro]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.filtro === tipo));
    });
    if (vacio) vacio.hidden = hay > 0;
  }

  $$("[data-filtro]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cambiar = function () { filtrar(b.dataset.filtro); };
      if (document.startViewTransition && !reducirMovimiento) document.startViewTransition(cambiar);
      else cambiar();
    });
  });
  var reset = $("[data-filtro-reset]");
  if (reset) reset.addEventListener("click", function () { filtrar("todas"); });

  /* ---------- Ficha de obra ---------- */
  var ficha = $("[data-ficha]");
  var fichaIndice = 0;
  var origenFoco = null;

  function celda(etiqueta, valor, ancho) {
    var div = crear("div", ancho ? "cajetin__ancho" : "");
    div.appendChild(crear("dt", "", etiqueta));
    div.appendChild(crear("dd", "", valor || "Por confirmar"));
    return div;
  }

  function mostrarFoto(o, n) {
    var cont = $("[data-ficha-foto]", ficha);
    cont.textContent = "";
    var fotos = o.fotos || [];
    cont.appendChild(imagenOMarcador(fotos[n], fotos.length ? o.titulo + ", foto " + (n + 1) + " de " + fotos.length : "", o.tipo, false));
    $$("button", $("[data-ficha-miniaturas]", ficha)).forEach(function (b, j) {
      b.setAttribute("aria-current", String(j === n));
    });
  }

  function llenarFicha(i) {
    var o = obras[i];
    fichaIndice = i;
    $("[data-ficha-tipo]", ficha).textContent = [NOMBRES_TIPO[o.tipo], o.estado].filter(Boolean).join(", ");
    $("[data-ficha-titulo]", ficha).textContent = o.titulo;
    $("[data-ficha-resumen]", ficha).textContent = o.resumen || "";

    var caj = $("[data-ficha-cajetin]", ficha);
    caj.textContent = "";
    caj.appendChild(celda("Obra", o.titulo, true));
    caj.appendChild(celda("Ubicación", o.ubicacion));
    caj.appendChild(celda("Año", o.anio ? String(o.anio) : ""));
    caj.appendChild(celda("Área", o.area));
    caj.appendChild(celda("Plazo", o.plazo));
    caj.appendChild(celda("Constructora", "Construimos Leal Ulloa S.A.", true));

    var minis = $("[data-ficha-miniaturas]", ficha);
    minis.textContent = "";
    var fotos = o.fotos || [];
    minis.hidden = fotos.length < 2;
    fotos.forEach(function (src, n) {
      var b = crear("button");
      b.type = "button";
      b.setAttribute("aria-label", "Ver foto " + (n + 1) + " de " + fotos.length);
      var img = crear("img");
      img.src = src; img.alt = ""; img.loading = "lazy";
      b.appendChild(img);
      b.addEventListener("click", function () { mostrarFoto(o, n); });
      minis.appendChild(b);
    });
    mostrarFoto(o, 0);
  }

  function abrirFicha(i, desde) {
    if (!ficha || typeof ficha.showModal !== "function") return;
    origenFoco = desde || null;
    llenarFicha(i);
    ficha.showModal();
    $("[data-ficha-cerrar]", ficha).focus();
  }

  function moverFicha(paso) {
    var lista = visibles();
    var pos = lista.indexOf(fichaIndice);
    var siguiente = lista[(pos + paso + lista.length) % lista.length];
    llenarFicha(siguiente);
  }

  if (ficha) {
    $("[data-ficha-cerrar]", ficha).addEventListener("click", function () { ficha.close(); });
    $("[data-ficha-anterior]", ficha).addEventListener("click", function () { moverFicha(-1); });
    $("[data-ficha-siguiente]", ficha).addEventListener("click", function () { moverFicha(1); });
    ficha.addEventListener("click", function (e) { if (e.target === ficha) ficha.close(); });
    ficha.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") moverFicha(1);
      if (e.key === "ArrowLeft") moverFicha(-1);
    });
    ficha.addEventListener("close", function () {
      if (origenFoco) origenFoco.focus();
    });
    $("[data-ficha-cotizar]", ficha).addEventListener("click", function () {
      var o = obras[fichaIndice];
      var select = document.getElementById("f-tipo");
      if (select && TIPO_A_FORMULARIO[o.tipo]) select.value = TIPO_A_FORMULARIO[o.tipo];
      var mensaje = document.getElementById("f-mensaje");
      if (mensaje && !mensaje.value) mensaje.value = "Me interesa una obra similar a \u201C" + o.titulo + "\u201D. ";
      origenFoco = null;
      ficha.close();
    });
  }

  pintarObras();

  /* ---------- Formulario → WhatsApp ---------- */
  var formulario = $("[data-formulario]");
  if (formulario) {
    var reglas = {
      nombre: function (v) { return v.trim() ? "" : "Escriba su nombre para saber cómo llamarle."; },
      mensaje: function (v) { return v.trim().length >= 10 ? "" : "Cuéntenos en una o dos frases qué quiere construir."; }
    };

    var validar = function (campo) {
      var regla = reglas[campo.name];
      if (!regla) return true;
      var error = regla(campo.value);
      var p = $('[data-error-para="' + campo.name + '"]', formulario);
      if (p) p.textContent = error;
      campo.setAttribute("aria-invalid", error ? "true" : "false");
      return !error;
    };

    Object.keys(reglas).forEach(function (nombre) {
      var campo = formulario.elements[nombre];
      campo.addEventListener("blur", function () { if (campo.value) validar(campo); });
      campo.addEventListener("input", function () {
        if (campo.getAttribute("aria-invalid") === "true") validar(campo);
      });
    });

    var estado = crear("p", "formulario__nota");
    estado.setAttribute("role", "status");
    formulario.appendChild(estado);

    formulario.addEventListener("submit", function (e) {
      e.preventDefault();
      var primeroMalo = null;
      Object.keys(reglas).forEach(function (nombre) {
        var campo = formulario.elements[nombre];
        if (!validar(campo) && !primeroMalo) primeroMalo = campo;
      });
      if (primeroMalo) { primeroMalo.focus(); return; }

      var f = formulario.elements;
      var lineas = [
        "Hola, soy " + f.nombre.value.trim() + ". Quiero pedir un presupuesto.",
        "Tipo de obra: " + f.tipo.value
      ];
      if (f.lugar.value.trim()) lineas.push("Ubicación: " + f.lugar.value.trim());
      lineas.push("", f.mensaje.value.trim());

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lineas.join("\n"));
      try { window.open(url, "_blank", "noopener"); } catch (err) { /* bloqueado: queda el enlace */ }
      estado.textContent = "Su mensaje está listo. Si WhatsApp no se abrió solo: ";
      var enlaceWa = crear("a", "enlace", "Abrir WhatsApp con el mensaje");
      enlaceWa.href = url;
      enlaceWa.target = "_blank";
      enlaceWa.rel = "noopener";
      estado.appendChild(enlaceWa);
    });
  }

  /* ---------- Año del pie ---------- */
  var anio = $("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();
})();
