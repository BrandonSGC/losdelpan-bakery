const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
const PATHS = {
  arrow: <path {...stroke} d="M5 12h14m-6-6 6 6-6 6" />,
  prev: <path {...stroke} d="m15 5-7 7 7 7" />,
  next: <path {...stroke} d="m9 5 7 7-7 7" />,
  up: <path {...stroke} d="M12 19V5m-6 6 6-6 6 6" />,
  down: <path {...stroke} d="M12 5v14m6-6-6 6-6-6" />,
  close: <path {...stroke} d="M6 6l12 12M18 6 6 18" />,
  nav: <path {...stroke} d="M4 6h16M4 12h16M4 18h16" />,
  plus: <path {...stroke} d="M12 5v14M5 12h14" />,
  trash: <path {...stroke} d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5" />,
  eye: <><path {...stroke} d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" /><circle {...stroke} cx="12" cy="12" r="3" /></>,
  photo: <><rect {...stroke} x="3" y="5" width="18" height="14" rx="3" /><path {...stroke} d="m4 17 5-5 4 4 3-3 4 4" /></>,
  check: <path {...stroke} d="m5 12.5 4.5 4.5L19 7.5" />,
  pin: <path fill="currentColor" fillRule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.8A2.8 2.8 0 1 1 12 6.200a2.800 2.800 0 0 1 0 5.600Z" />,
  instagram: <><rect {...stroke} x="3" y="3" width="18" height="18" rx="5" /><circle {...stroke} cx="12" cy="12" r="4" /><circle cx="17.300" cy="6.700" r="1.300" fill="currentColor" /></>,
  facebook: <path fill="currentColor" d="M22 12a10 10 0 1 0-11.560 9.880v-6.990H7.900V12h2.540V9.800c0-2.510 1.490-3.890 3.780-3.890 1.090 0 2.240.19 2.240.19v2.460H15.200c-1.240 0-1.630.77-1.630 1.560V12h2.780l-.45 2.890h-2.330v6.990A10 10 0 0 0 22 12Z" />,
  tiktok: <path fill="currentColor" d="M16.500 2h-3.300v13.400a2.700 2.700 0 1 1-2.700-2.700c.28 0 .55.04.8.12V9.440a6.100 6.100 0 1 0 5.200 6V8.700a7.700 7.700 0 0 0 4.500 1.440V6.850A4.500 4.500 0 0 1 16.500 2Z" />,
  whatsapp: <><path {...stroke} d="M3 21l1.400-4.500A9 9 0 1 1 8 19.900L3 21Z" /><path fill="currentColor" d="M9.200 7.500c.3 0 .5 0 .7.5l.8 1.800c.1.3 0 .5-.1.700l-.7.8c.7 1.400 1.700 2.300 3.100 2.900l.8-.9c.2-.3.4-.3.700-.2l1.800.9c.4.2.4.400.4.700-.1 1.200-1.200 2-2.300 1.900-3.400-.4-6.500-3.500-6.900-6.700-.1-1.200.7-2.400 1.700-2.400Z" /></>,
}

export const Icon = ({ name }) => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">{PATHS[name]}</svg>
