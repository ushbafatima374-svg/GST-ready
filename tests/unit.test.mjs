import test from 'node:test'
import assert from 'node:assert/strict'
import { translations } from '../src/data/translations.js'
import {
  INITIAL_AUTHORISED_SIGNATORY,
  INITIAL_BANK_DETAILS,
  INITIAL_BUSINESS_DETAILS,
  INITIAL_DOCUMENT_CHECKLIST,
  INITIAL_GOODS_AND_SERVICES,
  INITIAL_PLACE_OF_BUSINESS,
  INITIAL_PROMOTERS,
  WIZARD_STEPS,
} from '../src/data/wizardConfig.js'
import {
  maskAadhaar,
  maskBankAccount,
  maskPan,
  sanitizeWizardDataForStorage,
} from '../src/utils/masking.js'
import { isWizardStepValid } from '../src/utils/validation.js'

const REF_DATE = new Date('2026-12-15T12:00:00Z')

function collectKeys(obj, prefix = '') {
  const keys = []
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, path))
    } else {
      keys.push(path)
    }
  }
  return keys.sort()
}

test('All 8 wizard steps are configured and marked implemented', () => {
  assert.equal(WIZARD_STEPS.length, 8)
  for (const step of WIZARD_STEPS) {
    assert.equal(step.implemented, true)
  }
  assert.equal(WIZARD_STEPS.find((s) => s.id === 'bankDetails').optional, true)
})

test('Masking helpers and storage sanitizer prevent exposing or storing PAN, Aadhaar, and bank numbers', () => {
  assert.equal(maskPan('ABCDE1234F'), '••••••234F')
  assert.equal(maskAadhaar('234567890123'), '•••• •••• 0123')
  assert.equal(maskBankAccount('123456789012'), '••••••••9012')

  const fullData = {
    businessDetails: {
      ...INITIAL_BUSINESS_DETAILS,
      legalName: 'Aarav Traders',
      pan: 'ABCDE1234F',
      constitution: 'partnership',
      state: 'Rajasthan',
      district: 'Jaipur',
      commencementDate: '2024-04-01',
      reason: 'threshold',
      email: 'contact@example.com',
      mobile: '9876543210',
    },
    promoters: [
      {
        ...INITIAL_PROMOTERS[0],
        fullName: 'Meera Verma',
        fatherName: 'Rajesh Verma',
        dateOfBirth: '1988-05-14',
        gender: 'female',
        designation: 'partner',
        pan: 'FGHIJ5678K',
        aadhaar: '234567890123',
        mobile: '9876501234',
        email: 'meera@example.com',
        addressLine: '42 Shastri Nagar',
        city: 'Jaipur',
        state: 'Rajasthan',
        district: 'Jaipur',
        pinCode: '302016',
        isAuthorisedSignatory: true,
      },
    ],
    placeOfBusiness: {
      ...INITIAL_PLACE_OF_BUSINESS,
      buildingNo: 'Shop 14',
      street: 'MI Road',
      locality: 'Panch Batti',
      city: 'Jaipur',
      state: 'Rajasthan',
      district: 'Jaipur',
      pinCode: '302001',
      possessionType: 'rented',
      businessActivities: ['retail'],
    },
    bankDetails: {
      ...INITIAL_BANK_DETAILS,
      includeBankDetails: 'add',
      accountHolderName: 'Aarav Traders',
      bankName: 'State Bank of India',
      accountType: 'current',
      accountNumber: '123456789012',
      ifscCode: 'ABCD0123456',
    },
    authorisedSignatory: {
      ...INITIAL_AUTHORISED_SIGNATORY,
      verificationMethod: 'aadhaarOtpEvc',
      isIndianResident: 'yes',
      authorisationProof: 'letterOfAuthorisation',
      confirmedAccuracy: true,
    },
    goodsAndServices: {
      ...INITIAL_GOODS_AND_SERVICES,
      supplyType: 'goods',
      goodsItems: [{ id: 'good-1', description: 'Tools', code: '8205' }],
    },
    documentChecklist: INITIAL_DOCUMENT_CHECKLIST,
  }

  const sanitized = sanitizeWizardDataForStorage(fullData)
  const serialized = JSON.stringify(sanitized)
  assert.equal(sanitized.businessDetails.pan, '')
  assert.equal(sanitized.promoters[0].pan, '')
  assert.equal(sanitized.promoters[0].aadhaar, '')
  assert.equal(sanitized.bankDetails.accountNumber, '')
  assert.equal(serialized.includes('ABCDE1234F'), false)
  assert.equal(serialized.includes('FGHIJ5678K'), false)
  assert.equal(serialized.includes('234567890123'), false)
  assert.equal(serialized.includes('123456789012'), false)
  assert.equal(sanitized.businessDetails.legalName, 'Aarav Traders')

  for (const step of WIZARD_STEPS) {
    assert.equal(isWizardStepValid(step.id, fullData, REF_DATE), true)
  }
})

test('Complete English and Hindi translation key parity across all 8 steps', () => {
  assert.deepEqual(collectKeys(translations.en), collectKeys(translations.hi))
})
