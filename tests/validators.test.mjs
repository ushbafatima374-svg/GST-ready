import test from 'node:test'
import assert from 'node:assert/strict'
import { translations } from '../src/data/translations.js'
import {
  formatPanUppercase,
  formatUppercase,
  validateAuthorisedSignatory,
  validateBankDetails,
  validateBusinessDetails,
  validateCalendarDate,
  validateGoodsAndServices,
  validatePlaceOfBusiness,
  validatePromoter,
  validatePromotersList,
} from '../src/utils/validation.js'

const REF_DATE = new Date('2026-12-15T12:00:00Z')

const VALID_BUSINESS = {
  legalName: 'Aarav Traders',
  pan: 'ABCDE1234F',
  tradeName: '',
  constitution: 'partnership',
  state: 'Rajasthan',
  district: 'Jaipur',
  commencementDate: '2024-04-01',
  reason: 'threshold',
  email: 'contact@example.com',
  mobile: '9876543210',
  casualTaxablePerson: 'no',
}

const VALID_PROMOTER = {
  id: 'promoter-1',
  fullName: 'Meera Verma',
  fatherName: 'Rajesh Verma',
  dateOfBirth: '1988-05-14',
  gender: 'female',
  designation: 'partner',
  din: '',
  pan: 'FGHIJ5678K',
  aadhaar: '234567890123', // fictional 12-digit format sample
  mobile: '9876501234',
  email: 'meera@example.com',
  addressLine: '42 Shastri Nagar, Near Bus Stand',
  city: 'Jaipur',
  state: 'Rajasthan',
  district: 'Jaipur',
  pinCode: '302016',
  isAuthorisedSignatory: true,
}

const VALID_PREMISES = {
  buildingNo: 'Shop 14, Arihant Complex',
  street: 'Ground Floor, MI Road',
  locality: 'Panch Batti',
  city: 'Jaipur',
  state: 'Rajasthan',
  district: 'Jaipur',
  pinCode: '302001',
  possessionType: 'rented',
  businessActivities: ['retail'],
}

const VALID_BANK = {
  includeBankDetails: 'add',
  accountHolderName: 'Aarav Traders',
  bankName: 'State Bank of India',
  accountType: 'current',
  accountNumber: '123456789012',
  ifscCode: 'ABCD0123456',
  branchAddress: '',
}

test('PAN validation: valid, lowercase handling, and invalid formats', () => {
  assert.equal(formatPanUppercase('abcde1234f'), 'ABCDE1234F')
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, pan: 'ABCDE1234F' }, REF_DATE).isValid, true)
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, pan: 'abcde1234f' }, REF_DATE).isValid, true)
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, pan: '  ABCDE1234F  ' }, REF_DATE).isValid, true)

  for (const invalidPan of ['', '   ', 'ABC123', '1234567890', 'ABCDE12345', 'ABCDE1234F1', 'ABC-E1234F']) {
    const res = validateBusinessDetails({ ...VALID_BUSINESS, pan: invalidPan }, REF_DATE)
    assert.equal(res.isValid, false, `Expected PAN "${invalidPan}" to fail`)
    assert.ok(res.errors.pan)
  }
})

test('Aadhaar validation: 12-digit format only (does not establish identity/authenticity)', () => {
  assert.equal(validatePromoter({ ...VALID_PROMOTER, aadhaar: '234567890123' }, REF_DATE).isValid, true)
  assert.equal(validatePromoter({ ...VALID_PROMOTER, aadhaar: '  234567890123  ' }, REF_DATE).isValid, true)

  for (const invalidAadhaar of ['', '   ', '12345678901', '1234567890123', '23456789ABCD', '2345 6789 0123']) {
    const res = validatePromoter({ ...VALID_PROMOTER, aadhaar: invalidAadhaar }, REF_DATE)
    assert.equal(res.isValid, false, `Expected Aadhaar "${invalidAadhaar}" to fail`)
    assert.ok(res.errors.aadhaar)
  }
})

test('Mobile number validation: exact 10-digit Indian mobile format', () => {
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, mobile: '9876543210' }, REF_DATE).isValid, true)
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, mobile: '  9876543210  ' }, REF_DATE).isValid, true)

  for (const invalidMobile of ['', '   ', '12345', '98765432101', '98765abc10', '5876543210', '+919876543210']) {
    const res = validateBusinessDetails({ ...VALID_BUSINESS, mobile: invalidMobile }, REF_DATE)
    assert.equal(res.isValid, false, `Expected mobile "${invalidMobile}" to fail`)
    assert.ok(res.errors.mobile)
  }
})

test('Email validation: valid and invalid formats', () => {
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, email: 'contact@example.com' }, REF_DATE).isValid, true)
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, email: '  contact@example.com ' }, REF_DATE).isValid, true)

  for (const invalidEmail of ['', '   ', 'contact@', '@example.com', 'contact@localhost', 'contact example.com']) {
    const res = validateBusinessDetails({ ...VALID_BUSINESS, email: invalidEmail }, REF_DATE)
    assert.equal(res.isValid, false, `Expected email "${invalidEmail}" to fail`)
    assert.ok(res.errors.email)
  }
})

