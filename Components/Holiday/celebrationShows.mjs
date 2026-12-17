import { getNewYear } from '../../lib/holiday.mjs'

/**
 * New Year shows, drawn on a canvas. Every position is worked out from the time
 * since the show began rather than stepped along, so a slow device drops frames
 * without changing the show.
 *
 * Bursts are small and spaced well under three a second, with no full-screen
 * flash, to stay clear of photosensitivity limits.
 */

// Strong enough to show on the white page and on the dark footer.
const colors = ['#dc2626', '#e0a526', '#2563eb', '#16a34a', '#db2777', '#7c3aed']

const between = (min, max) => min + Math.random() * (max - min)
const pickColor = () => colors[Math.floor(Math.random() * colors.length)]
const easeOut = (progress) => 1 - (1 - progress) ** 3

// How far something thrown at speed 1 has gone after `time`, slowed by `drag`.
const coast = (time, drag) => (1 - Math.exp(-drag * time)) / drag

const BURST_COUNT = 7
const BURST_SPACING = 0.55
const BURST_LIFE = 1.7
const RISE_TIME = 0.7
const BURST_DRAG = 2.2
const BURST_GRAVITY = 70

const makeBurst = (index, width, height) => {
  const reach = Math.min(width, height) * 0.24
  const color = colors[index % colors.length]
  const accent = colors[(index + 2) % colors.length]

  return {
    start: index * BURST_SPACING,
    // Alternating sides, so neighbours in time do not land on each other.
    x: width * (index % 2 ? between(0.55, 0.88) : between(0.12, 0.45)),
    y: height * between(0.16, 0.46),
    color,
    sparks: Array.from({ length: 90 }, (_, spark) => {
      const angle = (spark / 90) * Math.PI * 2 + between(-0.05, 0.05)
      const speed = reach * BURST_DRAG * (spark % 3 ? between(0.85, 1) : between(0.4, 0.6))

      return { vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, color: spark % 3 ? color : accent }
    }),
  }
}

const drawBurst = (context, burst, time, height) => {
  const age = time - burst.start
  if (age < 0 || age > RISE_TIME + BURST_LIFE) return

  context.lineCap = 'round'

  if (age < RISE_TIME) {
    const heightAt = (moment) => height + (burst.y - height) * easeOut(Math.max(0, moment) / RISE_TIME)
    context.strokeStyle = burst.color
    context.lineWidth = 3
    context.beginPath()
    context.moveTo(burst.x, heightAt(age - 0.06))
    context.lineTo(burst.x, heightAt(age))
    context.stroke()
    return
  }

  const spent = age - RISE_TIME
  context.globalAlpha = 1 - (spent / BURST_LIFE) ** 2
  context.lineWidth = 3.6

  burst.sparks.forEach(({ vx, vy, color }) => {
    const tail = Math.max(0, spent - 0.1)
    context.strokeStyle = color
    context.beginPath()
    context.moveTo(burst.x + vx * coast(tail, BURST_DRAG), burst.y + vy * coast(tail, BURST_DRAG) + BURST_GRAVITY * tail ** 2)
    context.lineTo(burst.x + vx * coast(spent, BURST_DRAG), burst.y + vy * coast(spent, BURST_DRAG) + BURST_GRAVITY * spent ** 2)
    context.stroke()
  })

  context.globalAlpha = 1
}

const YEAR_FORM = 0.9
const YEAR_HOLD = 2.8
const YEAR_FALL = 1.2
const YEAR_LIFE = YEAR_FORM + YEAR_HOLD + YEAR_FALL

