import type { Animal, Pixel } from './animals'
import { DEFAULT_SKIN, SKINS } from './skins'
import type { Color, SkinName } from './skins'

// Activities of Bajt and friends. The shapes are in animals.ts, the colors in skins.ts.
// One terminal cell is two pixels high.
export const COLUMNS = 20
export const ROWS = 5

type Pose = {
  eyes: 'ahead' | 'closed'
  tail: keyof Animal['tail']
  isTurned?: boolean
  isLying?: boolean
  // The paw and the things beside the animal
  extra?: readonly Pixel[]
}

// rest: waits for a task, think: thinks, code: writes code and runs commands,
// read: reads and searches, done: the answer is ready, ask: waits for a person to decide,
// wait: no reply in progress, but background work is still running
export type Mode = 'rest' | 'think' | 'code' | 'read' | 'done' | 'ask' | 'wait'

const SWING = ['low', 'middle', 'high', 'middle'] as const
const swing = (i: number): Pose['tail'] => SWING[i % SWING.length] ?? 'low'
const times = <T,>(length: number, make: (i: number) => T): T[] =>
  Array.from({ length }, (_, i) => make(i))
const strip = (colors: string, left: number, y: number): Pixel[] =>
  [...colors].map((color, x): Pixel => [left + x, y, color])

// Blinks once per 24-frame loop, about every four seconds
const CIRCLE = 24
const blink = (i: number): Pose['eyes'] => (i === CIRCLE - 1 ? 'closed' : 'ahead')

// Thinks: a cloud beside it, where three dots light up from left to right (on screen). Without
// the cloud only the tip of the tail moves, and the animal seems to do nothing
const CLOUD: readonly Pixel[] = [
  [12, 5, 'A'],
  [13, 4, 'A'],
  ...strip('AAAAA', 14, 0),
  ...strip('AAAAAAA', 13, 1),
  ...strip('AAAAAAA', 13, 2),
  ...strip('AAAAA', 14, 3),
]
const THINK: readonly Pose[] = times(CIRCLE, i => ({
  eyes: blink(i),
  tail: swing(i),
  extra: [
    ...CLOUD,
    ...[18, 16, 14].flatMap((x, n): Pixel[] => {
      const color = n < (i >> 1) % 4 ? 'R' : 'V'
      return [[x, 1, color], [x, 2, color]]
    }),
  ],
}))

// A laptop at the side: the animal is turned to it and taps with two paws in turn,
// lines run across the lid, sparks in the colors of the animal and the laptop fly up
const KEYS = ['MLMMAMMM', 'MMGMMLMM', 'MAMMGMMM'] as const
const GLOW = ['L', 'A', 'V', 'A', 'G', 'V'] as const
const LID: readonly Pixel[] = [
  [18, 8, 'M'], [18, 7, 'M'], [19, 6, 'M'], [19, 5, 'M'], [19, 4, 'M'], [19, 3, 'M'],
]
const SCREEN = [[17, 8], [17, 7], [18, 6], [18, 5], [18, 4], [18, 3]] as const
const SPARKS = [
  [12, 0, 'L'],
  [14, 5, 'A'],
  [16, 2, 'G'],
] as const
// The far paw is darker and reaches further, the near one is drawn on top
const FAR_ARM: readonly Pixel[] = [[8, 7, 'X'], [9, 7, 'X'], [10, 7, 'X'], [11, 7, 'X']]
const NEAR_DOWN: readonly Pixel[] = [...FAR_ARM, [12, 6, 'T'], [8, 8, 'U'], [9, 8, 'U'], [10, 8, 'W']]
const NEAR_UP: readonly Pixel[] = [...FAR_ARM, [12, 8, 'T'], [8, 8, 'U'], [9, 7, 'U'], [10, 6, 'W']]
const CODE: readonly Pose[] = times(CIRCLE, i => ({
  eyes: blink(i),
  tail: swing(i >> 1),
  isTurned: true,
  extra: [
    ...strip(KEYS[i % KEYS.length] ?? '', 10, 9),
    ...LID,
    ...SCREEN.map(([x, y], n): Pixel => [x, y, GLOW[(n + i) % GLOW.length] ?? 'V']),
    ...SPARKS.map(([x, shift, color]): Pixel => [x, 6 - ((i + shift) % 7), color]),
    ...(i % 2 === 0 ? NEAR_DOWN : NEAR_UP),
  ],
}))

// Reading on the same laptop: a paw rests on the edge, the keys are dark, there are no sparks,
// and a highlighted line moves slowly down the screen
const READ: readonly Pose[] = times(CIRCLE, i => ({
  eyes: blink(i),
  tail: swing(i >> 2),
  isTurned: true,
  extra: [
    ...strip('MMMMMMMM', 10, 9),
    ...LID,
    ...SCREEN.map(([x, y], n): Pixel => {
      const fromTop = SCREEN.length - 1 - n
      return [x, y, fromTop === i >> 2 ? 'Y' : fromTop % 2 === 0 ? 'A' : 'V']
    }),
    [8, 8, 'U'],
    [9, 8, 'U'],
    [10, 8, 'W'],
  ],
}))

