import { useEffect, useState } from 'react'

/** Narrow screens in portrait — show rotate hint and optional lock */
export function usePresentationMedia() {
  const [isPortraitNarrow, setIsPortraitNarrow] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px) and (orientation: portrait)')
    const update = () => setIsPortraitNarrow(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  return { isPortraitNarrow }
}

export async function tryLockLandscape(): Promise<boolean> {
  const o = screen.orientation
  if (!o || typeof o.lock !== 'function') return false
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen()
    }
    await o.lock('landscape')
    return true
  } catch {
    return false
  }
}
