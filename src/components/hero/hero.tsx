// import { faLink, faStar } from '@fortawesome/free-solid-svg-icons'
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import Image from 'next/image'
// import React, { useCallback, useEffect, useRef, useState } from 'react'


// import heroItems from "./heroItems"

// import "./hero.css"
// import HeroItem from './heroItem/heroItem'
// import MainHeading from '../MainHeading/MainHeading'
// const Hero = () => {
//     const [scrolled, setScrolled] = useState(false)
//     const heroSection: any = useRef()
//     const scrollSection = useCallback(() => {
//         if(heroSection.current){
//             if(heroSection.current.offsetTop <= window.scrollY + 400){
//                 setScrolled(true)
//             }else{
//                 setScrolled(false)
//             }
//         }
//     },[])
    
//     useEffect(() => {
//         window.addEventListener("scroll", scrollSection)
//     })
    
//   return (
//     <section ref={heroSection} className={scrolled ? "hero" + " " + "scrolled" : "hero"} id="latest">
//         <MainHeading scrolled={scrolled}>My Latest Work</MainHeading>
//         <div className="container">
//             {
//                 heroItems.map((item) => {
//                     return(
//                         <HeroItem key={item.id}>
//                             <div className="project-logo">
//                                 <Image src={item.projectLogo} alt={item.title + ` project logo`}></Image>
//                             </div>
//                             {/* <h2 style={{color: item.itemColor}}>{item.title}</h2> */}
//                             <p>
//                                 {item.description}
//                             </p>
//                             {item.note &&  
//                                 <p className='note'>
//                                     {item.note}
//                                 </p>
//                             }
//                             <a
//                                 href={item.href}
//                                 target="_blank"
//                                 className="project"
//                                 style={{ borderColor: item.itemColor,  boxShadow: `0px 5px 17px -4px ${item.itemColor}` }}
//                             >
//                                 <Image src={item.src} alt={item.alt} loading={"lazy"} width={2000} height={2000}></Image>
//                             </a>
//                             <div className="details" style={{ borderColor: item.itemColor }}>
//                                 <div className="project-info">
//                                 <div style={{ borderColor: item.itemColor }}>
//                                     <h3>Technology used</h3>
//                                     <ul>
//                                         {
//                                             item.techUsed.map((tech) => {
//                                                 return(
//                                                     <li key={tech.id}>
//                                                         <div className="img">
//                                                             <Image src={tech.imgSrc} alt={`${tech.name} image`} loading={"lazy"} width={2000} height={2000}></Image>
//                                                         </div>
//                                                         <span>{tech.name}</span>
//                                                     </li>
//                                                 )
//                                             })
//                                         }
//                                     </ul>
//                                     <a style={{ color: item.itemColor, borderBottom: `1px solid ${item.itemColor}`, boxShadow: `2px 2px 24px -2px ${item.itemColor}`}} href={item.href} target="_blank">
//                                         <p>Project Link</p>
//                                         <span>
//                                             <FontAwesomeIcon icon={faLink} />
//                                         </span>
//                                     </a>
//                                 </div>
//                                 <div className="client-rating">
//                                     <h3>Client&apos;s Rating</h3>
//                                     <ul>
//                                         {
//                                             item.clientStars.map((star) => {
//                                                 return(
//                                                     <li key={star}>
//                                                         <FontAwesomeIcon icon={faStar} />
//                                                     </li>
//                                                 )
//                                             })
//                                         }
//                                     </ul>
//                                     <p>
//                                         {item.clientRatingEn}
//                                     </p>
//                                     <p className="arabic" style={{borderTop: `1px solid ${item.itemColor}` }}>
//                                         {item.clientRatingAr}
//                                     </p>
//                                 </div>
//                                 </div>
//                             </div>
//                         </HeroItem>
//                     )
//                 })
//             }
//         </div>
//     </section>
//   )
// }

// export default Hero

"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./hero.module.css";
import heroItems from "./heroItems";

export default function ProjectSlider() {
  const [cur, setCur] = useState(0);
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
        {heroItems.map((item, i) => {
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
                  alt={item.alt}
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
                      {item.clientStars?.map((_, idx) => (
                        <span key={idx} className={styles.star}>★</span>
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
          {heroItems.map((_, i) => (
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
