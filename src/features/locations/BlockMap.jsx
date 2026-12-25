import { MARK, PANADERIA, WORD } from '../../assets/logo-paths.js'

/**
 * Mapas de manzanas, redibujados de las publicaciones de la marca.
 * Cada bloque es [x, y, ancho, alto]. Para ilustrar una sede nueva se agrega su id aquí;
 * mientras tanto se usa el mapa genérico.
 */
const MAPS = {
  escazu: {
    x: 0,
    blocks: [[-60, 845, 348, 365], [334, 848, 381, 365], [1181, 838, 200, 364], [-60, 1251, 346, 365], [334, 1254, 381, 348], [-60, 1650, 346, 200], [343, 1653, 372, 200], [752, 1653, 386, 200], [1181, 1657, 200, 200]],
    marks: [
      { box: [751, 848, 393, 365], color: 'ocre', icon: 'building', label: ['Municipalidad', 'de Escazú'], size: 44 },
      { box: [146, 1251, 140, 170], color: 'ocre', icon: 'building', label: ['AyA'], size: 40, small: true },
      { box: [572, 1429, 141, 171], color: 'ocre', icon: 'building', label: ['BN'], size: 40, small: true },
      { box: [751, 1254, 560, 348], color: 'oliva', icon: 'trees', label: ['Parque de', 'Escazú'], size: 48, cx: 975 },
    ],
    shop: [334, 848, 199, 180],
  },
  puriscal: {
    x: 26,
    blocks: [[-60, 755, 181, 316], [157, 758, 329, 316], [522, 758, 329, 316], [522, 1177, 329, 331], [885, 1177, 333, 331], [-60, 1612, 181, 200], [158, 1612, 329, 200], [523, 1612, 329, 200], [885, 1612, 329, 200]],
    marks: [
      { box: [885, 755, 339, 316], color: 'ocre', icon: 'building', label: ['Liceo de', 'Puriscal'], size: 44 },
      { box: [712, 907, 140, 169], color: 'ocre', icon: 'building', label: ['BN'], size: 40, small: true },
      { box: [-60, 1176, 546, 332], color: 'oliva', icon: 'church', label: ['Iglesia en', 'ruinas de', 'Puriscal'], size: 44, cx: 285 },
    ],
    shop: [963, 1177, 188, 172],
  },
  generic: {
    x: 0,
    blocks: [[-60, 755, 340, 330], [325, 755, 400, 330], [770, 755, 560, 330], [-60, 1130, 520, 330], [505, 1130, 380, 330], [930, 1130, 400, 330], [-60, 1505, 340, 200], [325, 1505, 560, 200], [930, 1505, 400, 200]],
    marks: [],
    shop: [505, 1130, 220, 190],
  },
}

const line = { fill: 'none', stroke: '#fff', strokeWidth: 9 }
const ICONS = {
  building: (
    <g>
      <path {...line} d="M-48 0v-96h96V0M-14 0v-26h28V0" /><path {...line} d="M-76 6H76" />
      {[-24, 0, 24].flatMap((x) => [-72, -46].map((y) => <rect key={`${x}${y}`} x={x - 5} y={y} width="10" height="11" fill="#fff" />))}
    </g>
  ),
  trees: (
    <g fill="#fff">
      <rect x="-86" y="-112" width="70" height="88" rx="32" /><rect x="-59" y="-30" width="17" height="34" />
      <rect x="4" y="-148" width="70" height="116" rx="33" /><rect x="31" y="-36" width="17" height="40" />
    </g>
  ),
  church: (
    <g {...line}>
      <path d="M-58 0v-90h34V0Zm82 0v-90h34V0Z" /><path d="M-24-54 0-78 24-54M-24 0h48M-13 0v-22a13 13 0 0 1 26 0V0" />
      <path d="M-58-90a17 17 0 0 1 34 0M24-90a17 17 0 0 1 34 0M-41-107v-16M41-107v-16M0-78v-16" />
    </g>
  ),
}

function Landmark({ box: [x, y, w, h], color, icon, label, size, small, cx = x + w / 2 }) {
  const lines = label.length * size
  const iconY = small ? y + 84 : y + h / 2 + (label.length > 2 ? -30 : 0)
  const firstLine = small ? y + 138 : iconY + size + (label.length > 2 ? 12 : 22)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={small ? 28 : 42} fill={`var(--${color})`} />
      <g transform={`translate(${cx} ${iconY}) scale(${small ? 0.5 : 1})`}>{ICONS[icon]}</g>
      <text textAnchor="middle" fill="#fff" fontWeight="700" fontSize={size} data-lines={lines}>
        {label.map((t, i) => <tspan key={t} x={cx} y={firstLine + i * size * 1.02}>{t}</tspan>)}
      </text>
    </g>
  )
}

export function BlockMap({ location }) {
  const map = MAPS[location.id] ?? MAPS.generic
  const [sx, sy, sw, sh] = map.shop
  const pinX = sx + sw / 2 - 28
  const names = map.marks.map((m) => m.label.join(' ')).join(', ')
  const scale = (sw * 0.86) / 2396
  return (
    <svg className="block-map" viewBox={`${map.x} 724 1256 912`} role="img" aria-label={`Mapa ilustrado de ${location.name}${names && `. Cerca: ${names}`}`}>
      {map.blocks.map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="42" fill="var(--arena)" />)}
      {map.marks.map((m) => <Landmark key={m.label[0]} {...m} />)}
      <rect x={sx} y={sy} width={sw} height={sh} rx="38" fill="var(--cafe)" />
      <g fill="var(--crema)" fillRule="evenodd" transform={`translate(${sx + sw * 0.07 - 40 * scale} ${sy + (sh - 1360 * scale) / 2 - 30 * scale}) scale(${scale})`}>
        <path d={MARK} /><path d={WORD} /><path d={PANADERIA} />
      </g>
      <g className="map-pin" transform={`translate(${pinX + 28} ${sy - 12})`}>
        <path fill="var(--cafe)" fillRule="evenodd" d="M0 0s-28-34-28-50a28 28 0 1 1 56 0C28-34 0 0 0 0Zm0-38a13 13 0 1 0 0-26 13 13 0 0 0 0 26Z" />
      </g>
    </svg>
  )
}
