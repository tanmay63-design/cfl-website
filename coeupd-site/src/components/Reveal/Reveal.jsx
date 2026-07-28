import { useEffect, useRef, useState } from 'react'
import './Reveal.css'

/**
 * Fade-up reveal: fades in and rises into place when scrolled into view.
 * Dependency-free (IntersectionObserver + CSS transition). Renders the
 * chosen element itself (via `as`) so it can be dropped onto cards,
 * figures, or <img> tags without adding an extra wrapper.
 *
 *   <Reveal as="figure" className="hero__media">…</Reveal>
 *   <Reveal as="img" className="raImage" src={…} alt={…} />
 */
export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  delay = 0, // seconds
  duration = 0.6, // seconds
  y = 24, // px risen from
  style,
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
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const mergedStyle = {
    '--rv-delay': `${delay}s`,
    '--rv-duration': `${duration}s`,
    '--rv-y': `${y}px`,
    ...style,
  }

  return (
    <Tag
      ref={ref}
      className={`rv ${inView ? 'rv--in' : ''} ${className}`.trim()}
      style={mergedStyle}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export default Reveal
