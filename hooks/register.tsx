import type { Elements, Register } from 'claude-code'

import { ANIMALS } from './animals'
import { dreamAt, dreamOf, withDream } from './dream'
import { DEFAULT_SKIN, SKINS, SKIN_NAMES, skinAfter, skinOf } from './skins'
import type { SkinName } from './skins'
import { COLUMNS, ROWS, poseAt, runsOf } from './sprite'
import type { Mode, Run } from './sprite'

const TICK_MS = 160
// Short calls flicker by: the activity stays for about two more seconds
const HOLD_TICKS = 12
// How long it waves when the answer is ready: about five seconds
const DONE_TICKS = 32
// Once a minute check the date (the window may be open at midnight) and the choice
// (it may have been changed in another window)
const CHECK_MS = 60_000

const COMMAND = 'bajt'
const MENU = 'bajt-menu'
// A menu narrower than this shows only the list, without the picture
const MENU_WITH_PICTURE = 48
const LIST_COLUMNS = 26

// The hat: on holidays, always or never
const HAT_MODES = ['auto', 'on', 'off'] as const
type HatMode = (typeof HAT_MODES)[number]
const HAT_TITLES: Record<HatMode, string> = {
  auto: 'holidays',
  on: 'always',
  off: 'never',
}
const hatModeOf = (value: unknown): HatMode => HAT_MODES.find(mode => mode === value) ?? 'auto'

// Holidays: every year from December 15 to January 1 inclusive, local time
export const isHatTime = (now: number): boolean => {
  const date = new Date(now)
  const month = date.getMonth() + 1
  const day = date.getDate()
  return (month === 12 && day >= 15) || (month === 1 && day === 1)
}

// These tools wait for a person rather than work
const ASK_TOOLS = new Set(['AskUserQuestion', 'ExitPlanMode'])
const READ_TOOLS = new Set(['Read', 'Grep', 'Glob', 'WebSearch', 'WebFetch', 'ToolSearch'])

export const activityOf = (tool: string): 'code' | 'read' | null => {
  if (ASK_TOOLS.has(tool)) return null
  if (READ_TOOLS.has(tool) || /^mcp__.*(search|fetch|read|get|list)/.test(tool)) return 'read'
  // Everything else (commands, edits, agents, skills) is work too
  return 'code'
}

const isCat = (name: SkinName): boolean => SKINS[name].animal === ANIMALS.cat
const GROUPS = [
  { title: 'Cats', names: SKIN_NAMES.filter(isCat) },
  { title: 'Others', names: SKIN_NAMES.filter(name => !isCat(name)) },
]
// Bajt, but Spark (fox): the command name is shown when it differs from the title
const labelOf = (name: SkinName): string => {
  const { title } = SKINS[name]
  return title.toLowerCase() === name ? title : `${title} (${name})`
}
const textOf = (lines: readonly string[]): string => lines.join(String.fromCharCode(10))
const listOf = (current: SkinName): string[] => [
  ...SKIN_NAMES.map(name => `${name === current ? '●' : '○'} ${labelOf(name)}`),
  'Choose: /bajt <name>, /bajt next',
]

const picture = ({ Box, Text }: Pick<Elements['terminal'], 'Box' | 'Text'>, rows: Run[][]) => (
  <Box flexDirection="column" width={COLUMNS} height={ROWS}>
    {rows.map(row => (
      <Box>
        {row.map(run => (
          <Text color={run.color} backgroundColor={run.backgroundColor}>
            {run.text}
          </Text>
        ))}
      </Box>
    ))}
  </Box>
)

