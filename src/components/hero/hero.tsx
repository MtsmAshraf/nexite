"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./hero.module.css";
import heroItems, { HeroItemT } from "./heroItems";
// import { getProjects } from '@/lib/projects'

// type Project = {
//   title: string;
//   description: string;
//   tags: string[];
//   imageUrl: string;
//   logoUrl: string;
//   siteUrl: string;
//   rating: number;
//   testimonial: string;
//   testimonialAr: string;
//   id: string;
// };

export default function ProjectSlider() {
  // const [projects, setProjects] = useState<Project[]>([])
  // const [loading, setLoading] = useState(true)

  // useEffect(() => {
  //   getProjects().then(data => {
  //     setProjects(data)
  //     setLoading(false)
  //   })
  // }, [])

  
  const [cur, setCur] = useState<number>(0);
  const touchX = useRef(0);
  const len = heroItems.length;
  

  const prev = useCallback(() => setCur((c) => (c - 1 + len) % len), [len]);
  const next = useCallback(() => setCur((c) => (c + 1) % len), [len]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  function getPos(i: number): string {
    const d = ((i - cur) % len + len) % len;
    if (d === 0) return "active";
    if (d === 1) return "next";
    if (d === 2) return "next2";
    if (d === len - 1) return "prev";
    if (d === len - 2) return "prev2";
    return "hidden";
  }
  // if (loading) return <div>Loading...</div>

  return (
    <section className={styles.section} id="latest">
      <p className={styles.eyebrow}>Selected work</p>
      <h2 className={styles.heading}>
        My <span className={styles.accent}>Projects</span>
      </h2>

      {/* Stage */}
      <div
        className={styles.stage}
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
          return (
            <div
              key={item.id}
              className={`${styles.card} ${styles[pos]}`}
              onClick={() => { if (pos !== "active") setCur(i); }}
              role={pos !== "active" ? "button" : undefined}
              aria-label={pos !== "active" ? `Go to ${item.title}` : undefined}
            >
              {/* Screenshot */}
              <div className={styles.cardImg}>
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 90vw, 480px"
                  style={{ objectFit: "cover" }}
                  priority={i === 0}
                />
              </div>

              {/* Logo badge top-left */}
              <div className={styles.logoBadge}>
                <Image
                  src={item.projectLogo}
                  alt={`${item.title} logo`}
                  width={60}
                  height={30}
                  style={{ objectFit: "contain" }}
                />
              </div>

              {/* Overlay bottom panel */}
              <div className={styles.overlay}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.description}</p>

                <div className={styles.tags}>
                  {item.techUsed.slice(0, 4).map((t) => (
                    <span key={t.id} className={styles.tag}>{t.name}</span>
                  ))}
                </div>

                {(item.clientRatingEn || item.clientRatingAr) && (
                  <div className={styles.rating}>
                    <div className={styles.stars}>
                      {[1, 2, 3, 4, 5].map((_, idx) => (
                        idx < item.clientStars[item.clientStars.length - 1] ? (
                          <span key={idx} className={styles.starFilled}>★</span>
                        ) : (
                          <span key={idx} className={styles.star}>★</span>
                        )
                      ))}
                    </div>
                    {item.clientRatingEn && (
                      <p className={styles.quoteEn}>&ldquo;{item.clientRatingEn}&rdquo;</p>
                    )}
                    {item.clientRatingAr && (
                      <p className={styles.quoteAr}>&ldquo;{item.clientRatingAr}&rdquo;</p>
                    )}
                  </div>
                )}

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.visitBtn}
                  onClick={(e) => e.stopPropagation()}
                >
                  Visit site ↗
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls row */}
      <div className={styles.controls}>
        <button className={styles.btn} onClick={prev} aria-label="Previous project">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className={styles.dots}>
          {heroItems.map((_: HeroItemT, i) => (
            // {heroItems.map((_: HeroItemT, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === cur ? styles.dotActive : ""}`}
              onClick={() => setCur(i)}
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>

        <button className={styles.btn} onClick={next} aria-label="Next project">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <p className={styles.counter}>
        {String(cur + 1).padStart(2, "0")} / {String(len).padStart(2, "0")}
      </p>
    </section>
  );
}
