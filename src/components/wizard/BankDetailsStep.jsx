import { useRef, useState } from 'react'
import { BANK_ACCOUNT_TYPE_KEYS } from '../../data/wizardConfig'
import { formatUppercase, validateBankDetails } from '../../utils/validation'
import FormField from './FormField'

const FIELD_ORDER = [
  'accountHolderName',
  'bankName',
  'accountType',
  'accountNumber',
  'ifscCode',
]

function BankDetailsStep({
  values,
  onChange,
  onBack,
  onContinue,
  stepCopy,
  t,
  requiredTag,
  optionalTag,
  optionalBadge,
  buttons,
  headingRef,
}) {
  const [fieldErrors, setFieldErrors] = useState({})
  const [touchedFields, setTouchedFields] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const errorSummaryRef = useRef(null)

  const isAddingBank = values.includeBankDetails === 'add'

  const handleFieldChange = (fieldName, rawValue) => {
    const nextValue = fieldName === 'ifscCode' ? formatUppercase(rawValue) : rawValue
    const updatedValues = { ...values, [fieldName]: nextValue }
    onChange(updatedValues)

    if (fieldName === 'includeBankDetails' && nextValue !== 'add') {
      setFieldErrors({})
      return
    }

    if (hasAttemptedSubmit || touchedFields[fieldName] || fieldErrors[fieldName]) {
      const { errors } = validateBankDetails(updatedValues)
      setFieldErrors((prev) => ({
        ...prev,
        [fieldName]: errors[fieldName],
      }))
    }
  }

  const handleFieldBlur = (fieldName) => {
    if (!isAddingBank) return
    setTouchedFields((prev) => ({ ...prev, [fieldName]: true }))
    const { errors } = validateBankDetails(values)
    setFieldErrors((prev) => ({
      ...prev,
      [fieldName]: errors[fieldName],
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const { isValid, errors } = validateBankDetails(values)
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
    const el = document.getElementById(`bank-${fieldKey}`)
    if (el) {
      el.focus()
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const activeErrorKeys = FIELD_ORDER.filter((key) => Boolean(fieldErrors[key]))

  return (
    <form className="wizard-form" noValidate onSubmit={handleSubmit}>
      <div className="wizard-step-header">
        <div className="wizard-title-row">
          <h1
            id="wizard-step-heading"
            ref={headingRef}
            tabIndex={-1}
            className="wizard-step-title"
          >
            {stepCopy.title}
          </h1>
          <span className="step-optional-pill">{optionalBadge}</span>
        </div>
        <p className="wizard-step-description">{stepCopy.description}</p>
      </div>

      <div className="wizard-info-banner" role="note">
        <p>{t.optionalBanner}</p>
      </div>

      {activeErrorKeys.length > 0 && (
        <div
          ref={errorSummaryRef}
          className="error-summary"
          role="alert"
          tabIndex={-1}
          aria-labelledby="bank-error-summary-title"
        >
          <h2 id="bank-error-summary-title" className="error-summary-title">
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

      <section className="card form-section-card" aria-label={t.choiceLabel}>
        <fieldset
          className="radio-fieldset"
          aria-describedby={
            !isAddingBank ? 'bank-choice-optional bank-skipped-hint' : 'bank-choice-optional'
          }
        >
          <legend className="field-label fieldset-legend-row">
            <span>{t.choiceLabel}</span>
            <span id="bank-choice-optional" className="field-badge is-optional">
              {optionalTag}
            </span>
          </legend>
          <div className="radio-group radio-group-stack">
            <label className="radio-option">
              <input
                type="radio"
                name="includeBankDetails"
                value="skip"
                checked={!isAddingBank}
                onChange={(e) => handleFieldChange('includeBankDetails', e.target.value)}
              />
              <span>{t.choiceOptions.skip}</span>
            </label>
            <label className="radio-option">
              <input
                type="radio"
                name="includeBankDetails"
                value="add"
                checked={isAddingBank}
                onChange={(e) => handleFieldChange('includeBankDetails', e.target.value)}
              />
              <span>{t.choiceOptions.add}</span>
            </label>
          </div>
        </fieldset>

        {!isAddingBank && (
          <p id="bank-skipped-hint" className="field-hint">
            {t.skippedSummary}
          </p>
        )}
      </section>

      {isAddingBank && (
        <section className="card form-section-card" aria-labelledby="bank-account-heading">
          <div className="form-section-head">
            <h2 id="bank-account-heading" className="form-section-title">
              {t.sections.account}
            </h2>
            <p className="form-section-subtitle">{t.privacyHint}</p>
          </div>

          <div className="form-grid">
            <div className="form-grid-two">
              <FormField
                id="bank-accountHolderName"
                label={t.fields.accountHolderName.label}
                required
                requiredTag={requiredTag}
                optionalTag={optionalTag}
                hint={t.fields.accountHolderName.hint}
                example={t.fields.accountHolderName.example}
                error={
                  fieldErrors.accountHolderName
                    ? t.errors[fieldErrors.accountHolderName]
                    : undefined
                }
                errorPrefix={t.errorPrefix}
              >
                {({ id, describedBy, isInvalid }) => (
                  <input
                    id={id}
                    name="accountHolderName"
                    type="text"
                    className="form-input"
                    value={values.accountHolderName}
                    placeholder={t.fields.accountHolderName.placeholder}
                    aria-required="true"
                    aria-invalid={isInvalid ? 'true' : undefined}
                    aria-describedby={describedBy}
                    onChange={(e) =>
                      handleFieldChange('accountHolderName', e.target.value)
                    }
                    onBlur={() => handleFieldBlur('accountHolderName')}
                  />
                )}
              </FormField>

              <FormField
                id="bank-bankName"
                label={t.fields.bankName.label}
                required
                requiredTag={requiredTag}
                optionalTag={optionalTag}
                hint={t.fields.bankName.hint}
                example={t.fields.bankName.example}
                error={fieldErrors.bankName ? t.errors[fieldErrors.bankName] : undefined}
                errorPrefix={t.errorPrefix}
              >
                {({ id, describedBy, isInvalid }) => (
                  <input
                    id={id}
                    name="bankName"
                    type="text"
                    className="form-input"
                    value={values.bankName}
                    placeholder={t.fields.bankName.placeholder}
                    aria-required="true"
                    aria-invalid={isInvalid ? 'true' : undefined}
                    aria-describedby={describedBy}
                    onChange={(e) => handleFieldChange('bankName', e.target.value)}
                    onBlur={() => handleFieldBlur('bankName')}
                  />
                )}
              </FormField>
            </div>

            <div className="form-grid-two">
              <FormField
                id="bank-accountType"
                label={t.fields.accountType.label}
                required
                requiredTag={requiredTag}
                optionalTag={optionalTag}
                hint={t.fields.accountType.hint}
                error={
                  fieldErrors.accountType
                    ? t.errors[fieldErrors.accountType]
                    : undefined
                }
                errorPrefix={t.errorPrefix}
              >
                {({ id, describedBy, isInvalid }) => (
                  <select
                    id={id}
                    name="accountType"
                    className="form-select"
                    value={values.accountType}
                    aria-required="true"
                    aria-invalid={isInvalid ? 'true' : undefined}
                    aria-describedby={describedBy}
                    onChange={(e) => handleFieldChange('accountType', e.target.value)}
                    onBlur={() => handleFieldBlur('accountType')}
                  >
                    <option value="">{t.fields.accountType.placeholder}</option>
                    {BANK_ACCOUNT_TYPE_KEYS.map((key) => (
                      <option key={key} value={key}>
                        {t.fields.accountType.options[key]}
                      </option>
                    ))}
                  </select>
                )}
              </FormField>

              <FormField
                id="bank-accountNumber"
                label={t.fields.accountNumber.label}
                required
                requiredTag={requiredTag}
                optionalTag={optionalTag}
                hint={t.fields.accountNumber.hint}
                example={t.fields.accountNumber.example}
                error={
                  fieldErrors.accountNumber
                    ? t.errors[fieldErrors.accountNumber]
                    : undefined
                }
                errorPrefix={t.errorPrefix}
              >
                {({ id, describedBy, isInvalid }) => (
                  <input
                    id={id}
                    name="accountNumber"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    className="form-input form-input-mono"
                    value={values.accountNumber}
                    placeholder={t.fields.accountNumber.placeholder}
                    aria-required="true"
                    aria-invalid={isInvalid ? 'true' : undefined}
                    aria-describedby={describedBy}
                    onChange={(e) => handleFieldChange('accountNumber', e.target.value)}
                    onBlur={() => handleFieldBlur('accountNumber')}
                  />
                )}
              </FormField>
            </div>

            <div className="form-grid-two">
              <FormField
                id="bank-ifscCode"
                label={t.fields.ifscCode.label}
                required
                requiredTag={requiredTag}
                optionalTag={optionalTag}
                hint={t.fields.ifscCode.hint}
                example={t.fields.ifscCode.example}
                error={fieldErrors.ifscCode ? t.errors[fieldErrors.ifscCode] : undefined}
                errorPrefix={t.errorPrefix}
              >
                {({ id, describedBy, isInvalid }) => (
                  <input
                    id={id}
                    name="ifscCode"
                    type="text"
                    className="form-input form-input-mono"
                    autoCapitalize="characters"
                    spellCheck={false}
                    value={values.ifscCode}
                    placeholder={t.fields.ifscCode.placeholder}
                    aria-required="true"
                    aria-invalid={isInvalid ? 'true' : undefined}
                    aria-describedby={describedBy}
                    onChange={(e) => handleFieldChange('ifscCode', e.target.value)}
                    onBlur={() => handleFieldBlur('ifscCode')}
                  />
                )}
              </FormField>

              <FormField
                id="bank-branchAddress"
                label={t.fields.branchAddress.label}
                required={false}
                requiredTag={requiredTag}
                optionalTag={optionalTag}
                hint={t.fields.branchAddress.hint}
                example={t.fields.branchAddress.example}
              >
                {({ id, describedBy }) => (
                  <input
                    id={id}
                    name="branchAddress"
                    type="text"
                    className="form-input"
                    value={values.branchAddress}
                    placeholder={t.fields.branchAddress.placeholder}
                    aria-describedby={describedBy}
                    onChange={(e) => handleFieldChange('branchAddress', e.target.value)}
                  />
                )}
              </FormField>
            </div>
          </div>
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

export default BankDetailsStep
