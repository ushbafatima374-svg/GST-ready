import { useRef, useState } from 'react'
import { createEmptySupplyItem, SUPPLY_TYPE_KEYS } from '../../data/wizardConfig'
import { validateGoodsAndServices } from '../../utils/validation'
import FormField from './FormField'

const MAX_SUPPLY_ITEMS = 5

function getNextItemId(items, prefix) {
  let maxNum = items.length
  for (const item of items) {
    const match = new RegExp(`^${prefix}-(\\d+)$`).exec(item.id)
    if (match) {
      maxNum = Math.max(maxNum, Number(match[1]))
    }
  }
  return `${prefix}-${maxNum + 1}`
}

function GoodsAndServicesStep({
  values,
  onChange,
  onBack,
  onContinue,
  stepCopy,
  t,
  requiredTag,
  optionalTag,
  buttons,
  headingRef,
}) {
  const [errorsState, setErrorsState] = useState({
    supplyType: undefined,
    goodsById: {},
    servicesById: {},
  })
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const errorSummaryRef = useRef(null)

  const showGoods = values.supplyType === 'goods' || values.supplyType === 'both'
  const showServices = values.supplyType === 'services' || values.supplyType === 'both'

  const revalidateIfNeeded = (nextValues) => {
    if (!hasAttemptedSubmit) return
    const { errors } = validateGoodsAndServices(nextValues)
    setErrorsState(errors)
  }

  const handleSupplyTypeChange = (nextType) => {
    const nextValues = { ...values, supplyType: nextType }
    onChange(nextValues)
    if (hasAttemptedSubmit || errorsState.supplyType) {
      const { errors } = validateGoodsAndServices(nextValues)
      setErrorsState(errors)
    }
  }

  const handleItemChange = (listKey, itemId, field, nextVal) => {
    const updatedList = (values[listKey] || []).map((item) =>
      item.id === itemId ? { ...item, [field]: nextVal } : item,
    )
    const nextValues = { ...values, [listKey]: updatedList }
    onChange(nextValues)
    revalidateIfNeeded(nextValues)
  }

  const handleAddItem = (listKey, prefix) => {
    const current = values[listKey] || []
    if (current.length >= MAX_SUPPLY_ITEMS) return
    const nextId = getNextItemId(current, prefix)
    const nextValues = {
      ...values,
      [listKey]: [...current, createEmptySupplyItem(nextId)],
    }
    onChange(nextValues)
    window.requestAnimationFrame(() => {
      document.getElementById(`gs-${nextId}-description`)?.focus()
    })
  }

  const handleRemoveItem = (listKey, itemId) => {
    const current = values[listKey] || []
    if (current.length <= 1) return
    const nextValues = {
      ...values,
      [listKey]: current.filter((item) => item.id !== itemId),
    }
    onChange(nextValues)
    revalidateIfNeeded(nextValues)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const { isValid, errors } = validateGoodsAndServices(values)
    setErrorsState(errors)

    if (!isValid) {
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    onContinue()
  }

  const summaryErrors = []
  if (errorsState.supplyType) {
    summaryErrors.push({
      key: 'supplyType',
      targetId: 'gs-supply-goods',
      message: t.errors[errorsState.supplyType],
    })
  }
  for (const item of values.goodsItems || []) {
    const err = errorsState.goodsById?.[item.id]
    if (err?.description) {
      summaryErrors.push({
        key: `${item.id}-desc`,
        targetId: `gs-${item.id}-description`,
        message: t.errors[err.description],
      })
    }
    if (err?.code) {
      summaryErrors.push({
        key: `${item.id}-code`,
        targetId: `gs-${item.id}-code`,
        message: t.errors[err.code],
      })
    }
  }
  for (const item of values.servicesItems || []) {
    const err = errorsState.servicesById?.[item.id]
    if (err?.description) {
      summaryErrors.push({
        key: `${item.id}-desc`,
        targetId: `gs-${item.id}-description`,
        message: t.errors[err.description],
      })
    }
    if (err?.code) {
      summaryErrors.push({
        key: `${item.id}-code`,
        targetId: `gs-${item.id}-code`,
        message: t.errors[err.code],
      })
    }
  }

  const focusTarget = (targetId) => {
    const el = document.getElementById(targetId)
    if (el) {
      el.focus()
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <form className="wizard-form" noValidate onSubmit={handleSubmit}>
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
        <p>{t.hsnSacBanner}</p>
      </div>

      {summaryErrors.length > 0 && (
        <div
          ref={errorSummaryRef}
          className="error-summary"
          role="alert"
          tabIndex={-1}
          aria-labelledby="gs-error-summary-title"
        >
          <h2 id="gs-error-summary-title" className="error-summary-title">
            <span className="field-error-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M12 7.5v6M12 16.5h.01"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>{t.errorSummaryTitle}</span>
          </h2>
          <ul className="error-summary-list">
            {summaryErrors.map((err) => (
              <li key={err.key}>
                <button
                  type="button"
                  className="error-summary-link"
                  onClick={() => focusTarget(err.targetId)}
                >
                  {err.message}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <section className="card form-section-card" aria-labelledby="gs-supply-heading">
        <div className="form-section-head">
          <h2 id="gs-supply-heading" className="form-section-title">
            {t.sections.supplyType}
          </h2>
        </div>

        <fieldset
          className={`radio-fieldset ${errorsState.supplyType ? 'has-error' : ''}`}
          aria-describedby={
            errorsState.supplyType
              ? 'gs-supply-hint gs-supply-error'
              : 'gs-supply-hint'
          }
        >
          <legend className="field-label fieldset-legend-row">
            <span>{t.fields.supplyType.label}</span>
            <span className="field-badge is-required">{requiredTag}</span>
          </legend>
          <p id="gs-supply-hint" className="field-hint">
            {t.fields.supplyType.hint}
          </p>
          <div className="radio-group radio-group-stack">
            {SUPPLY_TYPE_KEYS.map((key) => (
              <label key={key} className="radio-option">
                <input
                  id={`gs-supply-${key}`}
                  type="radio"
                  name="supplyType"
                  value={key}
                  checked={values.supplyType === key}
                  onChange={(e) => handleSupplyTypeChange(e.target.value)}
                />
                <span>{t.fields.supplyType.options[key]}</span>
              </label>
            ))}
          </div>
          {errorsState.supplyType && (
            <p id="gs-supply-error" className="field-error" aria-live="polite">
              <span className="field-error-icon" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M12 7.5v6M12 16.5h.01"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span>
                <strong className="field-error-prefix">{t.errorPrefix} </strong>
                {t.errors[errorsState.supplyType]}
              </span>
            </p>
          )}
        </fieldset>
      </section>

      {showGoods && (
        <section className="card form-section-card" aria-labelledby="gs-goods-heading">
          <div className="form-section-head">
            <h2 id="gs-goods-heading" className="form-section-title">
              {t.sections.goods}
            </h2>
          </div>

          <div className="form-grid">
            {(values.goodsItems || []).map((item, idx) => {
              const itemErr = errorsState.goodsById?.[item.id] || {}
              return (
                <div key={item.id} className="supply-row-card">
                  <div className="form-grid-two">
                    <FormField
                      id={`gs-${item.id}-description`}
                      label={t.fields.goodDescription.label.replace(
                        '{index}',
                        String(idx + 1),
                      )}
                      required={idx === 0}
                      requiredTag={requiredTag}
                      optionalTag={optionalTag}
                      hint={t.fields.goodDescription.hint}
                      example={t.fields.goodDescription.example}
                      error={
                        itemErr.description ? t.errors[itemErr.description] : undefined
                      }
                      errorPrefix={t.errorPrefix}
                    >
                      {({ id, describedBy, isInvalid }) => (
                        <input
                          id={id}
                          type="text"
                          className="form-input"
                          value={item.description}
                          placeholder={t.fields.goodDescription.placeholder}
                          aria-required={idx === 0 ? 'true' : undefined}
                          aria-invalid={isInvalid ? 'true' : undefined}
                          aria-describedby={describedBy}
                          onChange={(e) =>
                            handleItemChange(
                              'goodsItems',
                              item.id,
                              'description',
                              e.target.value,
                            )
                          }
                        />
                      )}
                    </FormField>

                    <FormField
                      id={`gs-${item.id}-code`}
                      label={t.fields.hsnCode.label}
                      required={false}
                      requiredTag={requiredTag}
                      optionalTag={optionalTag}
                      hint={t.fields.hsnCode.hint}
                      example={t.fields.hsnCode.example}
                      error={itemErr.code ? t.errors[itemErr.code] : undefined}
                      errorPrefix={t.errorPrefix}
                    >
                      {({ id, describedBy, isInvalid }) => (
                        <input
                          id={id}
                          type="text"
                          inputMode="numeric"
                          className="form-input form-input-mono"
                          value={item.code}
                          placeholder={t.fields.hsnCode.placeholder}
                          aria-invalid={isInvalid ? 'true' : undefined}
                          aria-describedby={describedBy}
                          onChange={(e) =>
                            handleItemChange('goodsItems', item.id, 'code', e.target.value)
                          }
                        />
                      )}
                    </FormField>
                  </div>

                  {(values.goodsItems || []).length > 1 && (
                    <div className="supply-row-actions">
                      <button
                        type="button"
                        className="btn-remove-person"
                        aria-label={t.removeGoodAriaLabel.replace(
                          '{index}',
                          String(idx + 1),
                        )}
                        onClick={() => handleRemoveItem('goodsItems', item.id)}
                      >
                        {t.removeItemButton}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {(values.goodsItems || []).length < MAX_SUPPLY_ITEMS && (
            <div className="add-person-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleAddItem('goodsItems', 'good')}
              >
                {t.addGoodButton}
              </button>
            </div>
          )}
        </section>
      )}

      {showServices && (
        <section className="card form-section-card" aria-labelledby="gs-services-heading">
          <div className="form-section-head">
            <h2 id="gs-services-heading" className="form-section-title">
              {t.sections.services}
            </h2>
          </div>

          <div className="form-grid">
            {(values.servicesItems || []).map((item, idx) => {
              const itemErr = errorsState.servicesById?.[item.id] || {}
              return (
                <div key={item.id} className="supply-row-card">
                  <div className="form-grid-two">
                    <FormField
                      id={`gs-${item.id}-description`}
                      label={t.fields.serviceDescription.label.replace(
                        '{index}',
                        String(idx + 1),
                      )}
                      required={idx === 0}
                      requiredTag={requiredTag}
                      optionalTag={optionalTag}
                      hint={t.fields.serviceDescription.hint}
                      example={t.fields.serviceDescription.example}
                      error={
                        itemErr.description ? t.errors[itemErr.description] : undefined
                      }
                      errorPrefix={t.errorPrefix}
                    >
                      {({ id, describedBy, isInvalid }) => (
                        <input
                          id={id}
                          type="text"
                          className="form-input"
                          value={item.description}
                          placeholder={t.fields.serviceDescription.placeholder}
                          aria-required={idx === 0 ? 'true' : undefined}
                          aria-invalid={isInvalid ? 'true' : undefined}
                          aria-describedby={describedBy}
                          onChange={(e) =>
                            handleItemChange(
                              'servicesItems',
                              item.id,
                              'description',
                              e.target.value,
                            )
                          }
                        />
                      )}
                    </FormField>

                    <FormField
                      id={`gs-${item.id}-code`}
                      label={t.fields.sacCode.label}
                      required={false}
                      requiredTag={requiredTag}
                      optionalTag={optionalTag}
                      hint={t.fields.sacCode.hint}
                      example={t.fields.sacCode.example}
                      error={itemErr.code ? t.errors[itemErr.code] : undefined}
                      errorPrefix={t.errorPrefix}
                    >
                      {({ id, describedBy, isInvalid }) => (
                        <input
                          id={id}
                          type="text"
                          inputMode="numeric"
                          className="form-input form-input-mono"
                          value={item.code}
                          placeholder={t.fields.sacCode.placeholder}
                          aria-invalid={isInvalid ? 'true' : undefined}
                          aria-describedby={describedBy}
                          onChange={(e) =>
                            handleItemChange(
                              'servicesItems',
                              item.id,
                              'code',
                              e.target.value,
                            )
                          }
                        />
                      )}
                    </FormField>
                  </div>

                  {(values.servicesItems || []).length > 1 && (
                    <div className="supply-row-actions">
                      <button
                        type="button"
                        className="btn-remove-person"
                        aria-label={t.removeServiceAriaLabel.replace(
                          '{index}',
                          String(idx + 1),
                        )}
                        onClick={() => handleRemoveItem('servicesItems', item.id)}
                      >
                        {t.removeItemButton}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {(values.servicesItems || []).length < MAX_SUPPLY_ITEMS && (
            <div className="add-person-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => handleAddItem('servicesItems', 'service')}
              >
                {t.addServiceButton}
              </button>
            </div>
          )}
        </section>
      )}

      <div className="wizard-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          {buttons.back}
        </button>
        <button type="submit" className="btn btn-primary">
          {buttons.continue}
        </button>
      </div>
    </form>
  )
}

export default GoodsAndServicesStep
