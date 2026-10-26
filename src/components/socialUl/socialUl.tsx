import React from 'react'
import styles from './social-ul.module.css'

const links = [
  { label: "Email", href: "mailto:mo32000a@gmail.com", external: false },
  { label: "Phone", href: "tel:+201014589984", external: false },
  { label: "WhatsApp", href: "https://wa.me/201024994652", external: true },
  { label: "GitHub", href: "https://github.com/MtsmAshraf", external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/moatasim-ashraf-87b203443/", external: true },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~01c6a198d369e76392?mp_source=share", external: true },
  { label: "Mostaql", href: "https://mostaql.com/u/Moatasim_Ashraf", external: true },
  { label: "Facebook", href: "https://www.facebook.com/moatasim.ashraf", external: true },
]

const SocialUl = () => {
  return (
    <ul className={styles.list} aria-label="Contact and social links">
      {links.map(({ label, href, external }) => (
        <li key={label}>
          <a
            href={href}
            className={styles.link}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default SocialUl