import { MARK, PANADERIA, WORD } from '../assets/logo-paths.js'

/** Logo vectorial. `full` es el oficial apilado; `inline` lo acomoda en una línea para el encabezado. */
export function Logo({ variant = 'full', className, markColor = 'currentColor' }) {
  if (variant === 'inline') {
    return (
      <svg className={className} viewBox="0 0 3060 640" role="img" aria-label="losdelpan Panadería" fill="currentColor" fillRule="evenodd">
        <path d={MARK} fill={markColor} transform="translate(-720 -18) scale(.86)" />
        <path d={WORD} transform="translate(640 -640)" />
      </svg>
    )
  }
  return (
    <svg className={className} viewBox="40 30 2396 1360" role="img" aria-label="losdelpan Panadería" fill="currentColor" fillRule="evenodd">
      <path d={MARK} fill={markColor} />
      <path d={WORD} />
      <path d={PANADERIA} />
    </svg>
  )
}

/** Solo el símbolo del horno, como marca de agua o relleno. */
export function Mark({ className }) {
  return (
    <svg className={className} viewBox="840 32 656 646" aria-hidden="true" fill="currentColor" fillRule="evenodd">
      <path d={MARK} />
    </svg>
  )
}
