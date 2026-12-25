import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getStatus, groupHours, upcomingExceptions } from '../src/content/schedule.js'
import { formatPrice, whatsappUrl } from '../src/content/links.js'

const all = Array.from({ length: 7 }, () => ({ open: '06:00', close: '21:00' }))
const place = (over = {}) => ({ hours: all, exceptions: [], ...over })
const at = (cr) => new Date(`${cr}:00-06:00`) // hora de Costa Rica
const plain = (s) => s.replaceAll('\u00a0', ' ')

test('abierto en horario normal, y cierra a la hora exacta', () => {
  assert.equal(getStatus(place(), at('2027-02-10T06:00')).open, true)
  assert.equal(plain(getStatus(place(), at('2027-02-10T20:59')).detail), 'Hasta las 9 p. m.')
  assert.equal(getStatus(place(), at('2027-02-10T21:00')).open, false)
})

test('antes de abrir dice hoy, después de cerrar dice mañana', () => {
  assert.equal(plain(getStatus(place(), at('2027-02-10T05:00')).detail), 'Abrimos hoy a las 6 a. m.')
  assert.equal(plain(getStatus(place(), at('2027-02-10T22:00')).detail), 'Abrimos mañana a las 6 a. m.')
})

test('cierre de fin de año salta hasta el día de apertura', () => {
  const escazu = place({ exceptions: [{ from: '2026-12-25', to: '2027-01-04', hours: null, reason: 'fin de año' }] })
  const status = getStatus(escazu, at('2026-12-25T10:00'))
  assert.equal(status.title, 'Cerrado por fin de año')
  assert.equal(plain(status.detail), 'Abrimos el martes 5 de enero a las 6 a. m.')
  assert.equal(getStatus(escazu, at('2027-01-05T10:00')).open, true)
  assert.equal(upcomingExceptions(escazu, at('2027-01-05T10:00')).length, 0)
})

test('día cerrado de la semana y horario especial', () => {
  const hours = all.map((h, i) => (i === 0 ? null : h))
  assert.equal(plain(getStatus(place({ hours }), at('2027-02-06T22:00')).detail), 'Abrimos el lunes a las 6 a. m.')
  const special = place({ exceptions: [{ from: '2026-12-21', to: '2026-12-21', hours: { open: '06:00', close: '17:00' }, reason: '' }] })
  assert.equal(getStatus(special, at('2026-12-21T17:30')).open, false)
})

test('agrupa días iguales', () => {
  assert.deepEqual(groupHours(all).map((g) => g.days), ['Lunes a domingo'])
  assert.deepEqual(groupHours(all.map((h, i) => (i === 0 ? null : h))).map((g) => g.days), ['Lunes a sábado', 'Domingo'])
})

test('precio y WhatsApp', () => {
  assert.equal(formatPrice(5500), '₡5 500')
  assert.equal(whatsappUrl('8888-0000'), 'https://api.whatsapp.com/send?phone=50688880000')
  assert.equal(whatsappUrl('https://api.whatsapp.com/send?phone=50664447676', 'Hola 1'), 'https://api.whatsapp.com/send?phone=50664447676&text=Hola%201')
  assert.equal(whatsappUrl(''), '')
})
