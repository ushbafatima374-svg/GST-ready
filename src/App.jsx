import { useEffect, useRef, useState } from 'react'
import { translations } from './data/translations'
import Navbar from './components/Navbar'
import WelcomeScreen from './components/WelcomeScreen'
import PreparationIntro from './components/PreparationIntro'
import HelpScreen from './components/HelpScreen'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [language, setLanguage] = useState('en')
  const [activeView, setActiveView] = useState('welcome')
  const [previousView, setPreviousView] = useState('welcome')
  const shouldMoveFocusRef = useRef(false)
  const headingRef = useRef(null)

  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
  }, [language, t.meta.title])

  useEffect(() => {
    if (!shouldMoveFocusRef.current) return
    shouldMoveFocusRef.current = false
    window.scrollTo({ top: 0, behavior: 'auto' })
    headingRef.current?.focus()
  }, [activeView])

  const navigateTo = (nextView) => {
    if (nextView === activeView) return
    if (nextView === 'help') {
      setPreviousView(activeView)
    }
    shouldMoveFocusRef.current = true
    setActiveView(nextView)
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.meta.skipToContent}
      </a>

      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        activeView={activeView}
        onNavigateHome={() => navigateTo('welcome')}
        onOpenHelp={() => navigateTo('help')}
        t={t.nav}
      />

      <main id="main-content" className="main-content" tabIndex={-1}>
        <div className="container">
          {activeView === 'welcome' && (
            <WelcomeScreen
              t={t.welcome}
              onStartPreparation={() => navigateTo('prepare')}
              headingRef={headingRef}
            />
          )}

          {activeView === 'prepare' && (
            <PreparationIntro
              t={t.prepareIntro}
              onBack={() => navigateTo('welcome')}
              onOpenHelp={() => navigateTo('help')}
              headingRef={headingRef}
            />
          )}

          {activeView === 'help' && (
            <HelpScreen
              t={t.help}
              onBack={() => navigateTo(previousView === 'help' ? 'welcome' : previousView)}
              onStartPreparation={() => navigateTo('prepare')}
              headingRef={headingRef}
            />
          )}
        </div>
      </main>

      <Footer t={t.footer} />
    </div>
  )
}

export default App