test('PIN code validation: exact 6-digit format on Promoter and Place of Business', () => {
  assert.equal(validatePlaceOfBusiness({ ...VALID_PREMISES, pinCode: '302001' }).isValid, true)
  assert.equal(validatePromoter({ ...VALID_PROMOTER, pinCode: '302016' }, REF_DATE).isValid, true)

  for (const invalidPin of ['', '   ', '30200', '3020011', '30200A', '012345', '302 001']) {
    const pobRes = validatePlaceOfBusiness({ ...VALID_PREMISES, pinCode: invalidPin })
    assert.equal(pobRes.isValid, false, `Expected Place PIN "${invalidPin}" to fail`)
    assert.ok(pobRes.errors.pinCode)

    const pmRes = validatePromoter({ ...VALID_PROMOTER, pinCode: invalidPin }, REF_DATE)
    assert.equal(pmRes.isValid, false, `Expected Promoter PIN "${invalidPin}" to fail`)
    assert.ok(pmRes.errors.pinCode)
  }
})

test('IFSC validation: valid format, lowercase handling, and optional skip mode', () => {
  assert.equal(formatUppercase('abcd0123456'), 'ABCD0123456')
  assert.equal(validateBankDetails({ ...VALID_BANK, ifscCode: 'ABCD0123456' }).isValid, true)
  assert.equal(validateBankDetails({ ...VALID_BANK, ifscCode: 'abcd0123456' }).isValid, true)
  assert.equal(validateBankDetails({ includeBankDetails: 'skip' }).isValid, true)

  for (const invalidIfsc of ['', '   ', 'ABCD012345', 'ABCD01234567', '12340123456', 'ABCD1123456', 'ABCD012345!']) {
    const res = validateBankDetails({ ...VALID_BANK, ifscCode: invalidIfsc })
    assert.equal(res.isValid, false, `Expected IFSC "${invalidIfsc}" to fail`)
    assert.ok(res.errors.ifscCode)
  }
})

test('Date validation: valid dates, impossible dates, future dates, and empty values', () => {
  assert.deepEqual(validateCalendarDate('2024-04-01', REF_DATE, 'commencementDate'), { valid: true, errorKey: null })
  assert.deepEqual(validateCalendarDate('2024-02-29', REF_DATE, 'commencementDate'), { valid: true, errorKey: null })
  assert.deepEqual(validateCalendarDate('2026-12-15', REF_DATE, 'commencementDate'), { valid: true, errorKey: null })

  assert.equal(validateCalendarDate('', REF_DATE, 'commencementDate').errorKey, 'commencementDateRequired')
  assert.equal(validateCalendarDate('   ', REF_DATE, 'commencementDate').errorKey, 'commencementDateRequired')
  assert.equal(validateCalendarDate('15-12-2026', REF_DATE, 'commencementDate').errorKey, 'commencementDateInvalid')
  assert.equal(validateCalendarDate('2026-02-30', REF_DATE, 'commencementDate').errorKey, 'commencementDateImpossible')
  assert.equal(validateCalendarDate('2025-02-29', REF_DATE, 'commencementDate').errorKey, 'commencementDateImpossible')
  assert.equal(validateCalendarDate('1899-12-31', REF_DATE, 'commencementDate').errorKey, 'commencementDateImpossible')
  assert.equal(validateCalendarDate('2026-12-16', REF_DATE, 'commencementDate').errorKey, 'commencementDateFuture')
})

test('DIN, HSN, and SAC format validation (distinct from official code lookup)', () => {
  // DIN: optional for partner, required for director/managingDirector, 8 digits when present
  assert.equal(validatePromoter({ ...VALID_PROMOTER, designation: 'partner', din: '' }, REF_DATE).isValid, true)
  assert.equal(validatePromoter({ ...VALID_PROMOTER, designation: 'partner', din: '12345678' }, REF_DATE).isValid, true)
  assert.equal(validatePromoter({ ...VALID_PROMOTER, designation: 'director', din: '' }, REF_DATE).errors.din, 'dinRequired')
  assert.equal(validatePromoter({ ...VALID_PROMOTER, designation: 'managingDirector', din: '1234' }, REF_DATE).errors.din, 'dinInvalid')
  assert.equal(validatePromoter({ ...VALID_PROMOTER, designation: 'director', din: '1234ABCD' }, REF_DATE).errors.din, 'dinInvalid')

  // HSN (2-8 digits) and SAC (4-6 digits) format validation
  assert.equal(
    validateGoodsAndServices({
      supplyType: 'both',
      goodsItems: [
        { id: 'good-1', description: 'Cotton Garments', code: '6205' },
        { id: 'good-2', description: 'Hardware Tools', code: '' },
      ],
      servicesItems: [
        { id: 'service-1', description: 'Tailoring Services', code: '9988' },
        { id: 'service-2', description: 'IT Consulting', code: '998314' },
      ],
    }).isValid,
    true,
  )

  const emptyArrays = validateGoodsAndServices({
    supplyType: 'goods',
    goodsItems: [],
    servicesItems: [],
  })
  assert.equal(emptyArrays.isValid, false)

  const badHsnSac = validateGoodsAndServices({
    supplyType: 'both',
    goodsItems: [{ id: 'good-1', description: 'Tools', code: '1' }],
    servicesItems: [{ id: 'service-1', description: 'Consulting', code: '123' }],
  })
  assert.equal(badHsnSac.isValid, false)
  assert.equal(badHsnSac.errors.goodsById['good-1'].code, 'hsnInvalid')
  assert.equal(badHsnSac.errors.servicesById['service-1'].code, 'sacInvalid')
})

