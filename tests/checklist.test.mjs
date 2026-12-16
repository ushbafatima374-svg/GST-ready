import test from 'node:test'
import assert from 'node:assert/strict'
import { translations } from '../src/data/translations.js'
import {
  buildDocumentChecklist,
  pruneCheckedDocumentIds,
} from '../src/utils/checklist.js'

function baseWizardData(overrides = {}) {
  return {
    businessDetails: {
      constitution: 'proprietorship',
      ...(overrides.businessDetails || {}),
    },
    promoters: overrides.promoters || [{ id: 'promoter-1', fullName: 'Aarav Verma' }],
    placeOfBusiness: {
      possessionType: 'owned',
      ...(overrides.placeOfBusiness || {}),
    },
    bankDetails: {
      includeBankDetails: 'skip',
      ...(overrides.bankDetails || {}),
    },
    authorisedSignatory: {
      authorisationProof: 'selfAuthorised',
      ...(overrides.authorisedSignatory || {}),
    },
  }
}

test('Proprietorship (owned, bank skipped, self-authorised) checklist contains only applicable documents', () => {
  const items = buildDocumentChecklist(baseWizardData())
  const ids = items.map((i) => i.id)

  assert.equal(new Set(ids).size, ids.length, 'Checklist must not contain duplicate IDs')
  assert.deepEqual(ids, [
    'pan-card',
    'promoter-identity',
    'promoter-photos',
    'premises-owned-proof',
    'bank-proof-optional',
  ])

  const panItem = items.find((i) => i.id === 'pan-card')
  assert.equal(panItem.descriptionKey, 'panCardDescProprietor')
  assert.equal(items.find((i) => i.id === 'bank-proof-optional').required, false)
})

test('Partnership (rented, bank added, letter of authorisation) checklist includes conditional documents', () => {
  const items = buildDocumentChecklist(
    baseWizardData({
      businessDetails: { constitution: 'partnership' },
      promoters: [{ id: 'p1' }, { id: 'p2' }],
      placeOfBusiness: { possessionType: 'rented' },
      bankDetails: { includeBankDetails: 'add' },
      authorisedSignatory: { authorisationProof: 'letterOfAuthorisation' },
    }),
  )
  const ids = items.map((i) => i.id)

  assert.equal(new Set(ids).size, ids.length)
  assert.deepEqual(ids, [
    'pan-card',
    'promoter-identity',
    'promoter-photos',
    'constitution-partnership-deed',
    'premises-rent-agreement',
    'premises-owner-utility',
    'signatory-auth-letter',
    'bank-proof-prepared',
  ])
  assert.equal(items.find((i) => i.id === 'promoter-identity').count, 2)
  assert.equal(items.find((i) => i.id === 'pan-card').descriptionKey, 'panCardDescEntity')
})

test('LLP and Private Limited Company generate constitution-specific and Board Resolution documents', () => {
  const llpItems = buildDocumentChecklist(
    baseWizardData({
      businessDetails: { constitution: 'llp' },
      placeOfBusiness: { possessionType: 'consent' },
      authorisedSignatory: { authorisationProof: 'boardResolution' },
    }),
  )
  assert.ok(llpItems.some((i) => i.id === 'constitution-llp-docs'))
  assert.ok(llpItems.some((i) => i.id === 'premises-consent-noc'))
  assert.ok(llpItems.some((i) => i.id === 'premises-owner-utility'))
  assert.ok(llpItems.some((i) => i.id === 'signatory-board-resolution'))

  const pvtItems = buildDocumentChecklist(
    baseWizardData({
      businessDetails: { constitution: 'privateLimited' },
      placeOfBusiness: { possessionType: 'shared' },
      authorisedSignatory: { authorisationProof: 'boardResolution' },
    }),
  )
  assert.ok(pvtItems.some((i) => i.id === 'constitution-company-docs'))
  assert.ok(pvtItems.some((i) => i.id === 'premises-consent-noc'))
  assert.ok(pvtItems.some((i) => i.id === 'signatory-board-resolution'))
})

test('Changing business constitution or premises updates checklist and clears stale checked items', () => {
  const partnershipData = baseWizardData({
    businessDetails: { constitution: 'partnership' },
    placeOfBusiness: { possessionType: 'rented' },
    authorisedSignatory: { authorisationProof: 'letterOfAuthorisation' },
  })

  // User marks Partnership Deed, Rent Agreement, Owner Utility Bill, and PAN Card ready
  let checkedIds = [
    'pan-card',
    'constitution-partnership-deed',
    'premises-rent-agreement',
    'premises-owner-utility',
  ]

  // User switches to Private Limited Company + Owned premises
  const pvtOwnedData = {
    ...partnershipData,
    businessDetails: { constitution: 'privateLimited' },
    placeOfBusiness: { possessionType: 'owned' },
  }

  checkedIds = pruneCheckedDocumentIds(checkedIds, pvtOwnedData)

  // Only pan-card survives; partnership deed, rent agreement, and owner utility are pruned;
  // new company COI and owned premises proof are NOT falsely marked checked!
  assert.deepEqual(checkedIds, ['pan-card'])

  const newChecklist = buildDocumentChecklist(pvtOwnedData)
  const missingIds = newChecklist.filter((i) => !checkedIds.includes(i.id)).map((i) => i.id)
  assert.ok(missingIds.includes('constitution-company-docs'))
  assert.ok(missingIds.includes('premises-owned-proof'))
})

test('All generated checklist titleKeys and descriptionKeys exist in both English and Hindi', () => {
  const scenarios = [
    baseWizardData({ businessDetails: { constitution: 'proprietorship' }, placeOfBusiness: { possessionType: 'owned' } }),
    baseWizardData({ businessDetails: { constitution: 'partnership' }, placeOfBusiness: { possessionType: 'rented' }, bankDetails: { includeBankDetails: 'add' }, authorisedSignatory: { authorisationProof: 'letterOfAuthorisation' } }),
    baseWizardData({ businessDetails: { constitution: 'llp' }, placeOfBusiness: { possessionType: 'consent' }, authorisedSignatory: { authorisationProof: 'boardResolution' } }),
    baseWizardData({ businessDetails: { constitution: 'privateLimited' }, placeOfBusiness: { possessionType: 'shared' }, authorisedSignatory: { authorisationProof: 'boardResolution' } }),
    baseWizardData({ businessDetails: { constitution: 'societyTrust' }, placeOfBusiness: { possessionType: 'owned' } }),
  ]

  for (const data of scenarios) {
    const items = buildDocumentChecklist(data)
    for (const lang of ['en', 'hi']) {
      const tItems = translations[lang].wizard.documentChecklist.items
      for (const item of items) {
        assert.ok(tItems[item.titleKey], `${lang} missing titleKey ${item.titleKey}`)
        assert.ok(tItems[item.descriptionKey], `${lang} missing descriptionKey ${item.descriptionKey}`)
      }
    }
  }
})
