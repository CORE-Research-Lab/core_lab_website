import RubberDuck from '@/Components/UI/RubberDuck'

const RED = '#c81e2b'
const GREEN = '#15803d'
const GREEN_DARK = '#166534'
const GOLD = '#e0a526'
const NAVY = '#0b3a72'
const PINK = '#db2777'
const VIOLET = '#7c3aed'
const SNOW = '#f5f9ff'
const SNOW_LINE = '#8fa6c4'

const Snowperson = ({ x, scale = 1, scarf, children }) => (
  <g transform={`translate(${x} 70) scale(${scale})`}>
    <g fill={SNOW} stroke={SNOW_LINE} strokeWidth='1.6'>
      <circle cy='-15' r='15' />
      <circle cy='-38' r='10.5' />
    </g>
    <path d='M-9-30q9 5 18 0' fill='none' stroke={scarf} strokeWidth='4.5' strokeLinecap='round' />
    <path d='M6-28l3 11' stroke={scarf} strokeWidth='4.5' strokeLinecap='round' />
    <g fill='#0f172a'>
      <circle cx='-3.5' cy='-41' r='1.4' />
      <circle cx='3.5' cy='-41' r='1.4' />
      <circle cy='-19' r='1.5' />
      <circle cy='-12' r='1.5' />
    </g>
    <path d='M-1-38.5 8-36l-9 1.5z' fill='#f97316' />
    {children}
  </g>
)

const Gift = ({ x, y, width, height, paper, ribbon }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={width} height={height} rx='2' fill={paper} />
    <path d={`M0 ${height * 0.5}H${width}M${width / 2} 0V${height}`} stroke={ribbon} strokeWidth='4.5' />
    <path
      d={`M${width / 2} 0c-3-9-13-10-12-4 0 3 6 4 12 4 6 0 12-1 12-4 1-6-9-5-12 4z`}
      fill='none' stroke={ribbon} strokeWidth='3' strokeLinejoin='round'
    />
  </g>
)

// Widest book first, stacked up into a tree.
const books = [
  { width: 62, color: GREEN_DARK },
  { width: 52, color: GREEN },
  { width: 43, color: RED },
  { width: 33, color: GREEN_DARK },
  { width: 23, color: GREEN },
  { width: 14, color: GOLD },
]

const christmasDrawings = {
  // A snow team: one in a Santa hat, one in a mortarboard, one in a bobble hat.
  team: {
    viewBox: '0 0 118 70',
    content: (
      <>
        <Snowperson x={20} scale={0.9} scarf={GREEN}>
          <path d='M-9-45C-8-58 4-60 13-51' fill={RED} />
          <path d='M-10-45H10' stroke='#fff' strokeWidth='4.5' strokeLinecap='round' />
          <path d='M-10-42.5H10' stroke={SNOW_LINE} strokeWidth='0.9' strokeLinecap='round' />
          <circle cx='13' cy='-50' r='3' fill='#fff' stroke={SNOW_LINE} strokeWidth='0.9' />
        </Snowperson>
        <Snowperson x={98} scale={0.9} scarf={GOLD}>
          <path d='M-9-44C-9-57 9-57 9-44z' fill={NAVY} />
          <path d='M-9-45H9' stroke='#7b94b6' strokeWidth='4' strokeLinecap='round' />
          <circle cy='-55' r='3.2' fill='#7b94b6' />
        </Snowperson>
        <Snowperson x={59} scale={1.05} scarf={RED}>
          <path d='M-8-48v6q8 4 16 0v-6z' fill='#1e293b' />
          <path d='M0-58 17-51 0-44-17-51z' fill='#0f172a' />
          <path d='M0-51 13-49v9' fill='none' stroke={GOLD} strokeWidth='1.6' />
        </Snowperson>
      </>
    ),
  },
  projects: {
    viewBox: '0 0 104 70',
    content: (
      <>
        <Gift x={4} y={36} width={44} height={34} paper={RED} ribbon={GOLD} />
        <Gift x={52} y={42} width={48} height={28} paper={NAVY} ribbon='#bcd0ec' />
        <Gift x={62} y={15} width={26} height={22} paper={GREEN} ribbon={RED} />
      </>
    ),
  },
  publications: {
    viewBox: '0 0 70 76',
    content: (
      <>
        <path d='M31 68h8v8h-8z' fill='#7c4a1e' />
        {books.map(({ width, color }, index) => {
          const y = 60 - index * 8.6
          // A slight stagger, like a real pile.
          const x = 35 - width / 2 + (index % 2 ? 1.2 : -1.2)

          return (
            <g key={width}>
              <rect x={x} y={y} width={width} height='8' rx='1.6' fill={color} />
              <path d={`M${x + 5} ${y + 4}H${x + width}`} stroke='#fffaf0' strokeWidth='3.4' />
            </g>
          )
        })}
        <path d='M35 1l2.6 5.5 6 .8-4.4 4.1 1.1 6L35 14.500l-5.300 2.900 1.100-6-4.400-4.100 6-.8z' fill={GOLD} />
      </>
    ),
  },
  // A candy cane for a brush, with the season's paints on the palette.
  artwork: {
    viewBox: '0 0 92 70',
    content: (
      <>
        <path d='M8 48c-2-18 16-30 38-28 20 2 32 14 30 27-2 11-14 8-20 11-5 3 0 9-9 10C28 70 10 64 8 48z' fill='#e3b98a' stroke='#b98a55' strokeWidth='1.6' />
        <ellipse cx='50' cy='51' rx='5' ry='4' fill='#fff' stroke='#b98a55' strokeWidth='1.4' />
        <circle cx='21' cy='46' r='5.5' fill={RED} />
        <circle cx='29' cy='32' r='5.5' fill={GREEN} />
        <circle cx='45' cy='29' r='5' fill={GOLD} />
        <circle cx='31' cy='57' r='5' fill={NAVY} />
        <g fill='none' strokeLinecap='round'>
          <path d='M54 55 76 18c5-9-5-17-11-8' stroke='#cbd5e1' strokeWidth='9' />
          <path d='M54 55 76 18c5-9-5-17-11-8' stroke='#fff' strokeWidth='7.4' />
          <path d='M54 55 76 18c5-9-5-17-11-8' stroke={RED} strokeWidth='7.4' strokeLinecap='butt' strokeDasharray='5 5' />
        </g>
      </>
    ),
  },
}

