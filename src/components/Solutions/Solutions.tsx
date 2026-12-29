'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Cairo } from 'next/font/google'
import styles from './solutions.module.css'
import MainHeading from '../MainHeading/MainHeading'

// Friendly, highly readable Arabic face that suits everyday (Egyptian) copy
const arabicFont = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

type Lang = 'ar' | 'en'

type Copy = {
  category: string
  title: string
  problem: string
  build: string[]
  outcome: string
  tech: string[]
}
type Solution = { id: string; rgb: string; ar: Copy; en: Copy }

const ui = {
  ar: {
    heading: 'إزاي أقدر أساعدك؟',
    lead: 'أنا مش بس بكتب كود. بشوف إيه اللي بيعطّل شغلك وببنيلك الحل.',
    problem: 'المشكلة',
    outcome: 'هتاخد إيه',
    build: 'هبنيلك إيه',
    cta: 'نتكلم في مشروعك',
    list: 'الحلول اللي بقدمها',
    tech: 'التقنيات',
  },
  en: {
    heading: 'How I Can Help',
    lead: 'I don’t just write code. I look at what slows your business down and build the solution.',
    problem: 'The problem',
    outcome: 'What you get',
    build: 'What I build',
    cta: 'Discuss this project',
    list: 'Solutions I offer',
    tech: 'Technologies',
  },
}