// A wave of the paw: two positions, two frames each
const RAISED: readonly Pixel[] = [[8, 7, 'U'], [9, 7, 'U'], [10, 6, 'U'], [11, 5, 'U']]
const wave = (extra: readonly Pixel[]): Pose[] =>
  times(CIRCLE, i => {
    const isNear = i % 4 < 2
    const x = isNear ? 11 : 13
    return {
      eyes: blink(i),
      tail: swing(i),
      extra: [
        ...extra,
        ...RAISED,
        ...(isNear ? [] : [[12, 5, 'U'] as const]),
        ...strip('WW', x, 4),
        ...strip('WW', x, 3),
      ],
    }
  })
const MARK: readonly Pixel[] = [
  ...times(5, (y): Pixel => [17, y + 1, 'Y']),
  ...times(5, (y): Pixel => [18, y + 1, 'Y']),
  ...strip('YY', 17, 8),
]
const DONE = wave([])
const ASK = wave(MARK)

// Sleeps: eyes closed, the tail moves slowly. dream.ts draws the dream
const WAIT: readonly Pose[] = times(CIRCLE * 2, i => ({
  eyes: 'closed',
  tail: swing(i >> 2),
  isLying: true,
}))

const REST: Pose = { eyes: 'ahead', tail: 'low' }
const BLINK: Pose = { ...REST, eyes: 'closed' }

// A closed eye: the top is filled, the bottom row is the eyelid line
const shut = (line: string, y: number, [fill, lid]: Animal['lid']): string =>
  y >= 3 && y <= 5 ? line.replace(/[NE]/g, y === 5 ? lid : fill) : line

// Lying down: only the head from front is visible, two rows lower, and the body from the side
const HEAD_ROWS = 7
const HEAD_DROP = 2

const pixels = (pose: Pose, animal: Animal, hasHat: boolean): string[][] => {
  const grid = times(ROWS * 2, () => times(COLUMNS, () => '.'))
  const put = (x: number, y: number, color: string): void => {
    const row = grid[y]
    if (row !== undefined && color !== '.') row[x] = color
  }

  const drop = pose.isLying ? HEAD_DROP : 0
  for (const pixel of (pose.isLying ? animal.lyingTail : animal.tail)[pose.tail]) put(...pixel)
  if (pose.isLying) {
    animal.lying.forEach((line, y) => {
      for (const pixel of strip(line, 0, ROWS * 2 - animal.lying.length + y)) put(...pixel)
    })
  }

  const body = pose.isTurned ? animal.turned : animal.front
  const hat = pose.isTurned ? animal.turnedHat : animal.frontHat
  const lines = hasHat ? [...hat, ...body.slice(hat.length)] : body
  lines.slice(0, pose.isLying ? HEAD_ROWS : undefined).forEach((line, y) =>
    [...(pose.eyes === 'closed' ? shut(line, y, animal.lid) : line)].forEach((color, x) => put(x, y + drop, color)),
  )
  for (const pixel of pose.extra ?? []) put(...pixel)

  // The coordinates above are for an animal on the left; on screen it is on the right, things on the left
  return grid.map(row => row.reverse())
}

export type Run = {
  text: string
  color?: Color
  backgroundColor?: Color
}

// A terminal row is colored runs of half blocks; equal neighbors are merged
export const runsOf = (
  pose: Pose,
  { hasHat = false, skin = DEFAULT_SKIN }: { hasHat?: boolean; skin?: SkinName } = {},
): Run[][] => {
  const { animal, palette } = SKINS[skin]
  const rows = pixels(pose, animal, hasHat)

  return Array.from({ length: ROWS }, (_, y) => {
    const runs: Run[] = []

    for (let x = 0; x < COLUMNS; x += 1) {
      const top = palette[rows[y * 2]?.[x] ?? '.']
      const bottom = palette[rows[y * 2 + 1]?.[x] ?? '.']
      const cell: Run =
        top !== undefined
          ? { text: '▀', color: top, ...(bottom && { backgroundColor: bottom }) }
          : bottom !== undefined
            ? { text: '▄', color: bottom }
            : { text: ' ' }
      const last = runs.at(-1)

      if (
        last !== undefined &&
        last.text[0] === cell.text &&
        last.color === cell.color &&
        last.backgroundColor === cell.backgroundColor
      ) {
        last.text += cell.text
      } else {
        runs.push(cell)
      }
    }

    return runs
  })
}

const FRAMES: Record<Exclude<Mode, 'rest'>, readonly Pose[]> = {
  think: THINK,
  code: CODE,
  read: READ,
  done: DONE,
  ask: ASK,
  wait: WAIT,
}

export const poseAt = (tick: number, mode: Mode): Pose => {
  // At rest it blinks about every five seconds
  if (mode === 'rest') return tick % 32 === 0 ? BLINK : REST
  const frames = FRAMES[mode]
  return frames[tick % frames.length] ?? REST
}
