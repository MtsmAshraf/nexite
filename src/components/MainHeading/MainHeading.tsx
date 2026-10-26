import React from 'react'
import styles from './main-heading.module.css'

const MainHeading = ({
  children,
  scrolled,
}: {
  children: React.ReactNode
  scrolled: boolean
}) => {
  return (
    <h2 className={`${styles.heading} ${scrolled ? styles.scrolled : ''}`}>
      {children}
    </h2>
  )
}

export default MainHeading