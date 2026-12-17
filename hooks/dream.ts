import { SKINS } from './skins'
import type { Run } from './sprite'

// Сон спящего зверя: облачко в пустом углу над спиной, по нему бегут названия
// фоновых задач. Угол — девять клеток слева в двух верхних строках кадра.
export const DREAM_COLUMNS = 9
// Буква в треть секунды: успеваешь прочитать
const TICKS_PER_LETTER = 2
// Длинное описание обрезаем, чтобы очередь дошла до остальных задач
const MAX_NAME = 48
const MAX_TASKS = 6

const { A: CLOUD, E: INK } = SKINS.bajt.palette

type Task = { type: string; description?: string }

// Только знаки шириной в одну клетку: значки и иероглифы сломали бы рисунок
const plain = (text: string): string =>
  text
    .replace(/\s+/g, ' ')
    .replace(/[^ -~À-ɏЀ-ӿ–—«»…№]/g, '')
    .trim()

export const dreamOf = (tasks: readonly Task[]): string => {
  const names = tasks.slice(0, MAX_TASKS).map(task => {
    const name = plain(task.description ?? '') || plain(task.type)
    return name.length > MAX_NAME ? `${name.slice(0, MAX_NAME - 1)}…` : name
  })
  return names.map(name => `z z Z  ${name}  `).join('')
}

// Девять букв, которые видны сейчас
export const dreamAt = (tick: number, dream: string): string => {
  if (dream === '') return ''
  const start = Math.floor(tick / TICKS_PER_LETTER) % dream.length
  return dream.repeat(Math.ceil(DREAM_COLUMNS / dream.length) + 1).slice(start, start + DREAM_COLUMNS)
}

// Срезать слева у строки клетки, занятые облачком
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
    // Нижний край облачка и пузырёк к голове
    [{ text: ' ' }, { text: '▀▀▀▀▀▀', color: CLOUD }, { text: ' ' }, { text: '▄', color: CLOUD }],
  ]
  return rows.map((row, y) => {
    const part = cloud[y]
    return part === undefined ? row : [...part, ...withoutLeft(row, DREAM_COLUMNS)]
  })
}
