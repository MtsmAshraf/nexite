'use client'
import React, { useEffect, useRef, useState } from 'react'
import styles from './skills.module.css'

import allProjects, { Project } from './allProjects'
import MainHeading from '../MainHeading/MainHeading'

const categories = ["Personal", "Company", "Events", "Dashboard", "SaaS", "E-commerce"]

const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  // reveal once, when the section enters the viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScrolled(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // stop the page behind the dialog from scrolling
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const openWork = () => {
    dialogRef.current?.showModal()
    setOpen(true)
  }
  const closeWork = () => dialogRef.current?.close()

  const featured = allProjects.slice(0, 3)

  return (
    <section
      ref={sectionRef}
      className={`${styles.skills} ${scrolled ? styles.in : ''}`}
      id="skills"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbA}`} />
        <span className={`${styles.orb} ${styles.orbB}`} />
      </div>

      <div className={styles.inner}>
        <div className={styles.head}>
          <MainHeading scrolled={scrolled}>My Work</MainHeading>
        </div>

        <div className={`${styles.glass} ${styles.intro} ${styles.reveal}`} style={{ '--d': '0.1s' } as React.CSSProperties}>
          <h2 className={styles.title}>I design &amp; build stuff</h2>
          <p className={styles.text}>
            Websites and web apps in different styles, ideas and categories.
          </p>

          <ul className={styles.tags} aria-label="Types of projects">
            {categories.map((c) => <li key={c}>{c}</li>)}
          </ul>

          <div className={styles.cta}>
            <button
              type="button"
              className={styles.primary}
              onClick={openWork}
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              See all projects
            </button>
            <span className={styles.count}>{allProjects.length} projects</span>
          </div>
        </div>

        <div className={styles.featured}>
          {featured.map((project: Project, i) => (
            <article
              key={project.id}
              className={`${styles.glass} ${styles.tile} ${styles.reveal}`}
              style={{ '--d': `${0.2 + i * 0.12}s` } as React.CSSProperties}
            >
              <img src={project.img.src} alt="" loading="lazy" />
              <div className={styles.tileInfo}>
                <h3>
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    {project.title}
                  </a>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="all-projects-title"
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) closeWork() }}
      >
        <div className={styles.panel}>
          <header className={styles.panelHead}>
            <h2 id="all-projects-title">All projects</h2>
            <button type="button" className={styles.close} onClick={closeWork}>
              Close
            </button>
          </header>

          <div className={styles.list}>
            {allProjects.map((project: Project, i) => (
              <article key={project.id} className={styles.card} style={{ '--i': i } as React.CSSProperties}>
                <div
                  className={styles.cardImg}
                  tabIndex={0}
                  role="region"
                  aria-label={`${project.title} preview, scrollable`}
                >
                  <img src={project.img.src} alt="" loading="lazy" />
                </div>
                <div className={styles.cardBody}>
                  <h3>
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.title}
                    </a>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </dialog>
    </section>
  )
}

export default Skills