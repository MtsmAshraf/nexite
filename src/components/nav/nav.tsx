'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import styles from './nav.module.css'

// keep this in the same order as the sections on the page
const links = [
  { id: "home", label: "Home", short: "Home" },
  { id: "solutions", label: "Solutions", short: "Services" },
  { id: "latest", label: "Latest", short: "Latest" },
  { id: "skills", label: "Work", short: "Work" },
  { id: "testimonials", label: "Testimonials", short: "Reviews" },
  { id: "contact", label: "Contact", short: "Contact" },
]

const Nav = () => {
  const listRef = useRef<HTMLUListElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [active, setActive] = useState("home")
  const [ready, setReady] = useState(false)
  const [waiting, setWaiting] = useState(true)   // stays hidden until the loader has left

  // slide the nav in only after the loader curtain has lifted
  useEffect(() => {
    const root = document.documentElement
    const loaderGone = () => root.dataset.loaded === 'true' || !document.querySelector('[data-loader]')
    if (loaderGone()) {
      setWaiting(false)
      return
    }
    const observer = new MutationObserver(() => {
      if (loaderGone()) {
        setWaiting(false)
        observer.disconnect()
      }
    })
    observer.observe(root, { attributes: true, attributeFilter: ['data-loaded'] })
    const fallback = setTimeout(() => setWaiting(false), 6000) // never stay hidden
    return () => {
      observer.disconnect()
      clearTimeout(fallback)
    }
  }, [])

  // highlight the section that is crossing the middle of the screen
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // slide the highlight pill under the active link
  const moveIndicator = useCallback(() => {
    const index = links.findIndex((l) => l.id === active)
    const el = linkRefs.current[index]
    const list = listRef.current
    if (!el || !list) return
    list.style.setProperty("--ix", `${el.offsetLeft}px`)
    list.style.setProperty("--iw", `${el.offsetWidth}px`)
    setReady(true)
  }, [active])

  useEffect(() => {
    moveIndicator()
    const list = listRef.current
    if (!list) return
    const ro = new ResizeObserver(moveIndicator)
    ro.observe(list)
    return () => ro.disconnect()
  }, [moveIndicator])

  return (
    <nav className={`${styles.nav} ${waiting ? styles.waiting : styles.visible}`} aria-label="Primary">
      <ul ref={listRef} className={`${styles.list} ${ready ? styles.ready : ''}`}>
        <li className={styles.indicator} aria-hidden="true" />
        {links.map((link, i) => (
          <li key={link.id}>
            <a
              ref={(el) => { linkRefs.current[i] = el }}
              href={`#${link.id}`}
              className={`${styles.link} ${active === link.id ? styles.active : ''}`}
              aria-current={active === link.id ? "true" : undefined}
              onClick={() => setActive(link.id)}
            >
              <span className={styles.full}>{link.label}</span>
              <span className={styles.short}>{link.short}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Nav