import { useRef, useEffect } from 'react'
import Header from '../../components/Header/Header.jsx'
import FooterSection from '../../components/FooterSection/FooterSection.jsx'
import UpdateCard from '../../components/UpdateCard/UpdateCard.jsx'
import RECENT_UPDATES from '../../data/recentUpdates.js'
import './RecentUpdates.css'

function RecentUpdates() {
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const cards = Array.from(grid.querySelectorAll('.update-card'))

    if (typeof IntersectionObserver === 'undefined') {
      cards.forEach(card => card.classList.add('update-card--in'))
      return
    }

    cards.forEach((card, i) => {
      card.style.setProperty('--card-delay', `${i * 0.07}s`)
    })

    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('update-card--in')
          obs.unobserve(e.target)
        }
      }),
      { threshold: 0.1, rootMargin: '0px 0px -4% 0px' },
    )

    cards.forEach(card => obs.observe(card))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="page">
      <Header />
      <main className="ru-page">
        <div className="ru-page__inner container">
          <header className="ru-page__header">
            <h1 className="ru-page__heading">Recent Updates</h1>
            <p className="ru-page__subtext">
              Stay updated with the latest insights, achievements, and research
              milestones advancing data-driven solutions for urban systems,
              mobility, and sustainable cities.
            </p>
          </header>

          <div className="ru-grid" ref={gridRef}>
            {RECENT_UPDATES.map((update) => (
              <UpdateCard key={update.id} update={update} />
            ))}
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  )
}

export default RecentUpdates
