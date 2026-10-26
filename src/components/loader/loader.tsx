'use client'
import React, { useEffect, useState } from 'react'
import styles from './loader.module.css'

type Phase = 'loading' | 'leaving' | 'done'

const MIN_MS = 800          // shown at least this long, so it never just flashes
const MIN_MS_REDUCED = 300  // shorter for people who prefer reduced motion
const MAX_MS = 5000         // never trap the visitor on a slow connection
const EXIT_MS = 1000        // must be a little longer than the exit transition in the CSS

const Loader = () => {
  const [phase, setPhase] = useState<Phase>('loading')

  // 1. wait for the real page to be ready (not a fake timer)
  useEffect(() => {
    let cancelled = false
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const pageLoaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', () => resolve(), { once: true })
    })
    const fontsReady: Promise<unknown> = document.fonts?.ready ?? Promise.resolve()
    const minTime = new Promise<void>((r) => setTimeout(r, reduced ? MIN_MS_REDUCED : MIN_MS))
    const maxTime = new Promise<void>((r) => setTimeout(r, MAX_MS))

    Promise.race([Promise.all([pageLoaded, fontsReady, minTime]), maxTime]).then(() => {
      if (!cancelled) setPhase('leaving')
    })

    return () => { cancelled = true }
  }, [])

  // 2. play the exit animation, then remove the loader from the DOM completely
  useEffect(() => {
    if (phase !== 'leaving') return
    const t = setTimeout(() => setPhase('done'), EXIT_MS)
    return () => clearTimeout(t)
  }, [phase])

  // 3. keep the page behind from scrolling while the loader is visible
  useEffect(() => {
    if (phase === 'done') return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => { root.style.overflow = previous }
  }, [phase])

  if (phase === 'done') return null

  return (
    <>
      {/* without JavaScript the loader could never close, so hide it */}
      <noscript>
        <style>{`[data-loader]{display:none!important}`}</style>
      </noscript>

      <div
        data-loader
        className={`${styles.loader} ${phase === 'leaving' ? styles.leaving : ''}`}
        role="status"
        aria-live="polite"
        aria-busy={phase === 'loading'}
      >
        <span className={styles.srOnly}>Loading Moatasim Ashraf&rsquo;s portfolio</span>

        <div className={styles.backdrop} aria-hidden="true">
          <span className={`${styles.orb} ${styles.orbA}`} />
          <span className={`${styles.orb} ${styles.orbB}`} />
          <span className={styles.gridLines} />
        </div>

        <div className={styles.center} aria-hidden="true">
          <div className={styles.mark}>
            <span className={`${styles.bracket} ${styles.left}`}>&lt;</span>
            <span className={styles.bars}>
              <i /><i /><i />
            </span>
            <span className={`${styles.bracket} ${styles.right}`}>/&gt;</span>
          </div>

          <p className={styles.name}>Moatasim Ashraf</p>
          <p className={styles.role}>Next.js / React.js Front-End Developer</p>

          <span className={styles.track}><span /></span>
        </div>
      </div>
    </>
  )
}

export default Loader