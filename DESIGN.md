# CCTA · Dirección de diseño "Rótulo y pizarra"

Sitio del Centro Cristiano Tabernáculo de Adoración, Paquera, Puntarenas.

## Idea
El sitio toma su lenguaje de dos cosas de Paquera:
- los **rótulos pintados a mano** de los pueblos costarricenses, con mayúsculas condensadas, amarillo y cobalto;
- la **pizarra de salidas del ferry**, con fichas que giran hasta mostrar la próxima reunión.

Las fotos de la congregación llevan la página. El rótulo y la pizarra dan orden y carácter, nunca decoración vacía.

## Color
| Rol | Valor | Uso |
|---|---|---|
| Cobalto | `#0a48e6` | Marca, enlaces, campos grandes (versículo, menú) |
| Amarillo rótulo | `#ffd23f` | Botón principal, franja pintada, "próxima" |
| Negro pizarra | `#0d0f14` | Pizarra de reuniones, boleto SINPE, pie |
| Ficha | `#1b1f28` | Fondo de cada ficha de la pizarra |
| Papel | `#f3f5fa` | Secciones alternas |
| Tinta | `#0d1530` | Texto principal |
| Gris | `#4c556b` | Texto secundario |

El amarillo nunca lleva texto blanco encima; siempre tinta.

## Letras
- **Big Shoulders Display** 800–900, en mayúsculas, interlineado 0.86–0.95: títulos, fichas, nombres.
- **Atkinson Hyperlegible Next** 400/500/700: todo el texto de lectura y los botones. Pensada para que las personas mayores lean sin esfuerzo.
- Cuerpo de 17–18 px como mínimo.

## Forma
- Radios pequeños (3–8 px), como letreros y boletos, no tarjetas redondeadas.
- Sin vidrio, sin degradados en el texto, sin "etiquetas" encima de cada título.
- Botones de al menos 48 px de alto.

## Movimiento
Reglas tomadas de Emil Kowalski:
- curvas que salen rápido (`cubic-bezier(.23,1,.32,1)`), nunca ease-in;
- interfaz por debajo de 300 ms; la entrada de la portada puede llegar a 1 s;
- al presionar, `scale(.97)`; hover solo en dispositivos con puntero;
- solo se animan transform y opacity;
- con "reducir movimiento" todo queda quieto y legible.

Momentos especiales (Taste Skill):
1. **Pizarra**: las fichas giran letra por letra al entrar en pantalla.
2. **Resaltado de palabras** en "Quiénes somos" al hacer scroll.
3. **Capítulos de fotos** en "Momentos que atesoramos".
4. Acercamiento de la foto final con `animation-timeline: view()` donde el navegador lo soporte.

## Archivos
- Portada: `index.html`, `inicio.css`, `inicio.js`, `assets/moments/`.
- Páginas internas: su CSS anterior más `diseno.css`, que aplica estos mismos colores y letras.