// A firework: rays around a centre, with a dot beyond the end of each.
const Burst = ({ x, y, radius, color, accent, rays = 10 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: rays }, (_, index) => (
      <g key={index} transform={`rotate(${(index * 360) / rays})`}>
        <path d={`M0 ${-radius * 0.3}V${-radius * 0.72}`} stroke={color} strokeWidth='2.4' strokeLinecap='round' />
        <circle cy={-radius * 0.95} r='1.7' fill={accent} />
      </g>
    ))}
  </g>
)

const confetti = [
  [52, 22, RED, 20], [63, 9, GOLD, -30], [70, 30, NAVY, 50], [80, 14, GREEN, 10], [88, 33, PINK, -20],
  [57, 37, GREEN, 70], [76, 46, GOLD, 35], [92, 20, VIOLET, 60], [66, 50, VIOLET, -50], [45, 9, PINK, 40],
]

const newYearDrawings = {
  // The lab's ducks, dressed for the party.
  team: {
    viewBox: '0 0 126 70',
    content: (
      <>
        <RubberDuck size={42} x={0} y={32} hat='party' />
        <RubberDuck size={42} x={84} y={32} hat='party' />
        <RubberDuck size={52} x={37} y={23} hat='party' />
      </>
    ),
  },
  // A party popper going off, for everything being launched.
  projects: {
    viewBox: '0 0 100 70',
    content: (
      <>
        <path d='M6 68 24 26q14 6 22 22z' fill={VIOLET} />
        <path d='m19.500 36.500 17 16.500M13 51.500 25 60' stroke={GOLD} strokeWidth='5' />
        <ellipse cx='35' cy='37' rx='15.500' ry='6' transform='rotate(45 35 37)' fill='#4c1d95' />
        <g fill='none' strokeWidth='2.600' strokeLinecap='round'>
          <path d='M38 31c2-8-5-10-1-18' stroke={RED} />
          <path d='M41 34c9-3 7-13 17-15' stroke={NAVY} />
          <path d='M43 39c8 4 13-4 21 1' stroke={GREEN} />
        </g>
        {confetti.map(([x, y, color, tilt]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width='6' height='3.600' rx='0.6' fill={color} transform={`rotate(${tilt} ${x} ${y})`} />
        ))}
      </>
    ),
  },
  // A fresh book, with fireworks coming off the page.
  publications: {
    viewBox: '0 0 88 76',
    content: (
      <>
        <path d='M44 52V37' stroke={GOLD} strokeWidth='2' strokeLinecap='round' strokeDasharray='1 4' />
        <Burst x={44} y={19} radius={19} color={RED} accent={GOLD} rays={12} />
        <Burst x={16} y={33} radius={12} color={NAVY} accent={PINK} rays={8} />
        <Burst x={72} y={33} radius={12} color={GREEN} accent={VIOLET} rays={8} />
        <path d='M4 54q21-7 40 3 19-10 40-3v20q-21-6-40 2-19-8-40-2z' fill={NAVY} />
        <path d='M8 51q19-6 36 4v16q-17-8-36-3zM80 51q-19-6-36 4v16q17-8 36-3z' fill='#fffaf0' stroke='#b9c7dc' strokeWidth='1.200' strokeLinejoin='round' />
        <path d='M14 56q12-2 24 3M14 61q12-2 24 3M74 56q-12-2-24 3M74 61q-12-2-24 3' fill='none' stroke='#9fb2cc' strokeWidth='1.600' strokeLinecap='round' />
      </>
    ),
  },
  // The same palette as at Christmas, with a lit sparkler for a brush.
  artwork: {
    viewBox: '0 0 92 70',
    content: (
      <>
        <path d='M8 48c-2-18 16-30 38-28 20 2 32 14 30 27-2 11-14 8-20 11-5 3 0 9-9 10C28 70 10 64 8 48z' fill='#e3b98a' stroke='#b98a55' strokeWidth='1.6' />
        <ellipse cx='50' cy='51' rx='5' ry='4' fill='#fff' stroke='#b98a55' strokeWidth='1.4' />
        <circle cx='21' cy='46' r='5.5' fill={VIOLET} />
        <circle cx='29' cy='32' r='5.5' fill={PINK} />
        <circle cx='45' cy='29' r='5' fill={GOLD} />
        <circle cx='31' cy='57' r='5' fill={NAVY} />
        <path d='M53 56 75 18' stroke='#64748b' strokeWidth='3' strokeLinecap='round' />
        <Burst x={76} y={15} radius={15} color={GOLD} accent={RED} rays={12} />
        <circle cx='76' cy='15' r='3.400' fill='#fde047' />
      </>
    ),
  },
}

