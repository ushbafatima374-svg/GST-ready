import { buildDocumentChecklist } from '../../utils/checklist'

const CATEGORY_ORDER = ['identity', 'business', 'premises', 'signatory', 'bank']

function DocumentChecklistStep({
  wizardData,
  checkedDocumentIds,
  onToggleDocument,
  onBack,
  onContinue,
  stepCopy,
  t,
  buttons,
  headingRef,
}) {
  const checklistItems = buildDocumentChecklist(wizardData)
  const validItemIds = new Set(checklistItems.map((item) => item.id))
  const checkedCount = (checkedDocumentIds || []).filter((id) =>
    validItemIds.has(id),
  ).length

  const progressText = t.progressText
    .replace('{checked}', String(checkedCount))
    .replace('{total}', String(checklistItems.length))

  return (
    <div className="wizard-form">
      <div className="wizard-step-header">
        <h1
          id="wizard-step-heading"
          ref={headingRef}
          tabIndex={-1}
          className="wizard-step-title"
        >
          {stepCopy.title}
        </h1>
        <p className="wizard-step-description">{stepCopy.description}</p>
      </div>

      <div className="wizard-info-banner" role="note">
        <p>{t.helperNote}</p>
      </div>

      <div className="checklist-progress-bar" aria-live="polite">
        <strong>{progressText}</strong>
      </div>

      {CATEGORY_ORDER.map((categoryKey) => {
        const itemsInCategory = checklistItems.filter(
          (item) => item.category === categoryKey,
        )
        if (itemsInCategory.length === 0) return null

        return (
          <section
            key={categoryKey}
            className="card form-section-card"
            aria-labelledby={`chk-cat-${categoryKey}`}
          >
            <div className="form-section-head">
              <h2 id={`chk-cat-${categoryKey}`} className="form-section-title">
                {t.categories[categoryKey]}
              </h2>
            </div>

            <div className="checklist-items-list">
              {itemsInCategory.map((item) => {
                const isChecked = (checkedDocumentIds || []).includes(item.id)
                const rawTitle = t.items[item.titleKey]
                const title =
                  item.count !== undefined
                    ? rawTitle.replace('{count}', String(item.count))
                    : rawTitle

                return (
                  <label
                    key={item.id}
                    htmlFor={`chk-${item.id}`}
                    className={`doc-checklist-item ${isChecked ? 'is-checked' : ''}`}
                  >
                    <input
                      id={`chk-${item.id}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleDocument(item.id)}
                    />
                    <div className="doc-checklist-content">
                      <div className="doc-checklist-title-row">
                        <span className="doc-checklist-title">{title}</span>
                        <span
                          className={`field-badge ${
                            item.required ? 'is-required' : 'is-optional'
                          }`}
                        >
                          {item.required ? t.requiredBadge : t.optionalBadge}
                        </span>
                      </div>
                      <p className="field-hint">{t.items[item.descriptionKey]}</p>
                    </div>
                  </label>
                )
              })}
            </div>
          </section>
        )
      })}

      <div className="wizard-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          {buttons.back}
        </button>
        <button type="button" className="btn btn-primary" onClick={onContinue}>
          {buttons.continue}
        </button>
      </div>
    </div>
  )
}

export default DocumentChecklistStep
