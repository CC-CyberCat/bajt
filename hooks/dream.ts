import { SKINS } from './skins'
import type { Run } from './sprite'

// The dream of a sleeping animal: a cloud in the empty corner above its back, with the names
// of background tasks running through it. The corner is nine cells on the left of the two top rows.
export const DREAM_COLUMNS = 9
// A third of a second per letter: slow enough to read
const TICKS_PER_LETTER = 2
// Long descriptions are cut so that the other tasks get their turn
const MAX_NAME = 48
const MAX_TASKS = 6

const { A: CLOUD, E: INK } = SKINS.bajt.palette

type Task = { type: string; description?: string }

// Only characters one cell wide: emoji and CJK characters would break the drawing
const plain = (text: string): string =>
  text
    .replace(/\s+/g, ' ')
    .replace(/[^ -~À-ɏ\u0400-\u04ff–—«»…№]/g, '')
    .trim()

export const dreamOf = (tasks: readonly Task[]): string => {
  const names = tasks.slice(0, MAX_TASKS).map(task => {
    const name = plain(task.description ?? '') || plain(task.type)
    return name.length > MAX_NAME ? `${name.slice(0, MAX_NAME - 1)}…` : name
  })
  return names.map(name => `z z Z  ${name}  `).join('')
}

// The nine letters visible now
export const dreamAt = (tick: number, dream: string): string => {
  if (dream === '') return ''
  const start = Math.floor(tick / TICKS_PER_LETTER) % dream.length
  return dream.repeat(Math.ceil(DREAM_COLUMNS / dream.length) + 1).slice(start, start + DREAM_COLUMNS)
}

// Cut the cells taken by the cloud from the left of a row
const withoutLeft = (row: readonly Run[], count: number): Run[] => {
  let left = count
  return row.flatMap(run => {
    const cut = Math.min(left, run.text.length)
    left -= cut
    return cut === run.text.length ? [] : [{ ...run, text: run.text.slice(cut) }]
  })
}

export const withDream = (rows: Run[][], seen: string): Run[][] => {
  if (seen === '') return rows
  const cloud: Run[][] = [
    [{ text: seen, color: INK, backgroundColor: CLOUD }],
    // The bottom edge of the cloud and the bubble leading to the head
    [{ text: ' ' }, { text: '▀▀▀▀▀▀', color: CLOUD }, { text: ' ' }, { text: '▄', color: CLOUD }],
  ]
  return rows.map((row, y) => {
    const part = cloud[y]
    return part === undefined ? row : [...part, ...withoutLeft(row, DREAM_COLUMNS)]
  })
}
