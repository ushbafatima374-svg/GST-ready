export function maskPan(pan) {
  const clean = String(pan ?? '').trim().toUpperCase()
  if (!clean) return ''
  if (clean.length <= 4) return '••••'
  return `${'•'.repeat(clean.length - 4)}${clean.slice(-4)}`
}

export function maskAadhaar(aadhaar) {
  const digits = String(aadhaar ?? '').replace(/\s+/g, '')
  if (!digits) return ''
  if (digits.length <= 4) return '••••'
  return `•••• •••• ${digits.slice(-4)}`
}

export function maskBankAccount(accountNumber) {
  const clean = String(accountNumber ?? '').trim()
  if (!clean) return ''
  if (clean.length <= 4) return '••••'
  return `${'•'.repeat(clean.length - 4)}${clean.slice(-4)}`
}

/**
 * Strips sensitive identifiers (PAN, Aadhaar, bank account numbers)
 * before persisting wizard progress to browser sessionStorage.
 */
export function sanitizeWizardDataForStorage(wizardData) {
  return {
    ...wizardData,
    businessDetails: {
      ...(wizardData.businessDetails || {}),
      pan: '',
    },
    promoters: Array.isArray(wizardData.promoters)
      ? wizardData.promoters.map((promoter) => ({
          ...promoter,
          pan: '',
          aadhaar: '',
        }))
      : [],
    bankDetails: {
      ...(wizardData.bankDetails || {}),
      accountNumber: '',
    },
  }
}
