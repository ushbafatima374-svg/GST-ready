import { useEffect, useRef, useState } from 'react'
import { WIZARD_STEPS } from '../../data/wizardConfig'
import { isWizardStepValid } from '../../utils/validation'
import WizardProgress from './WizardProgress'
import BusinessDetailsStep from './BusinessDetailsStep'
import PromoterDetailsStep from './PromoterDetailsStep'
import PlaceOfBusinessStep from './PlaceOfBusinessStep'
import BankDetailsStep from './BankDetailsStep'
import AuthorisedSignatoryStep from './AuthorisedSignatoryStep'
import GoodsAndServicesStep from './GoodsAndServicesStep'
import DocumentChecklistStep from './DocumentChecklistStep'
import ReviewSummaryStep from './ReviewSummaryStep'

function PreparationWizard({
  t,
  opensNewTab,
  wizardData,
  currentStepIndex,
  completedStepIds,
  onStepIndexChange,
  onMarkStepCompleted,
  onUpdateSection,
  onSelectSignatory,
  onToggleChecklistDocument,
  onBackToWelcome,
  onOpenOverview,
  headingRef,
}) {
  const [recentCompletedStepId, setRecentCompletedStepId] = useState(null)
  const stepHeadingRef = useRef(null)
  const hasNavigatedStepRef = useRef(false)

  const activeStep = WIZARD_STEPS[currentStepIndex]

  let maxAllowedIndex = 0
  for (let i = 0; i < WIZARD_STEPS.length - 1; i += 1) {
    if (isWizardStepValid(WIZARD_STEPS[i].id, wizardData)) {
      maxAllowedIndex = i + 1
    } else {
      break
    }
  }

  useEffect(() => {
    if (!hasNavigatedStepRef.current) return
    hasNavigatedStepRef.current = false
    window.scrollTo({ top: 0, behavior: 'auto' })
    stepHeadingRef.current?.focus()
  }, [currentStepIndex])

  const goToStep = (nextIndex, clearSuccess = true) => {
    if (clearSuccess) {
      setRecentCompletedStepId(null)
    }
    hasNavigatedStepRef.current = true
    onStepIndexChange(nextIndex)
  }

  const handleStepContinue = () => {
    onMarkStepCompleted(activeStep.id)
    if (currentStepIndex < WIZARD_STEPS.length - 1) {
      setRecentCompletedStepId(activeStep.id)
      goToStep(currentStepIndex + 1, false)
    }
  }

  const handleStepBack = () => {
    setRecentCompletedStepId(null)
    if (currentStepIndex === 0) {
      onBackToWelcome()
      return
    }
    goToStep(currentStepIndex - 1)
  }

  const assignedHeadingRef = (node) => {
    stepHeadingRef.current = node
    if (headingRef) {
      headingRef.current = node
    }
  }

  return (
    <div className="wizard-shell">
      <div className="wizard-top-bar no-print">
        <div className="wizard-top-notes">
          <p className="wizard-top-note">{t.topNote}</p>
          <p className="wizard-privacy-note">{t.privacyNote}</p>
        </div>
        <button
          type="button"
          className="wizard-overview-link"
          onClick={onOpenOverview}
        >
          {t.overviewLink}
        </button>
      </div>

      <div className="no-print">
        <WizardProgress
          steps={WIZARD_STEPS}
          currentStepIndex={currentStepIndex}
          completedStepIds={completedStepIds}
          maxAllowedIndex={maxAllowedIndex}
          onSelectStep={(idx) => goToStep(idx)}
          t={t}
        />
      </div>

      {recentCompletedStepId && (
        <div className="wizard-success-banner no-print" role="status" aria-live="polite">
          <span className="wizard-success-icon" aria-hidden="true">
            ✓
          </span>
          <span>
            {t.stepCompletedSuccess.replace(
              '{step}',
              t.steps[recentCompletedStepId].shortTitle,
            )}
          </span>
        </div>
      )}

      {activeStep.id === 'businessDetails' && (
        <BusinessDetailsStep
          values={wizardData.businessDetails}
          onChange={(next) => onUpdateSection('businessDetails', next)}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.businessDetails}
          t={t.businessDetails}
          requiredTag={t.requiredTag}
          optionalTag={t.optionalTag}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'promoterDetails' && (
        <PromoterDetailsStep
          promoters={wizardData.promoters}
          businessConstitution={wizardData.businessDetails.constitution}
          onChange={(next) => onUpdateSection('promoters', next)}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.promoterDetails}
          t={t.promoterDetails}
          requiredTag={t.requiredTag}
          optionalTag={t.optionalTag}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'placeOfBusiness' && (
        <PlaceOfBusinessStep
          values={wizardData.placeOfBusiness}
          onChange={(next) => onUpdateSection('placeOfBusiness', next)}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.placeOfBusiness}
          t={t.placeOfBusiness}
          requiredTag={t.requiredTag}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'bankDetails' && (
        <BankDetailsStep
          values={wizardData.bankDetails}
          onChange={(next) => onUpdateSection('bankDetails', next)}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.bankDetails}
          t={t.bankDetails}
          requiredTag={t.requiredTag}
          optionalTag={t.optionalTag}
          optionalBadge={t.optionalBadge}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'authorisedSignatory' && (
        <AuthorisedSignatoryStep
          values={wizardData.authorisedSignatory}
          promoters={wizardData.promoters}
          promoterTranslations={t.promoterDetails}
          onChange={(next) => onUpdateSection('authorisedSignatory', next)}
          onSelectSignatory={onSelectSignatory}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.authorisedSignatory}
          t={t.authorisedSignatory}
          requiredTag={t.requiredTag}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'goodsAndServices' && (
        <GoodsAndServicesStep
          values={wizardData.goodsAndServices}
          onChange={(next) => onUpdateSection('goodsAndServices', next)}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.goodsAndServices}
          t={t.goodsAndServices}
          requiredTag={t.requiredTag}
          optionalTag={t.optionalTag}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'documentChecklist' && (
        <DocumentChecklistStep
          wizardData={wizardData}
          checkedDocumentIds={wizardData.documentChecklist.checkedDocumentIds}
          onToggleDocument={onToggleChecklistDocument}
          onBack={handleStepBack}
          onContinue={handleStepContinue}
          stepCopy={t.steps.documentChecklist}
          t={t.documentChecklist}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}

      {activeStep.id === 'reviewSummary' && (
        <ReviewSummaryStep
          wizardData={wizardData}
          onEditStep={(idx) => goToStep(idx)}
          onBack={handleStepBack}
          stepCopy={t.steps.reviewSummary}
          t={t.reviewSummary}
          opensNewTab={opensNewTab}
          wizardTranslations={t}
          buttons={t.buttons}
          headingRef={assignedHeadingRef}
        />
      )}
    </div>
  )
}

export default PreparationWizard
