import { FaSnowflake } from 'react-icons/fa'

const FLAKE_COUNT = 36

// Spread by fixed strides rather than Math.random(), so every build renders
// the same snow. Each stride steps through its range without a visible pattern.
const flakes = Array.from({ length: FLAKE_COUNT }, (_, index) => {
  const duration = 14 + ((index * 5) % 13)

  return {
    left: (index * 61.8 + 4) % 100,
    rest: (index * 37.3 + 8) % 96,
    size: 5 + ((index * 7) % 10),
    opacity: 0.18 + ((index * 3) % 5) * 0.07,
    drift: ((index * 11) % 7) * 8 - 24,
    duration,
    // Negative, so the snow is already falling when the footer comes into view.
    delay: -((index * 4.7) % duration),
  }
})

/** Slow snow behind the footer's text. The footer needs `relative`, and so does
    its content, to stay in front. With reduced motion the flakes hold still. */
const FooterSnow = () => (
  <div className='footer-snow hidden christmas:block pointer-events-none absolute inset-0 overflow-hidden' aria-hidden='true'>
    {flakes.map(({ left, rest, size, opacity, drift, duration, delay }, index) => (
      <span
        key={index}
        className='footer-flake absolute top-0 text-white'
        style={{
          left: `${left.toFixed(1)}%`,
          opacity: opacity.toFixed(2),
          animationDuration: `${duration}s`,
          animationDelay: `${delay.toFixed(1)}s`,
          '--flake-rest': `${rest.toFixed(1)}cqh`,
          '--flake-drift': `${drift}px`,
        }}
      >
        <FaSnowflake style={{ width: size, height: size }} />
      </span>
    ))}
  </div>
)

export default FooterSnow
