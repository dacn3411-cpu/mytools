import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import type { Mode } from '../types'
import { makeColors } from './make-colors.js'

const mode = atom({ plugin: 'tide-fill', key: 'mode' } as const, 'context')
const context = atom({ plugin: 'tide-fill', key: 'context' } as const, null)
const five = atom({ plugin: 'tide-fill', key: 'five' } as const, null)
const week = atom({ plugin: 'tide-fill', key: 'week' } as const, null)

const LABEL: Record<Mode, string> = {
  context: '컨텍스트',
  five: '5시간 한도',
  week: '주간 한도',
}

// Clear sea: pale aqua by day, deep teal by night. Words stay dark on light and light on dark.
const { theme, problems } = makeColors({
  label: 'Tide fill',
  roles: { accent: '#0a7ea4', danger: '#c0392b', success: '#2f8f5b', warning: '#b36b00', pro: '#5b5bb5' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e3f4f7',
        'surface-1': '#ecf8fa',
        'surface-2': '#f4fbfc',
        'text-primary': '#082530',
        'text-secondary': '#274b58',
        'text-muted': '#41646d',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#071f29',
        'surface-1': '#0b2b37',
        'surface-2': '#0e3341',
        'surface-3': '#103644',
        'text-primary': '#e4f6fa',
        'text-secondary': '#b5d8e0',
        'text-muted': '#8db3bc',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'tide', glass: { blur: 14, opacity: 0.6 } },
}

const WAVE = 'q150 -26 300 0 t300 0 t300 0 t300 0 t300 0 t300 0 t300 0 t300 0'

function scene(percent: number): string {
  const pct = Math.max(0, Math.min(100, Math.round(percent)))
  const surface = Math.round(760 - 700 * (pct / 100))
  const depth = 800 - surface
  const rise = Math.max(40, Math.min(260, depth - 40))
  const spots: [number, number][] = [
    [160, 0],
    [430, 1],
    [700, 2],
    [980, 3],
    [1100, 1],
  ]
  const bubbles = spots
    .map(([x, d]) => `<circle class="bub d${d}" cx="${x}" cy="${depth - 20}" r="${6 + (x % 5)}"/>`)
    .join('')

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">',
    '<defs>',
    '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sky1"/><stop offset="1" class="sky2"/></linearGradient>',
    '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="sea1"/><stop offset="1" class="sea2"/></linearGradient>',
    '</defs>',
    '<style>',
    '.sky1{stop-color:#cdeff5}.sky2{stop-color:#f2fbfd}',
    '.sea1{stop-color:#63cde0}.sea2{stop-color:#0e83ab}',
    '.w1{fill:#8adbe9;opacity:.8}',
    '.orb{fill:#fff6cf;opacity:.9}.halo{fill:#fff6cf;opacity:.28}',
    '.ray{fill:#ffffff;opacity:.16}',
    '.bub{fill:none;stroke:#e9fbff;stroke-width:2;opacity:.6}',
    '@media (prefers-color-scheme: dark){',
    '.sky1{stop-color:#04161e}.sky2{stop-color:#0a3345}',
    '.sea1{stop-color:#1c86a6}.sea2{stop-color:#04304a}',
    '.w1{fill:#2e9db9;opacity:.75}',
    '.orb{fill:#d9edff;opacity:.6}.halo{fill:#d9edff;opacity:.14}',
    '.ray{opacity:.07}',
    '.bub{stroke:#a5e3f2;opacity:.45}',
    '}',
    '@keyframes driftA{from{transform:translateX(0)}to{transform:translateX(-600px)}}',
    '@keyframes driftB{from{transform:translateX(-600px)}to{transform:translateX(0)}}',
    `@keyframes rise{0%{transform:translateY(0);opacity:0}20%{opacity:.6}100%{transform:translateY(-${rise}px);opacity:0}}`,
    '@keyframes glow{from{opacity:.05}to{opacity:.2}}',
    '.wa{animation:driftA 18s linear infinite}',
    '.wb{animation:driftB 12s linear infinite}',
    '.bub{animation:rise 10s ease-in infinite}',
    '.d1{animation-delay:-3s}.d2{animation-delay:-6s}.d3{animation-delay:-8s}',
    '.ray{animation:glow 9s ease-in-out infinite alternate}',
    '</style>',
    '<rect width="1200" height="800" fill="url(#sky)"/>',
    '<circle class="halo" cx="960" cy="150" r="120"/>',
    '<circle class="orb" cx="960" cy="150" r="64"/>',
    `<g transform="translate(0 ${surface})">`,
    `<path class="w1 wa" d="M0 -10 ${WAVE} V${depth + 200} H0 Z"/>`,
    `<path class="wb" fill="url(#sea)" d="M0 6 ${WAVE} V${depth + 200} H0 Z"/>`,
    `<polygon class="ray" points="260,10 360,10 560,${depth} 380,${depth}"/>`,
    `<polygon class="ray" points="700,10 760,10 900,${depth} 760,${depth}"/>`,
    bubbles,
    '</g>',
    '</svg>',
  ].join('')
}

function levelOf(m: Mode, c: number | null, f: number | null, w: number | null): number {
  const value = m === 'five' ? f : m === 'week' ? w : c

  return value ?? c ?? 0
}

function parseMode(text: string): Mode | undefined {
  const word = text.trim().toLowerCase()

  if (['context', 'ctx', '컨텍스트'].includes(word)) {
    return 'context'
  }

  if (['5h', '5', 'five', '5시간'].includes(word)) {
    return 'five'
  }

  if (['week', 'weekly', '7d', '주간'].includes(word)) {
    return 'week'
  }

  return undefined
}

async function level($: EngineInterface): Promise<[Mode, number]> {
  const m = await read($, mode)

  return [m, levelOf(m, await read($, context), await read($, five), await read($, week))]
}

async function refresh($: EngineInterface) {
  const [m, value] = await level($)
  $.ui.status(`🌊 ${LABEL[m]} ${Math.round(value)}%`)
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.status(set.reason)
      }
    } catch (error) {
      $.ui.log(String(error))
    }

    await $.command.register({
      name: 'tide',
      description: '물이 차는 기준 선택: context(컨텍스트), 5h(5시간 한도), week(주간 한도)',
    })

    return next(e)
  })

  on('session.measure', async ($, e, next) => {
    const limit = (kind: string) => e.rateLimits.find(r => r.kind === kind)?.percentUsed ?? null

    await update($, context, () => e.context.percent ?? null)
    await update($, five, () => limit('five_hour'))
    await update($, week, () => limit('seven_day'))
    await refresh($)

    return next(e)
  })

  on('command.run', { command: 'tide' }, async ($, e) => {
    const chosen = parseMode(e.args)

    if (chosen === undefined) {
      const [m, value] = await level($)

      return {
        text: `지금 기준: ${LABEL[m]} ${Math.round(value)}%. 바꾸려면 /tide context, /tide 5h, /tide week`,
      }
    }

    await update($, mode, () => chosen)
    await refresh($)

    return { text: `물이 차는 기준을 ${LABEL[chosen]}(으)로 바꿨어요.` }
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)
    const [m, value] = await level($)

    return <Svg source={scene(value)} alt={`맑은 바다의 수위: ${LABEL[m]} ${Math.round(value)}%`} />
  })
}
