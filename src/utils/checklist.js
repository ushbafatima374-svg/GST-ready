export function buildDocumentChecklist(wizardData) {
  const constitution = wizardData?.businessDetails?.constitution || ''
  const possessionType = wizardData?.placeOfBusiness?.possessionType || ''
  const includeBank = wizardData?.bankDetails?.includeBankDetails === 'add'
  const signatoryProof = wizardData?.authorisedSignatory?.authorisationProof || ''
  const promoterCount = Array.isArray(wizardData?.promoters)
    ? wizardData.promoters.length
    : 1

  const items = [
    {
      id: 'pan-card',
      category: 'identity',
      required: true,
      titleKey: 'panCardTitle',
      descriptionKey:
        constitution === 'proprietorship'
          ? 'panCardDescProprietor'
          : 'panCardDescEntity',
    },
    {
      id: 'promoter-identity',
      category: 'identity',
      required: true,
      titleKey: 'promoterIdentityTitle',
      descriptionKey: 'promoterIdentityDesc',
      count: promoterCount,
    },
    {
      id: 'promoter-photos',
      category: 'identity',
      required: true,
      titleKey: 'promoterPhotosTitle',
      descriptionKey: 'promoterPhotosDesc',
      count: promoterCount,
    },
  ]

  if (constitution === 'partnership') {
    items.push({
      id: 'constitution-partnership-deed',
      category: 'business',
      required: true,
      titleKey: 'partnershipDeedTitle',
      descriptionKey: 'partnershipDeedDesc',
    })
  } else if (constitution === 'llp') {
    items.push({
      id: 'constitution-llp-docs',
      category: 'business',
      required: true,
      titleKey: 'llpProofTitle',
      descriptionKey: 'llpProofDesc',
    })
  } else if (
    constitution === 'privateLimited' ||
    constitution === 'publicLimited' ||
    constitution === 'opc'
  ) {
    items.push({
      id: 'constitution-company-docs',
      category: 'business',
      required: true,
      titleKey: 'companyProofTitle',
      descriptionKey: 'companyProofDesc',
    })
  } else if (constitution === 'societyTrust' || constitution === 'other') {
    items.push({
      id: 'constitution-society-docs',
      category: 'business',
      required: true,
      titleKey: 'societyOtherProofTitle',
      descriptionKey: 'societyOtherProofDesc',
    })
  }

  if (possessionType === 'owned') {
    items.push({
      id: 'premises-owned-proof',
      category: 'premises',
      required: true,
      titleKey: 'ownedPremisesTitle',
      descriptionKey: 'ownedPremisesDesc',
    })
  } else if (possessionType === 'rented') {
    items.push(
      {
        id: 'premises-rent-agreement',
        category: 'premises',
        required: true,
        titleKey: 'rentedPremisesTitle',
        descriptionKey: 'rentedPremisesDesc',
      },
      {
        id: 'premises-owner-utility',
        category: 'premises',
        required: true,
        titleKey: 'ownerUtilityBillTitle',
        descriptionKey: 'ownerUtilityBillDesc',
      },
    )
  } else if (possessionType === 'consent' || possessionType === 'shared') {
    items.push(
      {
        id: 'premises-consent-noc',
        category: 'premises',
        required: true,
        titleKey: 'consentPremisesTitle',
        descriptionKey: 'consentPremisesDesc',
      },
      {
        id: 'premises-owner-utility',
        category: 'premises',
        required: true,
        titleKey: 'ownerUtilityBillTitle',
        descriptionKey: 'ownerUtilityBillDesc',
      },
    )
  }

  if (signatoryProof === 'boardResolution') {
    items.push({
      id: 'signatory-board-resolution',
      category: 'signatory',
      required: true,
      titleKey: 'boardResolutionTitle',
      descriptionKey: 'boardResolutionDesc',
    })
  } else if (signatoryProof === 'letterOfAuthorisation') {
    items.push({
      id: 'signatory-auth-letter',
      category: 'signatory',
      required: true,
      titleKey: 'authLetterTitle',
      descriptionKey: 'authLetterDesc',
    })
  }

  items.push({
    id: includeBank ? 'bank-proof-prepared' : 'bank-proof-optional',
    category: 'bank',
    required: false,
    titleKey: includeBank ? 'bankProofPreparedTitle' : 'bankProofOptionalTitle',
    descriptionKey: includeBank ? 'bankProofPreparedDesc' : 'bankProofOptionalDesc',
  })

  return items
}

export function pruneCheckedDocumentIds(checkedDocumentIds, wizardData) {
  const validIds = new Set(buildDocumentChecklist(wizardData).map((item) => item.id))
  return (checkedDocumentIds || []).filter((id) => validIds.has(id))
}
