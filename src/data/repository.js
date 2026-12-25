/**
 * Único punto de acceso a los datos. Ningún componente habla con IndexedDB ni con un servidor:
 * todos usan `repository`. Para pasar a un backend en Node, se escribe un `httpRepository`
 * con estos mismos métodos y se cambia la línea de abajo. El contrato está en docs/backend.md.
 *
 * @typedef {Object} Repository
 * @property {() => object} getPublished            Contenido que ve el público
 * @property {() => Promise<{content: object, base: string}|null>} loadDraft
 * @property {(draft: {content: object, base: string}) => Promise<void>} saveDraft
 * @property {() => Promise<void>} discardDraft
 * @property {(content: object) => Promise<{mode: 'project'|'file', file?: Blob}>} publish
 * @property {() => Promise<object[]>} listInbox     Opiniones por revisar
 * @property {(review: object) => Promise<void>} submitReview
 * @property {(id: string) => Promise<void>} removeFromInbox
 * @property {(listener: (topic: string) => void) => () => void} subscribe
 */
import { localRepository } from './localRepository.js'

/** @type {Repository} */
export const repository = localRepository
