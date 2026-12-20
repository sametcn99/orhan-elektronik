export function coverSizes(index: number) {
  const tablet = [3, 4, 8, 9].includes(index) ? '45vw' : '30vw'
  const desktop =
    index === 0 || index === 8
      ? '(max-width: 1655px) 24vw, 386px'
      : '(max-width: 1655px) 16vw, 252px'
  return `(max-width: 620px) clamp(148px, 48vw, 248px), (max-width: 1020px) ${tablet}, ${desktop}`
}

// Match the CSS column count, including small collections and the
// maximum archive width.
export function thumbnailSizes(count: number) {
  if (count === 1) return 'min(94vw, 115svh)'
  if (count === 2) return '(max-width: 1745px) 46vw, 810px'
  if (count === 3)
    return '(max-width: 740px) 46vw, (max-width: 1380px) 31vw, 423px'
  return '(max-width: 740px) 46vw, (max-width: 1000px) 31vw, (max-width: 1745px) 23vw, 398px'
}
