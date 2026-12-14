function HelpScreen({ t, onBack, onStartPreparation, headingRef }) {
  return (
    <div className="subpage-view">
      <div className="subpage-nav">
        <button type="button" className="back-button" onClick={onBack}>
          <span aria-hidden="true">←</span>
          <span>{t.backButton}</span>
        </button>
      </div>

      <section className="subpage-header" aria-labelledby="help-heading">
        <h1 id="help-heading" ref={headingRef} tabIndex={-1} className="subpage-heading">
          {t.heading}
        </h1>
        <p className="subpage-intro">{t.intro}</p>
      </section>

      <section className="faq-list" aria-label={t.heading}>
        {t.faqs.map((faq) => (
          <article key={faq.question} className="card faq-card">
            <h2 className="card-title">{faq.question}</h2>
            <p className="card-body">{faq.answer}</p>
          </article>
        ))}
      </section>

      <div className="help-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onStartPreparation}
        >
          {t.startPreparationButton}
        </button>
      </div>
    </div>
  )
}

export default HelpScreen
