// Next emits this for links, router calls and browser history navigation.
export function onRouterTransitionStart(
  href: string,
  type: 'push' | 'replace' | 'traverse',
) {
  const next = new URL(href, window.location.href)
  if (next.origin !== location.origin) return
  document.getElementById('route-curtain')?.dispatchEvent(
    new CustomEvent('route-start', {
      detail: { path: next.pathname, traverse: type === 'traverse' },
    }),
  )
}
