export const WIZARD_STEPS = [
  { id: 'businessDetails', optional: false, implemented: true },
  { id: 'promoterDetails', optional: false, implemented: true },
  { id: 'placeOfBusiness', optional: false, implemented: true },
  { id: 'bankDetails', optional: true, implemented: true },
  { id: 'authorisedSignatory', optional: false, implemented: true },
  { id: 'goodsAndServices', optional: false, implemented: true },
  { id: 'documentChecklist', optional: false, implemented: true },
  { id: 'reviewSummary', optional: false, implemented: true },
]

export const INITIAL_BUSINESS_DETAILS = {
  legalName: '',
  pan: '',
  tradeName: '',
  constitution: '',
  state: '',
  district: '',
  commencementDate: '',
  reason: '',
  email: '',
  mobile: '',
  casualTaxablePerson: 'no',
}

export function createEmptyPromoter(id, isAuthorisedSignatory = false) {
  return {
    id,
    fullName: '',
    fatherName: '',
    dateOfBirth: '',
    gender: '',
    designation: '',
    din: '',
    pan: '',
    aadhaar: '',
    mobile: '',
    email: '',
    addressLine: '',
    city: '',
    state: '',
    district: '',
    pinCode: '',
    isAuthorisedSignatory,
  }
}

export const INITIAL_PROMOTERS = [createEmptyPromoter('promoter-1', true)]

export const INITIAL_PLACE_OF_BUSINESS = {
  buildingNo: '',
  street: '',
  locality: '',
  city: '',
  state: '',
  district: '',
  pinCode: '',
  possessionType: '',
  businessActivities: [],
}

export const INITIAL_BANK_DETAILS = {
  includeBankDetails: 'skip',
  accountHolderName: '',
  bankName: '',
  accountType: '',
  accountNumber: '',
  ifscCode: '',
  branchAddress: '',
}

export const INITIAL_AUTHORISED_SIGNATORY = {
  verificationMethod: '',
  isIndianResident: 'yes',
  authorisationProof: '',
  confirmedAccuracy: false,
}

export function createEmptySupplyItem(id) {
  return { id, description: '', code: '' }
}

export const INITIAL_GOODS_AND_SERVICES = {
  supplyType: '',
  goodsItems: [createEmptySupplyItem('good-1')],
  servicesItems: [createEmptySupplyItem('service-1')],
}

export const INITIAL_DOCUMENT_CHECKLIST = {
  checkedDocumentIds: [],
}

export const CONSTITUTION_KEYS = [
  'proprietorship',
  'partnership',
  'llp',
  'privateLimited',
  'publicLimited',
  'opc',
  'huf',
  'societyTrust',
  'other',
]

export const REGISTRATION_REASON_KEYS = [
  'threshold',
  'interState',
  'ecommerce',
  'voluntary',
  'reverseCharge',
  'transferSuccession',
  'other',
]

export const GENDER_KEYS = ['female', 'male', 'other']

export const DESIGNATION_KEYS = [
  'proprietor',
  'partner',
  'managingPartner',
  'director',
  'managingDirector',
  'karta',
  'memberTrustee',
  'other',
]

export const POSSESSION_TYPE_KEYS = ['owned', 'rented', 'consent', 'shared']

export const BUSINESS_ACTIVITY_KEYS = [
  'retail',
  'wholesale',
  'manufacturing',
  'serviceProvision',
  'worksContract',
  'warehouse',
  'ecommerceSupply',
]

export const BANK_ACCOUNT_TYPE_KEYS = ['current', 'savings', 'cashCredit']

export const VERIFICATION_METHOD_KEYS = ['aadhaarOtpEvc', 'dsc']

export const AUTHORISATION_PROOF_KEYS = [
  'selfAuthorised',
  'letterOfAuthorisation',
  'boardResolution',
]

export const SUPPLY_TYPE_KEYS = ['goods', 'services', 'both']

export const INDIAN_STATES_UTS = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]
