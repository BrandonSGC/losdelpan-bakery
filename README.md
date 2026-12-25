# losdelpan: sitio web

Sitio oficial de la panadería, con un admin para cambiar fotos, menú, horarios, galería y opiniones.
React + Vite + React Router y CSS sin librerías, pensado primero para celular.

## Empezar

```bash
npm install
npm run dev      # sitio en http://localhost:5173 y admin en /admin
npm test         # pruebas de horarios, menú, galería y publicación
npm run build    # versión final en dist/
```

## Cómo se publica un cambio

Todavía no hay servidor. Lo que se edita en `/admin` es un **borrador que solo existe en ese navegador**.

**Desde el proyecto (`npm run dev`):** Admin > Inicio > *Publicar en el proyecto*. Escribe `content/site.json` y `public/uploads/`. Luego haz commit y despliega.

**Desde el sitio ya publicado (por ejemplo, los dueños en su celular):** *Descargar para publicar* baja `losdelpan-contenido.json`. Quien tenga el proyecto ejecuta:

```bash
npm run publicar -- ~/Downloads/losdelpan-contenido.json
```

`/admin` no tiene contraseña. Quien lo abra solo puede cambiar su propio borrador, nunca el sitio público. El inicio de sesión llega con el backend.

## Opiniones

Sin servidor, una opinión no puede llegar sola. El formulario arma el mensaje y lo manda por WhatsApp de la sede elegida (el número está en *Sedes y horarios*) o por Instagram. Después se agrega en Admin > Opiniones.

## Estructura

```
content/site.json      Contenido publicado: textos, productos, horarios, galería
public/images/         Fotos iniciales de la panadería
public/images/stock/   Fotos libres de muestra, por reemplazar
public/uploads/        Fotos subidas desde el admin
scripts/               Publicación de contenido
src/
  content/             Modelo de datos, horarios y enlaces (funciones puras)
  data/                Único acceso a los datos: repository.js
  state/               Contenido compartido con toda la app
  components/          Piezas reutilizables: logo, iconos, calificación
  layout/              Encabezado, pie y estructura
  features/            Una carpeta por sección, con su JSX y su CSS
  pages/               Arman las secciones en rutas
  admin/               Se descarga aparte, solo al entrar a /admin
  styles/tokens.css    Colores, letras y medidas de la marca
```

Para agregar una sección: carpeta en `features/`, una línea en `pages/HomePage.jsx`, sus datos en `content/model.js` y, si se edita, una línea en `admin/AdminApp.jsx`.

## Menú y galería

- **Lista de precios:** cada sección de `categories` es una pestaña. Solo muestra productos con precio, en colones.
- **Vitrina de fotos:** productos con foto y "Mostrar en la vitrina". Se filtra por tipo (Pan, Dulce, Salado, Café) y va por páginas.
- **Galería:** el orden y el tamaño se eligen en el admin; `features/gallery/layout.js` acomoda las piezas sin dejar huecos.

## Marca

- Títulos: DM Serif Display. Textos: Outfit. Manuscrita: Beth Ellen.
- Los mapas de cada sede están en `features/locations/BlockMap.jsx`. Una sede nueva usa un mapa genérico hasta que se dibuje el suyo.

## Por confirmar con los dueños

- [ ] Horario: 6 a. m. a 9 p. m. todos los días sale de una publicación anterior, y se aplicó a las dos sedes.
- [ ] Precios: transcritos de los dos menús impresos. Hogaza, pan de semillas, pan de molde, pan rústico y café con leche no aparecen ahí, así que no tienen precio.
- [ ] Que 8634 9607 (Puriscal) y 6444 7676 (Escazú) reciban WhatsApp: el menú impreso solo dice "Contacto".
- [ ] Enlace de TikTok.
- [ ] Texto de "Mi mamá", tomado de la publicación del Día de la Madre.
- [ ] Reemplazar las fotos de muestra. El admin las señala; los créditos están en [docs/fotos-de-muestra.md](docs/fotos-de-muestra.md).

## Desplegar

Es un sitio estático: sirve cualquier hosting que publique `dist/`. Ya incluye la configuración de rutas para Netlify y Cloudflare Pages (`public/_redirects`) y para Vercel (`vercel.json`).

El siguiente paso, con Node, está en [docs/backend.md](docs/backend.md).
