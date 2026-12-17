/** The lab's debugging duck. Extra props go to the <svg>, so it can also be
    placed inside another drawing with `x` and `y`. */
const RubberDuck = ({ size, ...props }) => (
  <svg viewBox='0 0 64 56' width={size} height={size * 0.875} aria-hidden='true' {...props}>
    <path d='M8 30c0-5 4-8 10-8h16c4-9 10-14 18-12 7 2 10 9 7 15-2 4-5 6-8 7 4 3 6 7 5 11-1 8-10 12-24 12H22C13 55 8 48 8 40z' fill='#facc15' />
    <path d='M18 36c6 4 14 4 20-1' fill='none' stroke='#eab308' strokeWidth='3' strokeLinecap='round' />
    <path d='M58 20c4 0 6 2 6 4s-3 3-7 3' fill='#f97316' />
    <circle cx='49' cy='17' r='2.6' fill='#0f172a' />
  </svg>
)

export default RubberDuck