export const register: Register = on => {
  let isOnScreen = false
  let isWorking = false
  let isAsking = false
  // Background commands, agents and workflows Claude waits for between replies
  let hasBackground = false
  // What it dreams of: the names of those tasks
  let dream = ''
  let isHoliday = false
  let hatMode: HatMode = 'auto'
  let skin: SkinName = DEFAULT_SKIN
  let tick = 0
  let doneUntil = 0
  let holdUntil = 0
  let held: 'code' | 'read' = 'read'
  const running: ('code' | 'read')[] = []

  const look = () => ({ skin, hasHat: hatMode === 'auto' ? isHoliday : hatMode === 'on' })
  const modeNow = (): Mode => {
    if (isAsking) return 'ask'
    if (isWorking) return running.at(-1) ?? (tick < holdUntil ? held : 'think')
    if (tick < doneUntil) return 'done'
    return hasBackground ? 'wait' : 'rest'
  }
  let shown = poseAt(tick, modeNow())
  const seenNow = (): string => (modeNow() === 'wait' ? dreamAt(tick, dream) : '')
  let shownDream = ''

  on('session.start', async ($, e, next) => {
    // Runs without a window (claude -p) have nowhere to draw, so no timer is needed
    if (!e.isInteractive) return next(e)

    const refresh = async (): Promise<void> => {
      const isTime = isHatTime(await $.clock.now())
      const storedSkin = skinOf(await $.store.get('skin')) ?? DEFAULT_SKIN
      const storedHat = hatModeOf(await $.store.get('hat'))
      if (isTime === isHoliday && storedSkin === skin && storedHat === hatMode) return
      isHoliday = isTime
      skin = storedSkin
      hatMode = storedHat
      if (isOnScreen) $.ui.invalidate('ui.render')
    }
    await refresh()
    await $.command.register({
      name: COMMAND,
      description: 'Bajt and friends: choose your animal',
      argumentHint: '[name | next | list]',
      immediate: true,
    })
    $.clock.every(CHECK_MS, refresh)
    $.clock.every(TICK_MS, () => {
      tick += 1
      // The frame is the same: leave the terminal alone
      if (isOnScreen && (poseAt(tick, modeNow()) !== shown || seenNow() !== shownDream)) {
        $.ui.invalidate('ui.render')
      }
    })

    return next(e)
  })

  on('command.run', { command: COMMAND }, async ($, e) => {
    const asked = e.args.trim().toLowerCase()
    if (asked === 'list') return { text: textOf(listOf(skin)) }
    if (asked === '') {
      const opened = await $.ui.open({
        id: MENU,
        title: 'Bajt and friends',
        focus: true,
        closeOnEscape: true,
        rows: 16,
        columns: 50,
      })
      // No room for the menu: answer with the list
      return opened.isPlaced ? {} : { text: textOf(listOf(skin)) }
    }

    const chosen = asked === 'next' ? skinAfter(skin) : skinOf(asked)
    if (chosen === null) {
      return { text: textOf([`No such character: ${asked}`, ...listOf(skin)]) }
    }

    skin = chosen
    await $.store.set('skin', chosen)
    $.ui.invalidate('ui.render')

    return { text: `Now here: ${labelOf(chosen)}` }
  })

  on('ui.render', { component: 'Pane', requestId: MENU }, ($, e) => {
    const { Box, Button, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column">
        <Box gap={2}>
          <Box flexDirection="column" width={LIST_COLUMNS}>
            {GROUPS.map(group => (
              <Box flexDirection="column">
                <Text dimColor>{group.title}</Text>
                {group.names.map(name => (
                  <Button
                    key={name}
                    plain
                    hotkey={String((SKIN_NAMES.indexOf(name) + 1) % 10)}
                    label={`${labelOf(name)}${name === skin ? ' ●' : ''}`}
                    {...(name === skin ? { autoFocus: true as const } : {})}
                    onPress={async () => {
                      skin = name
                      $.ui.invalidate('ui.render')
                      await $.store.set('skin', name)
                    }}
                  />
                ))}
              </Box>
            ))}
          </Box>
          {e.props.bodyColumns >= MENU_WITH_PICTURE && (
            <Box mono flexDirection="column">
              {picture({ Box, Text }, runsOf(poseAt(1, 'done'), look()))}
            </Box>
          )}
        </Box>
        <Button
          key="hat"
          plain
          hotkey="h"
          label={`Hat: ${HAT_TITLES[hatMode]}`}
          onPress={async () => {
            hatMode = HAT_MODES[(HAT_MODES.indexOf(hatMode) + 1) % HAT_MODES.length] ?? 'auto'
            $.ui.invalidate('ui.render')
            await $.store.set('hat', hatMode)
          }}
        />
        <Text dimColor>1–9, 0 or Tab + Enter. Esc to close</Text>
      </Box>
    )
  })

  on('session.state', ($, e, next) => {
    isAsking = e.status === 'waiting'

    return next(e)
  })

  // The list arrives at the end of every reply. When background work ends, Claude
  // wakes up and replies, and the list is refreshed
  on('classic.Stop', ($, e, next) => {
    const tasks = e.background_tasks ?? []
    hasBackground = tasks.length > 0
    dream = dreamOf(tasks)

    return next(e)
  })

  on('session.end', ($, e, next) => {
    hasBackground = false

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    const activity = activityOf(e.tool)
    if (activity === null) return next(e)

    running.push(activity)
    try {
      return await next(e)
    } finally {
      running.splice(running.lastIndexOf(activity), 1)
      held = activity
      holdUntil = tick + HOLD_TICKS
    }
  })

  on('ui.render', { component: 'BesidePrompt' }, ($, e, next) => {
    if (isWorking && !e.props.isWorking) {
      doneUntil = tick + DONE_TICKS
      holdUntil = 0
    }
    isWorking = e.props.isWorking
    isOnScreen = e.surface === 'terminal' && e.props.maxColumns >= COLUMNS
    if (!isOnScreen) return next(e)

    const { Box, Text } = $.ui.resolve(e)
    const mode = modeNow()
    shown = poseAt(tick, mode)
    shownDream = seenNow()

    // An empty cell on the right keeps the animal off the very edge of the screen;
    // a narrow window gets no gap, otherwise the animal would not fit
    const gap = e.props.maxColumns > COLUMNS ? 1 : 0

    return (
      <Box key={mode} paddingRight={gap}>
        {picture({ Box, Text }, withDream(runsOf(shown, look()), shownDream))}
      </Box>
    )
  })
}
