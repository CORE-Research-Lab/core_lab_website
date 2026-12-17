const ribbons = [
  { band: 'bg-red-700', bow: '#b91c1c', knot: '#7f1d1d' },
  { band: 'bg-emerald-700', bow: '#047857', knot: '#064e3b' },
  { band: 'bg-amber-500', bow: '#f59e0b', knot: '#b45309' },
]

/** Ties a ribbon around an artwork card, along the seam between the picture
    and its caption, so none of the artwork is covered but the bow's edge. */
export const GiftRibbon = ({ index }) => {
  const { band, bow, knot } = ribbons[index % ribbons.length]

  return (
    <div className={`relative h-2.5 shrink-0 ${band}`} aria-hidden='true'>
      <svg viewBox='0 0 80 48' className='absolute right-5 top-1/2 w-16 -translate-y-1/2'>
        <g stroke={knot} strokeWidth='1.5' strokeLinejoin='round' fill={bow}>
          <path d='M36 26 22 46l-1-8-8 1 19-17zM44 26l14 20 1-8 8 1-19-17z' />
          <path d='M40 22C28 4 8 2 6 12s16 18 34 10zM40 22C52 4 72 2 74 12s-16 18-34 10z' />
          <path d='M36 21C28 13 18 10 15 13M44 21c8-8 18-11 21-8' fill='none' />
          <rect x='34' y='15' width='12' height='13' rx='4' />
        </g>
      </svg>
    </div>
  )
}
