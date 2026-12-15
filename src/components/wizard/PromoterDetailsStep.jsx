import { useRef, useState } from 'react'
import {
  createEmptyPromoter,
  DESIGNATION_KEYS,
  GENDER_KEYS,
  INDIAN_STATES_UTS,
} from '../../data/wizardConfig'
import {
  formatPanUppercase,
  getTodayIsoDate,
  isDinApplicable,
  validatePromoter,
  validatePromotersList,
} from '../../utils/validation'
import FormField from './FormField'

const PROMOTER_FIELD_ORDER = [
  'fullName',
  'fatherName',
  'dateOfBirth',
  'gender',
  'designation',
  'din',
  'pan',
  'aadhaar',
  'mobile',
  'email',
  'addressLine',
  'city',
  'state',
  'district',
  'pinCode',
]

function getNextPromoterId(promoters) {
  let maxNum = promoters.length
  for (const p of promoters) {
    const match = /^promoter-(\d+)$/.exec(p.id)
    if (match) {
      maxNum = Math.max(maxNum, Number(match[1]))
    }
  }
  return `promoter-${maxNum + 1}`
}

function PromoterDetailsStep({
  promoters,
  businessConstitution,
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
  const [errorsById, setErrorsById] = useState({})
  const [signatoryError, setSignatoryError] = useState(null)
  const [touchedMap, setTouchedMap] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const errorSummaryRef = useRef(null)

  const todayIsoDate = getTodayIsoDate()
  const isSingleOwner =
    businessConstitution === 'proprietorship' || businessConstitution === 'opc'

  const handleFieldChange = (promoterId, fieldName, rawValue) => {
    const nextValue = fieldName === 'pan' ? formatPanUppercase(rawValue) : rawValue

    const updatedList = promoters.map((p) =>
      p.id === promoterId ? { ...p, [fieldName]: nextValue } : p,
    )
    onChange(updatedList)

    const touchedKey = `${promoterId}:${fieldName}`
    if (
      hasAttemptedSubmit ||
      touchedMap[touchedKey] ||
      errorsById[promoterId]?.[fieldName]
    ) {
      const targetPromoter = updatedList.find((p) => p.id === promoterId)
      const { errors } = validatePromoter(targetPromoter)
      setErrorsById((prev) => ({
        ...prev,
        [promoterId]: {
          ...(prev[promoterId] || {}),
          [fieldName]: errors[fieldName],
        },
      }))
    }
  }

  const handleFieldBlur = (promoterId, fieldName) => {
    const touchedKey = `${promoterId}:${fieldName}`
    setTouchedMap((prev) => ({ ...prev, [touchedKey]: true }))

    const targetPromoter = promoters.find((p) => p.id === promoterId)
    if (!targetPromoter) return
    const { errors } = validatePromoter(targetPromoter)
    setErrorsById((prev) => ({
      ...prev,
      [promoterId]: {
        ...(prev[promoterId] || {}),
        [fieldName]: errors[fieldName],
      },
    }))
  }

  const handleSelectSignatory = (promoterId) => {
    const updatedList = promoters.map((p) => ({
      ...p,
      isAuthorisedSignatory: p.id === promoterId,
    }))
    onChange(updatedList)
    setSignatoryError(null)
  }

  const handleAddPromoter = () => {
    const newId = getNextPromoterId(promoters)
    const hasSignatory = promoters.some((p) => p.isAuthorisedSignatory)
    const updatedList = [...promoters, createEmptyPromoter(newId, !hasSignatory)]
    onChange(updatedList)

    window.requestAnimationFrame(() => {
      const firstInput = document.getElementById(`pm-${newId}-fullName`)
      firstInput?.focus()
    })
  }

  const handleRemovePromoter = (promoterId) => {
    if (promoters.length <= 1) return
    const remaining = promoters.filter((p) => p.id !== promoterId)
    const stillHasSignatory = remaining.some((p) => p.isAuthorisedSignatory)
    const normalized = stillHasSignatory
      ? remaining
      : remaining.map((p, index) =>
          index === 0 ? { ...p, isAuthorisedSignatory: true } : p,
        )

    onChange(normalized)
    setErrorsById((prev) => {
      const next = { ...prev }
      delete next[promoterId]
      return next
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setHasAttemptedSubmit(true)

    const validation = validatePromotersList(promoters)
    setErrorsById(validation.byId)
    setSignatoryError(validation.signatoryError)

    if (!validation.isValid) {
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    onContinue()
  }

  const focusPromoterField = (promoterId, fieldName) => {
    const el = document.getElementById(`pm-${promoterId}-${fieldName}`)
    if (el) {
      el.focus()
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const summaryItems = []
  promoters.forEach((promoter, index) => {
    const errs = errorsById[promoter.id] || {}
    const cardLabel = t.personCardTitle.replace('{index}', String(index + 1))
    PROMOTER_FIELD_ORDER.forEach((fieldKey) => {
      if (errs[fieldKey]) {
        summaryItems.push({
          key: `${promoter.id}-${fieldKey}`,
          promoterId: promoter.id,
          fieldKey,
          label: `${cardLabel}: ${t.errors[errs[fieldKey]]}`,
        })
      }
    })
  })

  if (signatoryError) {
    summaryItems.push({
      key: 'signatory-error',
      promoterId: promoters[0]?.id,
      fieldKey: 'signatory',
      label: t.errors[signatoryError],
    })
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
        <p>
          {isSingleOwner ? t.constitutionGuidance.single : t.constitutionGuidance.multi}
        </p>
      </div>

      {summaryItems.length > 0 && (
        <div
          ref={errorSummaryRef}
          className="error-summary"
          role="alert"
          tabIndex={-1}
          aria-labelledby="promoter-error-summary-title"
        >
          <h2 id="promoter-error-summary-title" className="error-summary-title">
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
            {summaryItems.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  className="error-summary-link"
                  onClick={() =>
                    item.promoterId && focusPromoterField(item.promoterId, item.fieldKey)
                  }
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {promoters.map((promoter, index) => {
        const personNumber = index + 1
        const personTitle = t.personCardTitle.replace('{index}', String(personNumber))
        const fieldErrors = errorsById[promoter.id] || {}
        const headingId = `promoter-card-heading-${promoter.id}`

        return (
          <section
            key={promoter.id}
            className="card promoter-card"
            aria-labelledby={headingId}
          >
            <div className="promoter-card-header">
              <div className="promoter-card-title-group">
                <h2 id={headingId} className="promoter-card-title">
                  {personTitle}
                </h2>
                {promoter.isAuthorisedSignatory && (
                  <span className="signatory-badge">{t.signatorySelectedBadge}</span>
                )}
              </div>

              {promoters.length > 1 && (
                <button
                  type="button"
                  className="btn-remove-person"
                  aria-label={t.removeAriaLabel.replace('{index}', String(personNumber))}
                  onClick={() => handleRemovePromoter(promoter.id)}
                >
                  {t.removeButton}
                </button>
              )}
            </div>

            <div className="promoter-subsection">
              <h3 className="promoter-subsection-title">{t.sections.identity}</h3>
              <div className="form-grid">
                <div className="form-grid-two">
                  <FormField
                    id={`pm-${promoter.id}-fullName`}
                    label={t.fields.fullName.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.fullName.hint}
                    example={t.fields.fullName.example}
                    error={
                      fieldErrors.fullName ? t.errors[fieldErrors.fullName] : undefined
                    }
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`fullName-${promoter.id}`}
                        type="text"
                        className="form-input"
                        autoComplete="name"
                        value={promoter.fullName}
                        placeholder={t.fields.fullName.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'fullName', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'fullName')}
                      />
                    )}
                  </FormField>

                  <FormField
                    id={`pm-${promoter.id}-fatherName`}
                    label={t.fields.fatherName.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.fatherName.hint}
                    example={t.fields.fatherName.example}
                    error={
                      fieldErrors.fatherName ? t.errors[fieldErrors.fatherName] : undefined
                    }
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`fatherName-${promoter.id}`}
                        type="text"
                        className="form-input"
                        value={promoter.fatherName}
                        placeholder={t.fields.fatherName.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'fatherName', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'fatherName')}
                      />
                    )}
                  </FormField>
                </div>

                <div className="form-grid-two">
                  <FormField
                    id={`pm-${promoter.id}-dateOfBirth`}
                    label={t.fields.dateOfBirth.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.dateOfBirth.hint}
                    example={t.fields.dateOfBirth.example}
                    error={
                      fieldErrors.dateOfBirth
                        ? t.errors[fieldErrors.dateOfBirth]
                        : undefined
                    }
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`dateOfBirth-${promoter.id}`}
                        type="date"
                        min="1900-01-01"
                        max={todayIsoDate}
                        className="form-input"
                        value={promoter.dateOfBirth}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'dateOfBirth', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'dateOfBirth')}
                      />
                    )}
                  </FormField>

                  <FormField
                    id={`pm-${promoter.id}-gender`}
                    label={t.fields.gender.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.gender.hint}
                    error={fieldErrors.gender ? t.errors[fieldErrors.gender] : undefined}
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <select
                        id={id}
                        name={`gender-${promoter.id}`}
                        className="form-select"
                        value={promoter.gender}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'gender', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'gender')}
                      >
                        <option value="">{t.fields.gender.placeholder}</option>
                        {GENDER_KEYS.map((key) => (
                          <option key={key} value={key}>
                            {t.fields.gender.options[key]}
                          </option>
                        ))}
                      </select>
                    )}
                  </FormField>
                </div>
              </div>
            </div>

            <div className="promoter-subsection">
              <h3 className="promoter-subsection-title">{t.sections.taxAndRole}</h3>
              <div className="form-grid">
                <div className="form-grid-two">
                  <FormField
                    id={`pm-${promoter.id}-designation`}
                    label={t.fields.designation.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.designation.hint}
                    error={
                      fieldErrors.designation
                        ? t.errors[fieldErrors.designation]
                        : undefined
                    }
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <select
                        id={id}
                        name={`designation-${promoter.id}`}
                        className="form-select"
                        value={promoter.designation}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'designation', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'designation')}
                      >
                        <option value="">{t.fields.designation.placeholder}</option>
                        {DESIGNATION_KEYS.map((key) => (
                          <option key={key} value={key}>
                            {t.fields.designation.options[key]}
                          </option>
                        ))}
                      </select>
                    )}
                  </FormField>

                  <FormField
                    id={`pm-${promoter.id}-din`}
                    label={t.fields.din.label}
                    required={isDinApplicable(promoter.designation)}
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.din.hint}
                    example={t.fields.din.example}
                    error={fieldErrors.din ? t.errors[fieldErrors.din] : undefined}
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`din-${promoter.id}`}
                        type="text"
                        inputMode="numeric"
                        className="form-input form-input-mono"
                        value={promoter.din}
                        placeholder={t.fields.din.placeholder}
                        aria-required={
                          isDinApplicable(promoter.designation) ? 'true' : undefined
                        }
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'din', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'din')}
                      />
                    )}
                  </FormField>
                </div>

                <div className="form-grid-two">
                  <FormField
                    id={`pm-${promoter.id}-pan`}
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
                        name={`pan-${promoter.id}`}
                        type="text"
                        className="form-input form-input-mono"
                        autoCapitalize="characters"
                        spellCheck={false}
                        value={promoter.pan}
                        placeholder={t.fields.pan.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'pan', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'pan')}
                      />
                    )}
                  </FormField>

                  <FormField
                    id={`pm-${promoter.id}-aadhaar`}
                    label={t.fields.aadhaar.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.aadhaar.hint}
                    example={t.fields.aadhaar.example}
                    error={fieldErrors.aadhaar ? t.errors[fieldErrors.aadhaar] : undefined}
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`aadhaar-${promoter.id}`}
                        type="text"
                        inputMode="numeric"
                        className="form-input form-input-mono"
                        value={promoter.aadhaar}
                        placeholder={t.fields.aadhaar.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'aadhaar', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'aadhaar')}
                      />
                    )}
                  </FormField>
                </div>
              </div>
            </div>

            <div className="promoter-subsection">
              <h3 className="promoter-subsection-title">{t.sections.contact}</h3>
              <div className="form-grid-two">
                <FormField
                  id={`pm-${promoter.id}-mobile`}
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
                      name={`mobile-${promoter.id}`}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      className="form-input"
                      value={promoter.mobile}
                      placeholder={t.fields.mobile.placeholder}
                      aria-required="true"
                      aria-invalid={isInvalid ? 'true' : undefined}
                      aria-describedby={describedBy}
                      onChange={(e) =>
                        handleFieldChange(promoter.id, 'mobile', e.target.value)
                      }
                      onBlur={() => handleFieldBlur(promoter.id, 'mobile')}
                    />
                  )}
                </FormField>

                <FormField
                  id={`pm-${promoter.id}-email`}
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
                      name={`email-${promoter.id}`}
                      type="email"
                      autoComplete="email"
                      className="form-input"
                      value={promoter.email}
                      placeholder={t.fields.email.placeholder}
                      aria-required="true"
                      aria-invalid={isInvalid ? 'true' : undefined}
                      aria-describedby={describedBy}
                      onChange={(e) =>
                        handleFieldChange(promoter.id, 'email', e.target.value)
                      }
                      onBlur={() => handleFieldBlur(promoter.id, 'email')}
                    />
                  )}
                </FormField>
              </div>
            </div>

            <div className="promoter-subsection">
              <h3 className="promoter-subsection-title">{t.sections.address}</h3>
              <div className="form-grid">
                <FormField
                  id={`pm-${promoter.id}-addressLine`}
                  label={t.fields.addressLine.label}
                  required
                  requiredTag={requiredTag}
                  optionalTag={optionalTag}
                  hint={t.fields.addressLine.hint}
                  example={t.fields.addressLine.example}
                  error={
                    fieldErrors.addressLine
                      ? t.errors[fieldErrors.addressLine]
                      : undefined
                  }
                  errorPrefix={t.errorPrefix}
                >
                  {({ id, describedBy, isInvalid }) => (
                    <input
                      id={id}
                      name={`addressLine-${promoter.id}`}
                      type="text"
                      autoComplete="street-address"
                      className="form-input"
                      value={promoter.addressLine}
                      placeholder={t.fields.addressLine.placeholder}
                      aria-required="true"
                      aria-invalid={isInvalid ? 'true' : undefined}
                      aria-describedby={describedBy}
                      onChange={(e) =>
                        handleFieldChange(promoter.id, 'addressLine', e.target.value)
                      }
                      onBlur={() => handleFieldBlur(promoter.id, 'addressLine')}
                    />
                  )}
                </FormField>

                <div className="form-grid-two">
                  <FormField
                    id={`pm-${promoter.id}-city`}
                    label={t.fields.city.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.city.hint}
                    example={t.fields.city.example}
                    error={fieldErrors.city ? t.errors[fieldErrors.city] : undefined}
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`city-${promoter.id}`}
                        type="text"
                        className="form-input"
                        value={promoter.city}
                        placeholder={t.fields.city.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'city', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'city')}
                      />
                    )}
                  </FormField>

                  <FormField
                    id={`pm-${promoter.id}-state`}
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
                        name={`state-${promoter.id}`}
                        className="form-select"
                        value={promoter.state}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'state', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'state')}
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
                </div>

                <div className="form-grid-two">
                  <FormField
                    id={`pm-${promoter.id}-district`}
                    label={t.fields.district.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.district.hint}
                    example={t.fields.district.example}
                    error={
                      fieldErrors.district ? t.errors[fieldErrors.district] : undefined
                    }
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`district-${promoter.id}`}
                        type="text"
                        className="form-input"
                        value={promoter.district}
                        placeholder={t.fields.district.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'district', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'district')}
                      />
                    )}
                  </FormField>

                  <FormField
                    id={`pm-${promoter.id}-pinCode`}
                    label={t.fields.pinCode.label}
                    required
                    requiredTag={requiredTag}
                    optionalTag={optionalTag}
                    hint={t.fields.pinCode.hint}
                    example={t.fields.pinCode.example}
                    error={
                      fieldErrors.pinCode ? t.errors[fieldErrors.pinCode] : undefined
                    }
                    errorPrefix={t.errorPrefix}
                  >
                    {({ id, describedBy, isInvalid }) => (
                      <input
                        id={id}
                        name={`pinCode-${promoter.id}`}
                        type="text"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        className="form-input form-input-mono"
                        value={promoter.pinCode}
                        placeholder={t.fields.pinCode.placeholder}
                        aria-required="true"
                        aria-invalid={isInvalid ? 'true' : undefined}
                        aria-describedby={describedBy}
                        onChange={(e) =>
                          handleFieldChange(promoter.id, 'pinCode', e.target.value)
                        }
                        onBlur={() => handleFieldBlur(promoter.id, 'pinCode')}
                      />
                    )}
                  </FormField>
                </div>
              </div>
            </div>

            <div className="signatory-selector-box">
              <label
                htmlFor={`pm-${promoter.id}-signatory`}
                className="signatory-radio-label"
              >
                <input
                  id={`pm-${promoter.id}-signatory`}
                  type="radio"
                  name="primaryAuthorisedSignatory"
                  checked={Boolean(promoter.isAuthorisedSignatory)}
                  aria-describedby={`pm-${promoter.id}-signatory-hint`}
                  onChange={() => handleSelectSignatory(promoter.id)}
                />
                <span>{t.signatoryRadioLabel}</span>
              </label>
              <p id={`pm-${promoter.id}-signatory-hint`} className="field-hint">
                {t.signatoryHint}
              </p>
            </div>
          </section>
        )
      })}

      <div className="add-person-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleAddPromoter}
        >
          {t.addButton}
        </button>
      </div>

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

export default PromoterDetailsStep
