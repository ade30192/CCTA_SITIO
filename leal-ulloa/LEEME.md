# Sitio web · Construimos Leal Ulloa S.A.

Sitio estático (HTML, CSS y JavaScript, sin dependencias). Se puede publicar en
GitHub Pages, Cloudflare o Netlify copiando esta carpeta tal cual.

## Estructura
```
index.html            Página completa (todas las secciones)
css/estilos.css       Diseño. Colores y tamaños arriba, en :root
js/obras.js           ← AQUÍ se editan las obras ("Nuestras obras")
js/principal.js       Menú, plano animado, galería, ficha y formulario
fonts/                Tipografía Archivo (alojada aquí, no depende de Google)
img/                  Logo, íconos, imagen para compartir (og.jpg)
img/obras/            Fotos de cada obra, una carpeta por obra
DESIGN.md             Sistema de diseño: colores, tipografía, reglas
```

## Cómo agregar las fotos
1. **Foto de portada:** guarde una foto horizontal de una obra terminada como
   `img/portada.jpg` (unos 1600 px de ancho). El sitio la detecta solo: primero
   se dibuja el plano y luego la foto "se levanta" encima.
   El texto del rótulo inferior se cambia en `index.html`, atributos
   `data-foto-izq` y `data-foto-der`.
2. **Obras:** cree `img/obras/nombre-de-la-obra/` con las fotos (1.jpg, 2.jpg…)
   y edite `js/obras.js` siguiendo las instrucciones del inicio del archivo.
   Quite `ejemplo: true` en las obras reales.
3. Comprima las fotos antes de subirlas (por ejemplo con squoosh.app) para
   que la página cargue rápido en celular.

## Datos que hay que confirmar antes de publicar
- [ ] **Zona de trabajo:** puse "Puntarenas y alrededores" por el prefijo 2641
      del teléfono fijo. Confirmar o cambiar (aparece en Contacto y en el pie).
- [ ] **WhatsApp:** el botón de WhatsApp y el formulario usan el 8740-4915.
- [ ] **Servicios** (sección "Lo que construimos"): revisar que la lista
      coincida con lo que la empresa realmente hace (por ejemplo, trámites
      ante el CFIA y la municipalidad).
- [ ] **Compromisos** (sección "La empresa"): presupuesto por escrito,
      responsable con nombre, avances con fotos y entrega limpia. Deje sólo los
      que la empresa cumple siempre.
- [ ] **Texto de la empresa:** años de experiencia, historia familiar o
      cualquier dato real que quieran contar.
- [ ] **Correo y redes sociales:** no tenía estos datos; se agregan en la
      sección Contacto y en el pie.
- [ ] **Dominio:** cuando tengan dominio, cambie `og:image` en `index.html`
      por la dirección completa (https://sudominio.com/img/og.jpg) para que
      la vista previa salga bien al compartir en WhatsApp y Facebook.

## Pruebas realizadas
- Navegador real (Chromium) en 320, 390, 768, 1024 y 1440 px: sin
  desbordes horizontales ni errores de JavaScript.
- Menú móvil (abrir, cerrar con Escape, cerrar al tocar un enlace).
- Filtros de obras, ficha de obra (teclado, flechas, Escape, foco de regreso),
  galería con miniaturas, botón "Pedir una obra similar".
- Formulario: validación al salir del campo, mensaje de WhatsApp correcto.
- Accesibilidad con axe-core (WCAG 2.1 AA): 0 infracciones en escritorio y móvil.
- Movimiento reducido: el plano aparece ya dibujado, sin animación.
