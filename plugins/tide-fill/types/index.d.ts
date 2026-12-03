export type Mode = 'context' | 'five' | 'week'

declare module 'claude-code' {
  interface PluginState {
    'tide-fill': {
      mode: Mode
      context: number | null
      five: number | null
      week: number | null
    }
  }
}
