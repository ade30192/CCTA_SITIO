# CCTA · Sistema de diseño "Golfo"

Dirección visual del sitio del Centro Cristiano Tabernáculo de Adoración (Paquera, Puntarenas).
Implementado en `diseno.css`, que se carga al final de cada página.

## Idea
Una iglesia de familia en la costa del golfo de Nicoya. El protagonista son las **fotos reales** de la
congregación; todo lo demás es sobrio para que ellas hablen. El color sale del **azul del logo** (#007dfe),
no de un dorado decorativo.

## Color
| Rol | Valor | Uso |
|---|---|---|
| Azul (marca) | `#0061d5` | Botones, enlaces, el único campo de color fuerte (versículo). 5,7:1 sobre blanco |
| Azul del logo | `#007dfe` | Solo superficies grandes |
| Tinta | `#0c2340` | Texto, barra superior, franja de próxima reunión, pie |
| Gris | `#556070` | Texto secundario |
| Fondo alterno | `#f5f7fa` | Bandas que separan secciones |
| Línea | `#e3e7ee` | Bordes y divisores |
| Sol | `#ffbf3f` | Acento mínimo: punto de "próxima reunión", detalle del hero, botón copiar SINPE |

## Tipografía
- **Schibsted Grotesk** (400–800) para todo: una sola familia.
- Títulos: 700–800, interlineado 0,98–1,08, tracking −0,035 a −0,045 em, en tipo oración.
- Texto: 17 px, interlineado 1,6, máximo ~62 caracteres por línea.
- Sin mayúsculas espaciadas, sin cursivas decorativas, sin palabra destacada en color.

## Forma
- Radios: 8 px (botones), 14 px (tarjetas chicas), 20 px (tarjetas grandes); 999 px solo en chips.
- Bordes de 1 px en vez de sombras; sombra solo en menús desplegables.
- Títulos de sección alineados a la izquierda, contenedor de 1200 px.

## Movimiento
- Curva de salida `cubic-bezier(.23,1,.32,1)`; nada de `ease-in` en la interfaz.
- Botones y tarjetas se hunden al presionar (`scale(.97)`, 100 ms).
- Hover solo con mouse (`@media (hover: hover)`), sin "levantar" tarjetas.
- Submenú crece desde su botón (180 ms). Menú del celular entra en 200 ms.
- Hero: fundido de fotos 900 ms y el texto entra por partes (0 / 70 / 140 ms): el único momento orquestado.
- Aparición al bajar: 14 px, 500 ms, desfase 0 / 50 / 90 / 120 ms.
- Con "reducir movimiento" se quitan los desplazamientos.

## Qué evitar
Dorado como color de marca, tarjetas idénticas con sombra gris, etiquetas en MAYÚSCULAS sobre cada título,
números 01/02/03 que no son pasos, flechas "→" pegadas a los enlaces, todo centrado.
