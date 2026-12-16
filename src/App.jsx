import { useEffect, useRef, useState } from 'react'
import { translations } from './data/translations'
import {
  INITIAL_AUTHORISED_SIGNATORY,
  INITIAL_BANK_DETAILS,
  INITIAL_BUSINESS_DETAILS,
  INITIAL_DOCUMENT_CHECKLIST,
  INITIAL_GOODS_AND_SERVICES,
  INITIAL_PLACE_OF_BUSINESS,
  INITIAL_PROMOTERS,
  WIZARD_STEPS,
} from './data/wizardConfig'
import { sanitizeWizardDataForStorage } from './utils/masking'
import { pruneCheckedDocumentIds } from './utils/checklist'
import { isWizardStepValid } from './utils/validation'
import Navbar from './components/Navbar'
import WelcomeScreen from './components/WelcomeScreen'
import PreparationIntro from './components/PreparationIntro'
import PreparationWizard from './components/wizard/PreparationWizard'
import HelpScreen from './components/HelpScreen'
import Footer from './components/Footer'
import './App.css'

const SESSION_STORAGE_KEY = 'gst_ready_session_v1'

function createInitialWizardData() {
  return {
    businessDetails: INITIAL_BUSINESS_DETAILS,
    promoters: INITIAL_PROMOTERS,
    placeOfBusiness: INITIAL_PLACE_OF_BUSINESS,
    bankDetails: INITIAL_BANK_DETAILS,
    authorisedSignatory: INITIAL_AUTHORISED_SIGNATORY,
    goodsAndServices: INITIAL_GOODS_AND_SERVICES,
    documentChecklist: INITIAL_DOCUMENT_CHECKLIST,
  }
}

function loadSessionState() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null

    const safeLanguage = parsed.language === 'hi' ? 'hi' : 'en'
    const safeView = ['welcome', 'wizard', 'prepare', 'help'].includes(parsed.activeView)
      ? parsed.activeView
      : 'welcome'

    const defaults = createInitialWizardData()
    const safeWizardData = {
      businessDetails: {
        ...defaults.businessDetails,
        ...(parsed.wizardData?.businessDetails || {}),
        pan: '',
      },
      promoters:
        Array.isArray(parsed.wizardData?.promoters) &&
        parsed.wizardData.promoters.length > 0
          ? parsed.wizardData.promoters.map((p) => ({
              ...p,
              pan: '',
              aadhaar: '',
            }))
          : defaults.promoters,
      placeOfBusiness: {
        ...defaults.placeOfBusiness,
        ...(parsed.wizardData?.placeOfBusiness || {}),
      },
      bankDetails: {
        ...defaults.bankDetails,
        ...(parsed.wizardData?.bankDetails || {}),
        accountNumber: '',
      },
      authorisedSignatory: {
        ...defaults.authorisedSignatory,
        ...(parsed.wizardData?.authorisedSignatory || {}),
      },
      goodsAndServices: {
        ...defaults.goodsAndServices,
        ...(parsed.wizardData?.goodsAndServices || {}),
      },
      documentChecklist: {
        ...defaults.documentChecklist,
        ...(parsed.wizardData?.documentChecklist || {}),
      },
    }

    let maxValidIndex = 0
    for (let i = 0; i < WIZARD_STEPS.length - 1; i += 1) {
      if (isWizardStepValid(WIZARD_STEPS[i].id, safeWizardData)) {
        maxValidIndex = i + 1
      } else {
        break
      }
    }

    const requestedStep = Number.isInteger(parsed.wizardStepIndex)
      ? parsed.wizardStepIndex
      : 0
    const safeStepIndex = Math.max(0, Math.min(requestedStep, maxValidIndex))

    const safeCompleted = Array.isArray(parsed.completedStepIds)
      ? parsed.completedStepIds
      : []

    return {
      language: safeLanguage,
      activeView: safeView,
      wizardStepIndex: safeStepIndex,
      completedStepIds: safeCompleted,
      wizardData: safeWizardData,
    }
  } catch {
    return null
  }
}

