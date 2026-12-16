'use client'

import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

const MIN_VISIBLE = 800
const FINISH_VISIBLE = 320
const MAX_WAIT = 15000

// Observe committed App Router URLs, including search-only navigations.
// Suspense keeps useSearchParams from forcing the root layout into CSR.
function RouteObserver({ onCommit }: { onCommit: () => void }) {
  const pathname = usePathname()
  const search = useSearchParams()
  const url = pathname + '?' + search.toString()
  const previous = useRef<string | null>(null)
  useEffect(() => {
    if (previous.current !== null && previous.current !== url) onCommit()
    previous.current = url
  }, [url, onCommit])
  return null
}

type Phase = 'running' | 'complete' | 'idle'

export function TopLoadingBar() {
  // Visible on the initial server render, even before hydration.
  const [phase, setPhase] = useState<Phase>('running')
  const [run, setRun] = useState(0)
  const active = useRef(true)
  const started = useRef(0)
  const initial = useRef(true)
  const lastRoute = useRef('')
  const finishTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const clearTimers = useCallback(() => {
    clearTimeout(finishTimer.current)
    clearTimeout(hideTimer.current)
    clearTimeout(fallbackTimer.current)
  }, [])

  const start = useCallback(() => {
    clearTimers()
    active.current = true
    started.current = Date.now()
    setRun(n => n + 1)
    setPhase('running')
    // If a navigation is cancelled, remove the indicator instead of
    // falsely showing that the destination loaded.
    fallbackTimer.current = setTimeout(() => {
      active.current = false
      setPhase('idle')
    }, MAX_WAIT)
  }, [clearTimers])

  const finish = useCallback(() => {
    if (!active.current) return
    clearTimers()
    finishTimer.current = setTimeout(() => {
      active.current = false
      setPhase('complete')
      hideTimer.current = setTimeout(() => setPhase('idle'), FINISH_VISIBLE)
    }, Math.max(0, MIN_VISIBLE - (Date.now() - started.current)))
  }, [clearTimers])

  const commit = useCallback(() => {
    initial.current = false
    lastRoute.current = location.pathname + location.search
    // A router-driven navigation can commit without an anchor click.
    if (!active.current) start()
    finish()
  }, [start, finish])

  useEffect(() => {
    initial.current = true
    lastRoute.current = location.pathname + location.search
    start()
    const loaded = () => {
      if (initial.current) finish()
    }
    const beginNavigation = () => {
      initial.current = false
      start()
    }
    const pop = () => {
      if (location.pathname + location.search !== lastRoute.current) beginNavigation()
    }
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element
        ? event.target.closest('a[href]')
        : null
      if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download') ||
          (anchor.target && anchor.target !== '_self')) return
      const dest = new URL(anchor.href, location.href)
      if (dest.origin !== location.origin ||
          (dest.pathname === location.pathname && dest.search === location.search)) return
      beginNavigation()
    }

    // Capture clicks before Next Link prevents the default browser navigation.
    document.addEventListener('click', click, true)
    window.addEventListener('popstate', pop)
    if (document.readyState === 'complete') loaded()
    else window.addEventListener('load', loaded, { once: true })
    return () => {
      clearTimers()
      document.removeEventListener('click', click, true)
      window.removeEventListener('popstate', pop)
      window.removeEventListener('load', loaded)
    }
  }, [start, finish, clearTimers])

  return (
    <>
      <Suspense fallback={null}>
        <RouteObserver onCommit={commit} />
      </Suspense>
      <div
        aria-hidden="true"
        className="bawerk-top-loading"
        data-loading-phase={phase}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: 3,
          zIndex: 2147483647, pointerEvents: 'none', overflow: 'hidden',
          opacity: phase === 'idle' ? 0 : 1,
          transition: 'opacity 200ms ease',
        }}
      >
        <div key={run} className="bawerk-top-loading-fill">
          <span className="bawerk-top-loading-glint" />
        </div>
      </div>
      <style>{`
        .bawerk-top-loading-fill {
          position: relative;
          height: 100%;
          width: 100%;
          transform-origin: left center;
          transform: scaleX(.12);
          background: linear-gradient(90deg, #087c56, #32d99a, #b8ffdc);
          box-shadow: 0 0 10px #32d99a;
          border-radius: 0 4px 4px 0;
          overflow: hidden;
        }
        [data-loading-phase="running"] .bawerk-top-loading-fill {
          animation: bawerk-load-progress 12s cubic-bezier(.14,.65,.24,1) forwards;
        }
        .bawerk-top-loading-glint {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 36%;
          background: linear-gradient(90deg, transparent, #e4fff2, transparent);
          animation: bawerk-load-glint 650ms linear infinite;
        }
        [data-loading-phase="complete"] .bawerk-top-loading-fill {
          transform: scaleX(1);
        }
        [data-loading-phase="idle"] .bawerk-top-loading-glint { animation: none; }
        @keyframes bawerk-load-progress {
          0% { transform: scaleX(.12); }
          8% { transform: scaleX(.55); }
          30% { transform: scaleX(.78); }
          100% { transform: scaleX(.94); }
        }
        @keyframes bawerk-load-glint {
          from { transform: translateX(-100%); }
          to { transform: translateX(380%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .bawerk-top-loading-fill, .bawerk-top-loading-glint { animation: none !important; }
          [data-loading-phase="running"] .bawerk-top-loading-fill { transform: scaleX(.6); }
        }
      `}</style>
    </>
  )
}
