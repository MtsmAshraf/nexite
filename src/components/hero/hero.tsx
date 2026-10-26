"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import styles from "./hero.module.css";
import heroItems, { HeroItemT } from "./heroItems";
import MainHeading from "../MainHeading/MainHeading";

// same Arabic typeface used in the testimonials
const arabicFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500"],
  display: "swap",
});

export default function ProjectSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const inViewRef = useRef(false);
  const touchX = useRef(0);

  const [cur, setCur] = useState<number>(0);
  const [scrolled, setScrolled] = useState(false);
  const len = heroItems.length;

  const prev = useCallback(() => setCur((c) => (c - 1 + len) % len), [len]);
  const next = useCallback(() => setCur((c) => (c + 1) % len), [len]);

  // reveal once, and remember whether the section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting) setScrolled(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // arrow keys only work while this section is on screen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!inViewRef.current) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  function getPos(i: number): string {
    const d = (((i - cur) % len) + len) % len;
    if (d === 0) return "active";
    if (d === 1) return "next";
    if (d === 2) return "next2";
    if (d === len - 1) return "prev";
    if (d === len - 2) return "prev2";
    return "hidden";
  }

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${scrolled ? styles.in : ""}`}
      id="latest"
    >
      <div className={styles.backdrop} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbA}`} />
        <span className={`${styles.orb} ${styles.orbB}`} />
      </div>

      <div className={styles.head}>
        <MainHeading scrolled={scrolled}>My Projects</MainHeading>
      </div>

      <div
        className={`${styles.stage} ${styles.reveal}`}
        style={{ "--d": "0.1s" } as React.CSSProperties}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const dx = touchX.current - e.changedTouches[0].clientX;
          if (Math.abs(dx) > 40) {
            if (dx > 0) next();
            else prev();
          }
        }}
      >
        {heroItems.map((item: HeroItemT, i) => {
          const pos = getPos(i);
          const isActive = pos === "active";
          const isNeighbour = pos === "next" || pos === "prev";
          const stars = item.clientStars?.[item.clientStars.length - 1] ?? 0;

          return (
            <article
              key={item.id}
              className={`${styles.glass} ${styles.card} ${styles[pos]}`}
              onClick={() => { if (!isActive) setCur(i); }}
              onKeyDown={(e) => {
                if (!isActive && (e.key === "Enter" || e.key === " ")) {
                  e.preventDefault();
                  setCur(i);
                }
              }}
              role={isActive ? undefined : "button"}
              tabIndex={isNeighbour ? 0 : undefined}
              aria-label={isActive ? undefined : `Go to ${item.title}`}
              aria-hidden={pos === "hidden" || pos === "next2" || pos === "prev2" ? true : undefined}
            >
              <div className={styles.cardImg}>
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 704px) 86vw, 380px"
                  style={{ objectFit: "cover", objectPosition: "top center" }}
                  priority={i === 0}
                />
                <div className={styles.logoBadge}>
                  <Image
                    src={item.projectLogo}
                    alt={`${item.title} logo`}
                    width={60}
                    height={30}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </div>

              <div className={styles.body}>
                <div className={styles.top}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  {stars > 0 && (
                    <div className={styles.score}>
                      <span className={styles.meter} role="img" aria-label={`${stars} out of 5`}>
                        {[0, 1, 2, 3, 4].map((n) => (
                          <span key={n} className={n < stars ? styles.on : undefined} />
                        ))}
                      </span>
                      <span className={styles.scoreText}>{stars} / 5</span>
                    </div>
                  )}
                </div>

                <p className={styles.cardDesc}>{item.description}</p>

                {(item.clientRatingEn || item.clientRatingAr) && (
                  <div className={styles.quotes}>
                    {item.clientRatingEn && (
                      <p className={styles.quoteEn}>&ldquo;{item.clientRatingEn}&rdquo;</p>
                    )}
                    {item.clientRatingAr && (
                      <p className={`${styles.quoteAr} ${arabicFont.className}`} dir="rtl" lang="ar">
                        &ldquo;{item.clientRatingAr}&rdquo;
                      </p>
                    )}
                  </div>
                )}

                <div className={styles.foot}>
                  <ul className={styles.tags} aria-label="Technologies used">
                    {item.techUsed.slice(0, 4).map((t) => (
                      <li key={t.id} className={styles.tag}>{t.name}</li>
                    ))}
                  </ul>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.visitBtn}
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Visit site
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className={`${styles.controls} ${styles.reveal}`} style={{ "--d": "0.3s" } as React.CSSProperties}>
        <button type="button" className={styles.navBtn} onClick={prev}>
          Previous
        </button>

        <div className={styles.dots} role="group" aria-label="Choose project">
          {heroItems.map((item: HeroItemT, i) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.dot} ${i === cur ? styles.dotActive : ""}`}
              onClick={() => setCur(i)}
              aria-label={`Show ${item.title}`}
              aria-current={i === cur ? "true" : undefined}
            />
          ))}
        </div>

        <button type="button" className={styles.navBtn} onClick={next}>
          Next
        </button>
      </div>

      <p className={styles.counter} aria-live="polite">
        {String(cur + 1).padStart(2, "0")} / {String(len).padStart(2, "0")}
      </p>
    </section>
  );
}