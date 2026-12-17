/** The lab's debugging duck. Extra props go to the <svg>, so it can also be
    placed inside another drawing with `x` and `y`. `hat` ('santa' or
    'party') dresses it for the holidays; the hat rises above the viewBox, so the duck stays the same
    size with or without it. */
const RubberDuck = ({ size, hat, ...props }) => (
  <svg viewBox='0 0 64 56' width={size} height={size * 0.875} overflow='visible' aria-hidden='true' {...props}>
    <path d='M8 30c0-5 4-8 10-8h16c4-9 10-14 18-12 7 2 10 9 7 15-2 4-5 6-8 7 4 3 6 7 5 11-1 8-10 12-24 12H22C13 55 8 48 8 40z' fill='#facc15' />
    <path d='M18 36c6 4 14 4 20-1' fill='none' stroke='#eab308' strokeWidth='3' strokeLinecap='round' />
    <path d='M58 20c4 0 6 2 6 4s-3 3-7 3' fill='#f97316' />
    <circle cx='49' cy='17' r='2.6' fill='#0f172a' />
    {hat === 'santa' && (
      <g transform='rotate(-6 45 11)'>
        <path d='M34 10C33-6 22-9 18 1 28-17 55-14 56 10z' fill='#c81e2b' />
        <circle cx='18' cy='2' r='4.500' fill='#fff' stroke='#cbd5e1' />
        <rect x='31' y='7' width='28' height='7.500' rx='3.750' fill='#fff' stroke='#cbd5e1' />
      </g>
    )}
    {hat === 'party' && (
      <g transform='rotate(-6 45 11)'>
        <path d='M34 12 45-16 56 12q-11 4-22 0z' fill='#7c3aed' />
        <path d='m38.700 0 10.800-4.500M35.500 8.500 53 2' stroke='#fde047' strokeWidth='3' />
        <circle cx='45' cy='-16' r='4.500' fill='#ec4899' />
      </g>
    )}
  </svg>
)

export default RubberDuck
