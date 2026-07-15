// =====================================================================
// [GSAP SCROLL INTERACTION — to remove this animation entirely:
//   1. Delete the `useRef` / `useLayoutEffect` imports below.
//   2. Delete `gsap`, `ScrollTrigger` imports and `gsap.registerPlugin(...)`.
//   3. Delete the three `const get*` helpers.
//   4. Delete `wrapperRef`, `sectionRef`, `bgRef`, and the whole `useLayoutEffect`.
//   5. Remove the outer <div ref={wrapperRef} className="numbers-scroll-wrapper">
//      wrapper and restore <section className="numbers"> as the root element.
//   6. Remove <div ref={bgRef} className="numbers__bg" aria-hidden="true" />.
// =====================================================================
import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextAnimate from '../TextAnimate/TextAnimate.jsx'
import Reveal from '../Reveal/Reveal.jsx'
import './NumbersSection.css'

// [GSAP] Register once at module level.
gsap.registerPlugin(ScrollTrigger)

/* Stats data — edit values/labels here. */
const STATS = [
  { number: '25+', label: 'Projects' },
  { number: '15+', label: 'Team Members' },
  { number: '10+', label: 'Research Domains' },
]

// [GSAP] Viewport-dependent dimension helpers.
// These are re-evaluated on every ScrollTrigger refresh (invalidateOnRefresh).
const getContainedWidth = () => {
  const preferred = window.innerWidth >= 1600 ? 1320 : 1150
  return Math.min(preferred, window.innerWidth - 80)
}
const getFinalHeight = () => (window.innerWidth >= 1600 ? 677 : 497)
const getInitialHeight = () => {
  const ratio = getContainedWidth() / window.innerWidth
  // Floor at 320 px so the card never becomes too squat on a narrow laptop.
  return Math.max(getFinalHeight() * ratio, 320)
}

/**
 * Full-bleed stats band with a background image + dark overlay.
 * Breaks out of the content container to span the full viewport width.
 *
 * On desktop (≥ 1024 px) a GSAP ScrollTrigger expansion plays as the
 * user scrolls: the section enters as a contained card, expands to
 * full-bleed while the background image fades in, then the heading
 * and stats fade up.
 */
function NumbersSection() {
  // [GSAP] Refs used by ScrollTrigger — remove alongside the useLayoutEffect.
  const wrapperRef = useRef(null)
  const sectionRef = useRef(null)
  const bgRef = useRef(null) // [GSAP] background image layer

  // [GSAP] ── ScrollTrigger setup ─────────────────────────────────────────
  // Remove this entire useLayoutEffect block to restore the original section.
  // ─────────────────────────────────────────────────────────────────────────
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    const section = sectionRef.current
    const bg = bgRef.current
    if (!wrapper || !section || !bg) return

    // gsap.context scopes all animations to the wrapper element and ensures
    // they are all cleaned up together when ctx.revert() is called.
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      // ── Desktop, motion OK ────────────────────────────────────────────
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        () => {
          const text = section.querySelector('.numbers__text')
          const statItems = gsap.utils.toArray(
            section.querySelectorAll('.numbers__stat'),
          )

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              // Pin once the section card is centred in the viewport.
              // The user sees the contained card, then scrolls to expand it.
              start: 'center center',
              end: '+=200%',
              scrub: 0.8,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          // ── Phase 1 (0 – 72 %): contained card → full-bleed ──────────
          // No border-radius at any point; background fades in alongside.
          tl.fromTo(
            section,
            {
              immediateRender: true,
              width: () => getContainedWidth(),
              height: () => getInitialHeight(),
            },
            {
              width: () => window.innerWidth,
              height: () => getFinalHeight(),
              ease: 'power2.inOut',
              duration: 0.72,
            },
            0,
          )

          // Background image fades in as the section expands to full width.
          tl.fromTo(
            bg,
            { immediateRender: true, autoAlpha: 0 },
            { autoAlpha: 1, ease: 'power2.inOut', duration: 0.72 },
            0,
          )

          // ── Phase 2 (72 – 90 %): heading fades up ────────────────────
          tl.fromTo(
            text,
            { immediateRender: true, autoAlpha: 0, y: 35 },
            { autoAlpha: 1, y: 0, ease: 'power2.out', duration: 0.18 },
            0.72,
          )

          // ── Phase 3 (82 – 100 %): staggered stats reveal ─────────────
          tl.fromTo(
            statItems,
            { immediateRender: true, autoAlpha: 0, y: 30 },
            {
              autoAlpha: 1,
              y: 0,
              ease: 'power2.out',
              stagger: 0.04,
              duration: 0.15,
            },
            0.82,
          )

          // ── Dwell (~+0.5 viewport scroll): brief hold after full reveal ──
          tl.to({}, { duration: 0.35 }, '>')
        },
      )

      // ── Desktop, reduced motion: instant full-width reveal ────────────
      mm.add(
        '(min-width: 1024px) and (prefers-reduced-motion: reduce)',
        () => {
          const text = section.querySelector('.numbers__text')
          const statItems = section.querySelectorAll('.numbers__stat')
          // Ensure section and background are at their natural CSS state.
          gsap.set(section, { clearProps: 'all' })
          gsap.set(bg, { autoAlpha: 1 })
          gsap.set([text, ...statItems], {
            autoAlpha: 1,
            clearProps: 'transform',
          })
        },
      )

      return () => mm.revert()
    }, wrapper)

    return () => ctx.revert()
  }, [])
  // [END GSAP setup] ────────────────────────────────────────────────────────

  return (
    // [GSAP] .numbers-scroll-wrapper is the ScrollTrigger pin target.
    // Remove this div (and wrapperRef) to restore the original markup.
    <div ref={wrapperRef} className="numbers-scroll-wrapper">
      <section ref={sectionRef} className="numbers">

        {/* [GSAP] Background image layer — fades in during the expansion.
            Remove this div and bgRef to restore the original CSS background. */}
        <div ref={bgRef} className="numbers__bg" aria-hidden="true" />

        <TextAnimate as="p" className="numbers__text">
          Our Impact at a Glance
        </TextAnimate>

        <ul className="numbers__stats">
          {STATS.map((stat, index) => (
            <Reveal
              as="li"
              className="numbers__stat"
              key={stat.label}
              delay={index * 0.1}
            >
              <span className="numbers__number">{stat.number}</span>
              <span className="numbers__label">{stat.label}</span>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default NumbersSection
