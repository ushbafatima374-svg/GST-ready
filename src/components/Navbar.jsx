function Navbar({ language, onLanguageChange, activeView, onNavigateHome, onOpenHelp, t }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          type="button"
          className="brand-button"
          onClick={onNavigateHome}
          aria-label={t.brandHomeLabel}
        >
          <span className="brand-mark" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 7.5h10M7 12h7M7 16.5h4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M14.5 16.5l1.75 1.75 3.25-3.25"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-name">{t.brandName}</span>
        </button>

        <nav className="header-controls" aria-label={t.languageLabel}>
          <div className="lang-switcher" role="group" aria-label={t.languageLabel}>
            <button
              type="button"
              className={`lang-option ${language === 'en' ? 'is-active' : ''}`}
              aria-pressed={language === 'en'}
              lang="en"
              onClick={() => onLanguageChange('en')}
            >
              {t.english}
            </button>
            <button
              type="button"
              className={`lang-option ${language === 'hi' ? 'is-active' : ''}`}
              aria-pressed={language === 'hi'}
              lang="hi"
              onClick={() => onLanguageChange('hi')}
            >
              {t.hindi}
            </button>
          </div>

          <button
            type="button"
            className={`nav-help-link ${activeView === 'help' ? 'is-active' : ''}`}
            aria-current={activeView === 'help' ? 'page' : undefined}
            onClick={onOpenHelp}
          >
            {t.help}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
