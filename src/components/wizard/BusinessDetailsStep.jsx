import { useRef, useState } from 'react'
import {
  CONSTITUTION_KEYS,
  INDIAN_STATES_UTS,
  REGISTRATION_REASON_KEYS,
} from '../../data/wizardConfig'
import {
  formatPanUppercase,
  getTodayIsoDate,
  validateBusinessDetails,
} from '../../utils/validation'
import FormField from './FormField'

const FIELD_ORDER = [
  'legalName',
  'pan',
  'constitution',
  'state',
  'district',
  'commencementDate',
  'reason',
  'email',
  'mobile',
]

function BusinessDetailsStep({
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
  const [fieldErrors, setFieldErrors] = useState({})
  const [touchedFields, setTouchedFields] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const errorSummaryRef = useRef(null)

  const todayIsoDate = getTodayIsoDate()

  const handleFieldChange = (fieldName, rawValue) => {
    const nextValue = fieldName === 'pan' ? formatPanUppercase(rawValue) : rawValue

    const updatedValues = { ...values, [fieldName]: nextValue }
    onChange(updatedValues)

    if (hasAttemptedSubmit || touchedFields[fieldName] || fieldErrors[fieldName]) {
      const { errors } = validateBusinessDetails(updatedValues)
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: errors[fieldName],
      }))
    }
  }

  const handleFieldBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }))
    const { errors } = validateBusinessDetails(values)
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: errors[fieldName],
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const { isValid, errors } = validateBusinessDetails(values)
    setFieldErrors(errors)

    if (!isValid) {
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    onContinue()
  }

  const focusField = (fieldId) => {
    const element = document.getElementById(`bd-${fieldId}`)
    if (element) {
      element.focus()
      element.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const handleDetailsKeyDown = (event) => {
    if (event.key === 'Escape' && event.currentTarget.open) {
      event.preventDefault()
      event.currentTarget.open = false
      event.currentTarget.querySelector('summary')?.focus()
    }
  }

  const activeErrorKeys = FIELD_ORDER.filter((key) => Boolean(fieldErrors[key]))
  const selectedConstitutionDescription = values.constitution
    ? t.fields.constitution.optionDescriptions[values.constitution]
    : null
  const selectedReasonDescription = values.reason
    ? t.fields.reason.optionDescriptions[values.reason]
    : null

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
          aria-labelledby="error-summary-title"
        >
          <h2 id="error-summary-title" className="error-summary-title">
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

      <section className="card form-section-card" aria-labelledby="section-identity-title">
        <div className="form-section-head">
          <h2 id="section-identity-title" className="form-section-title">
            {t.sections.identity.title}
          </h2>
          <p className="form-section-subtitle">{t.sections.identity.subtitle}</p>
        </div>

        <div className="form-grid">
          <FormField
            id="bd-legalName"
            label={t.fields.legalName.label}
            required
            requiredTag={requiredTag}
            optionalTag={optionalTag}
            hint={t.fields.legalName.hint}
            example={t.fields.legalName.example}
            error={fieldErrors.legalName ? t.errors[fieldErrors.legalName] : undefined}
            errorPrefix={t.errorPrefix}
          >
            {({ id, describedBy, isInvalid }) => (
              <input
                id={id}
                name="legalName"
                type="text"
                className="form-input"
                autoComplete="organization"
                value={values.legalName}
                placeholder={t.fields.legalName.placeholder}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) => handleFieldChange('legalName', e.target.value)}
                onBlur={() => handleFieldBlur('legalName')}
              />
            )}
          </FormField>

          <div className="form-grid-two">
            <FormField
              id="bd-pan"
              label={t.fields.pan.label}
              required
              requiredTag={requiredTag}
              optionalTag={optionalTag}
              hint={t.fields.pan.hint}
              example={t.fields.pan.example}
              error={fieldErrors.pan ? t.errors[fieldErrors.pan] : undefined}
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="pan"
                  type="text"
                  className="form-input form-input-mono"
                  autoCapitalize="characters"
                  spellCheck={false}
                  value={values.pan}
                  placeholder={t.fields.pan.placeholder}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('pan', e.target.value)}
                  onBlur={() => handleFieldBlur('pan')}
                />
              )}
            </FormField>

            <FormField
              id="bd-tradeName"
              label={t.fields.tradeName.label}
              required={false}
              requiredTag={requiredTag}
              optionalTag={optionalTag}
              hint={t.fields.tradeName.hint}
              example={t.fields.tradeName.example}
            >
              {({ id, describedBy }) => (
                <input
                  id={id}
                  name="tradeName"
                  type="text"
                  className="form-input"
                  value={values.tradeName}
                  placeholder={t.fields.tradeName.placeholder}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('tradeName', e.target.value)}
                />
              )}
            </FormField>
          </div>

          <FormField
            id="bd-constitution"
            label={t.fields.constitution.label}
            required
            requiredTag={requiredTag}
            optionalTag={optionalTag}
            hint={t.fields.constitution.hint}
            error={fieldErrors.constitution ? t.errors[fieldErrors.constitution] : undefined}
            errorPrefix={t.errorPrefix}
            extraDescId={
              selectedConstitutionDescription ? 'bd-constitution-explanation' : undefined
            }
            extraContent={
              <div className="field-guide-stack">
                {selectedConstitutionDescription && (
                  <div
                    id="bd-constitution-explanation"
                    className="option-explanation-box"
                    aria-live="polite"
                  >
                    <strong>{t.fields.constitution.options[values.constitution]}:</strong>{' '}
                    <span>{selectedConstitutionDescription}</span>
                  </div>
                )}
                <details
                  className="field-guide-details"
                  onKeyDown={handleDetailsKeyDown}
                >
                  <summary className="field-guide-summary">
                    {t.fields.constitution.guideSummary}
                  </summary>
                  <dl className="field-guide-list">
                    {CONSTITUTION_KEYS.map((key) => (
                      <div key={key} className="field-guide-item">
                        <dt>{t.fields.constitution.options[key]}</dt>
                        <dd>{t.fields.constitution.optionDescriptions[key]}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </div>
            }
          >
            {({ id, describedBy, isInvalid }) => (
              <select
                id={id}
                name="constitution"
                className="form-select"
                value={values.constitution}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) => handleFieldChange('constitution', e.target.value)}
                onBlur={() => handleFieldBlur('constitution')}
              >
                <option value="">{t.fields.constitution.placeholder}</option>
                {CONSTITUTION_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.fields.constitution.options[key]}
                  </option>
                ))}
              </select>
            )}
          </FormField>
        </div>
      </section>

      <section className="card form-section-card" aria-labelledby="section-location-title">
        <div className="form-section-head">
          <h2 id="section-location-title" className="form-section-title">
            {t.sections.location.title}
          </h2>
          <p className="form-section-subtitle">{t.sections.location.subtitle}</p>
        </div>

        <div className="form-grid">
          <div className="form-grid-two">
            <FormField
              id="bd-state"
              label={t.fields.state.label}
              required
              requiredTag={requiredTag}
              optionalTag={optionalTag}
              hint={t.fields.state.hint}
              error={fieldErrors.state ? t.errors[fieldErrors.state] : undefined}
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <select
                  id={id}
                  name="state"
                  className="form-select"
                  value={values.state}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('state', e.target.value)}
                  onBlur={() => handleFieldBlur('state')}
                >
                  <option value="">{t.fields.state.placeholder}</option>
                  {INDIAN_STATES_UTS.map((stateName) => (
                    <option key={stateName} value={stateName}>
                      {stateName}
                    </option>
                  ))}
                </select>
              )}
            </FormField>

            <FormField
              id="bd-district"
              label={t.fields.district.label}
              required
              requiredTag={requiredTag}
              optionalTag={optionalTag}
              hint={t.fields.district.hint}
              example={t.fields.district.example}
              error={fieldErrors.district ? t.errors[fieldErrors.district] : undefined}
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="district"
                  type="text"
                  className="form-input"
                  value={values.district}
                  placeholder={t.fields.district.placeholder}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('district', e.target.value)}
                  onBlur={() => handleFieldBlur('district')}
                />
              )}
            </FormField>
          </div>

          <div className="form-grid-two">
            <FormField
              id="bd-commencementDate"
              label={t.fields.commencementDate.label}
              required
              requiredTag={requiredTag}
              optionalTag={optionalTag}
              hint={t.fields.commencementDate.hint}
              example={t.fields.commencementDate.example}
              error={
                fieldErrors.commencementDate
                  ? t.errors[fieldErrors.commencementDate]
                  : undefined
              }
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="commencementDate"
                  type="date"
                  min="1900-01-01"
                  max={todayIsoDate}
                  className="form-input"
                  value={values.commencementDate}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('commencementDate', e.target.value)}
                  onBlur={() => handleFieldBlur('commencementDate')}
                />
              )}
            </FormField>

            <FormField
              id="bd-reason"
              label={t.fields.reason.label}
              required
              requiredTag={requiredTag}
              optionalTag={optionalTag}
              hint={t.fields.reason.hint}
              error={fieldErrors.reason ? t.errors[fieldErrors.reason] : undefined}
              errorPrefix={t.errorPrefix}
              extraDescId={selectedReasonDescription ? 'bd-reason-explanation' : undefined}
              extraContent={
                <div className="field-guide-stack">
                  {selectedReasonDescription && (
                    <div
                      id="bd-reason-explanation"
                      className="option-explanation-box"
                      aria-live="polite"
                    >
                      <strong>{t.fields.reason.options[values.reason]}:</strong>{' '}
                      <span>{selectedReasonDescription}</span>
                    </div>
                  )}
                  <details
                    className="field-guide-details"
                    onKeyDown={handleDetailsKeyDown}
                  >
                    <summary className="field-guide-summary">
                      {t.fields.reason.guideSummary}
                    </summary>
                    <dl className="field-guide-list">
                      {REGISTRATION_REASON_KEYS.map((key) => (
                        <div key={key} className="field-guide-item">
                          <dt>{t.fields.reason.options[key]}</dt>
                          <dd>{t.fields.reason.optionDescriptions[key]}</dd>
                        </div>
                      ))}
                    </dl>
                  </details>
                </div>
              }
            >
              {({ id, describedBy, isInvalid }) => (
                <select
                  id={id}
                  name="reason"
                  className="form-select"
                  value={values.reason}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('reason', e.target.value)}
                  onBlur={() => handleFieldBlur('reason')}
                >
                  <option value="">{t.fields.reason.placeholder}</option>
                  {REGISTRATION_REASON_KEYS.map((key) => (
                    <option key={key} value={key}>
                      {t.fields.reason.options[key]}
                    </option>
                  ))}
                </select>
              )}
            </FormField>
          </div>

          <fieldset
            className="radio-fieldset"
            aria-describedby="bd-casual-hint bd-casual-optional"
          >
            <legend className="field-label fieldset-legend-row">
              <span>{t.fields.casualTaxablePerson.label}</span>
              <span id="bd-casual-optional" className="field-badge is-optional">
                {optionalTag}
              </span>
            </legend>
            <p id="bd-casual-hint" className="field-hint">
              {t.fields.casualTaxablePerson.hint}
            </p>
            <div className="radio-group">
              <label className="radio-option">
                <input
                  type="radio"
                  name="casualTaxablePerson"
                  value="no"
                  checked={values.casualTaxablePerson === 'no'}
                  onChange={(e) =>
                    handleFieldChange('casualTaxablePerson', e.target.value)
                  }
                />
                <span>{t.fields.casualTaxablePerson.options.no}</span>
              </label>
              <label className="radio-option">
                <input
                  type="radio"
                  name="casualTaxablePerson"
                  value="yes"
                  checked={values.casualTaxablePerson === 'yes'}
                  onChange={(e) =>
                    handleFieldChange('casualTaxablePerson', e.target.value)
                  }
                />
                <span>{t.fields.casualTaxablePerson.options.yes}</span>
              </label>
            </div>
          </fieldset>
        </div>
      </section>

      <section className="card form-section-card" aria-labelledby="section-contact-title">
        <div className="form-section-head">
          <h2 id="section-contact-title" className="form-section-title">
            {t.sections.contact.title}
          </h2>
          <p className="form-section-subtitle">{t.sections.contact.subtitle}</p>
        </div>

        <div className="form-grid-two">
          <FormField
            id="bd-email"
            label={t.fields.email.label}
            required
            requiredTag={requiredTag}
            optionalTag={optionalTag}
            hint={t.fields.email.hint}
            example={t.fields.email.example}
            error={fieldErrors.email ? t.errors[fieldErrors.email] : undefined}
            errorPrefix={t.errorPrefix}
          >
            {({ id, describedBy, isInvalid }) => (
              <input
                id={id}
                name="email"
                type="email"
                className="form-input"
                autoComplete="email"
                value={values.email}
                placeholder={t.fields.email.placeholder}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                onBlur={() => handleFieldBlur('email')}
              />
            )}
          </FormField>

          <FormField
            id="bd-mobile"
            label={t.fields.mobile.label}
            required
            requiredTag={requiredTag}
            optionalTag={optionalTag}
            hint={t.fields.mobile.hint}
            example={t.fields.mobile.example}
            error={fieldErrors.mobile ? t.errors[fieldErrors.mobile] : undefined}
            errorPrefix={t.errorPrefix}
          >
            {({ id, describedBy, isInvalid }) => (
              <input
                id={id}
                name="mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                className="form-input"
                value={values.mobile}
                placeholder={t.fields.mobile.placeholder}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) => handleFieldChange('mobile', e.target.value)}
                onBlur={() => handleFieldBlur('mobile')}
              />
            )}
          </FormField>
        </div>
      </section>

      <div className="wizard-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          {buttons.backToWelcome}
        </button>
        <button type="submit" className="btn btn-primary">
          {buttons.continue}
        </button>
      </div>
    </form>
  )
}

export default BusinessDetailsStep
