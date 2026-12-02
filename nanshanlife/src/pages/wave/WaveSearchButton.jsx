import { useLayoutEffect, useRef } from 'react'
import { Button } from '@coseeing/ui'

// The shared Button does not forward aria-label yet. Keep its styles and
// behavior while supplying the accessible name for this teaching example.
export function WaveSearchButton({ children, ...props }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    ref.current.querySelector('button').setAttribute('aria-label', '搜尋活動')
  }, [])
  return <span ref={ref} className="contents"><Button {...props}>{children}</Button></span>
}
