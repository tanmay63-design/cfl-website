import { useRef, useEffect } from 'react'
import Header from '../Header/Header.jsx'
import FooterSection from '../FooterSection/FooterSection.jsx'
import './ArticleLayout.css'

function ArticleLayout({ date, heading, children }) {
  const bodyRef = useRef(null)

  useEffect(() => {
    const body = bodyRef.current
    if (!body) return

    const items = Array.from(body.children)

    if (typeof IntersectionObserver === 'undefined') {
      items.forEach(el => el.classList.add('a-in'))
      return
    }

    // Small stagger for elements that enter the viewport together (capped at 2 steps)
    items.forEach((el, i) => {
      el.style.setProperty('--body-delay', `${Math.min(i * 0.08, 0.16)}s`)
    })

    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('a-in')
          obs.unobserve(e.target)
        }
      }),
      { threshold: 0.07, rootMargin: '0px 0px -3% 0px' },
    )

    items.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="page">
      <Header />
      <main>
        <article className="article">
          <div className="article__container">

            <header className="article__header">
              <p className="article__date">{date}</p>
              <h1 className="article__heading">{heading}</h1>
            </header>

            <div className="article__body" ref={bodyRef}>
              {children}
            </div>

          </div>
        </article>
      </main>
      <FooterSection />
    </div>
  )
}

export default ArticleLayout
