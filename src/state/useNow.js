import { useEffect, useState } from 'react'

/** Hora actual, renovada cada 30 segundos, para que "Abierto ahora" no se quede viejo. */
export function useNow() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  return now
}
