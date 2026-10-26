'use client'
import Image from 'next/image'
import React, { useRef } from 'react'
import styles from './landing.module.css'

import reactLogo from "../../../public/assets/images/logos/react-2.svg"
import htmlLogo from "../../../public/assets/images/logos/html-5-logo.svg"
import cssLogo from "../../../public/assets/images/logos/Official_CSS_new_Logo.png"
import jsLogo from "../../../public/assets/images/logos/logo-javascript.svg"
import tailwindLogo from "../../../public/assets/images/logos/tailwind-css.svg"
import bootstrapLogo from "../../../public/assets/images/logos/bootstrap-4.svg"
import sassLogo from "../../../public/assets/images/logos/sass-1.svg"
import githubLogo from "../../../public/assets/images/logos/icons8-github-100.png"
import nextLogo from "../../../public/assets/images/logos/icons8-next.js-100.png"
import wordpressLogo from "../../../public/assets/images/logos/wordpress-icon.svg"
import myProfile from "../../../public/assets/images/my-profile.png"

import SocialUl from '../socialUl/socialUl'
import DownloadButton from '../downloadBtn/downloadBtn'

type CSSVars = React.CSSProperties & { [key: `--${string}`]: string | number }

const RESUME_URL = "https://drive.google.com/file/d/1OOvgDG81ZoGjyR5AsUEG-IuxIjZ1jQ9E/view?usp=sharing"

const stack = [
  { name: "Next.js", src: nextLogo },
  { name: "React", src: reactLogo },
  { name: "JavaScript", src: jsLogo },
  { name: "HTML5", src: htmlLogo },
  { name: "CSS3", src: cssLogo },
  { name: "Tailwind", src: tailwindLogo },
  { name: "Bootstrap", src: bootstrapLogo },
  { name: "Sass", src: sassLogo },
  { name: "GitHub", src: githubLogo },
  { name: "WordPress", src: wordpressLogo },
]

// each line: [indent level, content]
const S = ({ c, children }: { c: string; children: React.ReactNode }) => <span className={styles[c]}>{children}</span>
const codeLines = [
  [0, <><S c="kw">const</S> <S c="fn">developer</S> = {"{"}</>],
  [1, <>name: <S c="str">&quot;Moatasim Ashraf&quot;</S>,</>],
  [1, <>role: <S c="str">&quot;Front-End Developer&quot;</S>,</>],
  [1, <>focus: [<S c="str">&quot;Next.js&quot;</S>, <S c="str">&quot;React&quot;</S>],</>],
  [1, <>styling: [</>],
  [2, <><S c="str">&quot;Tailwind CSS&quot;</S>,</>],
  [2, <><S c="str">&quot;Sass&quot;</S>,</>],
  [2, <><S c="str">&quot;Bootstrap&quot;</S>,</>],
  [1, <>],</>],
  [1, <>freelance: <S c="bool">true</S>,</>],
  [0, <>{"}"}<span className={styles.caret} /></>],
]

const Landing = () => {
  const rootRef = useRef<HTMLElement | null>(null)

  // moves the soft light that follows the cursor across each glass card
  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    rootRef.current?.querySelectorAll<HTMLElement>('[data-glow]').forEach((el) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--x', `${e.clientX - r.left}px`)
      el.style.setProperty('--y', `${e.clientY - r.top}px`)
    })
  }

  return (
    <section className={styles.landing} id="home" ref={rootRef} onMouseMove={handleMove}>
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbA}`} />
        <span className={`${styles.orb} ${styles.orbB}`} />
        <span className={`${styles.orb} ${styles.orbC}`} />
        <span className={styles.gridLines} />
      </div>

      <div className={styles.inner}>
        <article className={`${styles.glass} ${styles.hero} ${styles.reveal}`} style={{ '--d': '0.05s' } as CSSVars} data-glow>
          <div className={styles.identity}>
            <div className={styles.avatar}>
              <Image src={myProfile} alt="Moatasim Ashraf profile picture" width={96} height={96} priority />
            </div>
            <p className={styles.status}>Available for freelance projects</p>
          </div>

          <h1 className={`${styles.name} ${styles.reveal}`} style={{ '--d': '0.2s' } as CSSVars}>Moatasim Ashraf</h1>
          <h2 className={`${styles.role} ${styles.reveal}`} style={{ '--d': '0.3s' } as CSSVars}>
            Next.js / React.js Front-End Developer
          </h2>
          <p className={`${styles.lead} ${styles.reveal}`} style={{ '--d': '0.4s' } as CSSVars}>
            No introductions. I build fast, responsive interfaces with Next.js and React,
            and the projects speak for themselves.
          </p>

          <div className={`${styles.actions} ${styles.reveal}`} style={{ '--d': '0.5s' } as CSSVars}>
            <a href="#skills" className={styles.primary}>View my work</a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={styles.secondary}>
              Open resume
            </a>
            <div className={styles.download}><DownloadButton /></div>
          </div>

          <div className={`${styles.social} ${styles.reveal}`} style={{ '--d': '0.6s' } as CSSVars}>
            <SocialUl />
          </div>
        </article>

        <aside className={`${styles.glass} ${styles.editor} ${styles.reveal}`} style={{ '--d': '0.25s' } as CSSVars} aria-hidden="true" data-glow>
          <div className={styles.tabs}>
            <span className={styles.tab}>developer.ts</span>
          </div>
          <pre className={styles.code}>
            <code>
              {codeLines.map(([indent, content], i) => (
                <span key={i} className={`${styles.line} ${styles[`i${indent}`]}`} style={{ '--i': i } as CSSVars}>
                  {content}
                </span>
              ))}
            </code>
          </pre>
        </aside>

        <div className={`${styles.glass} ${styles.marquee} ${styles.reveal}`} style={{ '--d': '0.7s' } as CSSVars} role="group" aria-label="Technologies I work with">
          <ul className={styles.track}>
            {[...stack, ...stack].map((tech, i) => (
              <li key={`${tech.name}-${i}`} className={styles.tech} aria-hidden={i >= stack.length ? "true" : undefined}>
                <Image src={tech.src} alt="" width={26} height={26} />
                <span>{tech.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Landing