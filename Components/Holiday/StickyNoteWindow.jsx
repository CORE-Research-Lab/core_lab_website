"use client"

import { useRef, useState } from 'react'
import { CardButton, HandsOnCard } from './HandsOnCard'

const notes = {
  G: { name: 'green', color: '#22a355' },
  R: { name: 'red', color: '#ef4444' },
  Y: { name: 'yellow', color: '#fde047' },
  B: { name: 'blue', color: '#60a5fa' },
  P: { name: 'pink', color: '#f9a8d4' },
  O: { name: 'orange', color: '#fb923c' },
}

const EMPTY = '.'
const startingWindow = [
  '.....YY.....',
  '.....GG.....',
  '....GRGG....',
  '....GGGG....',
  '...GGGBGG...',
  '..GGYGGGGG..',
  '..GGGGGRGG..',
  '.GBGGGGGGPG.',
  '.....OO.....',
]
const startingPanes = startingWindow.join('').split('')
const COLUMNS = startingWindow[0].length
const ROWS = startingWindow.length

const arrowSteps = {
  ArrowLeft: [0, -1],
  ArrowRight: [0, 1],
  ArrowUp: [-1, 0],
  ArrowDown: [1, 0],
}

/** Pixel art in sticky notes, after the lab's Tetris window. The grid is one
    tab stop; arrow keys move between panes. */
const StickyNoteWindow = () => {
  const [panes, setPanes] = useState(startingPanes)
  const [note, setNote] = useState('R')
  const [focused, setFocused] = useState(0)
  const grid = useRef(null)

  // Sticking a colour where it already is peels the note off.
  const stick = (target) =>
    setPanes((current) =>
      current.map((pane, index) => (index !== target ? pane : pane === note ? EMPTY : note)))

  const handleKeyDown = (event) => {
    const step = arrowSteps[event.key]
    if (!step) return

    event.preventDefault()
    const row = Math.min(ROWS - 1, Math.max(0, Math.floor(focused / COLUMNS) + step[0]))
    const column = Math.min(COLUMNS - 1, Math.max(0, (focused % COLUMNS) + step[1]))
    grid.current.children[row * COLUMNS + column].focus()
  }

  return (
    <HandsOnCard
      description='Sticky-note window art. Pick a color, then click a pane to stick a note or peel it off.'
      picture={
        <div
          ref={grid}
          role='group'
          aria-label='Window panes. Use the arrow keys to move between them.'
          onKeyDown={handleKeyDown}
          className='absolute inset-0 grid gap-px bg-slate-500 p-px'
          style={{
            gridTemplateColumns: `repeat(${COLUMNS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${ROWS}, minmax(0, 1fr))`,
          }}
        >
          {panes.map((pane, index) => (
            <button
              key={index}
              type='button'
              tabIndex={index === focused ? 0 : -1}
              onFocus={() => setFocused(index)}
              onClick={() => stick(index)}
              aria-label={`Row ${Math.floor(index / COLUMNS) + 1}, column ${(index % COLUMNS) + 1}: ${notes[pane]?.name ?? 'empty'}`}
              className='cursor-pointer bg-brand-dark p-[8%] hover:bg-brand focus-visible:z-10 focus-visible:outline-offset-0 focus-visible:outline-white'
            >
              {notes[pane] && (
                <span className='block size-full shadow-sm' style={{ backgroundColor: notes[pane].color }} />
              )}
            </button>
          ))}
        </div>
      }
    >
      <div role='group' aria-label='Note color' className='mr-auto flex gap-1.5'>
        {Object.entries(notes).map(([key, { name, color }]) => (
          <button
            key={key}
            type='button'
            onClick={() => setNote(key)}
            aria-label={name}
            aria-pressed={note === key}
            className={`size-7 cursor-pointer rounded-sm border-2 ${
              note === key ? 'border-brand-dark' : 'border-transparent hover:border-brand-muted'
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
      <CardButton onClick={() => setPanes(startingPanes)}>Reset</CardButton>
    </HandsOnCard>
  )
}

export default StickyNoteWindow
