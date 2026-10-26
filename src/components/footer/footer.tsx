import React from 'react'
import Image from 'next/image'
import styles from './footer.module.css'
import logo from "../../../public/assets/images/Logo-noBg.webp"
import SocialUl from '../socialUl/socialUl'

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "My work", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
]

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={`${styles.glass} ${styles.panel}`}>
          <div className={styles.brand}>
            <Image
              src={logo}
              alt="Moatasim logo"
              width={140}
              loading="lazy"
              className={styles.logo}
            />
            <p>Next.js / React.js front-end developer building fast, responsive interfaces.</p>
          </div>

          <div className={styles.connect}>
            <h2 className={styles.heading}>Get in touch</h2>
            <SocialUl />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Moatasim Ashraf. All rights reserved.</p>
          <a href="#home" className={styles.top}>Back to top</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer