import { ANIMALS } from './animals'
import type { Animal } from './animals'

// Color roles in the drawings: G fur, D dark areas, S stripes and spots,
// L muzzle and chest, P nose or beak, T tail and inner ears, N eyes,
// E pupils, O antlers; U, X, W are the near paw, the far paw and the paw pad.
export type Color = `#${string}`
type Coat = Record<'G' | 'D' | 'S' | 'L' | 'P' | 'T' | 'N' | 'E', Color>
export type Palette = Record<string, Color>
type Skin = { title: string; animal: Animal; palette: Palette }

// Shared by all: laptop (M, V, A), alert (Y), hat (R, H)
const COMMON = {
  M: '#66728c',
  V: '#45506a',
  A: '#aab6cf',
  Y: '#ffc94d',
  R: '#d81e34',
  H: '#ffffff',
} as const

const skin = (title: string, animal: Animal, coat: Coat, own: Palette = {}): Skin => ({
  title,
  animal,
  palette: { ...COMMON, U: coat.G, X: coat.D, W: coat.D, ...coat, ...own },
})

export const SKINS = {
  bajt: skin('Bajt', ANIMALS.cat, {
    G: '#ff8a1f', D: '#e0581c', S: '#e0581c', L: '#ffc94d',
    P: '#e0581c', T: '#8f3512', N: '#ffffff', E: '#2a1a12',
  }),
  smoke: skin('Smoke', ANIMALS.cat, {
    G: '#8fa6c6', D: '#566b8c', S: '#566b8c', L: '#f4f6fa',
    P: '#ff8fa3', T: '#3f506d', N: '#ffffff', E: '#1c2a3a',
  }),
  gingerbread: skin('Gingerbread', ANIMALS.cat, {
    G: '#a9683a', D: '#7a4422', S: '#ffe6c4', L: '#ffe6c4',
    P: '#e0483f', T: '#ffe6c4', N: '#ffffff', E: '#2b150a',
  }),
  neon: skin('Neon', ANIMALS.cat, {
    G: '#4a3678', D: '#00e5ff', S: '#ff2fd0', L: '#ff2fd0',
    P: '#39ff9c', T: '#00e5ff', N: '#39ff9c', E: '#120a24',
  }),
  fox: skin('Spark', ANIMALS.fox, {
    G: '#d9542b', D: '#6b3a2e', S: '#d9542b', L: '#fff1e0',
    P: '#33201c', T: '#6b3a2e', N: '#ffe9a8', E: '#33201c',
  }),
  // White trim is invisible on white fur, so it is light blue
  panda: skin('Bamboo', ANIMALS.panda, {
    G: '#eef1f6', D: '#4a5163', S: '#4a5163', L: '#eef1f6',
    P: '#2a2f3c', T: '#4a5163', N: '#ffffff', E: '#14171f',
  }, { H: '#bccbe3', U: '#4a5163', X: '#363c4b', W: '#5d657a' }),
  bunny: skin('Fluffy', ANIMALS.bunny, {
    G: '#c3b1d6', D: '#927dae', S: '#927dae', L: '#f7f1fc',
    P: '#ff8fa3', T: '#f2b3c6', N: '#ffffff', E: '#33264a',
  }),
  penguin: skin('Icy', ANIMALS.penguin, {
    G: '#4a6fae', D: '#2f4c80', S: '#4a6fae', L: '#cfe3f7',
    P: '#ffab2e', T: '#2f4c80', N: '#ffffff', E: '#142038',
  }),
  deer: skin('Hazel', ANIMALS.deer, {
    G: '#b5793f', D: '#80502a', S: '#f3dcb6', L: '#f3dcb6',
    P: '#3a2415', T: '#80502a', N: '#ffffff', E: '#2b1a0e',
  }, { O: '#d9bd8b' }),
  owl: skin('Luna', ANIMALS.owl, {
    G: '#8a7a68', D: '#5f5245', S: '#a8947c', L: '#efe3cf',
    P: '#f2a13a', T: '#5f5245', N: '#ffd54a', E: '#231b12',
  }),
}

export type SkinName = keyof typeof SKINS
export const SKIN_NAMES = Object.keys(SKINS) as SkinName[]
export const DEFAULT_SKIN: SkinName = 'bajt'

// Accepts the command name or the title; an unknown or outdated value gives null
export const skinOf = (value: unknown): SkinName | null => {
  if (typeof value !== 'string') return null
  const asked = value.trim().toLowerCase()
  return (
    SKIN_NAMES.find(name => name === asked || SKINS[name].title.toLowerCase() === asked) ?? null
  )
}

export const skinAfter = (name: SkinName): SkinName =>
  SKIN_NAMES[(SKIN_NAMES.indexOf(name) + 1) % SKIN_NAMES.length] ?? DEFAULT_SKIN
