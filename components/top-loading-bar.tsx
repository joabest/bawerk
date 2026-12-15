'use client'
import { useEffect, useState } from 'react'

export function TopLoadingBar() {
  const [progress, setProgress] = useState(12)
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined
    let hide: ReturnType<typeof setTimeout> | undefined
    let fallback: ReturnType<typeof setTimeout> | undefined
    const finish = () => {
      clearInterval(timer); clearTimeout(fallback); clearTimeout(hide)
      setProgress(100)
      hide = setTimeout(() => setVisible(false), 350)
    }
    const start = () => {
      clearInterval(timer); clearTimeout(hide); clearTimeout(fallback)
      setVisible(true); setProgress(12)
      timer = setInterval(() => setProgress(p => Math.min(92, p + (95-p)*0.12)), 180)
      fallback = setTimeout(finish, 15000)
    }
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null
      if (!(a instanceof HTMLAnchorElement) || a.download || (a.target && a.target !== '_self')) return
      const url = new URL(a.href)
      if (url.origin === location.origin && (url.pathname !== location.pathname || url.search !== location.search)) start()
    }
    const originalPush = history.pushState
    const originalReplace = history.replaceState
    const push: History['pushState'] = function (...args) { originalPush.apply(history,args); finish() }
    const replace: History['replaceState'] = function (...args) { originalReplace.apply(history,args); finish() }
    history.pushState = push
    history.replaceState = replace
    start()
    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish)
    document.addEventListener('click', click)
    window.addEventListener('popstate', finish)
    return () => {
      clearInterval(timer); clearTimeout(hide); clearTimeout(fallback)
      window.removeEventListener('load', finish)
      window.removeEventListener('popstate', finish)
      document.removeEventListener('click', click)
      if (history.pushState === push) history.pushState = originalPush
      if (history.replaceState === replace) history.replaceState = originalReplace
    }
  }, [])
  return <div aria-hidden="true" className="bawerk-top-loading" style={{position:'fixed',top:0,left:0,height:3,width:progress+'%',opacity:visible?1:0,zIndex:2147483647,pointerEvents:'none',background:'linear-gradient(90deg,#087c56,#32d99a,#b8ffdc)',boxShadow:'0 0 10px #32d99a88',borderRadius:'0 4px 4px 0',transition:'width 180ms ease-out, opacity 250ms ease'}} />
}
