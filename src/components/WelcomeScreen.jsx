import { useRef } from 'react'

function WelcomeScreen({ t, onStartPreparation, headingRef }) {
  const howItWorksHeadingRef = useRef(null)

  const handleHowItWorksClick = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    howItWorksHeadingRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    })
    howItWorksHeadingRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="welcome-view">
      <section className="hero-section" aria-labelledby="hero-heading">
        <p className="hero-eyebrow">{t.heroLabel}</p>
        <h1 id="hero-heading" ref={headingRef} tabIndex={-1} className="hero-heading">
          {t.heading}
        </h1>
        <p className="hero-description">{t.description}</p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onStartPreparation}
          >
            {t.startButton}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleHowItWorksClick}
          >
            {t.howItWorksButton}
          </button>
        </div>
      </section>

      <section className="features-section" aria-labelledby="features-heading">
        <h2 id="features-heading" className="section-heading">
          {t.featuresHeading}
        </h2>
        <div className="features-grid">
          {t.features.map((feature, index) => (
            <article key={feature.id} className="card feature-card">
              <span className="feature-index" aria-hidden="true">
                0{index + 1}
              </span>
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-body">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="how-it-works-section"
        aria-labelledby="how-it-works-heading"
      >
        <div className="section-header">
          <h2
            id="how-it-works-heading"
            ref={howItWorksHeadingRef}
            tabIndex={-1}
            className="section-heading"
          >
            {t.howItWorks.heading}
          </h2>
          <p className="section-intro">{t.howItWorks.intro}</p>
        </div>

        <ol className="steps-grid">
          {t.howItWorks.steps.map((step) => (
            <li key={step.stepNumber} className="card step-card">
              <span className="step-badge" aria-hidden="true">
                {step.stepNumber}
              </span>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-body">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <aside className="notice-banner" aria-labelledby="notice-heading">
        <div className="notice-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M12 10.75v5.5M12 7.75h.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="notice-content">
          <h2 id="notice-heading" className="notice-heading">
            {t.noticeHeading}
          </h2>
          <p className="notice-text">{t.noticeText}</p>
        </div>
      </aside>
    </div>
  )
}

export default WelcomeScreen
