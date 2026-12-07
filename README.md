<div align="center">

# Programación Web Creativa

**Sitio web interactivo con dos cursos: Programación Web Creativa I y Programación Web Creativa II.**

Docente: Ingeniero de Software Andrés Felipe Osorio Quintero

[Programación Web Creativa I en YouTube](https://youtube.com/playlist?list=PLF6_1TOK-8lw&si=us_2-1h_awmMbUf4) · [Programación Web Creativa II en YouTube](https://youtube.com/playlist?list=PLAjC919A1asY&si=HW4Q8hJZr79PXE2K)

</div>

---

## Descripción

Página web dinámica y responsive con dos botones principales, uno por curso. Programación Web Creativa I usa una paleta azul y Programación Web Creativa II una paleta azul y rosa, ambas sobre fondo blanco. Cada curso muestra sus unidades como botones desplegables con sus temas, y cada tema explica qué es y por qué seguirá siendo importante hacia el futuro.

## Programación Web Creativa I

| N.º | Unidad |
|---|---|
| 1 | Introducción a la programación web y conceptos básicos de HTML y CSS |
| 2 | Estructuración de contenido con etiquetas HTML y estilización con CSS |
| 3 | Diseño responsivo y adaptación a diferentes dispositivos |
| 4 | Principios básicos de interacción con HTML, CSS y JavaScript |
| 5 | Proyecto práctico: sitio web creativo y funcional |

## Programación Web Creativa II

| N.º | Unidad |
|---|---|
| 1 | Manipulación del DOM y manejo de eventos (sesiones 1 a 3) |
| 2 | Interactividad avanzada y almacenamiento local (sesiones 4 a 6) |
| 3 | Consumo de APIs y manejo de datos externos (sesiones 7 a 9) |

## Tecnologías utilizadas

Proyecto construido con **HTML5**, **CSS3** y **JavaScript** puro, sin librerías ni frameworks.

### HTML

| Elemento | Uso |
|---|---|
| `<!DOCTYPE html>`, `<html lang>`, `<head>`, `<body>` | Estructura base del documento |
| `<meta charset>` y `<meta name="viewport">` | Codificación y diseño responsive |
| `<title>`, `<link>`, `<script src>` | Título, hoja de estilos, fuentes y script |
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` | Etiquetas semánticas |
| `<h1>`, `<h2>`, `<p>`, `<small>`, `<br>` | Títulos, párrafos y texto auxiliar |
| `<a>`, `<button>`, `<input type="search">` | Enlaces a YouTube, botones y buscador |
| `<canvas>` y `<pre>` | Fondo animado y fragmento de código |
| Atributos `aria-expanded`, `aria-pressed`, `aria-controls`, `aria-label`, `aria-live`, `aria-hidden` | Accesibilidad |
| Atributos `data-*`, `id`, `class`, `target`, `rel` | Datos personalizados, identificación y enlaces |

### CSS

- **Selectores:** de elemento, de clase, de id, de atributo (`[aria-expanded=true]`, `body[data-c="2"]`), descendiente, hijo y `:not()`, y pseudoclases como `:hover`, `:focus-visible` y `:first-child`.
- **Variables personalizadas** en `:root` (`--bg`, `--ink`, `--a`, `--b`, `--d`, `--soft`), redefinidas por curso para cambiar la paleta azul a verde, y usadas con `var()`.
- **Diseño:** Flexbox, CSS Grid (`repeat`, `auto-fill`, `minmax`), `position` (`sticky`, `relative`, `absolute`) y `overflow`.
- **Responsive:** `@media (max-width)` y la función `clamp()` para tamaños de texto.
- **Efectos:** `transition`, `transform`, `linear-gradient`, `radial-gradient`, `color-mix()`, `backdrop-filter`, `box-shadow`, `border-radius`, pseudoelementos `::before` y `::after`, animaciones con `@keyframes`, texto con degradado (`background-clip: text`) y `grid-template-rows` animado para el despliegue.
- **Accesibilidad:** `@media (prefers-reduced-motion)`.
- **Fuentes:** Google Fonts con tipografías alternativas.

### JavaScript

- **Variables y constantes:** `const` y `let`.
- **Estructuras de datos:** objetos y arreglos anidados en la constante `C`, con los cursos, las unidades y los temas.
- **Funciones:** funciones flecha y funciones declaradas.
- **Cadenas:** plantillas literales (template literals).
- **Arreglos:** `map`, `forEach`, `join`, `includes`, `Array.from`.
- **DOM:** `getElementById`, `querySelector`, `querySelectorAll`, `closest`, `classList.toggle`, `dataset`, `setAttribute`, `innerHTML`, `textContent`, `scrollIntoView`, `getComputedStyle`.
- **Eventos:** `addEventListener` (`click`, `input`, `mousemove`, `resize`) con delegación de eventos.
- **Canvas API:** `getContext("2d")`, `clearRect`, `arc`, `moveTo`, `lineTo`, `fill`, `stroke` y `requestAnimationFrame` para el fondo animado.
- **Observadores y estilos dinámicos:** `IntersectionObserver` para revelar elementos al aparecer en pantalla y `style.setProperty` para variables CSS controladas con el mouse.
- **Otros:** `setInterval`, `clearInterval`, `Math.random`, `Math.hypot`, `matchMedia` y una función `esc` que escapa caracteres especiales antes de insertar texto.

## Estructura

```text
programacion-web-creativa/
├── index.html     Estructura de la página
├── styles.css     Estilos, variables, temas por curso y diseño responsive
├── script.js      Datos de los cursos y comportamiento
└── README.md      Documentación
```

## Editar el contenido

El texto está en el objeto `C` de `script.js`. Cada tema tiene esta forma:

```js
L("Nombre del tema", "Qué es", "Por qué importa hacia el futuro")
```

---

<div align="center">

*Cada línea de código es un trazo en el lienzo de la web.*

</div>
