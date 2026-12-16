import { useRef, useState } from 'react'
import {
  AUTHORISATION_PROOF_KEYS,
  VERIFICATION_METHOD_KEYS,
} from '../../data/wizardConfig'
import { maskPan } from '../../utils/masking'
import { validateAuthorisedSignatory } from '../../utils/validation'
import FormField from './FormField'

const FIELD_ORDER = [
  'verificationMethod',
  'isIndianResident',
  'authorisationProof',
  'confirmedAccuracy',
]

function AuthorisedSignatoryStep({
  values,
  promoters,
  promoterTranslations,
  onChange,
  onSelectSignatory,
  onBack,
  onContinue,
  stepCopy,
  t,
  requiredTag,
  buttons,
  headingRef,
}) {
  const [fieldErrors, setFieldErrors] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const errorSummaryRef = useRef(null)

  const selectedSignatory = promoters.find((p) => p.isAuthorisedSignatory)

  const handleFieldChange = (fieldName, nextValue) => {
    const updatedValues = { ...values, [fieldName]: nextValue }
    onChange(updatedValues)

    if (hasAttemptedSubmit || fieldErrors[fieldName]) {
      const { errors } = validateAuthorisedSignatory(updatedValues, promoters)
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: errors[fieldName],
      }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const { isValid, errors } = validateAuthorisedSignatory(values, promoters)
    setFieldErrors(errors)

    if (!isValid) {
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    onContinue()
  }

  const focusField = (fieldKey) => {
    const targetId =
      fieldKey === 'isIndianResident'
        ? 'as-resident-yes'
        : fieldKey === 'confirmedAccuracy'
          ? 'as-confirmedAccuracy'
          : `as-${fieldKey}`
    const el = document.getElementById(targetId)
    if (el) {
      el.focus()
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const activeErrorKeys = FIELD_ORDER.filter((key) => Boolean(fieldErrors[key]))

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

      {activeErrorKeys.length > 0 && (
        <div
          ref={errorSummaryRef}
          className="error-summary"
          role="alert"
          tabIndex={-1}
          aria-labelledby="as-error-summary-title"
        >
          <h2 id="as-error-summary-title" className="error-summary-title">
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
            {activeErrorKeys.map((key) => (
              <li key={key}>
                <button
                  type="button"
                  className="error-summary-link"
                  onClick={() => focusField(key)}
                >
                  {t.errors[fieldErrors[key]]}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <section className="card form-section-card" aria-labelledby="as-designated-heading">
        <div className="form-section-head">
          <h2 id="as-designated-heading" className="form-section-title">
            {t.designatedCardTitle}
          </h2>
        </div>

        {selectedSignatory ? (
          <div className="designated-signatory-box">
            <div className="designated-signatory-name">
              <strong>{selectedSignatory.fullName}</strong>
              {selectedSignatory.designation && (
                <span className="step-status-pill">
                  {promoterTranslations.fields.designation.options[selectedSignatory.designation]}
                </span>
              )}
            </div>
            <p className="field-hint">
              {t.maskedPanLabel} <span className="mono-text">{maskPan(selectedSignatory.pan)}</span> •{' '}
              {t.contactLabel} {selectedSignatory.email} / {selectedSignatory.mobile}
            </p>
          </div>
        ) : (
          <p className="field-error">{t.noSignatoryText}</p>
        )}

        {promoters.length > 1 && (
          <div className="form-field">
            <label htmlFor="as-switch-signatory" className="field-label">
              {t.changeSignatoryLabel}
            </label>
            <select
              id="as-switch-signatory"
              className="form-select"
              value={selectedSignatory?.id || ''}
              onChange={(e) => onSelectSignatory(e.target.value)}
            >
              {promoters.map((p, index) => (
                <option key={p.id} value={p.id}>
                  {p.fullName || `${promoterTranslations.personCardTitle.replace('{index}', String(index + 1))}`}
                </option>
              ))}
            </select>
          </div>
        )}
      </section>

      <section className="card form-section-card" aria-labelledby="as-verification-heading">
        <div className="form-section-head">
          <h2 id="as-verification-heading" className="form-section-title">
            {t.sections.verification}
          </h2>
        </div>

        <div className="form-grid">
          <FormField
            id="as-verificationMethod"
            label={t.fields.verificationMethod.label}
            required
            requiredTag={requiredTag}
            hint={t.fields.verificationMethod.hint}
            error={
              fieldErrors.verificationMethod
                ? t.errors[fieldErrors.verificationMethod]
                : undefined
            }
            errorPrefix={t.errorPrefix}
          >
            {({ id, describedBy, isInvalid }) => (
              <select
                id={id}
                name="verificationMethod"
                className="form-select"
                value={values.verificationMethod}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) =>
                  handleFieldChange('verificationMethod', e.target.value)
                }
              >
                <option value="">{t.fields.verificationMethod.placeholder}</option>
                {VERIFICATION_METHOD_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.fields.verificationMethod.options[key]}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <fieldset className="radio-fieldset" aria-describedby="as-resident-hint">
            <legend className="field-label fieldset-legend-row">
              <span>{t.fields.isIndianResident.label}</span>
              <span className="field-badge is-required">{requiredTag}</span>
            </legend>
            <p id="as-resident-hint" className="field-hint">
              {t.fields.isIndianResident.hint}
            </p>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  id="as-resident-yes"
                  type="radio"
                  name="isIndianResident"
                  value="yes"
                  checked={values.isIndianResident === 'yes'}
                  onChange={(e) => handleFieldChange('isIndianResident', e.target.value)}
                />
                <span>{t.fields.isIndianResident.options.yes}</span>
              </label>
              <label className="radio-option">
                <input
                  id="as-resident-no"
                  type="radio"
                  name="isIndianResident"
                  value="no"
                  checked={values.isIndianResident === 'no'}
                  onChange={(e) => handleFieldChange('isIndianResident', e.target.value)}
                />
                <span>{t.fields.isIndianResident.options.no}</span>
              </label>
            </div>
          </fieldset>

          <FormField
            id="as-authorisationProof"
            label={t.fields.authorisationProof.label}
            required
            requiredTag={requiredTag}
            hint={t.fields.authorisationProof.hint}
            error={
              fieldErrors.authorisationProof
                ? t.errors[fieldErrors.authorisationProof]
                : undefined
            }
            errorPrefix={t.errorPrefix}
          >
            {({ id, describedBy, isInvalid }) => (
              <select
                id={id}
                name="authorisationProof"
                className="form-select"
                value={values.authorisationProof}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) =>
                  handleFieldChange('authorisationProof', e.target.value)
                }
              >
                <option value="">{t.fields.authorisationProof.placeholder}</option>
                {AUTHORISATION_PROOF_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.fields.authorisationProof.options[key]}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <div
            className={`form-field ${fieldErrors.confirmedAccuracy ? 'has-error' : ''}`}
          >
            <label htmlFor="as-confirmedAccuracy" className="checkbox-option">
              <input
                id="as-confirmedAccuracy"
                type="checkbox"
                checked={Boolean(values.confirmedAccuracy)}
                aria-required="true"
                aria-invalid={fieldErrors.confirmedAccuracy ? 'true' : undefined}
                aria-describedby={
                  fieldErrors.confirmedAccuracy ? 'as-confirmedAccuracy-error' : undefined
                }
                onChange={(e) =>
                  handleFieldChange('confirmedAccuracy', e.target.checked)
                }
              />
              <span>{t.fields.confirmedAccuracy.label}</span>
            </label>
            {fieldErrors.confirmedAccuracy && (
              <p id="as-confirmedAccuracy-error" className="field-error" aria-live="polite">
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
                  {t.errors[fieldErrors.confirmedAccuracy]}
                </span>
              </p>
            )}
          </div>
        </div>
      </section>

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

export default AuthorisedSignatoryStep
