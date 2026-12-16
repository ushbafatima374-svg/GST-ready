const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MOBILE_REGEX = /^[6-9][0-9]{9}$/
const AADHAAR_REGEX = /^[0-9]{12}$/
const DIN_REGEX = /^[0-9]{8}$/
const PIN_CODE_REGEX = /^[1-9][0-9]{5}$/
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/
const BANK_ACCOUNT_REGEX = /^[0-9]{9,18}$/
const HSN_REGEX = /^[0-9]{2,8}$/
const SAC_REGEX = /^[0-9]{4,6}$/
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/
const MIN_VALID_YEAR = 1900

export function formatUppercase(value) {
  return String(value ?? '').toUpperCase()
}

export const formatPanUppercase = formatUppercase

export function isDinApplicable(designation) {
  return designation === 'director' || designation === 'managingDirector'
}

export function getTodayIsoDate(referenceDate = new Date()) {
  const year = referenceDate.getFullYear()
  const month = String(referenceDate.getMonth() + 1).padStart(2, '0')
  const day = String(referenceDate.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function validateCalendarDate(
  dateString,
  referenceDate = new Date(),
  errorPrefix = 'commencementDate',
) {
  const trimmed = String(dateString ?? '').trim()
  if (!trimmed) {
    return { valid: false, errorKey: `${errorPrefix}Required` }
  }

  const match = ISO_DATE_REGEX.exec(trimmed)
  if (!match) {
    return { valid: false, errorKey: `${errorPrefix}Invalid` }
  }

  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])

  if (year < MIN_VALID_YEAR || month < 1 || month > 12 || day < 1 || day > 31) {
    return { valid: false, errorKey: `${errorPrefix}Impossible` }
  }

  const utcDate = new Date(Date.UTC(year, month - 1, day))
  const isRealCalendarDate =
    utcDate.getUTCFullYear() === year &&
    utcDate.getUTCMonth() === month - 1 &&
    utcDate.getUTCDate() === day

  if (!isRealCalendarDate) {
    return { valid: false, errorKey: `${errorPrefix}Impossible` }
  }

  const todayIso = getTodayIsoDate(referenceDate)
  if (trimmed > todayIso) {
    return { valid: false, errorKey: `${errorPrefix}Future` }
  }

  return { valid: true, errorKey: null }
}

