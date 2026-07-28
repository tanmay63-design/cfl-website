import { useEffect, useRef, useState, Fragment } from 'react'
import './TextAnimate.css'

/**
 * Lightweight, dependency-free text-reveal (blur-in) animation.
 *
 * Reveals text when it scrolls into view:
 *  - by="word" (default) + a plain string  -> each word blurs in, staggered.
 *  - by="text" / non-string children       -> the whole element blurs in as
 *    one block (use this for image-filled text like the hero heading, or
 *    when children contain nested markup).
 *
 * Usage mirrors Magic UI's TextAnimate:
 *   <TextAnimate as="h1" animation="blurIn">Blur in text</TextAnimate>
 */
export function TextAnimate({
  children,
  as: Tag = 'p',
  by = 'word',
  animation = 'blurIn', // only blurIn is implemented; kept for API parity
  delay = 0, // seconds before the first word starts
  duration = 0.6, // seconds per word / block
  stagger = 0.06, // seconds between words
  className = '',
  ...rest
}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true)
          obs.disconnect()
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -8% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const style = {
    '--ta-duration': `${duration}s`,
    '--ta-stagger': `${stagger}s`,
    '--ta-delay': `${delay}s`,
  }

  const useWords = by === 'word' && typeof children === 'string'

  if (useWords) {
    let wordIndex = 0
    // Split on whitespace but keep the whitespace chunks as real text nodes
    // so wrapping and spacing behave normally.
    const chunks = children.split(/(\s+)/)
    return (
      <Tag
        ref={ref}
        className={`ta ${inView ? 'ta--in' : ''} ${className}`.trim()}
        style={style}
        aria-label={children}
        {...rest}
      >
        {chunks.map((chunk, i) =>
          /^\s+$/.test(chunk) || chunk === '' ? (
            <Fragment key={i}>{chunk}</Fragment>
          ) : (
            <span
              key={i}
              className="ta__word"
              style={{ '--i': wordIndex++ }}
              aria-hidden="true"
            >
              {chunk}
            </span>
          ),
        )}
      </Tag>
    )
  }

  // Block mode: animate the element itself (keeps background-clip / nested
  // markup intact).
  return (
    <Tag
      ref={ref}
      className={`ta ta-block ${inView ? 'ta--in' : ''} ${className}`.trim()}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default TextAnimate
