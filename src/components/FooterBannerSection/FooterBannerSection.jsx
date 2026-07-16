import logo from '../../assets/logo.webp'
import './FooterBannerSection.css'

/**
 * Final homepage banner: a full-bleed background image with a centered
 * "liquid glass" panel and the CFL logo. Purely visual.
 *
 * The glass uses backdrop blur + layered lighting gradients, and an SVG
 * feTurbulence/feDisplacementMap filter for subtle optical refraction.
 */
function FooterBannerSection() {
  return (
    <section className="banner" aria-label="City Future Lab">
      {/* Hidden SVG filter used by the glass refraction layer */}
      <svg className="banner__filter-svg" aria-hidden="true">
        <filter id="liquidGlassFilter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.02"
            numOctaves="2"
            seed="8"
            result="noise"
          />
          <feGaussianBlur in="noise" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="blurredNoise"
            scale="18"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <div className="banner__glass">
        <img className="banner__logo" src={logo} alt="City Future Lab logo" />
      </div>
    </section>
  )
}

export default FooterBannerSection
