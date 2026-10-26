'use client'
import React, { FormEvent, useEffect, useRef, useState } from 'react'
import styles from './contact.module.css'
import SocialUl from '../socialUl/socialUl'

type Status = 'idle' | 'sending'
type ToastType = 'success' | 'error'

const messages: Record<ToastType, string> = {
  success: 'Message sent. I will email you back as soon as possible.',
  error: 'Something went wrong. Please try again.',
}

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [toastType, setToastType] = useState<ToastType>('success')
  const [toastVisible, setToastVisible] = useState(false)

  // reveal once, when the section enters the viewport
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // clear any pending toast timer on unmount
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  const showToast = (type: ToastType) => {
    if (timerRef.current) clearTimeout(timerRef.current)
    setToastType(type)
    setToastVisible(true)
    timerRef.current = setTimeout(() => setToastVisible(false), 4500)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')

    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.get('username'),
          email: data.get('email'),
          message: data.get('msg'),
        }),
      })
      if (res.ok) {
        form.reset()
        showToast('success')
      } else {
        showToast('error')
      }
    } catch {
      showToast('error')
    } finally {
      setStatus('idle')
    }
  }

  return (
    <section
      ref={sectionRef}
      className={`${styles.contact} ${revealed ? styles.in : ''}`}
      id="contact"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbA}`} />
        <span className={`${styles.orb} ${styles.orbB}`} />
      </div>

      <div className={styles.inner}>
        <div className={`${styles.glass} ${styles.intro} ${styles.reveal}`} style={{ '--d': '0.05s' } as React.CSSProperties}>
          <h2 className={styles.title}>Send me a message!</h2>
          <p className={styles.text}>
            Tell me about your project and I will email you back as soon as possible.
          </p>
          <div className={styles.alt}>
            <p>Prefer another way to reach me?</p>
            <SocialUl />
          </div>
        </div>

        <form
          className={`${styles.glass} ${styles.form} ${styles.reveal}`}
          style={{ '--d': '0.2s' } as React.CSSProperties}
          onSubmit={handleSubmit}
        >
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="username"
                type="text"
                autoComplete="name"
                placeholder="Enter your name"
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="msg"
              rows={6}
              placeholder="I think we need to design or build a website for our products at Company X. How soon can you hop on to discuss this?"
              required
            />
          </div>

          <button type="submit" className={styles.primary} disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>
        </form>
      </div>

      <div
        className={`${styles.toast} ${toastType === 'error' ? styles.error : styles.success} ${toastVisible ? styles.shown : ''}`}
        role="status"
        aria-live="polite"
      >
        {toastVisible ? messages[toastType] : ''}
        {!toastVisible && <span aria-hidden="true">{messages[toastType]}</span>}
      </div>
    </section>
  )
}

export default Contact