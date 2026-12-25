import { flushSync } from 'react-dom'

/** Cambia el estado con una transición visual cuando el navegador la soporta. */
export function withTransition(change) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (still || !document.startViewTransition) {
    change()
    return Promise.resolve()
  }
  const transition = document.startViewTransition(() => flushSync(change))
  // Si empieza otra transición, el navegador salta esta; el cambio ya se aplicó igual.
  transition.ready.catch(() => {})
  return transition.finished.catch(() => {})
}
