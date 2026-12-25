# Pasar a un backend en Node

Ningún componente sabe de dónde salen los datos: todos usan `repository` (`src/data/repository.js`). El cambio consiste en escribir `src/data/httpRepository.js` con los mismos métodos y cambiar una línea.

| Método actual | Ruta sugerida | Quién |
| --- | --- | --- |
| `getPublished()` | `GET /api/content` | Público |
| `publish(content)` | `PUT /api/content` | Admin |
| `loadDraft()`, `saveDraft()`, `discardDraft()` | `GET`, `PUT`, `DELETE /api/draft` | Admin |
| `submitReview(review)` | `POST /api/reviews` (queda pendiente) | Público |
| `listInbox()` | `GET /api/reviews?status=pending` | Admin |
| `removeFromInbox(id)` | `DELETE /api/reviews/:id` | Admin |

## Qué cambia en el frontend

1. `getPublished()` hoy es inmediato. Con servidor, `ContentProvider` debe esperar la respuesta. `content/site.json` puede quedar como respaldo mientras carga.
2. Al enviar una opinión ya no hace falta el paso de WhatsApp: en `Reviews.jsx` se cambia por un "Gracias, la revisaremos".
3. Las fotos hoy van dentro del borrador. Con servidor conviene subirlas aparte (`POST /api/images`) y guardar solo la dirección, desde `PhotoDrop` en `admin/fields.jsx`.

## Qué debe hacer el servidor

- Inicio de sesión para todo lo de admin. Ocultar `/admin` en el navegador no protege nada.
- Validar el contenido completo antes de guardarlo; `scripts/apply-content.mjs` es un punto de partida para las fotos.
- Limitar cuántas opiniones acepta por persona, y publicar solo las aprobadas.
- Rechazar un borrador hecho sobre una versión vieja, comparando `updatedAt`, para que dos personas no se pisen.
