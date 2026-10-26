'use client'
import Image from 'next/image'
import { IBM_Plex_Sans_Arabic } from 'next/font/google'
import React, { useEffect, useRef, useState } from 'react'
import 'swiper/css'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import styles from './testimonials.module.css'

import allTestimonials, { Testimonial } from './allTestimonials'
import MainHeading from '../MainHeading/MainHeading'

// clean, modern Arabic typeface that pairs well with a tech UI
const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600'],
  display: 'swap',
})
const hasArabic = (text?: string) => !!text && /[\u0600-\u06FF]/.test(text)

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const swiperRef = useRef<SwiperType | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState(0)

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

  return (
    <section
      ref={sectionRef}
      className={`${styles.testimonials} ${scrolled ? styles.in : ''}`}
      id="testimonials"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbA}`} />
        <span className={`${styles.orb} ${styles.orbB}`} />
      </div>

      <div className={styles.head}>
        <MainHeading scrolled={scrolled}>Testimonials</MainHeading>
      </div>

      <div className={`${styles.stage} ${styles.reveal}`} style={{ '--d': '0.1s' } as React.CSSProperties}>
        <Swiper
          className={styles.slider}
          modules={[Autoplay]}
          loop
          centeredSlides
          slidesPerView="auto"
          spaceBetween={20}
          grabCursor
          slideToClickedSlide
          loopAdditionalSlides={2}
          autoplay={{ delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          speed={700}
          onSwiper={(swiper) => {
            swiperRef.current = swiper
            // respect the user's motion preference
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              swiper.autoplay?.stop()
            }
          }}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
        >
          {allTestimonials.map((t: Testimonial) => {
            const flag = `https://flagcdn.com/w160/${t.countryCode.toLowerCase()}.png`
            return (
              <SwiperSlide key={t.id} className={styles.slide}>
                <figure className={`${styles.glass} ${styles.card}`}>
                  <div className={styles.origin}>
                    <Image src={flag} alt="" width={36} height={27} className={styles.flag} loading="lazy" />
                    <span>{t.country}</span>
                  </div>

                  <blockquote className={styles.quote}>
                    {t.textEn ? <p>{t.textEn}</p> : null}
                    {t.textAr ? <p className={`${styles.arabic} ${arabicFont.className}`} dir="rtl" lang="ar">{t.textAr}</p> : null}
                  </blockquote>

                  <figcaption className={styles.person}>
                    <span className={`${styles.name} ${hasArabic(t.name) ? arabicFont.className : ''}`}>{t.name}</span>
                    <span className={`${styles.role} ${hasArabic(t.title) ? arabicFont.className : ''}`}>{t.title}</span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            )
          })}
        </Swiper>
      </div>

      <div className={`${styles.controls} ${styles.reveal}`} style={{ '--d': '0.3s' } as React.CSSProperties}>
        <button type="button" className={styles.navBtn} onClick={() => swiperRef.current?.slidePrev()}>
          Previous
        </button>

        <div className={styles.dots} role="group" aria-label="Choose testimonial">
          {allTestimonials.map((t: Testimonial, i) => (
            <button
              key={t.id}
              type="button"
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              aria-label={`Show testimonial ${i + 1}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => swiperRef.current?.slideToLoop(i)}
            />
          ))}
        </div>

        <button type="button" className={styles.navBtn} onClick={() => swiperRef.current?.slideNext()}>
          Next
        </button>
      </div>
    </section>
  )
}

export default Testimonials