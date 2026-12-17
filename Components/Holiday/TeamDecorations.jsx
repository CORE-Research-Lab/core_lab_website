const GOLD = '#e0a526'
const baubleRings = [
  'christmas:ring-red-700',
  'christmas:ring-emerald-700',
  'christmas:ring-amber-400',
  'christmas:ring-brand',
]

/** Hangs a round team photo from the top of its card like a tree ornament.
    The thread overshoots on purpose: the card clips it at its own edge. */
export const MemberBauble = ({ index, children }) => (
  <span className={`relative shrink-0 rounded-full christmas:ring-4 ${baubleRings[index % baubleRings.length]}`}>
    {children}
    <span aria-hidden='true' className='absolute bottom-full left-1/2 hidden -translate-x-1/2 flex-col items-center christmas:flex'>
      <span className='h-40 w-px bg-slate-400' />
      <span className='h-2 w-4 rounded-t-sm bg-amber-500' />
    </span>
  </span>
)

// One swag of wire. x and y sit on the curve M0 4 Q120 40 240 4.
const bulbs = [
  { x: 24, y: 10.5, color: '#dc2626' },
  { x: 72, y: 19.1, color: GOLD },
  { x: 120, y: 22, color: '#15803d' },
  { x: 168, y: 19.1, color: '#2563eb' },
  { x: 216, y: 10.5, color: '#db2777' },
]

/** A full-width string of lights. It holds still, in keeping with the site. */
export const StringLights = ({ className = '' }) => (
  <svg className={`hidden h-11 w-full christmas:block ${className}`} aria-hidden='true'>
    <defs>
      <pattern id='string-lights' width='240' height='44' patternUnits='userSpaceOnUse'>
        <path d='M0 4Q120 40 240 4' fill='none' stroke='#14532d' strokeWidth='2' />
        {bulbs.map(({ x, y, color }) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle cy='10' r='11' fill={color} opacity='0.16' />
            <rect x='-3' y='-1' width='6' height='5' rx='1' fill='#14532d' />
            <path d='M-4 4h8c3 5 0 11-4 15-4-4-7-10-4-15z' fill={color} />
            <path d='M-2 7c-1 2-1 4 0 6' fill='none' stroke='#fff' strokeWidth='1.4' strokeLinecap='round' opacity='0.7' />
          </g>
        ))}
      </pattern>
    </defs>
    <rect width='100%' height='44' fill='url(#string-lights)' />
  </svg>
)
