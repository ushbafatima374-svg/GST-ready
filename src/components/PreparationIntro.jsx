import { useEffect } from 'react'

function PreparationIntro({ t, onBack, onOpenHelp, onStartWizard, headingRef }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onBack()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onBack])

  return (
    <div className="subpage-view">
      <div className="subpage-nav">
        <button type="button" className="back-button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          <span>{t.backButton}</span>
        </button>
      </div>

      <div className="subpage-header">
        <p className="hero-eyebrow">{t.eyebrow}</p>
        <h1
          id="prepare-intro-heading"
          ref={headingRef}
          tabIndex={-1}
          className="subpage-heading"
        >
          {t.heading}
        </h1>
        <p className="subpage-intro">{t.intro}</p>
      </div>

      <section className="prep-sections-grid" aria-label={t.heading}>
        {t.sections.map((section) => (
          <article key={section.id} className="card prep-card">
            <h2 className="card-title">{section.title}</h2>
            <ul className="checklist">
              {section.items.map((item) => (
                <li key={item} className="checklist-item">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="card portal-note-card" aria-labelledby="portal-note-heading">
        <h2 id="portal-note-heading" className="card-title">
          {t.portalNoteTitle}
        </h2>
        <p className="card-body">{t.portalNoteBody}</p>
        <div className="portal-note-actions">
          {onStartWizard && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={onStartWizard}
            >
              {t.startWizardButton}
            </button>
          )}
          <a
            href="https://www.gst.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            {t.portalLinkLabel}
          </a>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onOpenHelp}
          >
            {t.helpLinkLabel}
          </button>
        </div>
      </section>
    </div>
  )
}

export default PreparationIntro
