function WizardProgress({
  steps,
  currentStepIndex,
  completedStepIds,
  maxAllowedIndex,
  onSelectStep,
  t,
}) {
  const totalSteps = steps.length
  const stepCounterText = t.stepCounter
    .replace('{current}', String(currentStepIndex + 1))
    .replace('{total}', String(totalSteps))

  const completedCountText = t.completedStepsBadge
    .replace('{count}', String(completedStepIds.length))
    .replace('{total}', String(totalSteps))

  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100)

  return (
    <div className="wizard-progress-card">
      <div className="wizard-progress-meta">
        <span className="wizard-step-counter">{stepCounterText}</span>
        <div className="wizard-progress-right">
          {completedStepIds.length > 0 && (
            <span className="wizard-completed-badge">
              <span aria-hidden="true">✓</span> {completedCountText}
            </span>
          )}
          <span className="wizard-progress-percent" aria-hidden="true">
            {progressPercent}%
          </span>
        </div>
      </div>

      <div
        className="wizard-progress-track"
        role="progressbar"
        aria-label={t.progressLabel}
        aria-valuenow={currentStepIndex + 1}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuetext={stepCounterText}
      >
        <div
          className="wizard-progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <nav className="wizard-stepper-nav" aria-label={t.progressLabel}>
        <ol className="wizard-steps-list">
          {steps.map((step, index) => {
            const stepCopy = t.steps[step.id]
            const isCurrent = index === currentStepIndex
            const isCompleted = completedStepIds.includes(step.id)
            const canNavigate = index !== currentStepIndex && index <= maxAllowedIndex

            const itemClasses = [
              'wizard-step-item',
              isCurrent ? 'is-current' : '',
              isCompleted && !isCurrent ? 'is-completed' : '',
              !isCurrent && !isCompleted ? 'is-upcoming' : '',
            ]
              .filter(Boolean)
              .join(' ')

            const statusAnnouncement = isCurrent
              ? t.currentLabel
              : isCompleted
                ? t.completedLabel
                : ''

            const innerContent = (
              <>
                <span className="wizard-step-num" aria-hidden="true">
                  {isCompleted && !isCurrent ? '✓' : index + 1}
                </span>
                <span className="wizard-step-label">
                  {stepCopy.shortTitle}
                  {statusAnnouncement && (
                    <span className="sr-only"> ({statusAnnouncement})</span>
                  )}
                </span>
              </>
            )

            return (
              <li key={step.id} className={itemClasses}>
                {canNavigate ? (
                  <button
                    type="button"
                    className="wizard-step-btn"
                    onClick={() => onSelectStep(index)}
                  >
                    {innerContent}
                  </button>
                ) : (
                  <div
                    className="wizard-step-static"
                    aria-current={isCurrent ? 'step' : undefined}
                  >
                    {innerContent}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}

export default WizardProgress
