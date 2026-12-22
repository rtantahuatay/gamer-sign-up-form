# NEONCORE · Gamer sign-up form

Formulario de registro con temática gamer, hecho con HTML, CSS y JavaScript, sin frameworks. Es mi solución al reto [Gamer sign-up form](https://www.frontendmentor.io/challenges/gamer-sign-up-form) de Frontend Mentor.

## Funcionalidades

- Validación de los 5 campos: callsign, email, contraseña, confirmación y términos.
- Validación "amable": cada campo se revisa al salir de él y, después, con cada tecla.
- Medidor de fuerza de la contraseña: Weak, Fair, Good y Strong.
- Botón para mostrar u ocultar cada contraseña.
- Panel **Operator ID** que se actualiza en vivo con el estado de cada campo.
- Envío con estado de carga (`Transmitting_`) y vista de éxito.
- Diseño responsive, mobile-first: una columna en móvil y dos en escritorio.
- Se puede usar entero con teclado y con lector de pantalla.

## Tecnologías

- HTML semántico
- CSS: custom properties, Flexbox, Grid, media queries y nomenclatura BEM
- JavaScript (vanilla)
- Fuentes locales: Orbitron y JetBrains Mono

## Cómo ejecutar el proyecto

No necesita instalación ni dependencias.

```bash
git clone https://github.com/rtantahuatay/gamer-sign-up-form.git
cd gamer-sign-up-form
```

Abre `index.html` con la extensión **Live Server** de VS Code, o directamente en el navegador.

## Estructura

```text
gamer-sign-up-form/
├── assets/
│   ├── fonts/      Orbitron y JetBrains Mono
│   └── images/     Logo, iconos y patrón de fondo
├── css/
│   └── styles.css  Estilos mobile-first con BEM
├── js/
│   └── main.js     Validación, medidor de fuerza, panel Operator ID y envío
└── index.html
```

## Reglas de validación

| Campo | Regla |
|---|---|
| Callsign | De 3 a 20 caracteres: letras, números, `_` o `-`. Se ignoran los espacios del principio y del final. |
| Email | Formato `nombre@dominio.ext` |
| Contraseña | Mínimo 8 caracteres |
| Confirmación | Debe coincidir con la contraseña |
| Términos | La casilla debe estar marcada |

**Fuerza de la contraseña:** con menos de 8 caracteres siempre es *Weak*. Desde 8, suma un punto por cada condición (8 o más caracteres, 12 o más, mayúsculas y minúsculas, un número y un símbolo), con un máximo de 4.

## Accesibilidad

- Cada mensaje de error está conectado a su campo con `aria-describedby`, y los campos inválidos llevan `aria-invalid`.
- Al enviar con errores, el foco va al primer campo inválido y se anuncia cuántos campos fallan (`role="status"`).
- El nivel de fuerza se anuncia con `aria-live="polite"`.
- Los botones del ojo usan `aria-pressed` y `aria-controls`.
- Al terminar, el foco pasa al título de la vista de éxito.

## Qué aprendí

- A estructurar un formulario accesible con HTML semántico y atributos ARIA.
- A organizar el CSS mobile-first con variables, BEM y media queries.
- A manipular el DOM sin frameworks: `querySelector`, eventos y `dataset`.
- A validar con expresiones regulares y a decidir **cuándo** mostrar un error para no molestar al usuario.
- A separar responsabilidades: el JavaScript decide el **estado** (`data-strength`, `aria-invalid`) y el CSS decide **cómo se ve**.
- A depurar un bug causado por el orden de los eventos: mover el foco dispara `blur`.

## Próximos pasos

- Animar el panel cuando el envío tiene errores, respetando `prefers-reduced-motion`.
- Animar el hexágono de la vista de éxito.
- Avisar cuando Bloq Mayús está activado al escribir la contraseña.
- Crear el formulario de inicio de sesión reutilizando estos estilos.

## Autor

Rafael Tantahuatay · [GitHub](https://github.com/rtantahuatay)
