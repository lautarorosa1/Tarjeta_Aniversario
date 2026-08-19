# 25 Aniversario Sacerdotal — Invitación digital

Invitación tipo tarjeta digital hecha con **Vue 3 + Vite**, mobile-first.

## Cómo correrla

```bash
npm install
npm run dev
```

Abrí la URL que te muestra la terminal (por defecto `http://localhost:5173`).

Para generar la versión de producción:

```bash
npm run build
```

Los archivos quedan en `dist/`, listos para subir a cualquier hosting estático (Netlify, Vercel, GitHub Pages, etc.).

## Cómo personalizar

Todo el contenido editable vive en **`src/data/birthday.js`**:

- `name`: nombre del homenajeado/a.
- `photo`: ruta de la foto (ver más abajo).
- `verse`: frase/cita de la portada.
- `eventDateISO`, `date`, `time`: fecha y hora (usá el formato `AAAA-MM-DDTHH:mm:ss` en `eventDateISO` para que el contador funcione bien).
- `location`, `address`: lugar del evento.
- `mapsUrl`: enlace de Google Maps (copiá el link de "Compartir ubicación").
- `quote`: frase personal destacada.
- `whatsapp`: número en formato internacional sin espacios ni signos, ej. `5493511234567`.
- `confirmMessage` / `receiptMessage`: textos prearmados de los botones de WhatsApp.

No hace falta tocar ningún componente para cambiar estos datos.

## Dónde poner la foto

Reemplazá el archivo:

```
public/images/foto.jpg
```

por la foto real (se recomienda una imagen cuadrada, mínimo 600×600px, para que se vea bien en el marco circular). Ya hay una imagen de **placeholder** para que el proyecto corra sin errores desde el primer momento.

## Estructura de archivos creados

```
aniversario-sacerdotal/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── images/
│       └── foto.jpg          (placeholder, reemplazar)
└── src/
    ├── main.js
    ├── App.vue
    ├── style.css              (paleta de colores y tipografías globales)
    ├── data/
    │   └── birthday.js        (👉 acá se edita todo el contenido)
    ├── utils/
    │   └── whatsapp.js        (helper para generar links de WhatsApp)
    └── components/
        ├── BirthdayCard.vue      (tarjeta contenedora)
        ├── BirthdayHeader.vue    (portada: título, nombre, cita)
        ├── BirthdayPhoto.vue     (foto circular)
        ├── CountdownTimer.vue    (contador días/horas/min/seg)
        ├── BirthdayInfo.vue      (datos del evento + botón Ver ubicación)
        ├── BirthdayQuote.vue     (frase personal)
        ├── WhatsappButtons.vue   (confirmar asistencia + enviar comprobante)
        └── BirthdayFooter.vue    (cierre)
```

## Notas de diseño

- Paleta cálida inspirada en pergamino, cera y vino litúrgico (ideal para una celebración eclesiástica).
- Tipografías: **Cormorant Garamond** (títulos y cita) + **Jost** (texto general), cargadas desde Google Fonts en `index.html`.
- Animaciones suaves de aparición (`fade-up`) que respetan `prefers-reduced-motion`.
- Mobile-first: la tarjeta ocupa casi todo el ancho en celular y queda centrada con ancho máximo (560px) en pantallas grandes.
