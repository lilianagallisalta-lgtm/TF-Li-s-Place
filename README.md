# Li's Place - Tienda online de libros

Li's Place es un proyecto de tienda online para explorar libros, agregarlos a un carrito de compras y consultar o enviar un mensaje desde el formulario de contacto.

## Tecnologías

- HTML5 semántico y accesible.
- CSS3 con Flexbox para el catálogo, CSS Grid para las reseñas y media queries responsivas.
- JavaScript Vanilla con módulos ES, `fetch()` y `localStorage`.
- Formspree como servicio de ejemplo para recibir mensajes del formulario.

## Estructura

```text
.
├── index.html
├── script.js
├── ui.js
├── carrito.js
├── funcionescarrito.js
├── storage.js
├── visual.js
├── css/
│   └── styles.css
├── data/
│   └── productos.json
├── img/
└── pages/
    ├── about.html
    ├── carrito.html
    ├── contacto.html
    └── productos.html
```

`script.js` es el punto de entrada compartido por las páginas y coordina los módulos de interfaz, carrito, almacenamiento y el tema visual espacial. `visual.js` aplica desde JavaScript el fondo, el sombreado luminoso de las portadas y algunos acabados visuales; `css/styles.css` conserva la estructura, la tipografía y los ajustes responsive. Los productos se cargan desde `data/productos.json`; la constante `PRODUCTS_URL` de `ui.js` indica dónde reemplazar la ruta si se conecta una API REST.

Iba a colocar todo en carpetas pero los Cree desde raiz y si los cambio temo que se me rompa todos. (Por favor sepan disculpar el desorden)

Espero que les guste mi proyecto. No borre lo anterior sino que fui contruyendo sobre para que se articulara porque me gustaba mucho como quedó.
Gracias!!!!! :-) 