export function validateBusinessDetails(values, referenceDate = new Date()) {
  const safeValues = values || {}
  const errors = {}

  const legalName = (safeValues.legalName || '').trim()
  if (!legalName) {
    errors.legalName = 'legalNameRequired'
  } else if (legalName.length < 2) {
    errors.legalName = 'legalNameTooShort'
  }

  const pan = (safeValues.pan || '').trim().toUpperCase()
  if (!pan) {
    errors.pan = 'panRequired'
  } else if (!PAN_REGEX.test(pan)) {
    errors.pan = 'panInvalid'
  }

  if (!safeValues.constitution) {
    errors.constitution = 'constitutionRequired'
  }

  if (!safeValues.state) {
    errors.state = 'stateRequired'
  }

  const district = (safeValues.district || '').trim()
  if (!district) {
    errors.district = 'districtRequired'
  } else if (district.length < 2) {
    errors.district = 'districtTooShort'
  }

  const dateValidation = validateCalendarDate(
    safeValues.commencementDate,
    referenceDate,
    'commencementDate',
  )
  if (!dateValidation.valid) {
    errors.commencementDate = dateValidation.errorKey
  }

  if (!safeValues.reason) {
    errors.reason = 'reasonRequired'
  }

  const email = (safeValues.email || '').trim()
  if (!email) {
    errors.email = 'emailRequired'
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'emailInvalid'
  }

  const mobile = (safeValues.mobile || '').trim()
  if (!mobile) {
    errors.mobile = 'mobileRequired'
  } else if (!MOBILE_REGEX.test(mobile)) {
    errors.mobile = 'mobileInvalid'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validatePromoter(promoterInput, referenceDate = new Date()) {
  const promoter = promoterInput || {}
  const errors = {}

  const fullName = (promoter.fullName || '').trim()
  if (!fullName) {
    errors.fullName = 'fullNameRequired'
  } else if (fullName.length < 2) {
    errors.fullName = 'fullNameTooShort'
  }

  const fatherName = (promoter.fatherName || '').trim()
  if (!fatherName) {
    errors.fatherName = 'fatherNameRequired'
  } else if (fatherName.length < 2) {
    errors.fatherName = 'fatherNameTooShort'
  }

  const dobValidation = validateCalendarDate(
    promoter.dateOfBirth,
    referenceDate,
    'dateOfBirth',
  )
  if (!dobValidation.valid) {
    errors.dateOfBirth = dobValidation.errorKey
  }

  if (!promoter.gender) {
    errors.gender = 'genderRequired'
  }

  if (!promoter.designation) {
    errors.designation = 'designationRequired'
  }

  const din = (promoter.din || '').trim()
  if (isDinApplicable(promoter.designation) && !din) {
    errors.din = 'dinRequired'
  } else if (din && !DIN_REGEX.test(din)) {
    errors.din = 'dinInvalid'
  }

  const pan = (promoter.pan || '').trim().toUpperCase()
  if (!pan) {
    errors.pan = 'panRequired'
  } else if (!PAN_REGEX.test(pan)) {
    errors.pan = 'panInvalid'
  }

  const aadhaar = (promoter.aadhaar || '').trim()
  if (!aadhaar) {
    errors.aadhaar = 'aadhaarRequired'
  } else if (!AADHAAR_REGEX.test(aadhaar)) {
    errors.aadhaar = 'aadhaarInvalid'
  }

  const mobile = (promoter.mobile || '').trim()
  if (!mobile) {
    errors.mobile = 'mobileRequired'
  } else if (!MOBILE_REGEX.test(mobile)) {
    errors.mobile = 'mobileInvalid'
  }

  const email = (promoter.email || '').trim()
  if (!email) {
    errors.email = 'emailRequired'
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'emailInvalid'
  }

  const addressLine = (promoter.addressLine || '').trim()
  if (!addressLine) {
    errors.addressLine = 'addressLineRequired'
  } else if (addressLine.length < 5) {
    errors.addressLine = 'addressLineTooShort'
  }

  const city = (promoter.city || '').trim()
  if (!city) {
    errors.city = 'cityRequired'
  } else if (city.length < 2) {
    errors.city = 'cityTooShort'
  }

  if (!promoter.state) {
    errors.state = 'stateRequired'
  }

  const district = (promoter.district || '').trim()
  if (!district) {
    errors.district = 'districtRequired'
  } else if (district.length < 2) {
    errors.district = 'districtTooShort'
  }

  const pinCode = (promoter.pinCode || '').trim()
  if (!pinCode) {
    errors.pinCode = 'pinCodeRequired'
  } else if (!PIN_CODE_REGEX.test(pinCode)) {
    errors.pinCode = 'pinCodeInvalid'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validatePromotersList(promoters, referenceDate = new Date()) {
  if (!Array.isArray(promoters) || promoters.length === 0) {
    return {
      isValid: false,
      byId: {},
      signatoryError: 'signatoryRequired',
    }
  }

  const byId = {}
  let allFieldsValid = true

  for (const promoter of promoters) {
    const result = validatePromoter(promoter, referenceDate)
    byId[promoter.id] = result.errors
    if (!result.isValid) {
      allFieldsValid = false
    }
  }

  const hasSignatory = promoters.some((p) => Boolean(p.isAuthorisedSignatory))
  const signatoryError = hasSignatory ? null : 'signatoryRequired'

  return {
    isValid: allFieldsValid && hasSignatory,
    byId,
    signatoryError,
  }
}

export function validatePlaceOfBusiness(valuesInput) {
  const values = valuesInput || {}
  const errors = {}

  const buildingNo = (values.buildingNo || '').trim()
  if (!buildingNo) {
    errors.buildingNo = 'buildingNoRequired'
  }

  const street = (values.street || '').trim()
  if (!street) {
    errors.street = 'streetRequired'
  } else if (street.length < 2) {
    errors.street = 'streetTooShort'
  }

  const locality = (values.locality || '').trim()
  if (!locality) {
    errors.locality = 'localityRequired'
  } else if (locality.length < 2) {
    errors.locality = 'localityTooShort'
  }

  const city = (values.city || '').trim()
  if (!city) {
    errors.city = 'cityRequired'
  } else if (city.length < 2) {
    errors.city = 'cityTooShort'
  }

  if (!values.state) {
    errors.state = 'stateRequired'
  }

  const district = (values.district || '').trim()
  if (!district) {
    errors.district = 'districtRequired'
  } else if (district.length < 2) {
    errors.district = 'districtTooShort'
  }

  const pinCode = (values.pinCode || '').trim()
  if (!pinCode) {
    errors.pinCode = 'pinCodeRequired'
  } else if (!PIN_CODE_REGEX.test(pinCode)) {
    errors.pinCode = 'pinCodeInvalid'
  }

  if (!values.possessionType) {
    errors.possessionType = 'possessionTypeRequired'
  }

  if (!Array.isArray(values.businessActivities) || values.businessActivities.length === 0) {
    errors.businessActivities = 'businessActivitiesRequired'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateBankDetails(valuesInput) {
  const values = valuesInput || {}
  if (values.includeBankDetails !== 'add') {
    return { isValid: true, errors: {} }
  }

  const errors = {}

  const accountHolderName = (values.accountHolderName || '').trim()
  if (!accountHolderName) {
    errors.accountHolderName = 'accountHolderNameRequired'
  } else if (accountHolderName.length < 2) {
    errors.accountHolderName = 'accountHolderNameTooShort'
  }

  const bankName = (values.bankName || '').trim()
  if (!bankName) {
    errors.bankName = 'bankNameRequired'
  } else if (bankName.length < 2) {
    errors.bankName = 'bankNameTooShort'
  }

  if (!values.accountType) {
    errors.accountType = 'accountTypeRequired'
  }

  const accountNumber = (values.accountNumber || '').trim()
  if (!accountNumber) {
    errors.accountNumber = 'accountNumberRequired'
  } else if (!BANK_ACCOUNT_REGEX.test(accountNumber)) {
    errors.accountNumber = 'accountNumberInvalid'
  }

  const ifscCode = (values.ifscCode || '').trim().toUpperCase()
  if (!ifscCode) {
    errors.ifscCode = 'ifscCodeRequired'
  } else if (!IFSC_REGEX.test(ifscCode)) {
    errors.ifscCode = 'ifscCodeInvalid'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateAuthorisedSignatory(valuesInput, promoters = []) {
  const values = valuesInput || {}
  const errors = {}

  const hasSignatory = Array.isArray(promoters) && promoters.some((p) => p.isAuthorisedSignatory)
  if (!hasSignatory) {
    errors.signatoryPerson = 'signatoryPersonRequired'
  }

  if (!values.verificationMethod) {
    errors.verificationMethod = 'verificationMethodRequired'
  }

  if (!values.isIndianResident) {
    errors.isIndianResident = 'isIndianResidentRequired'
  }

  if (!values.authorisationProof) {
    errors.authorisationProof = 'authorisationProofRequired'
  }

  if (!values.confirmedAccuracy) {
    errors.confirmedAccuracy = 'confirmedAccuracyRequired'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateGoodsAndServices(valuesInput) {
  const values = valuesInput || {}
  const errors = {
    goodsById: {},
    servicesById: {},
  }

  if (!values.supplyType) {
    errors.supplyType = 'supplyTypeRequired'
  }

  const needsGoods = values.supplyType === 'goods' || values.supplyType === 'both'
  const needsServices = values.supplyType === 'services' || values.supplyType === 'both'

  if (needsGoods) {
    const goods = Array.isArray(values.goodsItems) ? values.goodsItems : []
    let hasValidGood = false

    for (const item of goods) {
      const itemErrors = {}
      const desc = (item.description || '').trim()
      const code = (item.code || '').trim()

      if (desc) {
        hasValidGood = true
        if (desc.length < 2) {
          itemErrors.description = 'descriptionTooShort'
        }
      }
      if (code && !HSN_REGEX.test(code)) {
        itemErrors.code = 'hsnInvalid'
      }
      if (code && !desc) {
        itemErrors.description = 'descriptionRequired'
      }

      if (Object.keys(itemErrors).length > 0) {
        errors.goodsById[item.id] = itemErrors
      }
    }

    if (!hasValidGood) {
      const targetId = goods[0]?.id || '_empty'
      if (!errors.goodsById[targetId]?.description) {
        errors.goodsById[targetId] = {
          ...(errors.goodsById[targetId] || {}),
          description: 'atLeastOneGoodRequired',
        }
      }
    }
  }

  if (needsServices) {
    const services = Array.isArray(values.servicesItems) ? values.servicesItems : []
    let hasValidService = false

    for (const item of services) {
      const itemErrors = {}
      const desc = (item.description || '').trim()
      const code = (item.code || '').trim()

      if (desc) {
        hasValidService = true
        if (desc.length < 2) {
          itemErrors.description = 'descriptionTooShort'
        }
      }
      if (code && !SAC_REGEX.test(code)) {
        itemErrors.code = 'sacInvalid'
      }
      if (code && !desc) {
        itemErrors.description = 'descriptionRequired'
      }

      if (Object.keys(itemErrors).length > 0) {
        errors.servicesById[item.id] = itemErrors
      }
    }

    if (!hasValidService) {
      const targetId = services[0]?.id || '_empty'
      if (!errors.servicesById[targetId]?.description) {
        errors.servicesById[targetId] = {
          ...(errors.servicesById[targetId] || {}),
          description: 'atLeastOneServiceRequired',
        }
      }
    }
  }

  const isValid =
    !errors.supplyType &&
    Object.keys(errors.goodsById).length === 0 &&
    Object.keys(errors.servicesById).length === 0

  return { isValid, errors }
}

export function isWizardStepValid(stepId, wizardData, referenceDate = new Date()) {
  switch (stepId) {
    case 'businessDetails':
      return validateBusinessDetails(wizardData.businessDetails, referenceDate).isValid
    case 'promoterDetails':
      return validatePromotersList(wizardData.promoters, referenceDate).isValid
    case 'placeOfBusiness':
      return validatePlaceOfBusiness(wizardData.placeOfBusiness).isValid
    case 'bankDetails':
      return validateBankDetails(wizardData.bankDetails).isValid
    case 'authorisedSignatory':
      return validateAuthorisedSignatory(
        wizardData.authorisedSignatory,
        wizardData.promoters,
      ).isValid
    case 'goodsAndServices':
      return validateGoodsAndServices(wizardData.goodsAndServices).isValid
    case 'documentChecklist':
    case 'reviewSummary':
      return true
    default:
      return false
  }
}
