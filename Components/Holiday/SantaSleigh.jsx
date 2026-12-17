import RubberDuck from '@/Components/UI/RubberDuck'

const COAT = '#c81e2b'
const COAT_DARK = '#9f1420'
const GOLD = '#e0a526'
const FUR = '#8a5a33'
const FUR_DARK = '#6b4325'

// Left to right, so the last one leads.
const reindeer = [
  { x: 205, y: 46 },
  { x: 295, y: 38 },
  { x: 385, y: 30 },
  { x: 475, y: 22, isRudolph: true },
]

const Reindeer = ({ x, y, isRudolph = false }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className='reindeer-legs' data-legs='hind' fill='none' stroke={FUR_DARK} strokeWidth='5' strokeLinecap='round' strokeLinejoin='round'>
      <path d='M26 58 18 72 6 80' />
      <path d='M32 60 28 76 16 86' />
    </g>
    <g className='reindeer-legs' data-legs='front' fill='none' stroke={FUR_DARK} strokeWidth='5' strokeLinecap='round' strokeLinejoin='round'>
      <path d='M62 58 76 66 72 80' />
      <path d='M66 54 84 58 86 72' />
    </g>
    <path d='M17 46 8 38l11 1z' fill='#f5ead9' />
    {/* body and neck */}
    <path d='M16 50c0-9 8-12 18-11 10 1 19-1 24-7l8-14 13 7-5 20c-2 11-10 18-22 18H32c-10 0-16-5-16-13z' fill={FUR} />
    <path d='M60 33 71 49' stroke={COAT} strokeWidth='5' strokeLinecap='round' />
    <circle cx='71' cy='50' r='3.6' fill={GOLD} />
    {/* antlers, ear, head */}
    <path
      d='M70 13C64 8 62 2 64-6M66 5 57 1M76 11c-1-6 1-12 6-16M76 3l-5-7'
      fill='none' stroke='#b98a55' strokeWidth='3' strokeLinecap='round'
    />
    <path d='M67 17 56 14l9 9z' fill={FUR_DARK} />
    <path d='M65 18c2-6 10-8 16-5l14 7c4 2 4 8-1 9l-14 1c-9 1-17-5-15-12z' fill={FUR} />
    <circle cx='80' cy='18.5' r='1.9' fill='#0f172a' />
    <circle cx='95' cy='23' r={isRudolph ? 5 : 3} fill={isRudolph ? '#ef2b2b' : '#2b1a10'} />
    {isRudolph && <circle cx='95' cy='23' r='9' fill='#ef2b2b' opacity='0.22' />}
  </g>
)

const Sleigh = () => (
  <g>
    {/* sack of presents, with one of the footer's ducks stowed away in it */}
    <RubberDuck size={34} x={18} y={22} />
    <path d='M14 92C4 70 12 52 30 48c20-3 36 10 36 44z' fill='#2f6b45' />
    <path d='M22 51c8 5 20 4 27 0' fill='none' stroke={GOLD} strokeWidth='3' strokeLinecap='round' />
    {/* Santa */}
    <path d='M66 98c-2-22 4-38 22-38s26 14 25 38z' fill={COAT} />
    <path d='M66 84h47v7H66z' fill='#1f2937' />
    <path d='M92 83h10v9H92z' fill={GOLD} />
    <circle cx='91' cy='46' r='13' fill='#f3c9a5' />
    <path d='M78 47c1 16 8 24 17 24 8 0 12-8 10-21-5 3-9 1-12 0-5 2-11 1-15-3z' fill='#fff' stroke='#e2e8f0' />
    <circle cx='97' cy='43' r='1.8' fill='#0f172a' />
    <circle cx='104' cy='47' r='3' fill='#e59a7d' />
    <path d='M77 37c0-16 12-22 22-13 4 4 6 8 6 13z' fill={COAT} />
    <path d='M80 28C72 22 64 26 60 34' fill='none' stroke={COAT} strokeWidth='8' strokeLinecap='round' />
    <circle cx='59' cy='37' r='5.5' fill='#fff' stroke='#e2e8f0' />
    <rect x='74' y='33' width='34' height='7.5' rx='3.75' fill='#fff' stroke='#e2e8f0' />
    {/* sleigh body over Santa's lap, then the runner */}
    <path d='M4 74c-4-10 6-14 10-6 6 14 20 20 40 20h46c16 0 24-8 26-20 1-8 12-8 12 1 0 24-12 45-36 45H44C20 114 8 98 4 74z' fill={COAT_DARK} />
    <path d='M4 74c-4-10 6-14 10-6 6 14 20 20 40 20h46c16 0 24-8 26-20 1-8 12-8 12 1' fill='none' stroke={GOLD} strokeWidth='4' strokeLinecap='round' />
    <path d='M44 114v12M98 114v12M16 126h106c16 0 24-8 22-19-1-6-9-6-9 0' fill='none' stroke={GOLD} strokeWidth='4.5' strokeLinecap='round' />
    {/* the arm holding the reins */}
    <path d='M92 70c6 8 14 10 25 7' fill='none' stroke={COAT} strokeWidth='10' strokeLinecap='round' />
    <path d='M116 77h3' stroke='#fff' strokeWidth='11' />
    <circle cx='125' cy='76' r='5.5' fill='#1f2937' />
  </g>
)

/**
 * Santa, four reindeer, and a towed banner. Purely decorative: it ignores the
 * pointer and is hidden from screen readers, which get the greeting strip.
 */
const SantaSleigh = ({ banner, parked, onGone }) => (
  <div
    className={`pointer-events-none fixed inset-0 z-50 overflow-hidden ${parked ? 'flex justify-center px-4' : ''}`}
    aria-hidden='true'
  >
    <div
      className={parked ? 'mt-[18vh] max-w-full' : 'sleigh-cross absolute left-0 top-[16vh] w-max'}
      // The legs and the glide animate too, and their events bubble up here.
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onGone()
      }}
    >
      <div className={parked ? '' : 'sleigh-glide flex items-center'}>
        {!parked && (
          <>
            <span className='rounded-md border-2 border-[#e0a526] bg-[#c81e2b] px-4 py-2 text-base font-semibold whitespace-nowrap text-white shadow-md sm:text-xl'>
              {banner}
            </span>
            <span className='h-0.5 w-8 bg-slate-500 sm:w-12' />
          </>
        )}
        <svg viewBox='0 0 590 150' className={parked ? 'w-[36rem] max-w-full' : 'w-96 shrink-0 sm:w-[36rem]'}>
          {/* reins, running behind the reindeer */}
          <path d='M125 80C260 92 420 78 545 72M138 98C260 108 420 92 540 78' fill='none' stroke='#7c4a1e' strokeWidth='2' />
          {reindeer.map((deer) => <Reindeer key={deer.x} {...deer} />)}
          <Sleigh />
        </svg>
      </div>
    </div>
  </div>
)

export default SantaSleigh
