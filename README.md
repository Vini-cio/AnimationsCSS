# Animaciones CSS

Colección de animaciones y componentes hechos con **HTML y CSS**, con un poco de JavaScript solo donde aporta (por ejemplo el teclado, la tabla periódica o los avisos). Sin librerías ni pasos de compilación: cada ejemplo es un archivo que se abre en el navegador.

**[Ver la galería en vivo →](https://vini-cio.github.io/AnimationsCSS/)**

![Galería de animaciones](docs/galeria.png)

![Más animaciones de la galería](docs/galeria-2.png)

## Contenido

| Animación | Carpeta | Qué muestra |
| --- | --- | --- |
| Botón skew | [`buttons/`](buttons) | Fondo que se expande en diagonal desde el centro al pasar el ratón |
| Botones con brillo | [`buttons/`](buttons) | Borde giratorio con `@property`, neón, destello, onda al pulsar, relleno líquido y flecha |
| Máquina de escribir | [`text/`](text) | Texto que aparece letra a letra con cursor parpadeante (`steps()`) |
| Etiquetas flotantes | [`text/`](text) | Formulario con etiquetas que suben, línea de foco animada y errores con `:user-invalid` |
| Slider con burbuja | [`bars/`](bars) | Barras de rango con relleno en degradado y burbuja con el valor |
| Barras de progreso | [`bars/`](bars) | Rayas, brillo, arcoíris e indeterminada, controladas con una variable CSS |
| Ecualizador | [`bars/`](bars) | Barras que rebotan a distinto ritmo; pausa con un checkbox y `:has()` |
| Cargadores | [`loaders/`](loaders) | Ocho indicadores de carga: anillo, puntos, pulso, barras, órbita, cuadros, arco y texto |
| Skeleton de carga | [`loaders/`](loaders) | Bloques con brillo mientras carga y paso al contenido real con `:has()` |
| Notificaciones toast | [`notifications/`](notifications) | Avisos con entrada deslizante, barra de tiempo pausable y salida plegada |
| Menú hamburguesa | [`menus/`](menus) | Icono que se transforma (cuatro variantes) y menú lateral que se abre en círculo |
| Acordeón FAQ | [`menus/`](menus) | Altura animada con `grid-template-rows`, accesible con teclado y `aria-expanded` |
| Tarjetas que giran | [`cards/`](cards) | Tarjetas de precios con giro 3D al pasar el ratón o enfocar |
| Tarjeta 3D | [`cards/`](cards) | Inclinación que sigue al ratón, reflejo de luz y capas con `translateZ` |
| Interruptor día / noche | [`toggle/`](toggle) | El sol se vuelve luna, la nube se aparta y aparecen estrellas |
| Teclado mecánico | [`keyboard/`](keyboard) | Teclado 60 % en español que reacciona al teclado real y a los clics |
| Tabla periódica | [`periodic_table/`](periodic_table) | Los 118 elementos, ficha de detalle y leyenda que resalta cada familia |

## Cómo usarlo

Clona el repositorio y abre `index.html` (la galería) o cualquier ejemplo directamente en el navegador:

```bash
git clone https://github.com/Vini-cio/AnimationsCSS.git
cd AnimationsCSS
open index.html        # macOS · en Linux: xdg-open index.html
```

Para reutilizar un efecto, copia su `.html` y su `.css` (y el `.js`, si tiene). Cada archivo está comentado en español.

## Accesibilidad

Todas las animaciones respetan `prefers-reduced-motion`: si el sistema pide reducir el movimiento, los efectos se desactivan o pasan a ser instantáneos.

## Compatibilidad

Se usan funciones modernas de CSS (`:has()`, `:user-invalid`, `@property`, `color-mix()`, propiedades `scale`/`translate`), disponibles en las versiones actuales de Chrome, Edge, Firefox y Safari.

## Licencia

[MIT](LICENSE) © Vini-cio
