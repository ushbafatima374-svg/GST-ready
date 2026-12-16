function FormField({
  id,
  label,
  required = false,
  requiredTag,
  optionalTag,
  hint,
  example,
  error,
  errorPrefix,
  extraDescId,
  extraContent,
  children,
}) {
  const hintId = hint ? `${id}-hint` : undefined
  const exampleId = example ? `${id}-example` : undefined
  const optionalId = !required && optionalTag ? `${id}-optional` : undefined
  const errorId = error ? `${id}-error` : undefined

  const describedBy =
    [optionalId, hintId, exampleId, extraDescId, errorId]
      .filter(Boolean)
      .join(' ') || undefined

  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <div className="field-label-row">
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        <span
          id={optionalId}
          className={`field-badge ${required ? 'is-required' : 'is-optional'}`}
        >
          {required ? requiredTag : optionalTag}
        </span>
      </div>

      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}

      {children({ id, describedBy, errorId, isInvalid: Boolean(error) })}

      {example && (
        <p id={exampleId} className="field-example">
          {example}
        </p>
      )}

      {extraContent}

      {error && (
        <p id={errorId} className="field-error" aria-live="polite">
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
            {errorPrefix && <strong className="field-error-prefix">{errorPrefix} </strong>}
            {error}
          </span>
        </p>
      )}
    </div>
  )
}

export default FormField