// Each only shows in its own season. The negative margin lets a drawing rise
// into the space above the title, so the header keeps the height it has
// without one.
const artClasses = '-mt-10 hidden h-16 w-auto shrink-0 sm:h-[4.75rem]'

const Drawing = ({ drawing, className }) => drawing && (
  <svg viewBox={drawing.viewBox} className={`${artClasses} ${className}`} aria-hidden='true'>
    {drawing.content}
  </svg>
)

/** A small drawing that stands beside a page title, one for each season. */
export const HeaderArt = ({ name }) => (
  <>
    <Drawing drawing={christmasDrawings[name]} className='christmas:block' />
    <Drawing drawing={newYearDrawings[name]} className='new-year:block' />
  </>
)

/** A party hat for New Year's Day, worn the same way as LetterHat. */
export const LetterPartyHat = () => (
  <svg
    viewBox='0 0 40 48'
    className='absolute -left-[0.14em] -top-[0.5em] hidden w-[0.58em] -rotate-[20deg] new-year:block'
    aria-hidden='true'
  >
    <path d='M5 43 20 8l15 35q-15 6-30 0z' fill='#7c3aed' />
    <path d='m14.500 23 9-5.500M9.500 35 28 24M19 45.500 32.500 36' stroke='#fde047' strokeWidth='3.500' />
    <circle cx='20' cy='7' r='5.500' fill='#ec4899' />
  </svg>
)

/** A Santa hat hooked on the first letter of a heading. Sized in em, so it
    follows the fluid type; the heading needs `relative`. */
export const LetterHat = () => (
  <svg
    viewBox='0 0 60 44'
    className='absolute hidden christmas:block -left-[0.2em] -top-[0.36em] w-[0.86em] -rotate-[16deg]'
    aria-hidden='true'
  >
    <path d='M10 34C10 10 34-2 54 17c-6-2-10 0-12 4l4 13z' fill={RED} />
    <rect x='5' y='30' width='46' height='11' rx='5.5' fill='#fff' stroke='#8fa6c4' strokeWidth='1.5' />
    <circle cx='53' cy='20' r='6' fill='#fff' stroke='#8fa6c4' strokeWidth='1.5' />
  </svg>
)
