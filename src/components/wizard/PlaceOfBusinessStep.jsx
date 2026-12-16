import { useRef, useState } from 'react'
import {
  BUSINESS_ACTIVITY_KEYS,
  INDIAN_STATES_UTS,
  POSSESSION_TYPE_KEYS,
} from '../../data/wizardConfig'
import { validatePlaceOfBusiness } from '../../utils/validation'
import FormField from './FormField'

const FIELD_ORDER = [
  'buildingNo',
  'street',
  'locality',
  'city',
  'state',
  'district',
  'pinCode',
  'possessionType',
  'businessActivities',
]

function PlaceOfBusinessStep({
  values,
  onChange,
  onBack,
  onContinue,
  stepCopy,
  t,
  requiredTag,
  buttons,
  headingRef,
}) {
  const [fieldErrors, setFieldErrors] = useState({})
  const [touchedFields, setTouchedFields] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const errorSummaryRef = useRef(null)

  const handleFieldChange = (fieldName, nextValue) => {
    const updatedValues = { ...values, [fieldName]: nextValue }
    onChange(updatedValues)

    if (hasAttemptedSubmit || touchedFields[fieldName] || fieldErrors[fieldName]) {
      const { errors } = validatePlaceOfBusiness(updatedValues)
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: errors[fieldName],
      }))
    }
  }

  const handleFieldBlur = (fieldName) => {
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }))
    const { errors } = validatePlaceOfBusiness(values)
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: errors[fieldName],
    }))
  }

  const handleActivityToggle = (activityKey) => {
    const current = Array.isArray(values.businessActivities)
      ? values.businessActivities
      : []
    const nextActivities = current.includes(activityKey)
      ? current.filter((item) => item !== activityKey)
      : [...current, activityKey]
    handleFieldChange('businessActivities', nextActivities)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const { isValid, errors } = validatePlaceOfBusiness(values)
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
      fieldKey === 'businessActivities' ? 'pob-activity-retail' : `pob-${fieldKey}`
    const el = document.getElementById(targetId)
    if (el) {
      el.focus()
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const activeErrorKeys = FIELD_ORDER.filter((key) => Boolean(fieldErrors[key]))
  const selectedPossessionDescription = values.possessionType
    ? t.fields.possessionType.optionDescriptions[values.possessionType]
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
          aria-labelledby="pob-error-summary-title"
        >
          <h2 id="pob-error-summary-title" className="error-summary-title">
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

      <section className="card form-section-card" aria-labelledby="pob-address-heading">
        <div className="form-section-head">
          <h2 id="pob-address-heading" className="form-section-title">
            {t.sections.address.title}
          </h2>
          <p className="form-section-subtitle">{t.sections.address.subtitle}</p>
        </div>

        <div className="form-grid">
          <div className="form-grid-two">
            <FormField
              id="pob-buildingNo"
              label={t.fields.buildingNo.label}
              required
              requiredTag={requiredTag}
              hint={t.fields.buildingNo.hint}
              example={t.fields.buildingNo.example}
              error={
                fieldErrors.buildingNo ? t.errors[fieldErrors.buildingNo] : undefined
              }
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="buildingNo"
                  type="text"
                  className="form-input"
                  value={values.buildingNo}
                  placeholder={t.fields.buildingNo.placeholder}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('buildingNo', e.target.value)}
                  onBlur={() => handleFieldBlur('buildingNo')}
                />
              )}
            </FormField>

            <FormField
              id="pob-street"
              label={t.fields.street.label}
              required
              requiredTag={requiredTag}
              hint={t.fields.street.hint}
              example={t.fields.street.example}
              error={fieldErrors.street ? t.errors[fieldErrors.street] : undefined}
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="street"
                  type="text"
                  className="form-input"
                  value={values.street}
                  placeholder={t.fields.street.placeholder}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('street', e.target.value)}
                  onBlur={() => handleFieldBlur('street')}
                />
              )}
            </FormField>
          </div>

          <div className="form-grid-two">
            <FormField
              id="pob-locality"
              label={t.fields.locality.label}
              required
              requiredTag={requiredTag}
              hint={t.fields.locality.hint}
              example={t.fields.locality.example}
              error={fieldErrors.locality ? t.errors[fieldErrors.locality] : undefined}
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="locality"
                  type="text"
                  className="form-input"
                  value={values.locality}
                  placeholder={t.fields.locality.placeholder}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('locality', e.target.value)}
                  onBlur={() => handleFieldBlur('locality')}
                />
              )}
            </FormField>

            <FormField
              id="pob-city"
              label={t.fields.city.label}
              required
              requiredTag={requiredTag}
              hint={t.fields.city.hint}
              example={t.fields.city.example}
              error={fieldErrors.city ? t.errors[fieldErrors.city] : undefined}
              errorPrefix={t.errorPrefix}
            >
              {({ id, describedBy, isInvalid }) => (
                <input
                  id={id}
                  name="city"
                  type="text"
                  className="form-input"
                  value={values.city}
                  placeholder={t.fields.city.placeholder}
                  aria-required="true"
                  aria-invalid={isInvalid ? 'true' : undefined}
                  aria-describedby={describedBy}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  onBlur={() => handleFieldBlur('city')}
                />
              )}
            </FormField>
          </div>

          <div className="form-grid-two">
            <FormField
              id="pob-state"
              label={t.fields.state.label}
              required
              requiredTag={requiredTag}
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
              id="pob-district"
              label={t.fields.district.label}
              required
              requiredTag={requiredTag}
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

          <FormField
            id="pob-pinCode"
            label={t.fields.pinCode.label}
            required
            requiredTag={requiredTag}
            hint={t.fields.pinCode.hint}
            example={t.fields.pinCode.example}
            error={fieldErrors.pinCode ? t.errors[fieldErrors.pinCode] : undefined}
            errorPrefix={t.errorPrefix}
          >
            {({ id, describedBy, isInvalid }) => (
              <input
                id={id}
                name="pinCode"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                className="form-input form-input-mono"
                value={values.pinCode}
                placeholder={t.fields.pinCode.placeholder}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) => handleFieldChange('pinCode', e.target.value)}
                onBlur={() => handleFieldBlur('pinCode')}
              />
            )}
          </FormField>
        </div>
      </section>

      <section className="card form-section-card" aria-labelledby="pob-possession-heading">
        <div className="form-section-head">
          <h2 id="pob-possession-heading" className="form-section-title">
            {t.sections.possession.title}
          </h2>
          <p className="form-section-subtitle">{t.sections.possession.subtitle}</p>
        </div>

        <div className="form-grid">
          <FormField
            id="pob-possessionType"
            label={t.fields.possessionType.label}
            required
            requiredTag={requiredTag}
            hint={t.fields.possessionType.hint}
            error={
              fieldErrors.possessionType
                ? t.errors[fieldErrors.possessionType]
                : undefined
            }
            errorPrefix={t.errorPrefix}
            extraDescId={
              selectedPossessionDescription ? 'pob-possession-explanation' : undefined
            }
            extraContent={
              selectedPossessionDescription && (
                <div
                  id="pob-possession-explanation"
                  className="option-explanation-box"
                  aria-live="polite"
                >
                  <strong>{t.fields.possessionType.options[values.possessionType]}:</strong>{' '}
                  <span>{selectedPossessionDescription}</span>
                </div>
              )
            }
          >
            {({ id, describedBy, isInvalid }) => (
              <select
                id={id}
                name="possessionType"
                className="form-select"
                value={values.possessionType}
                aria-required="true"
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={describedBy}
                onChange={(e) => handleFieldChange('possessionType', e.target.value)}
                onBlur={() => handleFieldBlur('possessionType')}
              >
                <option value="">{t.fields.possessionType.placeholder}</option>
                {POSSESSION_TYPE_KEYS.map((key) => (
                  <option key={key} value={key}>
                    {t.fields.possessionType.options[key]}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <fieldset
            className={`checkbox-fieldset ${fieldErrors.businessActivities ? 'has-error' : ''}`}
            aria-describedby={
              fieldErrors.businessActivities
                ? 'pob-activities-hint pob-activities-error'
                : 'pob-activities-hint'
            }
          >
            <legend className="field-label fieldset-legend-row">
              <span>{t.fields.businessActivities.label}</span>
              <span className="field-badge is-required">{requiredTag}</span>
            </legend>
            <p id="pob-activities-hint" className="field-hint">
              {t.fields.businessActivities.hint}
            </p>
            <div className="checkbox-grid">
              {BUSINESS_ACTIVITY_KEYS.map((key) => {
                const isChecked = (values.businessActivities || []).includes(key)
                return (
                  <label key={key} className="checkbox-option">
                    <input
                      id={`pob-activity-${key}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleActivityToggle(key)}
                    />
                    <span>{t.fields.businessActivities.options[key]}</span>
                  </label>
                )
              })}
            </div>
            {fieldErrors.businessActivities && (
              <p id="pob-activities-error" className="field-error" aria-live="polite">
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
                  {t.errors[fieldErrors.businessActivities]}
                </span>
              </p>
            )}
          </fieldset>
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

export default PlaceOfBusinessStep