function App() {
  const [initialSession] = useState(() => loadSessionState())
  const [language, setLanguage] = useState(initialSession?.language || 'en')
  const [activeView, setActiveView] = useState(initialSession?.activeView || 'welcome')
  const [previousView, setPreviousView] = useState('welcome')
  const [wizardStepIndex, setWizardStepIndex] = useState(
    initialSession?.wizardStepIndex ?? 0,
  )
  const [completedStepIds, setCompletedStepIds] = useState(
    initialSession?.completedStepIds || [],
  )
  const [wizardData, setWizardData] = useState(
    initialSession?.wizardData || createInitialWizardData,
  )
  const shouldMoveFocusRef = useRef(false)
  const headingRef = useRef(null)

  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = t.meta.title
  }, [language, t.meta.title])

  useEffect(() => {
    try {
      const sanitizedData = sanitizeWizardDataForStorage(wizardData)
      window.sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({
          language,
          activeView,
          wizardStepIndex,
          completedStepIds,
          wizardData: sanitizedData,
        }),
      )
    } catch {
      // Ignore storage errors if sessionStorage is restricted
    }
  }, [language, activeView, wizardStepIndex, completedStepIds, wizardData])

  useEffect(() => {
    if (!shouldMoveFocusRef.current) return
    shouldMoveFocusRef.current = false
    window.scrollTo({ top: 0, behavior: 'auto' })
    headingRef.current?.focus()
  }, [activeView])

  const navigateTo = (nextView) => {
    if (nextView === activeView) return
    if (nextView === 'help' || nextView === 'prepare') {
      setPreviousView(activeView)
    }
    shouldMoveFocusRef.current = true
    setActiveView(nextView)
  }

  const handleUpdateSection = (sectionKey, nextValue) => {
    setWizardData((prev) => {
      const nextData = {
        ...prev,
        [sectionKey]: nextValue,
      }
      return {
        ...nextData,
        documentChecklist: {
          ...nextData.documentChecklist,
          checkedDocumentIds: pruneCheckedDocumentIds(
            nextData.documentChecklist?.checkedDocumentIds,
            nextData,
          ),
        },
      }
    })
  }

  const handleSelectSignatory = (promoterId) => {
    setWizardData((prev) => ({
      ...prev,
      promoters: prev.promoters.map((p) => ({
        ...p,
        isAuthorisedSignatory: p.id === promoterId,
      })),
    }))
  }

  const handleToggleChecklistDocument = (docId) => {
    setWizardData((prev) => {
      const current = prev.documentChecklist.checkedDocumentIds || []
      const nextIds = current.includes(docId)
        ? current.filter((id) => id !== docId)
        : [...current, docId]
      return {
        ...prev,
        documentChecklist: {
          ...prev.documentChecklist,
          checkedDocumentIds: nextIds,
        },
      }
    })
  }

  const handleMarkStepCompleted = (stepId) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev : [...prev, stepId],
    )
  }

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.meta.skipToContent}
      </a>

      <div className="no-print">
        <Navbar
          language={language}
          onLanguageChange={setLanguage}
          activeView={activeView}
          onNavigateHome={() => navigateTo('welcome')}
          onOpenHelp={() => navigateTo('help')}
          t={t.nav}
        />
      </div>

      <main id="main-content" className="main-content" tabIndex={-1}>
        <div className="container">
          {activeView === 'welcome' && (
            <WelcomeScreen
              t={t.welcome}
              onStartPreparation={() => navigateTo('wizard')}
              headingRef={headingRef}
            />
          )}

          {activeView === 'wizard' && (
            <PreparationWizard
              t={t.wizard}
              opensNewTab={t.meta.opensNewTab}
              wizardData={wizardData}
              currentStepIndex={wizardStepIndex}
              completedStepIds={completedStepIds}
              onStepIndexChange={setWizardStepIndex}
              onMarkStepCompleted={handleMarkStepCompleted}
              onUpdateSection={handleUpdateSection}
              onSelectSignatory={handleSelectSignatory}
              onToggleChecklistDocument={handleToggleChecklistDocument}
              onBackToWelcome={() => navigateTo('welcome')}
              onOpenOverview={() => navigateTo('prepare')}
              headingRef={headingRef}
            />
          )}

          {activeView === 'prepare' && (
            <PreparationIntro
              t={t.prepareIntro}
              onBack={() =>
                navigateTo(previousView === 'wizard' ? 'wizard' : 'welcome')
              }
              onOpenHelp={() => navigateTo('help')}
              onStartWizard={() => navigateTo('wizard')}
              headingRef={headingRef}
            />
          )}

          {activeView === 'help' && (
            <HelpScreen
              t={t.help}
              onBack={() =>
                navigateTo(previousView === 'help' ? 'welcome' : previousView)
              }
              onStartPreparation={() => navigateTo('prepare')}
              headingRef={headingRef}
            />
          )}
        </div>
      </main>

      <div className="no-print">
        <Footer t={t.footer} />
      </div>
    </div>
  )
}

export default App
