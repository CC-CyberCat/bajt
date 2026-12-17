import { expect, mock, test } from 'claude-code/testing'

import { DREAM_COLUMNS, dreamAt, dreamOf, withDream } from '../hooks/dream'
import { activityOf, isHatTime } from '../hooks/register'
import { SKINS, SKIN_NAMES, skinAfter, skinOf } from '../hooks/skins'
import { COLUMNS, ROWS, poseAt, runsOf } from '../hooks/sprite'

const site = (isWorking: boolean, maxColumns = 40) =>
  ({
    plugin: 'bajt',
    surface: 'terminal',
    component: 'BesidePrompt',
    requestId: 'beside',
    props: { maxColumns, floatRows: 10, floatColumns: 40, isWorking, view: {} },
  }) as const

test('занятие следует за инструментом, состоянием и концом ответа', async ($, on) => {
  const clock = mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'bajt' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.state', (_, e) => ({ status: e.status }))
  on('ui.invalidate', () => ({ value: undefined }))
  on('tool.call', () => ({ result: {} }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const shows = async (mode: string, isWorking: boolean) => {
    const ui = await $.ui.mount(site(isWorking))
    expect(await ui.find({ key: mode })).toBeDefined()
    await ui.unmount()
  }

  await shows('rest', false)
  await shows('think', true)
  await $.tool.call({ tool: 'Bash', command: 'ls' })
  await shows('code', true)
  await $.tool.call({ tool: 'Read', file_path: '/a' })
  await shows('read', true)
  await clock.advance(160 * 13)
  await shows('think', true)
  await $.session.state({ status: 'waiting', waitingFor: 'permission prompt' })
  await shows('ask', true)
  await $.session.state({ status: 'busy' })
  await shows('think', true)
  await shows('done', false)
  await clock.advance(160 * 33)
  await shows('rest', false)
})

test('ошибка инструмента проходит дальше без изменений', async ($, on) => {
  on('tool.call', () => ({ deny: 'нельзя' }))
  const answer = await $.tool.call({ tool: 'Bash', command: 'ls' })
  expect(JSON.stringify(answer).includes('нельзя')).toBe(true)
})

test('спит, пока в фоне идёт работа, и встаёт, когда она закончилась', async ($, on) => {
  const clock = mock.clock(on)
  mock.store(on)
  on('command.register', () => ({ value: { command: 'bajt' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.invalidate', () => ({ value: undefined }))
  on('classic.Stop', () => ({}))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const shows = async (mode: string, isWorking: boolean) => {
    const ui = await $.ui.mount(site(isWorking))
    expect(await ui.find({ key: mode })).toBeDefined()
    await ui.unmount()
  }
  const answer = async (background_tasks: { id: string; type: string; status: string; description: string }[]) => {
    await shows('think', true)
    await $.classic.Stop({ stop_hook_active: false, background_tasks })
    await shows('done', false)
    await clock.advance(160 * 33)
  }

  await answer([{ id: 'w1', type: 'workflow', status: 'running', description: 'slice' }])
  await shows('wait', false)
  const ui = await $.ui.mount(site(false))
  const seen = async () => (await ui.find({ type: 'Text', text: /[a-zZ]/ }))?.text
  const before = await seen()
  expect(before?.length).toBe(DREAM_COLUMNS)
  await ui.unmount()
  await answer([])
  await shows('rest', false)
})

test('справа от зверя пустая клетка, если для неё есть место', async $ => {
  for (const [maxColumns, gap] of [[COLUMNS + 1, 1], [COLUMNS, 0]] as const) {
    const ui = await $.ui.mount(site(false, maxColumns))
    const box = await ui.find({ key: 'rest' })
    expect(box?.props.paddingRight).toBe(gap)
    await ui.unmount()
  }
})

test('шапка каждый год с 15 декабря по 1 января', () => {
  const at = (year: number, month: number, day: number, hour = 0, minute = 0) =>
    isHatTime(new Date(year, month - 1, day, hour, minute).getTime())
  expect(at(2026, 12, 14, 23, 59)).toBe(false)
  expect(at(2026, 12, 15)).toBe(true)
  expect(at(2026, 12, 31, 12)).toBe(true)
  expect(at(2027, 1, 1, 23, 59)).toBe(true)
  expect(at(2027, 1, 2)).toBe(false)
  expect(at(2027, 7, 20)).toBe(false)
  expect(at(2027, 12, 14, 23, 59)).toBe(false)
  expect(at(2027, 12, 15)).toBe(true)
  expect(at(2028, 1, 1, 12)).toBe(true)
  expect(at(2028, 1, 2)).toBe(false)
})

test('команда меняет скин, список и ошибка понятны, выбор сохраняется', async ($, on) => {
  mock.clock(on)
  const saved: Record<string, unknown> = { skin: 'neon' }
  on('store.get', (_, e) => ({ value: saved[e.key] }))
  on('store.set', (_, e) => {
    saved[e.key] = e.value
    return { value: undefined }
  })
  let isPlaced = true
  on('ui.open', () =>
    isPlaced ? { value: { isPlaced: true } } : { value: { isPlaced: false, reason: 'narrow' } },
  )
  on('command.register', () => ({ value: { command: 'bajt' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.invalidate', () => ({ value: undefined }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  const run = async (args: string) =>
    (await $.command.run({
      command: 'bajt',
      args,
      origin: { kind: 'composer' },
      presentation: { isFullscreen: true, columns: 120 },
    })).text ?? ''
  expect((await run('list')).includes('● neon')).toBe(true)
  expect((await run('next')).includes('fox')).toBe(true)
  expect((await run('Пряник')).includes('gingerbread')).toBe(true)
  expect((await run('list')).includes('● gingerbread')).toBe(true)
  expect((await run('dog')).includes('no such character')).toBe(true)
  expect(saved.skin).toBe('gingerbread')

  // Меню: без места отвечает списком, с местом — панель с кнопками
  isPlaced = false
  expect((await run('')).includes('● gingerbread')).toBe(true)
  isPlaced = true
  expect(await run('')).toBe('')
  for (const bodyColumns of [50, 30]) {
    const ui = await $.ui.mount({
      plugin: 'bajt',
      surface: 'terminal',
      component: 'Pane',
      requestId: 'bajt-menu',
      props: {
        title: 'Байт и друзья',
        isFocused: true,
        bodyColumns,
        placement: 'dock',
        scroll: { offset: 0, bodyRows: 20 },
        view: {},
      },
    })
    for (const name of SKIN_NAMES) expect(await ui.find({ key: name })).toBeDefined()
    expect((await ui.find({ type: 'Text', text: /▀/ })) !== undefined).toBe(bodyColumns === 50)
    await ui.press({ key: 'penguin' })
    expect(saved.skin).toBe('penguin')
    await ui.press({ key: 'hat' })
    await ui.unmount()
  }
  expect(saved.hat).toBe('off')
})

test('скинов десять, у каждого есть все цвета рисунка', () => {
  expect(SKIN_NAMES.length).toBe(10)
  for (const name of SKIN_NAMES) {
    const { animal, palette } = SKINS[name]
    const { front, turned, frontHat, turnedHat } = animal
    for (const line of [...front, ...turned, ...frontHat, ...turnedHat]) {
      expect(line.length).toBe(11)
    }
    for (const line of animal.lying) expect(line.length).toBe(COLUMNS)
    const used =
      [front, turned, frontHat, turnedHat, animal.lying].flat().join('') + 'MVAYRHUXWT'
    for (const key of used.replaceAll('.', '')) {
      expect(/^#[0-9a-f]{6}$/.test(palette[key] ?? '')).toBe(true)
    }
    expect(skinOf(SKINS[name].title)).toBe(name)
  }
  expect(skinOf('нет такого')).toBe(null)
  expect(skinOf(42)).toBe(null)
  expect(skinAfter('owl')).toBe('bajt')
})

test('инструменты разобраны по занятиям', () => {
  expect(activityOf('Write')).toBe('code')
  expect(activityOf('Grep')).toBe('read')
  expect(activityOf('mcp__exa__web_search_exa')).toBe('read')
  expect(activityOf('Agent')).toBe('code')
  expect(activityOf('AskUserQuestion')).toBe(null)
})

test('раздумье заметно: рисунок рядом со зверем меняется хотя бы раз в полсекунды', () => {
  // Зверь занимает правые 11 клеток, облачко — слева от него
  const beside = (tick: number, mode: 'think' | 'rest') =>
    JSON.stringify(
      runsOf(poseAt(tick, mode)).map(row =>
        row
          .flatMap(run => [...run.text].map(text => ({ ...run, text })))
          .slice(0, COLUMNS - 11),
      ),
    )
  expect(beside(1, 'think') === beside(1, 'rest')).toBe(false)
  for (let tick = 0; tick < 48; tick += 1) {
    const seen = new Set([0, 1, 2, 3].map(step => beside(tick + step, 'think')))
    expect(seen.size > 1).toBe(true)
  }
})

test('спит с закрытыми глазами весь круг', () => {
  for (let tick = 0; tick < 96; tick += 1) expect(poseAt(tick, 'wait').eyes).toBe('closed')
})

test('снятся названия задач: только простые знаки, по кругу, одной ширины', () => {
  const dream = dreamOf([
    { type: 'shell', description: 'Прогон\nтестов 🐱 猫' },
    { type: 'subagent' },
    { type: 'shell', description: 'x'.repeat(200) },
  ])
  expect(dream.startsWith('z z Z  Прогон тестов  z z Z  subagent  ')).toBe(true)
  expect(dream.length < 120).toBe(true)
  for (let tick = 0; tick < dream.length * 2 + 20; tick += 1) {
    expect(dreamAt(tick, dream).length).toBe(DREAM_COLUMNS)
  }
  expect(dreamAt(0, dream)).toBe('z z Z  Пр')
  expect(dreamAt(dream.length * 2, dream)).toBe('z z Z  Пр')
  expect(dreamAt(5, 'abc').length).toBe(DREAM_COLUMNS)
  expect(dreamAt(5, dreamOf([]))).toBe('')
})

test('сон не задевает зверя и не меняет размер кадра', () => {
  for (const skin of SKIN_NAMES) {
    for (const hasHat of [false, true]) {
      for (let tick = 0; tick < 48; tick += 1) {
        const rows = runsOf(poseAt(tick, 'wait'), { skin, hasHat })
        for (const row of rows.slice(0, 2)) {
          expect(row.map(run => run.text).join('').slice(0, DREAM_COLUMNS).trim()).toBe('')
        }
        for (const row of withDream(rows, 'z z Z  ab')) {
          expect(row.map(run => run.text).join('').length).toBe(COLUMNS)
        }
      }
    }
  }
})

test('каждый кадр ровно нужного размера', () => {
  for (const mode of ['rest', 'think', 'code', 'read', 'done', 'ask', 'wait'] as const) {
    for (let tick = 0; tick < 48; tick += 1) {
      for (const hasHat of [false, true]) {
        const rows = runsOf(poseAt(tick, mode), { hasHat })
        expect(rows.length).toBe(ROWS)
        for (const row of rows) {
          expect(row.map(run => run.text).join('').length).toBe(COLUMNS)
        }
      }
    }
  }
})