// Edit this list to match exactly what you offer.
const solutions: Solution[] = [
  {
    id: 'ecommerce',
    rgb: '79, 140, 255',
    en: {
      category: 'E-commerce',
      title: 'Online stores that turn visitors into customers',
      problem: 'Your products deserve more than a slow, cluttered shop that loses people at checkout.',
      build: [
        'Product catalog with search and filters',
        'Cart and a smooth, secure checkout',
        'Payment and shipping integrations',
        'Admin dashboard to manage products and orders',
      ],
      outcome: 'A fast store customers trust, and a back office you can run yourself.',
      tech: ['Next.js', 'React', 'Payment APIs', 'Arabic and English'],
    },
    ar: {
      category: 'المتاجر الإلكترونية',
      title: 'متجر أونلاين يخلّي الزائر يبقى عميل',
      problem: 'منتجاتك تستاهل أحسن من متجر بطيء ومتلخبط، والعميل بيسيبه قبل ما يكمّل الشراء.',
      build: [
        'كتالوج منتجات فيه بحث وفلاتر',
        'سلة مشتريات ودفع سهل وآمن',
        'ربط مع بوابات الدفع وشركات الشحن',
        'لوحة تحكم تدير منها المنتجات والطلبات',
      ],
      outcome: 'متجر سريع والعميل بيثق فيه، وإنت تقدر تديره بنفسك من غير ما تحتاج مبرمج.',
      tech: ['Next.js', 'React', 'بوابات الدفع', 'عربي وإنجليزي'],
    },
  },
  {
    id: 'landing-pages',
    rgb: '124, 92, 255',
    en: {
      category: 'Landing pages',
      title: 'Landing pages that convert',
      problem: 'Traffic arrives, but a vague message and a slow page send it straight back out.',
      build: [
        'One clear message and one clear call to action',
        'Fast on mobile and built for search engines',
        'Lead forms connected to your email or CRM',
        'Analytics so you can see what works',
      ],
      outcome: 'More inquiries from the visitors you already get.',
      tech: ['Next.js', 'SEO', 'Analytics', 'Tailwind CSS'],
    },
    ar: {
      category: 'صفحات الهبوط',
      title: 'صفحة هبوط تخلّي الزائر يتواصل معاك',
      problem: 'الزيارات بتيجي، بس الرسالة مش واضحة والصفحة تقيلة، فالزائر بيمشي من غير ما يعمل أي حاجة.',
      build: [
        'رسالة واحدة واضحة وزرار واحد يقول للزائر يعمل إيه',
        'سريعة على الموبايل ومظبوطة لمحركات البحث',
        'فورم توصّل البيانات لإيميلك أو للـ CRM',
        'تحليلات تعرّفك إيه اللي شغّال وإيه اللي لأ',
      ],
      outcome: 'استفسارات أكتر من نفس الزوار اللي عندك دلوقتي.',
      tech: ['Next.js', 'SEO', 'تحليلات', 'Tailwind CSS'],
    },
  },
  {
    id: 'websites',
    rgb: '45, 212, 191',
    en: {
      category: 'Company and event websites',
      title: 'Websites that build trust',
      problem: 'Customers check your website before they call. An outdated one can cost you the deal.',
      build: [
        'Clean multi-page design that reflects your brand',
        'Content you can update without a developer',
        'Contact, booking and registration forms',
        'Arabic, English or bilingual versions',
      ],
      outcome: 'A professional presence that works on every device.',
      tech: ['Next.js', 'WordPress', 'Responsive design'],
    },
    ar: {
      category: 'مواقع الشركات والفعاليات',
      title: 'موقع يبني ثقة من أول نظرة',
      problem: 'العميل بيدخل موقعك قبل ما يكلمك، ولو الموقع قديم ممكن تخسر الصفقة.',
      build: [
        'تصميم نضيف بكذا صفحة ويعبّر عن هويتك',
        'محتوى تقدر تعدّله بنفسك من غير مبرمج',
        'فورم تواصل وحجز وتسجيل',
        'نسخة عربي أو إنجليزي أو الاتنين مع بعض',
      ],
      outcome: 'حضور احترافي بيشتغل مظبوط على كل الأجهزة.',
      tech: ['Next.js', 'WordPress', 'تصميم متجاوب'],
    },
  },
  {
    id: 'erp',
    rgb: '255, 200, 87',
    en: {
      category: 'ERP and business systems',
      title: 'Systems that run the business',
      problem: 'Spreadsheets, chat messages and disconnected tools slow your team down and hide the real numbers.',
      build: [
        'Inventory, orders, invoices and customers in one place',
        'Roles and permissions for every team member',
        'Live reports and dashboards',
        'Integrations with the tools you already use',
      ],
      outcome: 'One source of truth and far less manual work.',
      tech: ['React', 'Next.js', 'REST APIs', 'Dashboards'],
    },
    ar: {
      category: 'أنظمة ERP وإدارة الأعمال',
      title: 'نظام يمشّي شغلك كله',
      problem: 'الشيتات ورسايل الواتساب والأدوات المتفرقة بتبطّأ الفريق وبتخبّي عنك الأرقام الحقيقية.',
      build: [
        'المخزون والطلبات والفواتير والعملاء في مكان واحد',
        'صلاحيات مظبوطة لكل واحد في الفريق',
        'تقارير ولوحات متابعة لحظية',
        'ربط مع الأدوات اللي بتستخدمها بالفعل',
      ],
      outcome: 'مصدر واحد للحقيقة، وشغل يدوي أقل بكتير.',
      tech: ['React', 'Next.js', 'REST APIs', 'لوحات متابعة'],
    },
  },
  {
    id: 'saas',
    rgb: '126, 224, 181',
    en: {
      category: 'Dashboards and SaaS',
      title: 'Dashboards and products people enjoy using',
      problem: 'Your data is valuable but nobody can read it, or your idea needs a real product behind it.',
      build: [
        'Clear charts and tables built for decisions',
        'User accounts, plans and subscriptions',
        'Admin panel with role-based access',
        'Fast interfaces that keep up as you grow',
      ],
      outcome: 'A product that is ready to launch and ready to scale.',
      tech: ['React', 'Next.js', 'Charts', 'Auth'],
    },
    ar: {
      category: 'لوحات التحكم و SaaS',
      title: 'لوحات تحكم ومنتجات الناس تحب تستخدمها',
      problem: 'بياناتك ليها قيمة بس محدّش عارف يقراها، أو فكرتك محتاجة منتج حقيقي يقف وراها.',
      build: [
        'رسوم وجداول واضحة تساعدك تاخد قرارك',
        'حسابات للمستخدمين وباقات واشتراكات',
        'لوحة إدارة بصلاحيات حسب دور كل واحد',
        'واجهات سريعة تكبر معاك كل ما المستخدمين يزيدوا',
      ],
      outcome: 'منتج جاهز للإطلاق وجاهز يكبر.',
      tech: ['React', 'Next.js', 'رسوم بيانية', 'تسجيل دخول'],
    },
  },
  {
    id: 'education',
    rgb: '79, 140, 255',
    en: {
      category: 'Education platforms',
      title: 'Platforms for teaching online',
      problem: 'Teaching online gets messy when files, links and messages are spread across different apps.',
      build: [
        'Courses, lessons and video in one place',
        'Student accounts, progress tracking and quizzes',
        'Instructor panel to publish and manage content',
        'Right-to-left Arabic support',
      ],
      outcome: 'A learning space students enjoy and instructors can manage alone.',
      tech: ['Next.js', 'React', 'Video', 'Arabic and English'],
    },
    ar: {
      category: 'منصات التعليم',
      title: 'منصة تعليم أونلاين مترتّبة',
      problem: 'التدريس أونلاين بيتلخبط لما الملفات واللينكات والرسايل تبقى متفرقة على كذا تطبيق.',
      build: [
        'الكورسات والدروس والفيديو في مكان واحد',
        'حسابات للطلبة مع متابعة التقدم واختبارات',
        'لوحة للمدرّس ينشر منها ويدير المحتوى',
        'دعم كامل للعربي وللكتابة من اليمين لليسار',
      ],
      outcome: 'مساحة تعلّم الطلبة بيحبوها، والمدرّس يقدر يديرها لوحده.',
      tech: ['Next.js', 'React', 'فيديو', 'عربي وإنجليزي'],
    },
  },
]

