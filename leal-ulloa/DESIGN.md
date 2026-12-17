# DESIGN.md · Construimos Leal Ulloa S.A.

Dirección: **"del plano a la obra"**. El sitio habla el idioma de una constructora
seria: planos, cotas, cajetines y concreto. La identidad sale del logo (rojo,
amarillo casco, negro) usada con disciplina, no a todo color.

## Referencias estudiadas
- Análisis "15 best construction company websites 2026" (Turner, DPR, Clark,
  McCarthy, Gray…): la obra es el contenido principal; fichas de proyecto con
  ubicación, alcance y año; sobriedad = confianza; una verdad estructural de la
  empresa como hilo conductor; llegar a "qué hacemos" en un clic.
- Constructoras de Costa Rica (Volio & Trejos, Proycon, CMAS, Desarrollo
  Urbano): contadores genéricos, sliders de categorías, fotos de stock. Es lo
  que este sitio **no** hace.

## Verdad estructural
"Leal Ulloa" son apellidos. Mensaje: **nuestro apellido va en cada obra**.

## Color
| Token | Valor | Rol |
|---|---|---|
| `--concreto` | `#E7E6E1` | Fondo principal (gris concreto frío, no crema) |
| `--papel` | `#F7F6F3` | Superficies elevadas, campos de formulario |
| `--grafito` | `#1E2124` | Texto principal y secciones oscuras |
| `--acero` | `#565C62` | Texto secundario (contraste 5.6:1 sobre concreto) |
| `--linea` | `#B9B8B2` | Bordes y líneas de plano |
| `--rojo` | `#C21F19` | Acción principal: botones, enlaces, foco (del logo) |
| `--rojo-oscuro` | `#9E1712` | Hover/presionado del rojo |
| `--casco` | `#F2D01C` | Acento único: trazos del plano y marcas de nivel, sólo sobre grafito |

Reglas: el rojo es para actuar (nunca decorativo). El amarillo sólo vive sobre
grafito. Nada de degradados.

## Tipografía
Una sola familia: **Archivo** (variable, ejes `wght` 100–900 y `wdth` 62–125),
alojada en `/fonts`. El ancho es el recurso expresivo:
- Titulares: `wdth 62` (condensada), `wght 800`, interlineado 0.92, tracking −0.01em.
- Cuerpo: `wdth 100`, `wght 400`, 17px, interlineado 1.6, líneas ≤ 68ch.
- Datos técnicos (cajetín): `wdth 112`, `wght 500`, números tabulares.

Escala (rem): 0.8125 · 0.9375 · 1.0625 (cuerpo) · 1.3125 · 1.75 · 2.5 · 3.75 · clamp(3.5, 9vw, 8.5) para la portada.
Sin mayúsculas sostenidas en etiquetas, sin acentuar una palabra suelta en titulares.

## Espaciado y retícula
Escala base 4px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 144.
Contenedor 1240px, retícula de 12 columnas, alineación a la izquierda.
Separación entre secciones: `clamp(80px, 12vw, 144px)`.

## Forma y profundidad
Radio: 2px en controles; 0 en imágenes y cajetines (son planos).
Sin sombras: la profundidad se marca con bordes de 1px y con el cambio
concreto → grafito.

## Componentes
- Botón principal: fondo rojo, texto blanco, 48px de alto. Hover rojo oscuro.
  Foco: anillo 3px `--grafito` (o `--casco` sobre fondo oscuro).
- Botón secundario: borde grafito 1.5px, fondo transparente.
- Enlace: rojo, subrayado con offset 3px.
- **Cajetín** (bloque de rótulo de un plano): rejilla de celdas con borde
  1px; cada celda = etiqueta pequeña en acero + dato. Se usa en la ficha de cada
  obra y en el pie de página. Los bordes codifican información real.
- **Cronograma**: el proceso de trabajo se muestra como diagrama de Gantt
  (fases secuenciales que se traslapan). Numerado porque es una secuencia real.
- Barra fija en móvil: Llamar · WhatsApp.

## Movimiento
Un solo momento orquestado: el **plano de fachada se dibuja** en la portada
(trazos SVG) al cargar. Todo lo demás responde a acciones: filtrar obras,
abrir ficha, desplegar servicio. Con `prefers-reduced-motion` el plano aparece
ya dibujado.

## Imágenes
Fotos reales de obra, sin filtros, recortadas a 4:3 o 3:2. Mientras no haya
foto, se muestra un marcador con trama de plano (no imágenes de stock).
Íconos: trazos de 1.5px dibujados a mano en SVG, sin emojis.
