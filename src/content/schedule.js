/** Horarios: funciones puras, siempre en hora de Costa Rica sin importar dónde esté quien visita. */
const TIME_ZONE = 'America/Costa_Rica'
export const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']

const clock = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
})

/** @returns {{date: string, time: string}} "YYYY-MM-DD" y "HH:MM" en Costa Rica */
export function costaRicaNow(now = new Date()) {
  const p = Object.fromEntries(clock.formatToParts(now).map((x) => [x.type, x.value]))
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` }
}

const asUtc = (date) => new Date(`${date}T12:00:00Z`)
export const weekday = (date) => asUtc(date).getUTCDay()
export function addDays(date, n) {
  const d = asUtc(date)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

export const exceptionFor = (location, date) => location.exceptions.findLast((e) => e.from <= date && date <= e.to)

export function hoursFor(location, date) {
  const exception = exceptionFor(location, date)
  return exception ? exception.hours : location.hours[weekday(date)]
}

export function formatTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number)
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, '0')}` : ''}\u00a0${h < 12 ? 'a.\u00a0m.' : 'p.\u00a0m.'}`
}
export const formatHours = (hours) => (hours ? `${formatTime(hours.open)} a ${formatTime(hours.close)}` : 'Cerrado')
export const formatDate = (date) => `${Number(date.slice(8))} de ${MONTHS[Number(date.slice(5, 7)) - 1]}`

/** @returns {{open: boolean, title: string, detail: string}} */
export function getStatus(location, now = new Date()) {
  const { date, time } = costaRicaNow(now)
  const today = hoursFor(location, date)
  if (today && today.open <= time && time < today.close) {
    return { open: true, title: 'Abierto ahora', detail: `Hasta las ${formatTime(today.close)}` }
  }
  const exception = exceptionFor(location, date)
  const title = exception && !exception.hours && exception.reason ? `Cerrado por ${exception.reason}` : 'Cerrado ahora'
  if (today && time < today.open) return { open: false, title, detail: `Abrimos hoy a las ${formatTime(today.open)}` }
  for (let i = 1; i <= 120; i++) {
    const next = addDays(date, i)
    const hours = hoursFor(location, next)
    if (!hours) continue
    const day = i === 1 ? 'mañana' : i < 7 && !exception ? `el ${DAY_NAMES[weekday(next)]}` : `el ${DAY_NAMES[weekday(next)]} ${formatDate(next)}`
    return { open: false, title, detail: `Abrimos ${day} a las ${formatTime(hours.open)}` }
  }
  return { open: false, title: 'Cerrado temporalmente', detail: '' }
}

/** Agrupa días seguidos con el mismo horario: "Lunes a viernes". */
export function groupHours(hours) {
  const groups = []
  for (const day of WEEK_ORDER) {
    const text = formatHours(hours[day])
    const last = groups.at(-1)
    if (last?.text === text) last.to = day
    else groups.push({ from: day, to: day, text })
  }
  const cap = (s) => s[0].toUpperCase() + s.slice(1)
  return groups.map(({ from, to, text }) => ({
    text, days: from === to ? cap(DAY_NAMES[from]) : `${cap(DAY_NAMES[from])} a ${DAY_NAMES[to]}`,
  }))
}

/** Cambios de horario vigentes o que empiezan en los próximos 30 días. */
export function upcomingExceptions(location, now = new Date()) {
  const { date } = costaRicaNow(now)
  const limit = addDays(date, 30)
  return location.exceptions.filter((e) => e.to >= date && e.from <= limit).sort((a, b) => a.from.localeCompare(b.from))
}

export const formatRange = (e) => (e.from === e.to ? formatDate(e.from) : `${formatDate(e.from)} al ${formatDate(e.to)}`)