// below this width (or on very short screens) the section becomes a simple stacked list
const FLOW_QUERY = '(max-width: 64rem), (max-height: 38rem)'
const STORAGE_KEY = 'solutions-lang'

const Solutions = () => {
  const trackRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<(HTMLElement | null)[]>([])
  const frame = useRef(0)

  const [lang, setLang] = useState<Lang>('ar')   // Arabic is the default for this section
  const [active, setActive] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const [seen, setSeen] = useState<number[]>([])

  const isAr = lang === 'ar'
  const t = ui[lang]

  // remember the visitor's choice
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'en' || saved === 'ar') setLang(saved)
    } catch {}
  }, [])
  const chooseLang = (next: Lang) => {
    setLang(next)
    try { localStorage.setItem(STORAGE_KEY, next) } catch {}
  }

  // numbers follow the language: 01 / ٠١
  const num = (n: number) =>
    new Intl.NumberFormat(isAr ? 'ar-EG' : 'en-US', { minimumIntegerDigits: 2, useGrouping: false }).format(n)

  // which solution is showing, and how far through the section we are
  const update = useCallback(() => {
    const track = trackRef.current
    if (!track || window.matchMedia(FLOW_QUERY).matches) return

    const rect = track.getBoundingClientRect()
    const vh = window.innerHeight
    const stepH = vh * 0.8
    const travelled = -rect.top

    const index = Math.floor((travelled + vh * 0.5) / stepH)
    setActive(Math.min(solutions.length - 1, Math.max(0, index)))

    const total = rect.height - vh
    const p = total > 0 ? Math.min(1, Math.max(0, travelled / total)) : 0
    track.style.setProperty('--p', p.toFixed(4))
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (frame.current) return
      frame.current = requestAnimationFrame(() => {
        frame.current = 0
        update()
      })
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [update])

  // heading reveal
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScrolled(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // stacked layout: reveal each solution as it scrolls into view
  // (re-runs when the language changes, because the cards are re-created)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const i = Number((entry.target as HTMLElement).dataset.index)
          setSeen((prev) => (prev.includes(i) ? prev : [...prev, i]))
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    )
    panelRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [lang])

  // clicking an item in the list scrolls to its step
  const goTo = (i: number) => {
    const track = trackRef.current
    if (!track) return
    const vh = window.innerHeight
    const stepH = vh * 0.8
    const trackTop = track.getBoundingClientRect().top + window.scrollY
    const offset = Math.max(0, i * stepH - vh * 0.5 + stepH * 0.5)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: trackTop + offset, behavior: reduced ? 'auto' : 'smooth' })
  }

  const accent = solutions[active].rgb

  return (
    <section
      className={`${styles.solutions} ${isAr ? `${styles.rtl} ${arabicFont.className}` : ''}`}
      id="solutions"
      dir={isAr ? 'rtl' : 'ltr'}
      lang={lang}
    >
      <div
        ref={trackRef}
        className={styles.track}
        style={{ '--n': solutions.length, '--rgb': accent } as React.CSSProperties}
      >
        <div className={styles.stage}>
          <div className={styles.backdrop} aria-hidden="true">
            <span className={`${styles.orb} ${styles.orbA}`} />
            <span className={`${styles.orb} ${styles.orbB}`} />
          </div>

          {/* language switch (fixed left-to-right so it never flips under the visitor's finger) */}
          <div className={styles.barWrap}>
            <div className={styles.langBar} dir="ltr" role="group" aria-label="Language / اللغة">
              <span className={`${styles.thumb} ${isAr ? '' : styles.thumbEn}`} aria-hidden="true" />
              <button
                type="button"
                lang="ar"
                className={`${styles.langBtn} ${arabicFont.className} ${isAr ? styles.langOn : ''}`}
                aria-pressed={isAr}
                onClick={() => chooseLang('ar')}
              >
                العربية
              </button>
              <button
                type="button"
                lang="en"
                className={`${styles.langBtn} ${!isAr ? styles.langOn : ''}`}
                aria-pressed={!isAr}
                onClick={() => chooseLang('en')}
              >
                English
              </button>
            </div>
          </div>

          <div className={styles.inner}>
            <div className={styles.aside}>
              <MainHeading scrolled={scrolled}>{t.heading}</MainHeading>
              <p className={styles.lead}>{t.lead}</p>

              <ol className={styles.list} aria-label={t.list}>
                {solutions.map((s, i) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className={`${styles.item} ${i === active ? styles.itemActive : ''}`}
                      style={{ '--rgb': s.rgb } as React.CSSProperties}
                      aria-current={i === active ? 'true' : undefined}
                      onClick={() => goTo(i)}
                    >
                      <span className={styles.itemNum}>{num(i + 1)}</span>
                      <span>{s[lang].category}</span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className={styles.progress} aria-hidden="true" />
            </div>

            <div className={styles.panels}>
              {solutions.map((s, i) => {
                const c = s[lang]
                return (
                  <article
                    key={`${s.id}-${lang}`}
                    ref={(el) => { panelRefs.current[i] = el }}
                    data-index={i}
                    className={[
                      styles.panel,
                      i === active ? styles.active : '',
                      seen.includes(i) ? styles.seen : '',
                    ].join(' ')}
                    style={{ '--rgb': s.rgb } as React.CSSProperties}
                    aria-labelledby={`solution-${s.id}`}
                  >
                    <header className={`${styles.head} ${styles.item_}`} style={{ '--k': 0 } as React.CSSProperties}>
                      <span className={styles.num} aria-hidden="true">{num(i + 1)}</span>
                      <div>
                        <p className={styles.cat}>{c.category}</p>
                        <h3 id={`solution-${s.id}`} className={styles.title}>{c.title}</h3>
                      </div>
                    </header>

                    <div className={styles.cols}>
                      <div className={styles.col}>
                        <div className={styles.item_} style={{ '--k': 1 } as React.CSSProperties}>
                          <h4 className={styles.label}>{t.problem}</h4>
                          <p className={styles.copy}>{c.problem}</p>
                        </div>
                        <div className={`${styles.outcome} ${styles.item_}`} style={{ '--k': 2 } as React.CSSProperties}>
                          <h4 className={styles.label}>{t.outcome}</h4>
                          <p className={styles.copyStrong}>{c.outcome}</p>
                        </div>
                      </div>

                      <div className={`${styles.col} ${styles.item_}`} style={{ '--k': 3 } as React.CSSProperties}>
                        <h4 className={styles.label}>{t.build}</h4>
                        <ul className={styles.build}>
                          {c.build.map((b) => <li key={b}>{b}</li>)}
                        </ul>
                      </div>
                    </div>

                    <footer className={`${styles.foot} ${styles.item_}`} style={{ '--k': 4 } as React.CSSProperties}>
                      <ul className={styles.tags} aria-label={t.tech}>
                        {c.tech.map((x) => <li key={x} className={styles.tag}>{x}</li>)}
                      </ul>
                      <a href="#contact" className={styles.cta}>{t.cta}</a>
                    </footer>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Solutions