test('Edge cases: empty/null objects, whitespace, special chars, long strings, and multi-promoter signatory', () => {
  // Null / undefined inputs do not crash
  assert.equal(validateBusinessDetails(null, REF_DATE).isValid, false)
  assert.equal(validatePromoter(undefined, REF_DATE).isValid, false)
  assert.equal(validatePlaceOfBusiness(null).isValid, false)
  assert.equal(validateBankDetails(undefined).isValid, true)
  assert.equal(validateAuthorisedSignatory(null, []).isValid, false)
  assert.equal(validateGoodsAndServices(null).isValid, false)

  // Whitespace-only strings fail required checks
  const whitespaceBusiness = {
    ...VALID_BUSINESS,
    legalName: '   ',
    district: '   ',
    email: '   ',
    mobile: '   ',
  }
  const wsRes = validateBusinessDetails(whitespaceBusiness, REF_DATE)
  assert.equal(wsRes.isValid, false)
  assert.equal(wsRes.errors.legalName, 'legalNameRequired')
  assert.equal(wsRes.errors.district, 'districtRequired')

  // Extremely long text inputs and special characters do not crash
  const longText = `${'Aarav & Sons (Unit #1) / '.repeat(25)}End`
  assert.equal(validateBusinessDetails({ ...VALID_BUSINESS, legalName: longText }, REF_DATE).isValid, true)
  assert.equal(validatePlaceOfBusiness({ ...VALID_PREMISES, buildingNo: longText }).isValid, true)

  // Multiple promoters with one signatory passes; zero signatories fails
  const secondPromoter = {
    ...VALID_PROMOTER,
    id: 'promoter-2',
    fullName: 'Rohan Sharma',
    pan: 'JKLMN9012P',
    aadhaar: '345678901234',
    isAuthorisedSignatory: false,
  }
  assert.equal(validatePromotersList([VALID_PROMOTER, secondPromoter], REF_DATE).isValid, true)
  assert.equal(
    validatePromotersList([{ ...VALID_PROMOTER, isAuthorisedSignatory: false }, secondPromoter], REF_DATE).signatoryError,
    'signatoryRequired',
  )
})

test('All validator error keys exist in both English and Hindi translations', () => {
  const bdErrors = validateBusinessDetails({}, REF_DATE).errors
  const pmErrors = {
    ...validatePromoter({}, REF_DATE).errors,
    ...validatePromoter({ ...VALID_PROMOTER, designation: 'director', din: '', pan: 'BAD', aadhaar: 'BAD', mobile: 'BAD', email: 'BAD', pinCode: 'BAD', dateOfBirth: '2026-02-30' }, REF_DATE).errors,
  }
  const pobErrors = {
    ...validatePlaceOfBusiness({}).errors,
    ...validatePlaceOfBusiness({ ...VALID_PREMISES, pinCode: 'BAD' }).errors,
  }
  const bankErrors = {
    ...validateBankDetails({ includeBankDetails: 'add' }).errors,
    ...validateBankDetails({ ...VALID_BANK, accountNumber: '12', ifscCode: 'BAD' }).errors,
  }
  const asErrors = validateAuthorisedSignatory({}, []).errors

  for (const lang of ['en', 'hi']) {
    const w = translations[lang].wizard
    for (const errKey of Object.values(bdErrors)) {
      assert.ok(w.businessDetails.errors[errKey], `${lang} missing bd error: ${errKey}`)
    }
    for (const errKey of Object.values(pmErrors)) {
      assert.ok(w.promoterDetails.errors[errKey], `${lang} missing pm error: ${errKey}`)
    }
    for (const errKey of Object.values(pobErrors)) {
      assert.ok(w.placeOfBusiness.errors[errKey], `${lang} missing pob error: ${errKey}`)
    }
    for (const errKey of Object.values(bankErrors)) {
      assert.ok(w.bankDetails.errors[errKey], `${lang} missing bank error: ${errKey}`)
    }
    for (const errKey of Object.values(asErrors)) {
      assert.ok(w.authorisedSignatory.errors[errKey], `${lang} missing as error: ${errKey}`)
    }
    for (const errKey of ['supplyTypeRequired', 'atLeastOneGoodRequired', 'atLeastOneServiceRequired', 'descriptionRequired', 'descriptionTooShort', 'hsnInvalid', 'sacInvalid']) {
      assert.ok(w.goodsAndServices.errors[errKey], `${lang} missing gs error: ${errKey}`)
    }
  }
})
