// Draws the README pictures from the same frames the mod uses.
// Run: node --experimental-strip-types tools/preview.mjs
import { writeFileSync } from 'node:fs'
import { registerHooks } from 'node:module'

// The sources import their neighbors without an extension, but node requires one
registerHooks({
  resolve: (name, context, next) =>
    next(/^[.][.]?[/]/.test(name) && !/[.](ts|mjs)$/.test(name) ? `${name}.ts` : name, context),
})
const { COLUMNS, ROWS, poseAt, runsOf } = await import('../hooks/sprite.ts')
const { SKINS, SKIN_NAMES } = await import('../hooks/skins.ts')
const { dreamAt, withDream } = await import('../hooks/dream.ts')

const BACK = '#0f1720'
const TEXT = '#c9d4e3'
const FONT = 'font-family="ui-monospace,Consolas,monospace" text-anchor="middle"'

// A half block is two pixels: the top in the text color, the bottom in the background color
const cat = (pose, look, left, top, size, seen = '') => {
  const out = []
  withDream(runsOf(pose, look), seen).forEach((runs, row) => {
    let x = 0
    for (const { text, color, backgroundColor } of runs) {
      const rect = (y, fill) =>
        fill &&
        out.push(
          `<rect x="${left + x * size}" y="${top + y * size}" width="${text.length * size}" height="${size}" fill="${fill}"/>`,
        )
      const isLetters = text === seen && seen !== ''
      rect(row * 2, isLetters ? backgroundColor : text[0] === '▀' ? color : undefined)
      rect(row * 2 + 1, isLetters || text[0] === '▀' ? backgroundColor : text[0] === '▄' ? color : undefined)
      if (isLetters) {
        // Each letter sits in its own cell, because font widths differ
        ;[...text].forEach((letter, n) => letter !== ' ' && out.push(
          `<text x="${left + (x + n + 0.5) * size}" y="${top + row * 2 * size + size * 1.5}" fill="${color}" font-size="${size * 1.6}" ${FONT}>${letter}</text>`,
        ))
      }
      x += text.length
    }
  })
  return out.join('')
}
const svg = (width, height, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" shape-rendering="crispEdges" role="img"><title>${title}</title><rect width="${width}" height="${height}" rx="12" fill="${BACK}"/>${body}</svg>`
const label = (x, y, text) => `<text x="${x}" y="${y}" fill="${TEXT}" font-size="14" ${FONT}>${text}</text>`

// All characters: without the hat on top, with it below
{
  const size = 6
  const step = 11 * size + 70
  const body = SKIN_NAMES.map((skin, i) => {
    const left = (i % 5) * step + 35
    const top = Math.floor(i / 5) * 190 + 24
    // The cat takes the right part of the frame: shift it so that the empty space does not count
    const shift = left - (COLUMNS - 11) * size
    return (
      cat(poseAt(1, 'rest'), { skin }, shift, top, size) +
      cat(poseAt(1, 'rest'), { skin, hasHat: true }, shift, top + 72, size) +
      label(left + 33, top + 154, skin)
    )
  }).join('')
  writeFileSync(new URL('../assets/skins.svg', import.meta.url), svg(step * 5, 396, 'Ten characters', body))
}

// Activities: eight frames each, switched by CSS
{
  const size = 8
  const count = 8
  const seconds = count * 0.16
  const modes = [
    ['think', 'thinks', 'bajt'],
    ['code', 'codes', 'fox'],
    ['read', 'reads', 'penguin'],
    ['ask', 'needs you', 'owl'],
    ['wait', 'sleeps', 'bajt'],
  ]
  const style = `<style>.f{visibility:hidden;animation:f ${seconds}s steps(1) infinite}@keyframes f{0%{visibility:visible}${100 / count}%{visibility:hidden}}${Array.from({ length: count }, (_, n) => `.f${n}{animation-delay:${(n * 0.16).toFixed(2)}s}`).join('')}@media (prefers-reduced-motion:reduce){.f{animation:none}.f0{visibility:visible}}</style>`
  const step = COLUMNS * size + 40
  const body = modes
    .map(([mode, title, skin], i) => {
      const left = i * step + 20
      const frames = Array.from(
        { length: count },
        (_, n) =>
          `<g class="f f${n}">${cat(poseAt(mode === 'read' ? n * 3 : mode === 'wait' ? n * 6 : n, mode), { skin, hasHat: true }, left, 24, size, mode === 'wait' ? dreamAt(n * 2, 'tests z ') : '')}</g>`,
      ).join('')
      return frames + label(left + (COLUMNS * size) / 2, 24 + ROWS * 2 * size + 28, title)
    })
    .join('')
  writeFileSync(new URL('../assets/activities.svg', import.meta.url), svg(step * modes.length, 150, 'What they do', style + body))
}
