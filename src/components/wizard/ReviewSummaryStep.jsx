import { buildDocumentChecklist } from '../../utils/checklist'
import { maskAadhaar, maskBankAccount, maskPan } from '../../utils/masking'

function ReviewSummaryStep({
  wizardData,
  onEditStep,
  onBack,
  stepCopy,
  t,
  opensNewTab,
  wizardTranslations,
  buttons,
  headingRef,
}) {
  const {
    businessDetails,
    promoters,
    placeOfBusiness,
    bankDetails,
    authorisedSignatory,
    goodsAndServices,
    documentChecklist,
  } = wizardData

  const bdT = wizardTranslations.businessDetails
  const pmT = wizardTranslations.promoterDetails
  const pobT = wizardTranslations.placeOfBusiness
  const bankT = wizardTranslations.bankDetails
  const asT = wizardTranslations.authorisedSignatory
  const gsT = wizardTranslations.goodsAndServices

  const checklistItems = buildDocumentChecklist(wizardData)
  const validIds = new Set(checklistItems.map((i) => i.id))
  const checkedCount = (documentChecklist?.checkedDocumentIds || []).filter((id) =>
    validIds.has(id),
  ).length

  const designatedSignatory = (promoters || []).find((p) => p.isAuthorisedSignatory)
  const showGoods =
    goodsAndServices.supplyType === 'goods' || goodsAndServices.supplyType === 'both'
  const showServices =
    goodsAndServices.supplyType === 'services' || goodsAndServices.supplyType === 'both'

  const filteredGoods = (goodsAndServices.goodsItems || []).filter((i) =>
    i.description?.trim(),
  )
  const filteredServices = (goodsAndServices.servicesItems || []).filter((i) =>
    i.description?.trim(),
  )

  return (
    <div className="wizard-form review-summary-view">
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

      <aside className="notice-banner" aria-labelledby="review-privacy-heading">
        <div className="notice-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M12 10.75v5.5M12 7.75h.01"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="notice-content">
          <h2 id="review-privacy-heading" className="notice-heading">
            {t.privacyBannerTitle}
          </h2>
          <p className="notice-text">{t.privacyBannerBody}</p>
        </div>
      </aside>

      <div className="review-top-actions no-print">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => window.print()}
        >
          {t.printButton}
        </button>
        <a
          href="https://www.gst.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          {t.officialPortalButton}
          {opensNewTab && <span className="sr-only"> ({opensNewTab})</span>}
        </a>
      </div>

      {/* 1. Business details */}
      <section className="card summary-section-card" aria-labelledby="sum-bd-heading">
        <div className="summary-section-header">
          <h2 id="sum-bd-heading" className="form-section-title">
            {t.sections.business}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.business}`}
            onClick={() => onEditStep(0)}
          >
            {t.editButton}
          </button>
        </div>
        <dl className="snapshot-list">
          <div className="snapshot-row">
            <dt>{t.labels.legalName}</dt>
            <dd>{businessDetails.legalName || t.notProvided}</dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.maskedPan}</dt>
            <dd className="mono-text">
              {maskPan(businessDetails.pan) || t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.tradeName}</dt>
            <dd>{businessDetails.tradeName || t.notProvided}</dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.constitution}</dt>
            <dd>
              {businessDetails.constitution
                ? bdT.fields.constitution.options[businessDetails.constitution]
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.stateDistrict}</dt>
            <dd>
              {businessDetails.state
                ? `${businessDetails.district}, ${businessDetails.state}`
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.commencementDate}</dt>
            <dd>{businessDetails.commencementDate || t.notProvided}</dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.reason}</dt>
            <dd>
              {businessDetails.reason
                ? bdT.fields.reason.options[businessDetails.reason]
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.contact}</dt>
            <dd>
              {businessDetails.email
                ? `${businessDetails.email} • ${businessDetails.mobile}`
                : t.notProvided}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Promoters / Partners */}
      <section className="card summary-section-card" aria-labelledby="sum-pm-heading">
        <div className="summary-section-header">
          <h2 id="sum-pm-heading" className="form-section-title">
            {t.sections.promoters}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.promoters}`}
            onClick={() => onEditStep(1)}
          >
            {t.editButton}
          </button>
        </div>

        <div className="summary-person-stack">
          {(promoters || []).map((person, index) => (
            <div key={person.id} className="summary-person-item">
              <div className="promoter-card-title-group">
                <h3 className="summary-person-title">
                  {t.labels.personTitle.replace('{index}', String(index + 1))}:{' '}
                  {person.fullName || t.notProvided}
                </h3>
                {person.isAuthorisedSignatory && (
                  <span className="signatory-badge">{pmT.signatorySelectedBadge}</span>
                )}
              </div>
              <dl className="snapshot-list">
                <div className="snapshot-row">
                  <dt>{t.labels.designation}</dt>
                  <dd>
                    {person.designation
                      ? pmT.fields.designation.options[person.designation]
                      : t.notProvided}
                  </dd>
                </div>
                <div className="snapshot-row">
                  <dt>{t.labels.maskedPan}</dt>
                  <dd className="mono-text">{maskPan(person.pan) || t.notProvided}</dd>
                </div>
                <div className="snapshot-row">
                  <dt>{t.labels.maskedAadhaar}</dt>
                  <dd className="mono-text">
                    {maskAadhaar(person.aadhaar) || t.notProvided}
                  </dd>
                </div>
                <div className="snapshot-row">
                  <dt>{t.labels.contact}</dt>
                  <dd>
                    {person.email ? `${person.email} • ${person.mobile}` : t.notProvided}
                  </dd>
                </div>
                <div className="snapshot-row">
                  <dt>{t.labels.address}</dt>
                  <dd>
                    {person.addressLine
                      ? `${person.addressLine}, ${person.city}, ${person.district}, ${person.state} - ${person.pinCode}`
                      : t.notProvided}
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Principal Place of Business */}
      <section className="card summary-section-card" aria-labelledby="sum-pob-heading">
        <div className="summary-section-header">
          <h2 id="sum-pob-heading" className="form-section-title">
            {t.sections.premises}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.premises}`}
            onClick={() => onEditStep(2)}
          >
            {t.editButton}
          </button>
        </div>
        <dl className="snapshot-list">
          <div className="snapshot-row">
            <dt>{t.labels.address}</dt>
            <dd>
              {placeOfBusiness.buildingNo
                ? `${placeOfBusiness.buildingNo}, ${placeOfBusiness.street}, ${placeOfBusiness.locality}, ${placeOfBusiness.city}, ${placeOfBusiness.district}, ${placeOfBusiness.state} - ${placeOfBusiness.pinCode}`
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.possessionType}</dt>
            <dd>
              {placeOfBusiness.possessionType
                ? pobT.fields.possessionType.options[placeOfBusiness.possessionType]
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.activities}</dt>
            <dd>
              {placeOfBusiness.businessActivities?.length > 0
                ? placeOfBusiness.businessActivities
                    .map((k) => pobT.fields.businessActivities.options[k])
                    .join(', ')
                : t.notProvided}
            </dd>
          </div>
        </dl>
      </section>

      {/* 4. Bank details */}
      <section className="card summary-section-card" aria-labelledby="sum-bank-heading">
        <div className="summary-section-header">
          <h2 id="sum-bank-heading" className="form-section-title">
            {t.sections.bank}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.bank}`}
            onClick={() => onEditStep(3)}
          >
            {t.editButton}
          </button>
        </div>
        {bankDetails.includeBankDetails !== 'add' ? (
          <p className="card-body">{t.skippedBank}</p>
        ) : (
          <dl className="snapshot-list">
            <div className="snapshot-row">
              <dt>{t.labels.accountHolder}</dt>
              <dd>{bankDetails.accountHolderName || t.notProvided}</dd>
            </div>
            <div className="snapshot-row">
              <dt>{t.labels.bankName}</dt>
              <dd>
                {bankDetails.bankName
                  ? `${bankDetails.bankName} (${
                      bankT.fields.accountType.options[bankDetails.accountType] || ''
                    })`
                  : t.notProvided}
              </dd>
            </div>
            <div className="snapshot-row">
              <dt>{t.labels.maskedAccount}</dt>
              <dd className="mono-text">
                {maskBankAccount(bankDetails.accountNumber) || t.notProvided}
              </dd>
            </div>
            <div className="snapshot-row">
              <dt>{t.labels.ifsc}</dt>
              <dd className="mono-text">{bankDetails.ifscCode || t.notProvided}</dd>
            </div>
          </dl>
        )}
      </section>

      {/* 5. Authorised Signatory */}
      <section className="card summary-section-card" aria-labelledby="sum-as-heading">
        <div className="summary-section-header">
          <h2 id="sum-as-heading" className="form-section-title">
            {t.sections.signatory}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.signatory}`}
            onClick={() => onEditStep(4)}
          >
            {t.editButton}
          </button>
        </div>
        <dl className="snapshot-list">
          <div className="snapshot-row">
            <dt>{t.labels.primarySignatory}</dt>
            <dd>{designatedSignatory?.fullName || t.notProvided}</dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.verificationMethod}</dt>
            <dd>
              {authorisedSignatory.verificationMethod
                ? asT.fields.verificationMethod.options[
                    authorisedSignatory.verificationMethod
                  ]
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.indianResident}</dt>
            <dd>
              {authorisedSignatory.isIndianResident
                ? asT.fields.isIndianResident.options[
                    authorisedSignatory.isIndianResident
                  ]
                : t.notProvided}
            </dd>
          </div>
          <div className="snapshot-row">
            <dt>{t.labels.authorisationProof}</dt>
            <dd>
              {authorisedSignatory.authorisationProof
                ? asT.fields.authorisationProof.options[
                    authorisedSignatory.authorisationProof
                  ]
                : t.notProvided}
            </dd>
          </div>
        </dl>
      </section>

      {/* 6. Goods and Services */}
      <section className="card summary-section-card" aria-labelledby="sum-gs-heading">
        <div className="summary-section-header">
          <h2 id="sum-gs-heading" className="form-section-title">
            {t.sections.goodsServices}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.goodsServices}`}
            onClick={() => onEditStep(5)}
          >
            {t.editButton}
          </button>
        </div>
        <dl className="snapshot-list">
          <div className="snapshot-row">
            <dt>{t.labels.supplyType}</dt>
            <dd>
              {goodsAndServices.supplyType
                ? gsT.fields.supplyType.options[goodsAndServices.supplyType]
                : t.notProvided}
            </dd>
          </div>
          {showGoods && (
            <div className="snapshot-row">
              <dt>{t.labels.goodsList}</dt>
              <dd>
                {filteredGoods.length > 0
                  ? filteredGoods
                      .map(
                        (i) =>
                          `${i.description} (${i.code ? `${t.labels.codeLabel}: ${i.code}` : t.labels.noCode})`,
                      )
                      .join('; ')
                  : t.notProvided}
              </dd>
            </div>
          )}
          {showServices && (
            <div className="snapshot-row">
              <dt>{t.labels.servicesList}</dt>
              <dd>
                {filteredServices.length > 0
                  ? filteredServices
                      .map(
                        (i) =>
                          `${i.description} (${i.code ? `${t.labels.codeLabel}: ${i.code}` : t.labels.noCode})`,
                      )
                      .join('; ')
                  : t.notProvided}
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* 7. Document Checklist */}
      <section className="card summary-section-card" aria-labelledby="sum-chk-heading">
        <div className="summary-section-header">
          <h2 id="sum-chk-heading" className="form-section-title">
            {t.sections.checklist}
          </h2>
          <button
            type="button"
            className="summary-edit-btn no-print"
            aria-label={`${t.editButton}: ${t.sections.checklist}`}
            onClick={() => onEditStep(6)}
          >
            {t.editButton}
          </button>
        </div>
        <p className="card-body">
          {t.checklistSummary
            .replace('{checked}', String(checkedCount))
            .replace('{total}', String(checklistItems.length))}
        </p>
      </section>

      <div className="wizard-actions no-print">
        <button type="button" className="btn btn-secondary" onClick={onBack}>
          {buttons.back}
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => window.print()}
        >
          {t.printButton}
        </button>
      </div>
    </div>
  )
}

export default ReviewSummaryStep
