import { FaSnowflake } from 'react-icons/fa'

// Spread by fixed strides rather than Math.random(), so every build renders
// the same fall. Each stride steps through its range without a visible pattern.
const makePieces = (count, slowest, fastest) =>
  Array.from({ length: count }, (_, index) => {
    const duration = fastest + ((index * 5) % (slowest - fastest + 1))

    return {
      index,
      left: (index * 61.8 + 4) % 100,
      rest: (index * 37.3 + 8) % 96,
      size: 5 + ((index * 7) % 10),
      drift: ((index * 11) % 7) * 8 - 24,
      duration,
      // Negative, so the fall is already under way when the footer comes into view.
      delay: -((index * 4.7) % duration),
    }
  })

/** Things falling slowly behind the footer's text. The footer needs `relative`,
    and so does its content, to stay in front. With reduced motion they hold
    still. `className` picks the season. */
const FooterFall = ({ pieces, className, children }) => (
  <div className={`footer-fall pointer-events-none absolute inset-0 hidden overflow-hidden ${className}`} aria-hidden='true'>
    {pieces.map((piece) => (
      <span
        key={piece.index}
        className='footer-piece absolute top-0'
        style={{
          left: `${piece.left.toFixed(1)}%`,
          animationDuration: `${piece.duration}s`,
          animationDelay: `${piece.delay.toFixed(1)}s`,
          '--piece-rest': `${piece.rest.toFixed(1)}cqh`,
          '--piece-drift': `${piece.drift}px`,
        }}
      >
        {children(piece)}
      </span>
    ))}
  </div>
)

const snowflakes = makePieces(36, 26, 14)

export const FooterSnow = () => (
  <FooterFall pieces={snowflakes} className='christmas:block'>
    {({ index, size }) => (
      <FaSnowflake
        className='text-white'
        style={{ width: size, height: size, opacity: (0.18 + ((index * 3) % 5) * 0.07).toFixed(2) }}
      />
    )}
  </FooterFall>
)

const confetti = makePieces(54, 20, 10)
const confettiColors = ['#ef4444', '#facc15', '#60a5fa', '#4ade80', '#f472b6', '#a78bfa']

export const FooterConfetti = () => (
  <FooterFall pieces={confetti} className='new-year:block'>
    {({ index, size }) => (
      <span
        className='confetti-flutter block rounded-[1px] opacity-65'
        style={{
          width: size * 0.5 + 4,
          height: size * 0.25 + 2,
          backgroundColor: confettiColors[index % confettiColors.length],
          rotate: `${(index * 47) % 180}deg`,
          animationDuration: `${(1.8 + (index % 5) * 0.4).toFixed(1)}s`,
        }}
      />
    )}
  </FooterFall>
)
