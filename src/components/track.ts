type Properties = Record<string, string> & { location: string }

declare global {
  interface Window {
    umami?: { track: (name: string, data: Properties) => Promise<void> | void }
  }
}

// Use only for gestures that are not already handled by a data-umami-event click.
export function track(name: string, data: Properties) {
  if (typeof window === 'undefined') return
  try {
    window.umami?.track(name, data)?.catch(() => {})
  } catch {
    // Analytics may be blocked or unavailable. Never interrupt the interaction.
  }
}

// Never include addresses, coordinates or query strings in these timings.
export function trackTime(
  location: 'contact_map' | 'navigation',
  phase: string,
  since: number,
) {
  const ms = Math.round(performance.now() - since)
  performance.mark(`orhan:${phase}`)
  track('performance_timing', { location, phase, ms: String(ms) })
}