// Writes the year on a spare canvas and puts a spark wherever there is ink.
const makeYear = (width, height) => {
  const fontSize = Math.min(width * 0.34, height * 0.36, 300)
  const ink = document.createElement('canvas')
  ink.width = Math.ceil(fontSize * 2.6)
  ink.height = Math.ceil(fontSize * 1.1)

  const context = ink.getContext('2d')
  context.font = `800 ${fontSize}px Arial, Helvetica, sans-serif`
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(String(getNewYear()), ink.width / 2, ink.height / 2)

  const { data } = context.getImageData(0, 0, ink.width, ink.height)
  const gap = Math.max(5, Math.round(fontSize / 24))
  const sparks = []

  for (let y = 0; y < ink.height; y += gap) {
    for (let x = 0; x < ink.width; x += gap) {
      if (data[(y * ink.width + x) * 4 + 3] > 128) {
        sparks.push({
          x: x - ink.width / 2,
          y: y - ink.height / 2,
          color: pickColor(),
          delay: between(0, 0.15),
          fall: between(120, 320),
        })
      }
    }
  }

  return { x: width / 2, y: height * 0.4, size: gap * 0.36, sparks }
}

const drawYear = (context, year, age) => {
  if (age < 0 || age > YEAR_LIFE) return

  const falling = Math.max(0, age - YEAR_FORM - YEAR_HOLD)
  context.globalAlpha = 1 - falling / YEAR_FALL

  year.sparks.forEach(({ x, y, color, delay, fall }) => {
    const spread = easeOut(Math.min(1, Math.max(0, age - delay) / (YEAR_FORM - 0.15)))
    context.fillStyle = color
    context.beginPath()
    context.arc(year.x + x * spread, year.y + y * spread + fall * falling ** 2, year.size, 0, Math.PI * 2)
    context.fill()
  })

  context.globalAlpha = 1
}

const createFireworks = (width, height) => {
  const bursts = Array.from({ length: BURST_COUNT }, (_, index) => makeBurst(index, width, height))
  const year = makeYear(width, height)
  const yearStart = BURST_COUNT * BURST_SPACING + 0.5

  return {
    duration: yearStart + YEAR_LIFE,
    draw: (context, time) => {
      bursts.forEach((burst) => drawBurst(context, burst, time, height))
      drawYear(context, year, time - yearStart)
    },
  }
}

// For reduced motion: the year, already written, holding still.
const createStillYear = (width, height) => {
  const year = makeYear(width, height)
  return { duration: 4, draw: (context) => drawYear(context, year, YEAR_FORM) }
}

const CONFETTI_PER_SIDE = 110
const CONFETTI_LIFE = 5
const CONFETTI_DRAG = 1.7

// Two cannons, one at each side, aimed up and inwards.
const createConfetti = (width, height) => {
  const pieces = Array.from({ length: CONFETTI_PER_SIDE * 2 }, (_, index) => {
    const fromLeft = index % 2 === 0
    const angle = between(0.15, 0.42) * Math.PI
    const reachX = Math.min(width, 1400) * between(0.15, 0.75)

    return {
      x: fromLeft ? -10 : width + 10,
      y: height * 0.72,
      vx: (fromLeft ? 1 : -1) * reachX * CONFETTI_DRAG * Math.cos(angle),
      vy: -height * CONFETTI_DRAG * between(0.5, 1.1) * Math.sin(angle),
      fallSpeed: between(90, 190),
      delay: between(0, 0.5),
      spin: between(-5, 5),
      flutter: between(4, 9),
      size: between(6, 11),
      color: pickColor(),
    }
  })

  return {
    duration: CONFETTI_LIFE + 0.5,
    draw: (context, time) => {
      pieces.forEach((piece) => {
        const age = time - piece.delay
        if (age < 0 || age > CONFETTI_LIFE) return

        const thrown = coast(age, CONFETTI_DRAG)
        context.save()
        context.globalAlpha = Math.min(1, CONFETTI_LIFE - age)
        context.translate(
          piece.x + piece.vx * thrown,
          piece.y + (piece.vy - piece.fallSpeed) * thrown + piece.fallSpeed * age,
        )
        context.rotate(piece.spin * age)
        // Squashing one side reads as a paper strip turning over.
        context.scale(1, Math.cos(piece.flutter * age))
        context.fillStyle = piece.color
        context.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2)
        context.restore()
      })
    },
  }
}

const shows = { fireworks: createFireworks, stillYear: createStillYear, confetti: createConfetti }

export const createShow = (name, width, height) => shows[name](width, height)
