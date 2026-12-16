export const translations = {
  en: {
    meta: {
      title: 'GST Ready — GST Registration Preparation Assistant',
      skipToContent: 'Skip to main content',
      opensNewTab: 'opens in a new tab',
    },
    nav: {
      brandName: 'GST Ready',
      brandHomeLabel: 'GST Ready, return to welcome screen',
      mainNavLabel: 'Main navigation',
      languageLabel: 'Select language',
      english: 'English',
      hindi: 'हिन्दी',
      help: 'Help',
    },
    welcome: {
      heroLabel: 'GST registration preparation assistant',
      heading: 'Get GST-ready, without the confusion.',
      description:
        'Prepare your business details, understand required documents and check your information before visiting the official GST portal.',
      startButton: 'Start preparation',
      howItWorksButton: 'How it works',
      featuresHeading: 'What you can prepare here',
      features: [
        {
          id: 'guided-preparation',
          title: 'Guided preparation',
          description:
            'Understand each registration field with simple explanations and examples.',
        },
        {
          id: 'document-checklist',
          title: 'Document checklist',
          description:
            'Know which documents to prepare based on your business details.',
        },
        {
          id: 'ready-summary',
          title: 'Ready-to-use summary',
          description:
            'Review and print your information before visiting the GST portal.',
        },
      ],
      howItWorks: {
        heading: 'How it works',
        intro:
          'GST Ready helps you organize everything in advance so filing on the official portal takes less guesswork.',
        steps: [
          {
            stepNumber: '1',
            title: 'Check what information you need',
            description:
              'Review the business, identity, address and bank details required for GST registration.',
          },
          {
            stepNumber: '2',
            title: 'Gather the matching documents',
            description:
              'Keep clear scans or copies ready based on whether your business is owned, rented or home-based.',
          },
          {
            stepNumber: '3',
            title: 'Apply on the official GST portal',
            description:
              'Use your prepared details to complete your application directly on gst.gov.in.',
          },
        ],
      },
      noticeHeading: 'Important notice',
      noticeText:
        'GST Ready is an independent preparation tool. It does not register your business, submit forms or provide tax advice.',
    },
    prepareIntro: {
      backButton: 'Back to welcome screen',
      eyebrow: 'Before you begin',
      heading: 'What information you will need',
      intro:
        'Before starting GST registration on the official portal, keep the following details handy. Having these ready prevents errors and saves time.',
      sections: [
        {
          id: 'identity',
          title: '1. Identity and PAN details',
          items: [
            'PAN card of the business or proprietor (required for verification)',
            'Aadhaar number of the proprietor, partner or authorised signatory',
            'Active mobile number and email address for OTP verification',
          ],
        },
        {
          id: 'business',
          title: '2. Business structure and trade details',
          items: [
            'Legal name of the business (as on PAN) and trade name, if different',
            'Constitution of business (Proprietorship, Partnership, LLP, Private Limited, etc.)',
            'Reason for obtaining registration and date of commencement of business',
            'Main goods (HSN codes) or services (SAC codes) you supply',
          ],
        },
        {
          id: 'address',
          title: '3. Principal place of business',
          items: [
            'Complete business address including PIN code and state',
            'Proof of ownership (electricity bill, municipal tax receipt or property deed) if owned',
            'Rent or lease agreement and No Objection Certificate (NOC) from the owner if rented or shared',
          ],
        },
        {
          id: 'bank',
          title: '4. Bank account details',
          items: [
            'Bank account number, IFSC code and branch address',
            'Cancelled cheque, first page of passbook or recent bank statement',
          ],
        },
      ],
      portalNoteTitle: 'Official filing takes place on gst.gov.in',
      portalNoteBody:
        'GST Ready helps you understand and organize these details beforehand. When you are ready to submit your application, visit the official Goods and Services Tax portal.',
      portalLinkLabel: 'Visit official GST portal (gst.gov.in)',
      helpLinkLabel: 'Read common questions in Help',
      startWizardButton: 'Start guided preparation',
    },
    help: {
      backButton: 'Back',
      heading: 'Help and overview',
      intro:
        'Answers to common questions about how GST Ready works and what it is designed to do.',
      faqs: [
        {
          question: 'Does GST Ready submit my GST registration for me?',
          answer:
            'No. GST Ready is an independent preparation tool. It helps you understand required fields and documents before you fill out the form yourself on the official GST portal (gst.gov.in).',
        },
        {
          question: 'Is GST Ready affiliated with the Indian government?',
          answer:
            'No. GST Ready is an independent assistant built for small business owners and is not affiliated with, endorsed by or operated by the Government of India or GSTN.',
        },
        {
          question: 'Does this tool give tax or legal advice?',
          answer:
            'No. Explanations provided here are for preparation and general understanding only. Consult a qualified Chartered Accountant or tax practitioner for advice specific to your business.',
        },
        {
          question: 'Who should use GST Ready?',
          answer:
            'Small business owners, sole proprietors, shopkeepers and service providers in India who want to check required details and documents before starting GST registration.',
        },
      ],
      startPreparationButton: 'View preparation checklist',
    },
    wizard: {
      topNote:
        'Independent preparation tool: GST Ready does not submit applications to the GST portal or provide tax advice.',
      privacyNote:
        'Privacy note: PAN, Aadhaar, and bank account numbers stay in memory for this view only and are never saved to browser storage or sent to external services.',
      overviewLink: 'View required documents overview',
      progressLabel: 'Preparation wizard steps',
      stepCounter: 'Step {current} of {total}',
      optionalBadge: 'Optional',
      requiredTag: 'Required',
      optionalTag: 'Optional',
      completedLabel: 'Completed',
      currentLabel: 'Current step',
      stepCompletedSuccess: 'Completed: {step} is saved in your current session.',
      completedStepsBadge: '{count} of {total} steps completed',
      buttons: {
        back: 'Back',
        backToWelcome: 'Back to welcome screen',
        continue: 'Continue',
        returnToBusinessDetails: 'Edit Business details',
      },
      steps: {
        businessDetails: {
          shortTitle: 'Business details',
          title: 'Business details',
          description:
            'Enter the core legal and contact details for your business, matching your PAN record and the official GST Normal Taxpayer registration manual.',
          plannedSummary: '',
        },
        promoterDetails: {
          shortTitle: 'Promoter / partner',
          title: 'Promoter / partner information',
          description:
            'Enter the personal, identity, contact, and residential details of the proprietor, partners, or directors, and choose who will act as the Primary Authorised Signatory.',
          plannedSummary: '',
        },
        placeOfBusiness: {
          shortTitle: 'Place of business',
          title: 'Principal place of business',
          description:
            'Address and possession type (owned, rented, or consent-based) for your main business location.',
          plannedSummary:
            'In the official GST application, this section captures your primary business address, jurisdiction details, and whether the premises are owned, rented, or used with owner consent. This step is scheduled for an upcoming build.',
        },
        bankDetails: {
          shortTitle: 'Bank details (Optional)',
          title: 'Bank account information',
          description:
            'Optional during initial GST registration preparation. Can be added later on the GST portal after registration.',
          plannedSummary:
            'Per the official GST portal Bank Accounts FAQ, furnishing bank account details is optional and non-mandatory at initial registration. When implemented, this step will let you optionally prepare your account number, IFSC, and bank name.',
        },
        authorisedSignatory: {
          shortTitle: 'Authorised signatory',
          title: 'Authorised signatory',
          description:
            'The person authorised to sign and verify the GST registration application using OTP or DSC.',
          plannedSummary:
            'In the official GST application, at least one primary authorised signatory is designated to verify and submit filings. This step is scheduled for an upcoming build.',
        },
        goodsAndServices: {
          shortTitle: 'Goods & services',
          title: 'Goods and services (HSN/SAC)',
          description:
            'Main products or services your business supplies, using HSN codes for goods and SAC codes for services.',
          plannedSummary:
            'Under GST, HSN codes apply to goods and SAC codes apply to services. When implemented, this step will help you identify and list your main goods and/or services before filing.',
        },
        documentChecklist: {
          shortTitle: 'Document checklist',
          title: 'Document checklist',
          description:
            'Tailored list of supporting documents to keep ready based on your business constitution and premises type.',
          plannedSummary:
            'This step will compile the supporting documents relevant to your prepared answers so you can check each document before opening gst.gov.in.',
        },
        reviewSummary: {
          shortTitle: 'Review & summary',
          title: 'Review and printable summary',
          description:
            'Review all prepared details in one place before visiting the official GST portal.',
          plannedSummary:
            'Once all preparation steps are built, this final step will display your complete review sheet for printing or reference alongside the official portal.',
        },
      },
      businessDetails: {
        errorPrefix: 'Error:',
        errorSummaryTitle: 'Please check the following fields before continuing:',
        sections: {
          identity: {
            title: 'Business identity',
            subtitle: 'Details should match your Permanent Account Number (PAN) record.',
          },
          location: {
            title: 'State, district and commencement',
            subtitle: 'Used to identify the primary location and registration basis.',
          },
          contact: {
            title: 'Registration contact details',
            subtitle:
              'Used on the official GST portal (Part A) to receive one-time passwords (OTPs).',
          },
        },
        fields: {
          legalName: {
            label: 'Legal name of the business',
            hint: 'Enter the full legal name exactly as printed on your PAN card (for sole proprietors, this is your personal legal name on PAN).',
            example: 'Sample: Aarav Traders',
            placeholder: 'e.g. Aarav Traders',
          },
          pan: {
            label: 'Permanent Account Number (PAN)',
            hint: '10-character alphanumeric PAN of the business or proprietor (5 letters, 4 digits, 1 letter). Lowercase letters are converted to uppercase automatically.',
            example: 'Sample format: ABCDE1234F',
            placeholder: 'ABCDE1234F',
          },
          tradeName: {
            label: 'Trade name',
            hint: 'The brand or shop name customers know you by, if different from your legal PAN name.',
            example: 'Sample: Aarav Hardware Store',
            placeholder: 'e.g. Aarav Hardware Store',
          },
          constitution: {
            label: 'Constitution of business',
            hint: 'Select the legal structure under which your business operates. Do not assume proprietorship unless your business is owned by one individual without a company or partnership registration.',
            placeholder: 'Select business structure',
            guideSummary: 'Compare business structures',
            options: {
              proprietorship: 'Proprietorship',
              partnership: 'Partnership',
              llp: 'Limited Liability Partnership (LLP)',
              privateLimited: 'Private Limited Company',
              publicLimited: 'Public Limited Company',
              opc: 'One Person Company (OPC)',
              huf: 'Hindu Undivided Family (HUF)',
              societyTrust: 'Society / Club / Trust / AOP / BOI',
              other: 'Other (Government / Local Authority / Statutory Body)',
            },
            optionDescriptions: {
              proprietorship:
                'A business owned and run by a single individual using their personal PAN, without forming a separate company or partnership.',
              partnership:
                'A business owned jointly by two or more partners under a partnership deed, registered with its own partnership PAN.',
              llp:
                'A Limited Liability Partnership registered with the Ministry of Corporate Affairs (MCA), with its own PAN and limited partner liability.',
              privateLimited:
                'A privately held company incorporated under the Companies Act with its own corporate PAN and shareholders.',
              publicLimited:
                'A public company incorporated under the Companies Act whose shares can be offered to the public, holding its own corporate PAN.',
              opc:
                'A One Person Company incorporated under the Companies Act with a single shareholder and separate corporate PAN.',
              huf:
                'A Hindu Undivided Family operating as a recognised family entity with an HUF PAN.',
              societyTrust:
                'A non-profit society, club, charitable trust, Association of Persons (AOP), or Body of Individuals (BOI).',
              other:
                'Any other official GST category such as Government Department, Local Authority, Statutory Body, or Foreign Company.',
            },
          },
          state: {
            label: 'State / Union Territory',
            hint: 'Select the state or UT where your principal place of business is located.',
            placeholder: 'Select State / UT',
          },
          district: {
            label: 'District',
            hint: 'Enter the district of your principal place of business.',
            example: 'Sample: Jaipur',
            placeholder: 'e.g. Jaipur',
          },
          commencementDate: {
            label: 'Date of commencement of business',
            hint: 'The date your business actually started operating. This is different from your GST registration application date (today or the day you submit on the portal), which may be later.',
            example: 'Format: YYYY-MM-DD (cannot be a future date or before 1900)',
          },
          reason: {
            label: 'Reason to obtain registration',
            hint: 'Choose the reason shown on the official GST portal that matches your situation. If unsure, check official GST guidance before applying.',
            placeholder: 'Select reason',
            guideSummary: 'View descriptions of registration reasons',
            options: {
              threshold: 'Crossing the turnover threshold',
              interState: 'Inter-State supply',
              ecommerce: 'Selling through an e-commerce operator',
              voluntary: 'Voluntary basis',
              reverseCharge: 'Liability to pay as recipient (Reverse Charge)',
              transferSuccession: 'Transfer / Succession of business',
              other: 'Other (as listed on the GST portal)',
            },
            optionDescriptions: {
              threshold:
                'Your business turnover has crossed the applicable GST registration limit prescribed under GST rules.',
              interState:
                'You make taxable supplies across state or Union Territory borders where registration applies.',
              ecommerce:
                'You supply goods or services through an online marketplace or e-commerce operator.',
              voluntary:
                'You choose to apply for GST registration voluntarily even when mandatory criteria do not require it.',
              reverseCharge:
                'You are required to pay GST directly as the recipient of specific goods or services under reverse charge.',
              transferSuccession:
                'You took over, inherited, merged, or acquired an existing GST-registered business.',
              other:
                'Another specific reason listed on the official GST portal (such as SEZ unit/developer or Input Service Distributor).',
            },
          },
          email: {
            label: 'Email address',
            hint: 'Enter an active business email address you can access during portal verification.',
            example: 'Sample: contact@aaravtraders.example',
            placeholder: 'name@business.example',
          },
          mobile: {
            label: 'Mobile number',
            hint: 'Enter exactly 10 digits for your Indian mobile number (without +91, spaces, or leading 0).',
            example: 'Sample: 9876543210',
            placeholder: '10-digit mobile number',
          },
          casualTaxablePerson: {
            label: 'Are you applying as a Casual Taxable Person?',
            hint: 'Choose "Yes" only if you occasionally supply goods or services in a state/UT where you have no fixed place of business. Most regular businesses choose "No".',
            options: {
              no: 'No (regular applicant)',
              yes: 'Yes',
            },
          },
        },
        errors: {
          legalNameRequired: 'Enter the legal name of the business as mentioned on PAN.',
          legalNameTooShort: 'Legal name must be at least 2 characters.',
          panRequired: 'Enter the 10-character PAN.',
          panInvalid: 'Enter a valid 10-character PAN, e.g. ABCDE1234F.',
          constitutionRequired: 'Select the constitution of business.',
          stateRequired: 'Select the State or Union Territory.',
          districtRequired: 'Enter the district name.',
          districtTooShort: 'District name must be at least 2 characters.',
          commencementDateRequired: 'Select or enter the date of commencement of business.',
          commencementDateInvalid: 'Enter a valid date in YYYY-MM-DD format.',
          commencementDateImpossible:
            'Enter a real calendar date from 1900 onwards (for example, check day and month).',
          commencementDateFuture:
            'Business commencement date cannot be in the future. Enter the date your business started operating.',
          reasonRequired: 'Select the reason for obtaining GST registration.',
          emailRequired: 'Enter an email address.',
          emailInvalid: 'Enter a valid email address, e.g. name@business.example.',
          mobileRequired: 'Enter a 10-digit Indian mobile number.',
          mobileInvalid:
            'Enter an exact 10-digit Indian mobile number starting with 6, 7, 8, or 9 (without +91 or spaces).',
        },
      },
      promoterDetails: {
        errorPrefix: 'Error:',
        errorSummaryTitle: 'Please check the following details before continuing:',
        constitutionGuidance: {
          single:
            'You selected a single-owner business structure. Usually one proprietor or sole shareholder is added here, though you may add another record if needed.',
          multi:
            'Add each promoter, partner, or director involved in the business, and designate one person as the primary authorised signatory.',
        },
        personCardTitle: 'Promoter / Partner {index}',
        addButton: '+ Add another promoter / partner',
        removeButton: 'Remove',
        removeAriaLabel: 'Remove promoter or partner {index}',
        signatoryCardLabel: 'Authorised signatory designation',
        signatoryRadioLabel: 'Designate as Primary Authorised Signatory',
        signatoryHint:
          'One person must be designated to sign and verify GST registration forms and OTPs on the portal.',
        signatorySelectedBadge: 'Primary Authorised Signatory',
        sections: {
          identity: 'Personal identity',
          taxAndRole: 'Designation, PAN and Aadhaar',
          contact: 'Contact details',
          address: 'Residential address',
        },
        fields: {
          fullName: {
            label: 'Full name',
            hint: 'Enter the full legal name of this person exactly as shown on their PAN card and Aadhaar.',
            example: 'Sample: Meera Verma',
            placeholder: 'e.g. Meera Verma',
          },
          fatherName: {
            label: "Father's / Spouse's name",
            hint: 'Enter the father or spouse name as recorded on the PAN / official ID.',
            example: 'Sample: Rajesh Verma',
            placeholder: 'e.g. Rajesh Verma',
          },
          dateOfBirth: {
            label: 'Date of birth',
            hint: 'Enter the date of birth as printed on the PAN card / Aadhaar.',
            example: 'Format: YYYY-MM-DD',
          },
          gender: {
            label: 'Gender',
            hint: 'Select the gender as recorded on official identification.',
            placeholder: 'Select gender',
            options: {
              female: 'Female',
              male: 'Male',
              other: 'Other / Transgender',
            },
          },
          designation: {
            label: 'Designation / Status',
            hint: 'Select this person’s role in the business (such as Proprietor, Partner, or Director).',
            placeholder: 'Select designation',
            options: {
              proprietor: 'Proprietor',
              partner: 'Partner',
              managingPartner: 'Managing Partner',
              director: 'Director',
              managingDirector: 'Managing Director',
              karta: 'Karta',
              memberTrustee: 'Member / Trustee',
              other: 'Other',
            },
          },
          din: {
            label: 'Director Identification Number (DIN)',
            hint: 'Only needed if this person is a Director of a company or Designated Partner of an LLP. Leave blank otherwise.',
            example: 'Sample 8-digit DIN: 12345678',
            placeholder: '8-digit DIN (if applicable)',
          },
          pan: {
            label: 'Personal PAN',
            hint: '10-character PAN of this promoter/partner (5 letters, 4 digits, 1 letter). Lowercase letters convert to uppercase automatically.',
            example: 'Sample format: FGHIJ5678K',
            placeholder: 'FGHIJ5678K',
          },
          aadhaar: {
            label: 'Aadhaar number',
            hint: '12-digit Aadhaar number used for e-KYC / OTP verification on the official GST portal.',
            example: 'Sample 12-digit format: 234567890123',
            placeholder: '12-digit Aadhaar number',
          },
          mobile: {
            label: 'Mobile number',
            hint: 'Enter exactly 10 digits for this person’s Indian mobile number (without +91, spaces, or leading 0).',
            example: 'Sample: 9876501234',
            placeholder: '10-digit mobile number',
          },
          email: {
            label: 'Email address',
            hint: 'Enter an active email address for this promoter or partner.',
            example: 'Sample: meera@aaravtraders.example',
            placeholder: 'person@business.example',
          },
          addressLine: {
            label: 'House / Flat / Building and Street',
            hint: 'Enter the residential address line where this person lives.',
            example: 'Sample: 42 Shastri Nagar, Near Bus Stand',
            placeholder: 'House/flat no., building, street',
          },
          city: {
            label: 'City / Town / Village',
            hint: 'Enter the residential city, town, or village.',
            example: 'Sample: Jaipur',
            placeholder: 'e.g. Jaipur',
          },
          state: {
            label: 'State / Union Territory',
            hint: 'Select the residential state or UT.',
            placeholder: 'Select State / UT',
          },
          district: {
            label: 'District',
            hint: 'Enter the residential district.',
            example: 'Sample: Jaipur',
            placeholder: 'e.g. Jaipur',
          },
          pinCode: {
            label: 'PIN code',
            hint: 'Enter the 6-digit Indian postal PIN code for this residential address.',
            example: 'Sample: 302016',
            placeholder: '6-digit PIN code',
          },
        },
        errors: {
          signatoryRequired:
            'Designate one promoter or partner as the Primary Authorised Signatory.',
          fullNameRequired: 'Enter the full name of this promoter or partner.',
          fullNameTooShort: 'Full name must be at least 2 characters.',
          fatherNameRequired: "Enter the father's or spouse's name.",
          fatherNameTooShort: "Father's or spouse's name must be at least 2 characters.",
          dateOfBirthRequired: 'Select or enter the date of birth.',
          dateOfBirthInvalid: 'Enter a valid date of birth in YYYY-MM-DD format.',
          dateOfBirthImpossible: 'Enter a real calendar date of birth from 1900 onwards.',
          dateOfBirthFuture: 'Date of birth cannot be in the future.',
          genderRequired: 'Select a gender.',
          designationRequired: 'Select the designation or role in the business.',
          dinInvalid: 'Enter a valid 8-digit numeric DIN (or leave blank if not applicable).',
          dinRequired: 'Enter the 8-digit DIN for a Director or Managing Director.',
          panRequired: 'Enter the 10-character PAN.',
          panInvalid: 'Enter a valid 10-character PAN, e.g. FGHIJ5678K.',
          aadhaarRequired: 'Enter the 12-digit Aadhaar number.',
          aadhaarInvalid: 'Enter an exact 12-digit numeric Aadhaar number without spaces.',
          mobileRequired: 'Enter a 10-digit Indian mobile number.',
          mobileInvalid:
            'Enter an exact 10-digit Indian mobile number starting with 6, 7, 8, or 9.',
          emailRequired: 'Enter an email address.',
          emailInvalid: 'Enter a valid email address, e.g. person@business.example.',
          addressLineRequired: 'Enter the residential street / building address.',
          addressLineTooShort: 'Residential address must be at least 5 characters.',
          cityRequired: 'Enter the city, town, or village.',
          cityTooShort: 'City, town, or village must be at least 2 characters.',
          stateRequired: 'Select the residential State or Union Territory.',
          districtRequired: 'Enter the residential district.',
          districtTooShort: 'District name must be at least 2 characters.',
          pinCodeRequired: 'Enter the 6-digit residential PIN code.',
          pinCodeInvalid: 'Enter a valid 6-digit Indian PIN code (cannot start with 0).',
        },
      },
      placeOfBusiness: {
        errorPrefix: 'Error:',
        errorSummaryTitle: 'Please check the following fields before continuing:',
        sections: {
          address: {
            title: 'Principal place of business address',
            subtitle:
              'Enter the main location in India from where your business operates.',
          },
          possession: {
            title: 'Possession type and business activities',
            subtitle:
              'This helps tailor the required premises documents in your checklist.',
          },
        },
        fields: {
          buildingNo: {
            label: 'Building / Flat / Shop No. and Name',
            hint: 'Enter the shop, flat, or building number and building name if applicable.',
            example: 'Sample: Shop 14, Arihant Complex',
            placeholder: 'e.g. Shop 14, Arihant Complex',
          },
          street: {
            label: 'Floor / Road / Street',
            hint: 'Enter the floor number, road, or street name.',
            example: 'Sample: Ground Floor, MI Road',
            placeholder: 'e.g. Ground Floor, MI Road',
          },
          locality: {
            label: 'Locality / Area / Landmark',
            hint: 'Enter the neighbourhood, market area, or nearby landmark.',
            example: 'Sample: Panch Batti',
            placeholder: 'e.g. Panch Batti',
          },
          city: {
            label: 'City / Town / Village',
            hint: 'Enter the city, town, or village.',
            example: 'Sample: Jaipur',
            placeholder: 'e.g. Jaipur',
          },
          state: {
            label: 'State / Union Territory',
            hint: 'Select the state or UT of your principal place of business.',
            placeholder: 'Select State / UT',
          },
          district: {
            label: 'District',
            hint: 'Enter the district of your principal place of business.',
            example: 'Sample: Jaipur',
            placeholder: 'e.g. Jaipur',
          },
          pinCode: {
            label: 'PIN code',
            hint: 'Enter the exact 6-digit Indian postal PIN code.',
            example: 'Sample: 302001',
            placeholder: '6-digit PIN code',
          },
          possessionType: {
            label: 'Nature of possession of premises',
            hint: 'Choose how your business holds or uses this property.',
            placeholder: 'Select possession type',
            options: {
              owned: 'Owned (Self-owned property)',
              rented: 'Rented / Leased',
              consent: 'Consent (Family-owned or owner-permitted without rent)',
              shared: 'Shared / Co-working space',
            },
            optionDescriptions: {
              owned:
                'The property is legally owned by the proprietor, firm, or company.',
              rented:
                'You occupy the premises under a rent or lease agreement with a landlord.',
              consent:
                'The premises belong to a family member or another owner who has given written consent (NOC).',
              shared:
                'You operate from a shared office or co-working desk under a space-use agreement.',
            },
          },
          businessActivities: {
            label: 'Nature of business activities at this location',
            hint: 'Select all activities that apply to your main business place.',
            options: {
              retail: 'Retail business',
              wholesale: 'Wholesale business',
              manufacturing: 'Manufacturing / Factory',
              serviceProvision: 'Supplier of services',
              worksContract: 'Works contract',
              warehouse: 'Warehouse / Depot / Storage',
              ecommerceSupply: 'Supply through e-commerce',
            },
          },
        },
        errors: {
          buildingNoRequired: 'Enter the building, flat, or shop number.',
          streetRequired: 'Enter the floor, road, or street name.',
          streetTooShort: 'Road or street name must be at least 2 characters.',
          localityRequired: 'Enter the locality, area, or landmark.',
          localityTooShort: 'Locality must be at least 2 characters.',
          cityRequired: 'Enter the city, town, or village.',
          cityTooShort: 'City name must be at least 2 characters.',
          stateRequired: 'Select the State or Union Territory.',
          districtRequired: 'Enter the district name.',
          districtTooShort: 'District name must be at least 2 characters.',
          pinCodeRequired: 'Enter the 6-digit Indian PIN code.',
          pinCodeInvalid: 'Enter a valid 6-digit Indian PIN code (cannot start with 0).',
          possessionTypeRequired: 'Select the nature of possession of the premises.',
          businessActivitiesRequired: 'Select at least one nature of business activity.',
        },
      },
      bankDetails: {
        errorPrefix: 'Error:',
        errorSummaryTitle: 'Please check the following bank details before continuing:',
        optionalBanner:
          'Optional step: According to the official GST portal Bank Accounts FAQ, bank account details are non-mandatory during initial GST registration. You can skip this step now and add bank details later on the portal.',
        choiceLabel: 'Would you like to prepare bank account details now?',
        choiceOptions: {
          skip: 'Skip for now (Recommended if bank account is not ready yet)',
          add: 'Yes, prepare bank account details now',
        },
        skippedSummary:
          'You chose to skip bank account preparation for initial registration. Click Continue to move to Authorised Signatory.',
        privacyHint:
          'For your privacy, your bank account number is kept in memory only for this view, never stored in browser storage, and masked on the review screen.',
        sections: {
          account: 'Bank account information',
        },
        fields: {
          accountHolderName: {
            label: 'Account holder name',
            hint: 'Enter the name printed on the business or proprietor bank account.',
            example: 'Sample: Aarav Traders',
            placeholder: 'e.g. Aarav Traders',
          },
          bankName: {
            label: 'Bank name',
            hint: 'Enter the full name of the bank.',
            example: 'Sample: State Bank of India',
            placeholder: 'e.g. State Bank of India',
          },
          accountType: {
            label: 'Account type',
            hint: 'Select the type of bank account.',
            placeholder: 'Select account type',
            options: {
              current: 'Current Account',
              savings: 'Savings Account',
              cashCredit: 'Cash Credit / Overdraft',
            },
          },
          accountNumber: {
            label: 'Account number',
            hint: 'Enter 9 to 18 digits without spaces or hyphens. This will be masked on the summary screen.',
            example: 'Sample: 123456789012',
            placeholder: '9 to 18 digit account number',
          },
          ifscCode: {
            label: 'IFSC code',
            hint: '11-character bank branch IFSC code (4 letters, 0, then 6 letters/digits). Converts to uppercase automatically.',
            example: 'Sample format: SBIN0001234',
            placeholder: 'SBIN0001234',
          },
          branchAddress: {
            label: 'Branch name or address',
            hint: 'Optional branch city or address for your own reference.',
            example: 'Sample: MI Road Branch, Jaipur',
            placeholder: 'e.g. MI Road Branch, Jaipur',
          },
        },
        errors: {
          accountHolderNameRequired: 'Enter the account holder name.',
          accountHolderNameTooShort: 'Account holder name must be at least 2 characters.',
          bankNameRequired: 'Enter the bank name.',
          bankNameTooShort: 'Bank name must be at least 2 characters.',
          accountTypeRequired: 'Select the bank account type.',
          accountNumberRequired: 'Enter the bank account number.',
          accountNumberInvalid: 'Enter a valid numeric bank account number (9 to 18 digits).',
          ifscCodeRequired: 'Enter the 11-character IFSC code.',
          ifscCodeInvalid:
            'Enter a valid 11-character IFSC code (4 letters, 0, 6 alphanumeric characters, e.g. SBIN0001234).',
        },
      },
      authorisedSignatory: {
        errorPrefix: 'Error:',
        errorSummaryTitle: 'Please check the following details before continuing:',
        designatedCardTitle: 'Primary Authorised Signatory (from Step 2)',
        changeSignatoryLabel: 'Switch Primary Authorised Signatory',
        noSignatoryText: 'No signatory selected yet. Return to Step 2 to select one.',
        maskedPanLabel: 'Masked PAN:',
        contactLabel: 'Contact:',
        sections: {
          verification: 'Portal verification and authorisation readiness',
        },
        fields: {
          verificationMethod: {
            label: 'Expected verification method on the GST portal',
            hint: 'On gst.gov.in, Proprietorships and Partnerships typically verify with Aadhaar OTP / EVC, while Companies and LLPs generally verify using a Digital Signature Certificate (DSC).',
            placeholder: 'Select verification method',
            options: {
              aadhaarOtpEvc: 'Aadhaar OTP / Electronic Verification Code (EVC)',
              dsc: 'Digital Signature Certificate (DSC)',
            },
          },
          isIndianResident: {
            label: 'Is the Primary Authorised Signatory an Indian resident?',
            hint: 'On the official GST portal, the primary authorised signatory is ordinarily a resident in India.',
            options: {
              yes: 'Yes',
              no: 'No',
            },
          },
          authorisationProof: {
            label: 'Authorisation proof to keep ready',
            hint: 'Choose the authorisation document matching your business structure.',
            placeholder: 'Select authorisation proof',
            options: {
              selfAuthorised: 'Self-authorised (Sole Proprietor)',
              letterOfAuthorisation: 'Letter of Authorisation (signed by partners / promoters)',
              boardResolution: 'Board Resolution / Managing Committee Resolution',
            },
          },
          confirmedAccuracy: {
            label:
              'I understand GST Ready is a local preparation tool and does not submit my GST registration to the government portal.',
          },
        },
        errors: {
          signatoryPersonRequired: 'Select a Primary Authorised Signatory in Step 2.',
          verificationMethodRequired: 'Select the expected verification method.',
          isIndianResidentRequired: 'Select whether the signatory is an Indian resident.',
          authorisationProofRequired: 'Select the authorisation proof type.',
          confirmedAccuracyRequired:
            'Confirm that you understand GST Ready does not submit forms to the GST portal.',
        },
      },
      goodsAndServices: {
        errorPrefix: 'Error:',
        errorSummaryTitle: 'Please check the following goods or services details:',
        hsnSacBanner:
          'Reminder: HSN (Harmonized System of Nomenclature) codes apply to goods, and SAC (Services Accounting Code) codes apply to services.',
        sections: {
          supplyType: 'What does your business supply?',
          goods: 'Top goods supplied (up to 5)',
          services: 'Top services supplied (up to 5)',
        },
        fields: {
          supplyType: {
            label: 'Primary supply type',
            hint: 'Choose whether your business sells physical goods, provides services, or both.',
            options: {
              goods: 'Goods only (HSN codes apply)',
              services: 'Services only (SAC codes apply)',
              both: 'Both goods and services (HSN & SAC codes apply)',
            },
          },
          goodDescription: {
            label: 'Goods description #{index}',
            hint: 'Write the common name of the product you sell.',
            example: 'Sample: Cotton Garments or Hardware Tools',
            placeholder: 'e.g. Cotton Garments',
          },
          hsnCode: {
            label: 'HSN code',
            hint: '2 to 8 digit HSN code for goods (optional if you plan to look it up on the portal).',
            example: 'Sample: 6205',
            placeholder: 'e.g. 6205',
          },
          serviceDescription: {
            label: 'Service description #{index}',
            hint: 'Write the common name of the service you provide.',
            example: 'Sample: Tailoring Services or IT Consulting',
            placeholder: 'e.g. Tailoring Services',
          },
          sacCode: {
            label: 'SAC code',
            hint: '4 to 6 digit SAC code for services (optional if you plan to look it up on the portal).',
            example: 'Sample: 9988',
            placeholder: 'e.g. 9988',
          },
        },
        addGoodButton: '+ Add another good',
        addServiceButton: '+ Add another service',
        removeItemButton: 'Remove',
        removeGoodAriaLabel: 'Remove good #{index}',
        removeServiceAriaLabel: 'Remove service #{index}',
        errors: {
          supplyTypeRequired: 'Select whether your business supplies goods, services, or both.',
          atLeastOneGoodRequired: 'Enter at least one goods description.',
          atLeastOneServiceRequired: 'Enter at least one service description.',
          descriptionRequired: 'Enter a description matching this code.',
          descriptionTooShort: 'Description must be at least 2 characters.',
          hsnInvalid: 'Enter a valid numeric HSN code (2 to 8 digits) or leave blank.',
          sacInvalid: 'Enter a valid numeric SAC code (4 to 6 digits) or leave blank.',
        },
      },
      documentChecklist: {
        progressText: '{checked} of {total} documents marked ready',
        helperNote:
          'This checklist is tailored from your business structure, premises possession type, signatory choice, and bank preference. Tick off documents as you gather them before opening gst.gov.in.',
        requiredBadge: 'Required',
        optionalBadge: 'Optional',
        categories: {
          identity: 'Identity & PAN documents',
          business: 'Business constitution proof',
          premises: 'Principal place of business proof',
          signatory: 'Authorised signatory proof',
          bank: 'Bank account proof (Optional)',
        },
        items: {
          panCardTitle: 'Permanent Account Number (PAN) card',
          panCardDescProprietor:
            'Clear copy of the proprietor’s PAN card matching the legal name entered in Step 1.',
          panCardDescEntity:
            'Clear copy of the business entity’s PAN card (Partnership, LLP, Company, or Trust).',
          promoterIdentityTitle: 'Aadhaar & identity details of Promoter(s) / Partner(s) ({count})',
          promoterIdentityDesc:
            'Keep Aadhaar and PAN details handy for each listed promoter, partner, or director.',
          promoterPhotosTitle: 'Passport-size photograph(s) ({count})',
          promoterPhotosDesc:
            'Recent passport-size digital photograph (JPEG format) for each promoter/partner and the authorised signatory.',
          partnershipDeedTitle: 'Partnership Deed',
          partnershipDeedDesc:
            'Signed copy of the registered or notarised Partnership Deed.',
          llpProofTitle: 'LLP Certificate of Incorporation & LLP Agreement',
          llpProofDesc:
            'Certificate of Incorporation issued by MCA along with the LLP Agreement.',
          companyProofTitle: 'Certificate of Incorporation, MOA & AOA',
          companyProofDesc:
            'MCA Certificate of Incorporation and Memorandum / Articles of Association.',
          societyOtherProofTitle: 'Registration Certificate / Trust Deed / Constitution Document',
          societyOtherProofDesc:
            'Official registration certificate, bye-laws, or trust deed for your organisation.',
          ownedPremisesTitle: 'Ownership proof of business premises',
          ownedPremisesDesc:
            'Latest electricity bill, municipal khata copy, or property tax receipt in the owner/business name.',
          rentedPremisesTitle: 'Valid Rent or Lease Agreement',
          rentedPremisesDesc:
            'Signed rent or lease agreement showing the business address and landlord details.',
          consentPremisesTitle: 'Consent Letter / No Objection Certificate (NOC)',
          consentPremisesDesc:
            'Signed Consent Letter (NOC) from the property owner permitting business use.',
          ownerUtilityBillTitle: 'Owner’s electricity bill or property tax receipt',
          ownerUtilityBillDesc:
            'Recent utility bill (electricity/water) or municipal receipt in the landlord/owner’s name.',
          boardResolutionTitle: 'Board Resolution / Managing Committee Resolution',
          boardResolutionDesc:
            'Signed resolution appointing the Primary Authorised Signatory.',
          authLetterTitle: 'Letter of Authorisation',
          authLetterDesc:
            'Signed Letter of Authorisation designating the Primary Authorised Signatory.',
          bankProofPreparedTitle: 'Cancelled cheque or bank passbook front page',
          bankProofPreparedDesc:
            'First page of passbook, bank statement, or cancelled cheque showing account number, IFSC, and name.',
          bankProofOptionalTitle: 'Bank account proof (Optional — skipped for now)',
          bankProofOptionalDesc:
            'Not mandatory during initial GST registration. Keep a cancelled cheque or passbook ready when you choose to add bank details later on gst.gov.in.',
        },
      },
      reviewSummary: {
        privacyBannerTitle: 'Preparation summary — does not submit to GST portal',
        privacyBannerBody:
          'GST Ready is an independent local preparation tool. Sensitive identifiers (PAN, Aadhaar, and bank account numbers) are masked below for privacy and are not stored in browser storage or transmitted anywhere.',
        printButton: 'Print / Save summary as PDF',
        officialPortalButton: 'Open official GST portal (gst.gov.in)',
        editButton: 'Edit',
        notProvided: 'Not provided',
        skippedBank: 'Skipped (Optional for initial GST registration)',
        checklistSummary: '{checked} of {total} documents marked ready',
        sections: {
          business: '1. Business details',
          promoters: '2. Promoters / Partners',
          premises: '3. Principal place of business',
          bank: '4. Bank account information (Optional)',
          signatory: '5. Authorised signatory readiness',
          goodsServices: '6. Goods and services (HSN/SAC)',
          checklist: '7. Document checklist status',
        },
        labels: {
          legalName: 'Legal name',
          maskedPan: 'Masked PAN',
          tradeName: 'Trade name',
          constitution: 'Constitution',
          stateDistrict: 'State / District',
          commencementDate: 'Commencement date',
          reason: 'Registration reason',
          contact: 'Email / Mobile',
          personTitle: 'Person {index}',
          designation: 'Designation',
          maskedAadhaar: 'Masked Aadhaar',
          address: 'Address',
          possessionType: 'Possession type',
          activities: 'Business activities',
          accountHolder: 'Account holder',
          bankName: 'Bank & Type',
          maskedAccount: 'Masked account number',
          ifsc: 'IFSC code',
          primarySignatory: 'Primary Authorised Signatory',
          verificationMethod: 'Verification method',
          indianResident: 'Indian resident',
          authorisationProof: 'Authorisation proof',
          supplyType: 'Supply type',
          goodsList: 'Goods (HSN)',
          servicesList: 'Services (SAC)',
          codeLabel: 'Code',
          noCode: 'Code to check on portal',
        },
      },
      upcoming: {
        badge: 'Upcoming step',
        optionalNotice:
          'Optional step: Bank account details are not mandatory at the time of initial GST registration.',
        hsnsacNotice:
          'Classification rule: HSN codes apply to goods and SAC codes apply to services.',
        savedSnapshotTitle: 'Saved preparation details (preserved in this session)',
        noValue: 'Not provided',
        summaryLabels: {
          legalName: 'Legal name',
          pan: 'PAN',
          tradeName: 'Trade name',
          constitution: 'Constitution',
          location: 'State / District',
          commencementDate: 'Commencement date',
          reason: 'Registration reason',
          contact: 'Email / Mobile',
          promoters: 'Promoters / Partners',
          signatory: 'Primary Authorised Signatory',
        },
      },
    },
    footer: {
      notice:
        'GST Ready is an independent preparation tool. It does not register your business, submit forms or provide tax advice.',
      portalLink: 'Official GST Portal (gst.gov.in)',
    },
  },
  hi: {
    meta: {
      title: 'GST Ready — GST पंजीकरण तैयारी सहायक',
      skipToContent: 'मुख्य सामग्री पर जाएं',
      opensNewTab: 'नए टैब में खुलेगा',
    },
    nav: {
      brandName: 'GST Ready',
      brandHomeLabel: 'GST Ready, स्वागत स्क्रीन पर लौटें',
      mainNavLabel: 'मुख्य नेविगेशन',
      languageLabel: 'भाषा चुनें',
      english: 'English',
      hindi: 'हिन्दी',
      help: 'सहायता',
    },
    welcome: {
      heroLabel: 'GST पंजीकरण तैयारी सहायक',
      heading: 'GST पंजीकरण की तैयारी अब आसान।',
      description:
        'आधिकारिक GST पोर्टल पर जाने से पहले अपने व्यवसाय की जानकारी तैयार करें, ज़रूरी दस्तावेज़ समझें और अपना विवरण जांचें।',
      startButton: 'तैयारी शुरू करें',
      howItWorksButton: 'यह कैसे काम करता है',
      featuresHeading: 'आप यहाँ क्या तैयार कर सकते हैं',
      features: [
        {
          id: 'guided-preparation',
          title: 'चरण-दर-चरण मार्गदर्शन',
          description:
            'सरल व्याख्या और उदाहरणों के साथ पंजीकरण के हर फ़ील्ड को समझें।',
        },
        {
          id: 'document-checklist',
          title: 'दस्तावेज़ों की सूची',
          description:
            'अपने व्यवसाय के विवरण के आधार पर जानें कि कौन-से दस्तावेज़ तैयार रखने हैं।',
        },
        {
          id: 'ready-summary',
          title: 'उपयोग के लिए तैयार सारांश',
          description:
            'GST पोर्टल पर जाने से पहले अपनी जानकारी की समीक्षा करें और प्रिंट लें।',
        },
      ],
      howItWorks: {
        heading: 'यह कैसे काम करता है',
        intro:
          'GST Ready आपको पहले से सारी जानकारी व्यवस्थित करने में मदद करता है ताकि आधिकारिक पोर्टल पर फ़ॉर्म भरना आसान रहे।',
        steps: [
          {
            stepNumber: '1',
            title: 'जानें कौन-सी जानकारी चाहिए',
            description:
              'GST पंजीकरण के लिए आवश्यक व्यवसाय, पहचान, पते और बैंक विवरण की जांच करें।',
          },
          {
            stepNumber: '2',
            title: 'सही दस्तावेज़ इकट्ठा करें',
            description:
              'आपका व्यवसाय स्वयं के स्थान पर है या किराए पर, इसके अनुसार स्पष्ट स्कैन या प्रतियां तैयार रखें।',
          },
          {
            stepNumber: '3',
            title: 'आधिकारिक GST पोर्टल पर आवेदन करें',
            description:
              'अपनी तैयार जानकारी के साथ सीधे gst.gov.in पर आवेदन पूरा करें।',
          },
        ],
      },
      noticeHeading: 'महत्वपूर्ण सूचना',
      noticeText:
        'GST Ready एक स्वतंत्र तैयारी उपकरण है। यह आपके व्यवसाय का पंजीकरण नहीं करता, कोई फ़ॉर्म जमा नहीं करता और न ही कर सलाह देता है।',
    },
    prepareIntro: {
      backButton: 'स्वागत स्क्रीन पर वापस जाएं',
      eyebrow: 'शुरू करने से पहले',
      heading: 'आपको कौन-सी जानकारी की आवश्यकता होगी',
      intro:
        'आधिकारिक पोर्टल पर GST पंजीकरण शुरू करने से पहले नीचे दी गई जानकारी अपने पास रखें। इससे गलतियां कम होती हैं और समय बचता है।',
      sections: [
        {
          id: 'identity',
          title: '1. पहचान और PAN विवरण',
          items: [
            'व्यवसाय या प्रोप्राइटर का PAN कार्ड (सत्यापन के लिए आवश्यक)',
            'प्रोप्राइटर, पार्टनर या अधिकृत हस्ताक्षरकर्ता का आधार नंबर',
            'OTP सत्यापन के लिए सक्रिय मोबाइल नंबर और ईमेल पता',
          ],
        },
        {
          id: 'business',
          title: '2. व्यवसाय का प्रकार और व्यापार विवरण',
          items: [
            'व्यवसाय का कानूनी नाम (PAN के अनुसार) और ट्रेड नाम (यदि अलग हो)',
            'व्यवसाय की संरचना (प्रोप्राइटरशिप, पार्टनरशिप, LLP, प्राइवेट लिमिटेड आदि)',
            'पंजीकरण लेने का कारण और व्यवसाय शुरू होने की तिथि',
            'आपके द्वारा बेचे जाने वाले मुख्य सामान (HSN कोड) या सेवाएं (SAC कोड)',
          ],
        },
        {
          id: 'address',
          title: '3. व्यवसाय का मुख्य स्थान',
          items: [
            'पिन कोड और राज्य सहित व्यवसाय का पूरा पता',
            'स्वामित्व का प्रमाण (बिजली बिल, नगर निगम कर रसीद या प्रॉपर्टी के कागज़) यदि स्थान स्वयं का है',
            'किराया या लीज़ समझौता और मालिक से अनापत्ति प्रमाण पत्र (NOC) यदि स्थान किराए पर या साझा है',
          ],
        },
        {
          id: 'bank',
          title: '4. बैंक खाता विवरण',
          items: [
            'बैंक खाता संख्या, IFSC कोड और शाखा का पता',
            'कैंसल चेक, पासबुक का पहला पन्ना या हालिया बैंक स्टेटमेंट',
          ],
        },
      ],
      portalNoteTitle: 'आधिकारिक आवेदन gst.gov.in पर होता है',
      portalNoteBody:
        'GST Ready आपको पहले से इन विवरणों को समझने और व्यवस्थित करने में मदद करता है। जब आप आवेदन जमा करने के लिए तैयार हों, तो आधिकारिक वस्तु एवं सेवा कर पोर्टल पर जाएं।',
      portalLinkLabel: 'आधिकारिक GST पोर्टल पर जाएं (gst.gov.in)',
      helpLinkLabel: 'सहायता में सामान्य प्रश्न पढ़ें',
      startWizardButton: 'चरण-दर-चरण तैयारी शुरू करें',
    },
    help: {
      backButton: 'वापस जाएं',
      heading: 'सहायता और जानकारी',
      intro:
        'GST Ready कैसे काम करता है और यह किस उद्देश्य से बनाया गया है, इससे जुड़े सामान्य प्रश्नों के उत्तर।',
      faqs: [
        {
          question: 'क्या GST Ready मेरी ओर से GST पंजीकरण जमा करता है?',
          answer:
            'नहीं। GST Ready एक स्वतंत्र तैयारी उपकरण है। यह आधिकारिक GST पोर्टल (gst.gov.in) पर स्वयं फ़ॉर्म भरने से पहले आपको ज़रूरी फ़ील्ड और दस्तावेज़ समझने में मदद करता है।',
        },
        {
          question: 'क्या GST Ready भारत सरकार से जुड़ा है?',
          answer:
            'नहीं। GST Ready छोटे व्यवसाय मालिकों के लिए बनाया गया एक स्वतंत्र सहायक है और यह भारत सरकार या GSTN से संबद्ध, समर्थित या संचालित नहीं है।',
        },
        {
          question: 'क्या यह उपकरण कर या कानूनी सलाह देता है?',
          answer:
            'नहीं। यहाँ दी गई जानकारी केवल तैयारी और सामान्य समझ के लिए है। अपने व्यवसाय से जुड़ी विशेष सलाह के लिए योग्य चार्टर्ड अकाउंटेंट या कर सलाहकार से संपर्क करें।',
        },
        {
          question: 'GST Ready का उपयोग किसे करना चाहिए?',
          answer:
            'भारत में छोटे व्यवसाय मालिक, एकल व्यापारी, दुकानदार और सेवा प्रदाता जो GST पंजीकरण शुरू करने से पहले आवश्यक विवरण और दस्तावेज़ जांचना चाहते हैं।',
        },
      ],
      startPreparationButton: 'तैयारी सूची देखें',
    },
    wizard: {
      topNote:
        'स्वतंत्र तैयारी उपकरण: GST Ready आधिकारिक GST पोर्टल पर कोई आवेदन जमा नहीं करता और न ही कर सलाह देता है।',
      privacyNote:
        'गोपनीयता सूचना: PAN, आधार और बैंक खाता नंबर केवल इस सत्र में स्क्रीन पर रहते हैं — इन्हें ब्राउज़र स्टोरेज में सहेजा नहीं जाता और न ही कहीं भेजा जाता है।',
      overviewLink: 'ज़रूरी जानकारी का सारांश देखें',
      progressLabel: 'तैयारी विज़ार्ड के चरण',
      stepCounter: 'चरण {current} / {total}',
      optionalBadge: 'वैकल्पिक',
      requiredTag: 'आवश्यक',
      optionalTag: 'वैकल्पिक',
      completedLabel: 'पूर्ण',
      currentLabel: 'वर्तमान चरण',
      stepCompletedSuccess: 'पूर्ण: {step} की जानकारी इस सत्र में सुरक्षित हो गई है।',
      completedStepsBadge: '{total} में से {count} चरण पूर्ण',
      buttons: {
        back: 'पीछे जाएं',
        backToWelcome: 'स्वागत स्क्रीन पर वापस जाएं',
        continue: 'आगे बढ़ें',
        returnToBusinessDetails: 'व्यवसाय विवरण संपादित करें',
      },
      steps: {
        businessDetails: {
          shortTitle: 'व्यवसाय विवरण',
          title: 'व्यवसाय का विवरण',
          description:
            'अपने PAN रिकॉर्ड और आधिकारिक GST सामान्य करदाता पंजीकरण मैनुअल के अनुसार व्यवसाय की मुख्य कानूनी और संपर्क जानकारी दर्ज करें।',
          plannedSummary: '',
        },
        promoterDetails: {
          shortTitle: 'प्रमोटर / पार्टनर',
          title: 'प्रमोटर / पार्टनर की जानकारी',
          description:
            'प्रोप्राइटर, साझेदारों या निदेशकों की व्यक्तिगत पहचान, संपर्क और निवास पता दर्ज करें, और चुनें कि मुख्य अधिकृत हस्ताक्षरकर्ता कौन होगा।',
          plannedSummary: '',
        },
        placeOfBusiness: {
          shortTitle: 'व्यवसाय का स्थान',
          title: 'व्यवसाय का मुख्य स्थान',
          description:
            'आपके मुख्य व्यवसाय स्थान का पता और स्वामित्व प्रकार (स्वयं का, किराए पर या सहमति से)।',
          plannedSummary:
            'आधिकारिक GST आवेदन में इस भाग में मुख्य व्यवसाय पता, क्षेत्राधिकार और परिसर के स्वामित्व/किराया/सहमति का विवरण दर्ज होता है। यह चरण आगामी निर्माण में जोड़ा जाएगा।',
        },
        bankDetails: {
          shortTitle: 'बैंक जानकारी (वैकल्पिक)',
          title: 'बैंक खाता जानकारी',
          description:
            'शुरुआती GST पंजीकरण की तैयारी के समय वैकल्पिक। इसे पंजीकरण के बाद भी पोर्टल पर जोड़ा जा सकता है।',
          plannedSummary:
            'आधिकारिक GST पोर्टल के बैंक खाता FAQ के अनुसार शुरुआती पंजीकरण के समय बैंक खाता विवरण देना वैकल्पिक और गैर-अनिवार्य है। पूरा होने पर आप यहाँ खाता संख्या, IFSC और बैंक नाम तैयार कर सकेंगे।',
        },
        authorisedSignatory: {
          shortTitle: 'अधिकृत हस्ताक्षरकर्ता',
          title: 'अधिकृत हस्ताक्षरकर्ता',
          description:
            'OTP या DSC के माध्यम से GST पंजीकरण आवेदन को सत्यापित और हस्ताक्षर करने वाला व्यक्ति।',
          plannedSummary:
            'आधिकारिक GST आवेदन में आवेदन सत्यापित करने के लिए कम से कम एक प्राथमिक अधिकृत हस्ताक्षरकर्ता चुना जाता है। यह चरण आगामी निर्माण में जोड़ा जाएगा।',
        },
        goodsAndServices: {
          shortTitle: 'वस्तुएं व सेवाएं',
          title: 'वस्तुएं और सेवाएं (HSN/SAC)',
          description:
            'आपके व्यवसाय द्वारा बेची जाने वाली मुख्य वस्तुएं (HSN कोड) या सेवाएं (SAC कोड)।',
          plannedSummary:
            'GST में वस्तुओं के लिए HSN कोड और सेवाओं के लिए SAC कोड लागू होते हैं। पूरा होने पर यह चरण आपको आवेदन से पहले अपनी मुख्य वस्तुएं और/या सेवाएं चुनने में मदद करेगा।',
        },
        documentChecklist: {
          shortTitle: 'दस्तावेज़ सूची',
          title: 'दस्तावेज़ों की सूची',
          description:
            'आपके व्यवसाय के प्रकार और स्थान के आधार पर तैयार रखने योग्य दस्तावेज़ों की सूची।',
          plannedSummary:
            'यह चरण आपके उत्तरों के अनुसार ज़रूरी सहायक दस्तावेज़ों की सूची तैयार करेगा ताकि आप gst.gov.in खोलने से पहले हर दस्तावेज़ जांच सकें।',
        },
        reviewSummary: {
          shortTitle: 'समीक्षा व सारांश',
          title: 'समीक्षा और प्रिंट करने योग्य सारांश',
          description:
            'आधिकारिक GST पोर्टल पर जाने से पहले अपनी सभी तैयार जानकारी एक स्थान पर जांचें।',
          plannedSummary:
            'सभी चरण बन जाने के बाद यह अंतिम चरण आधिकारिक पोर्टल के साथ उपयोग करने के लिए आपका पूरा सारांश दिखाएगा।',
        },
      },
      businessDetails: {
        errorPrefix: 'त्रुटि:',
        errorSummaryTitle: 'आगे बढ़ने से पहले कृपया नीचे दी गई जानकारी ठीक करें:',
        sections: {
          identity: {
            title: 'व्यवसाय की पहचान',
            subtitle: 'यहाँ दर्ज जानकारी आपके PAN कार्ड से मेल खानी चाहिए।',
          },
          location: {
            title: 'राज्य, जिला और काम शुरू होने की तारीख',
            subtitle: 'आपके मुख्य व्यवसाय स्थान और पंजीकरण के कारण की जानकारी के लिए।',
          },
          contact: {
            title: 'संपर्क विवरण (OTP के लिए)',
            subtitle:
              'आधिकारिक GST पोर्टल (भाग A) पर वन-टाइम पासवर्ड (OTP) भेजने के लिए उपयोग होता है।',
          },
        },
        fields: {
          legalName: {
            label: 'व्यवसाय का कानूनी नाम',
            hint: 'PAN कार्ड पर लिखा पूरा नाम दर्ज करें (अगर एक अकेले मालिक का व्यवसाय है, तो PAN कार्ड पर लिखा आपका अपना पूरा नाम)।',
            example: 'उदाहरण: आरव ट्रेडर्स (Aarav Traders)',
            placeholder: 'जैसे: Aarav Traders',
          },
          pan: {
            label: 'PAN नंबर (स्थायी खाता संख्या)',
            hint: 'व्यवसाय या मालिक का 10 अक्षर व अंकों वाला PAN नंबर (5 अक्षर, 4 अंक, 1 अक्षर)। छोटे अक्षर अपने-आप बड़े अक्षरों में बदल जाएंगे।',
            example: 'नमूना प्रारूप: ABCDE1234F',
            placeholder: 'ABCDE1234F',
          },
          tradeName: {
            label: 'दुकान या ब्रांड का नाम (Trade Name)',
            hint: 'जिस नाम से ग्राहक आपकी दुकान को जानते हैं, अगर वह आपके कानूनी PAN नाम से अलग है।',
            example: 'उदाहरण: आरव हार्डवेयर स्टोर (Aarav Hardware Store)',
            placeholder: 'जैसे: Aarav Hardware Store',
          },
          constitution: {
            label: 'व्यवसाय का प्रकार (Constitution of Business)',
            hint: 'अपने व्यवसाय का सही कानूनी प्रकार चुनें। जब तक आपका व्यवसाय केवल एक व्यक्ति के नाम पर न हो, इसे प्रोप्राइटरशिप न मानें।',
            placeholder: 'व्यवसाय का प्रकार चुनें',
            guideSummary: 'सभी व्यवसाय प्रकारों का सरल अर्थ देखें',
            options: {
              proprietorship: 'प्रोप्राइटरशिप (एक अकेले मालिक का व्यवसाय)',
              partnership: 'पार्टनरशिप (साझेदारी व्यवसाय)',
              llp: 'LLP (सीमित जिम्मेदारी साझेदारी)',
              privateLimited: 'प्राइवेट लिमिटेड कंपनी',
              publicLimited: 'पब्लिक लिमिटेड कंपनी',
              opc: 'वन पर्सन कंपनी (OPC)',
              huf: 'हिंदू अविभाजित परिवार (HUF)',
              societyTrust: 'सोसाइटी / क्लब / ट्रस्ट / AOP / BOI',
              other: 'अन्य (सरकारी विभाग / स्थानीय निकाय / वैधानिक संस्था)',
            },
            optionDescriptions: {
              proprietorship:
                'ऐसा व्यवसाय जिसे एक अकेला व्यक्ति अपने व्यक्तिगत PAN पर चलाता है और जिसमें कोई अलग कंपनी या साझेदारी पंजीकृत नहीं होती।',
              partnership:
                'दो या अधिक साझेदारों द्वारा पार्टनरशिप डीड के तहत चलाया जाने वाला व्यवसाय, जिसका अपना पार्टनरशिप PAN होता है।',
              llp:
                'कॉरपोरेट मामलों के मंत्रालय (MCA) में पंजीकृत सीमित जिम्मेदारी साझेदारी, जिसका अपना अलग PAN होता है।',
              privateLimited:
                'कंपनी अधिनियम के तहत पंजीकृत निजी कंपनी, जिसका अपना अलग कंपनी PAN और शेयरधारक होते हैं।',
              publicLimited:
                'कंपनी अधिनियम के तहत पंजीकृत पब्लिक कंपनी, जिसके शेयर आम जनता के लिए हो सकते हैं और जिसका अपना कंपनी PAN होता है।',
              opc:
                'एक ही शेयरधारक के साथ कंपनी अधिनियम के तहत बनी वन पर्सन कंपनी, जिसका अपना कंपनी PAN होता है।',
              huf:
                'हिंदू अविभाजित परिवार (HUF), जो परिवार के अलग HUF PAN के साथ व्यवसाय करता है।',
              societyTrust:
                'कोई सोसाइटी, क्लब, ट्रस्ट, एसोसिएशन ऑफ पर्सन्स (AOP) या बॉडी ऑफ इंडिविजुअल्स (BOI)।',
              other:
                'आधिकारिक GST पोर्टल पर दी गई अन्य श्रेणी, जैसे सरकारी विभाग, स्थानीय निकाय या विदेशी कंपनी।',
            },
          },
          state: {
            label: 'राज्य / केंद्र शासित प्रदेश',
            hint: 'वह राज्य या केंद्र शासित प्रदेश चुनें जहाँ आपका मुख्य व्यवसाय स्थित है।',
            placeholder: 'राज्य / केंद्र शासित प्रदेश चुनें',
          },
          district: {
            label: 'जिला',
            hint: 'अपने मुख्य व्यवसाय स्थान के जिले का नाम लिखें।',
            example: 'उदाहरण: जयपुर (Jaipur)',
            placeholder: 'जैसे: Jaipur',
          },
          commencementDate: {
            label: 'व्यवसाय शुरू करने की तारीख',
            hint: 'वह तारीख जब आपका व्यवसाय वास्तव में शुरू हुआ। यह आपके GST आवेदन की तारीख (जिस दिन आप पोर्टल पर फ़ॉर्म जमा करेंगे) से अलग होती है — आवेदन की तारीख बाद की हो सकती है।',
            example: 'प्रारूप: YYYY-MM-DD (भविष्य की तारीख या 1900 से पहले की तारीख नहीं हो सकती)',
          },
          reason: {
            label: 'GST पंजीकरण लेने का कारण',
            hint: 'आधिकारिक GST पोर्टल के विकल्पों में से अपनी स्थिति के अनुसार सही कारण चुनें। अगर संदेह हो, तो आधिकारिक GST जानकारी देखें।',
            placeholder: 'कारण चुनें',
            guideSummary: 'पंजीकरण के सभी कारणों का विवरण देखें',
            options: {
              threshold: 'बिक्री सीमा (टर्नओवर) पार होना',
              interState: 'दूसरे राज्य में माल या सेवा बेचना',
              ecommerce: 'ई-कॉमर्स प्लेटफॉर्म के ज़रिए बिक्री करना',
              voluntary: 'स्वेच्छा से पंजीकरण लेना',
              reverseCharge: 'खरीददार के रूप में कर चुकाने की जिम्मेदारी (रिवर्स चार्ज)',
              transferSuccession: 'चलते व्यवसाय का हस्तांतरण या उत्तराधिकार',
              other: 'अन्य (GST पोर्टल पर सूचीबद्ध कारण)',
            },
            optionDescriptions: {
              threshold:
                'आपके व्यवसाय की सालाना बिक्री GST नियमों में तय पंजीकरण सीमा से अधिक हो गई है।',
              interState:
                'आप अपने राज्य से बाहर दूसरे राज्य या केंद्र शासित प्रदेश में कर-योग्य सामान बेचते हैं।',
              ecommerce:
                'आप किसी ऑनलाइन मार्केटप्लेस या ई-कॉमर्स प्लेटफॉर्म के माध्यम से सामान या सेवाएं बेचते हैं।',
              voluntary:
                'अनिवार्य न होने पर भी आप अपनी इच्छा से GST पंजीकरण लेना चाहते हैं।',
              reverseCharge:
                'नियमों के अनुसार कुछ खास सामान या सेवाओं के खरीददार के रूप में आपको सीधे GST चुकाना है।',
              transferSuccession:
                'आपने पहले से GST में पंजीकृत किसी व्यवसाय को खरीदा, संभाला या विरासत में प्राप्त किया है।',
              other:
                'GST पोर्टल पर दिया कोई अन्य विशेष कारण (जैसे SEZ इकाई या इनपुट सर्विस डिस्ट्रीब्यूटर)।',
            },
          },
          email: {
            label: 'ईमेल पता',
            hint: 'एक चालू ईमेल पता लिखें जिसे आप पोर्टल सत्यापन के समय खोलकर देख सकें।',
            example: 'उदाहरण: contact@aaravtraders.example',
            placeholder: 'name@business.example',
          },
          mobile: {
            label: 'मोबाइल नंबर',
            hint: 'अपने भारतीय मोबाइल नंबर के ठीक 10 अंक लिखें (+91, स्पेस या शुरू में 0 न लगाएं)।',
            example: 'उदाहरण: 9876543210',
            placeholder: '10 अंकों का मोबाइल नंबर',
          },
          casualTaxablePerson: {
            label: 'क्या आप कैज़ुअल टैक्सेबल पर्सन (अस्थायी व्यापारी) के रूप में आवेदन कर रहे हैं?',
            hint: 'केवल तभी "हाँ" चुनें जब आप कभी-कभार किसी ऐसे दूसरे राज्य में व्यापार करते हों जहाँ आपकी स्थायी दुकान या दफ़्तर नहीं है। अधिकांश नियमित व्यवसाय "नहीं" चुनते हैं।',
            options: {
              no: 'नहीं (नियमित आवेदक)',
              yes: 'हाँ',
            },
          },
        },
        errors: {
          legalNameRequired: 'PAN कार्ड के अनुसार व्यवसाय का कानूनी नाम लिखें।',
          legalNameTooShort: 'कानूनी नाम कम से कम 2 अक्षरों का होना चाहिए।',
          panRequired: '10 अक्षर व अंकों वाला PAN नंबर लिखें।',
          panInvalid: 'सही 10-अक्षर वाला PAN लिखें, जैसे ABCDE1234F।',
          constitutionRequired: 'व्यवसाय का प्रकार चुनें।',
          stateRequired: 'राज्य या केंद्र शासित प्रदेश चुनें।',
          districtRequired: 'जिले का नाम लिखें।',
          districtTooShort: 'जिले का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          commencementDateRequired: 'व्यवसाय शुरू करने की तारीख चुनें या लिखें।',
          commencementDateInvalid: 'YYYY-MM-DD प्रारूप में सही तारीख लिखें।',
          commencementDateImpossible:
            '1900 के बाद की कोई वास्तविक कैलेंडर तारीख चुनें (महीना और दिन जांचें)।',
          commencementDateFuture:
            'व्यवसाय शुरू करने की तारीख भविष्य की नहीं हो सकती। जिस दिन काम शुरू हुआ वह तारीख लिखें।',
          reasonRequired: 'GST पंजीकरण लेने का कारण चुनें।',
          emailRequired: 'ईमेल पता लिखें।',
          emailInvalid: 'सही ईमेल पता लिखें, जैसे name@business.example।',
          mobileRequired: '10 अंकों का भारतीय मोबाइल नंबर लिखें।',
          mobileInvalid:
            '6, 7, 8 या 9 से शुरू होने वाला ठीक 10 अंकों का भारतीय मोबाइल नंबर लिखें (+91 या स्पेस के बिना)।',
        },
      },
      promoterDetails: {
        errorPrefix: 'त्रुटि:',
        errorSummaryTitle: 'आगे बढ़ने से पहले कृपया नीचे दी गई जानकारी ठीक करें:',
        constitutionGuidance: {
          single:
            'आपने एकल मालिक वाला व्यवसाय प्रकार चुना है। आमतौर पर यहाँ एक मालिक या एकल शेयरधारक की जानकारी भरी जाती है, लेकिन ज़रूरत हो तो आप एक और व्यक्ति जोड़ सकते हैं।',
          multi:
            'व्यवसाय से जुड़े हर प्रमोटर, पार्टनर या निदेशक की जानकारी जोड़ें और किसी एक व्यक्ति को मुख्य अधिकृत हस्ताक्षरकर्ता चुनें।',
        },
        personCardTitle: 'प्रमोटर / पार्टनर {index}',
        addButton: '+ एक और प्रमोटर / पार्टनर जोड़ें',
        removeButton: 'हटाएं',
        removeAriaLabel: 'प्रमोटर या पार्टनर {index} को हटाएं',
        signatoryCardLabel: 'अधिकृत हस्ताक्षरकर्ता चुनें',
        signatoryRadioLabel: 'मुख्य अधिकृत हस्ताक्षरकर्ता (Primary Authorised Signatory) बनाएं',
        signatoryHint:
          'GST पोर्टल पर आवेदन और OTP सत्यापित करने के लिए किसी एक व्यक्ति को अधिकृत हस्ताक्षरकर्ता चुनना ज़रूरी है।',
        signatorySelectedBadge: 'मुख्य अधिकृत हस्ताक्षरकर्ता',
        sections: {
          identity: 'व्यक्तिगत पहचान',
          taxAndRole: 'पद, PAN और आधार विवरण',
          contact: 'संपर्क विवरण',
          address: 'निवास का पता',
        },
        fields: {
          fullName: {
            label: 'पूरा नाम',
            hint: 'PAN कार्ड और आधार पर लिखा इस व्यक्ति का पूरा नाम दर्ज करें।',
            example: 'उदाहरण: मीरा वर्मा (Meera Verma)',
            placeholder: 'जैसे: Meera Verma',
          },
          fatherName: {
            label: 'पिता / जीवनसाथी का नाम',
            hint: 'PAN कार्ड या सरकारी पहचान पत्र के अनुसार पिता या जीवनसाथी का नाम लिखें।',
            example: 'उदाहरण: राजेश वर्मा (Rajesh Verma)',
            placeholder: 'जैसे: Rajesh Verma',
          },
          dateOfBirth: {
            label: 'जन्म तिथि',
            hint: 'PAN कार्ड / आधार पर छपी जन्म तिथि चुनें या लिखें।',
            example: 'प्रारूप: YYYY-MM-DD',
          },
          gender: {
            label: 'लिंग',
            hint: 'पहचान पत्र के अनुसार चयन करें।',
            placeholder: 'लिंग चुनें',
            options: {
              female: 'महिला (Female)',
              male: 'पुरुष (Male)',
              other: 'अन्य / ट्रांसजेंडर',
            },
          },
          designation: {
            label: 'व्यवसाय में पद / भूमिका',
            hint: 'इस व्यक्ति की भूमिका चुनें (जैसे प्रोप्राइटर, पार्टनर या निदेशक)।',
            placeholder: 'पद चुनें',
            options: {
              proprietor: 'प्रोप्राइटर (एकल मालिक)',
              partner: 'पार्टनर (साझेदार)',
              managingPartner: 'प्रबंध साझेदार (Managing Partner)',
              director: 'निदेशक (Director)',
              managingDirector: 'प्रबंध निदेशक (Managing Director)',
              karta: 'कर्ता (Karta)',
              memberTrustee: 'सदस्य / ट्रस्टी',
              other: 'अन्य',
            },
          },
          din: {
            label: 'डायरेक्टर आइडेंटिफिकेशन नंबर (DIN)',
            hint: 'केवल तभी भरें यदि यह व्यक्ति किसी कंपनी का डायरेक्टर या LLP का नामित पार्टनर हो। अन्यथा खाली छोड़ दें।',
            example: 'उदाहरण (8 अंक): 12345678',
            placeholder: '8 अंकों का DIN (यदि लागू हो)',
          },
          pan: {
            label: 'व्यक्तिगत PAN नंबर',
            hint: 'इस व्यक्ति का 10 अक्षर व अंकों वाला PAN (5 अक्षर, 4 अंक, 1 अक्षर)। छोटे अक्षर अपने-आप बड़े हो जाएंगे।',
            example: 'नमूना प्रारूप: FGHIJ5678K',
            placeholder: 'FGHIJ5678K',
          },
          aadhaar: {
            label: 'आधार नंबर',
            hint: 'आधिकारिक GST पोर्टल पर e-KYC / OTP सत्यापन के लिए 12 अंकों का आधार नंबर।',
            example: 'उदाहरण (12 अंक): 234567890123',
            placeholder: '12 अंकों का आधार नंबर',
          },
          mobile: {
            label: 'मोबाइल नंबर',
            hint: 'इस व्यक्ति का ठीक 10 अंकों का भारतीय मोबाइल नंबर लिखें (+91, स्पेस या शुरू में 0 न लगाएं)।',
            example: 'उदाहरण: 9876501234',
            placeholder: '10 अंकों का मोबाइल नंबर',
          },
          email: {
            label: 'ईमेल पता',
            hint: 'इस प्रमोटर या पार्टनर का चालू ईमेल पता लिखें।',
            example: 'उदाहरण: meera@aaravtraders.example',
            placeholder: 'person@business.example',
          },
          addressLine: {
            label: 'मकान / फ्लैट / गली का पता',
            hint: 'इस व्यक्ति के रहने का पूरा मकान नंबर व गली का पता लिखें।',
            example: 'उदाहरण: 42 शास्त्री नगर, बस स्टैंड के पास',
            placeholder: 'मकान नंबर, बिल्डिंग, गली',
          },
          city: {
            label: 'शहर / कस्बा / गाँव',
            hint: 'निवास का शहर, कस्बा या गाँव लिखें।',
            example: 'उदाहरण: जयपुर (Jaipur)',
            placeholder: 'जैसे: Jaipur',
          },
          state: {
            label: 'राज्य / केंद्र शासित प्रदेश',
            hint: 'निवास का राज्य या केंद्र शासित प्रदेश चुनें।',
            placeholder: 'राज्य / केंद्र शासित प्रदेश चुनें',
          },
          district: {
            label: 'जिला',
            hint: 'निवास के जिले का नाम लिखें।',
            example: 'उदाहरण: जयपुर (Jaipur)',
            placeholder: 'जैसे: Jaipur',
          },
          pinCode: {
            label: 'पिन कोड (PIN Code)',
            hint: 'इस निवास स्थान का 6 अंकों का भारतीय पिन कोड लिखें।',
            example: 'उदाहरण: 302016',
            placeholder: '6 अंकों का पिन कोड',
          },
        },
        errors: {
          signatoryRequired:
            'कृपया किसी एक प्रमोटर या पार्टनर को मुख्य अधिकृत हस्ताक्षरकर्ता चुनें।',
          fullNameRequired: 'इस व्यक्ति का पूरा नाम लिखें।',
          fullNameTooShort: 'पूरा नाम कम से कम 2 अक्षरों का होना चाहिए।',
          fatherNameRequired: 'पिता या जीवनसाथी का नाम लिखें।',
          fatherNameTooShort: 'पिता या जीवनसाथी का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          dateOfBirthRequired: 'जन्म तिथि चुनें या लिखें।',
          dateOfBirthInvalid: 'YYYY-MM-DD प्रारूप में सही जन्म तिथि लिखें।',
          dateOfBirthImpossible: '1900 के बाद की वास्तविक कैलेंडर जन्म तिथि चुनें।',
          dateOfBirthFuture: 'जन्म तिथि भविष्य की नहीं हो सकती।',
          genderRequired: 'लिंग चुनें।',
          designationRequired: 'व्यवसाय में पद या भूमिका चुनें।',
          dinInvalid: 'सही 8 अंकों का DIN लिखें (या लागू न होने पर खाली छोड़ दें)।',
          dinRequired: 'निदेशक (Director / Managing Director) के लिए 8 अंकों का DIN लिखें।',
          panRequired: '10 अक्षर व अंकों वाला PAN लिखें।',
          panInvalid: 'सही 10-अक्षर वाला PAN लिखें, जैसे FGHIJ5678K।',
          aadhaarRequired: '12 अंकों का आधार नंबर लिखें।',
          aadhaarInvalid: 'बिना स्पेस के ठीक 12 अंकों का आधार नंबर लिखें।',
          mobileRequired: '10 अंकों का भारतीय मोबाइल नंबर लिखें।',
          mobileInvalid: '6, 7, 8 या 9 से शुरू होने वाला ठीक 10 अंकों का भारतीय मोबाइल नंबर लिखें।',
          emailRequired: 'ईमेल पता लिखें।',
          emailInvalid: 'सही ईमेल पता लिखें, जैसे person@business.example।',
          addressLineRequired: 'निवास का पता लिखें।',
          addressLineTooShort: 'निवास का पता कम से कम 5 अक्षरों का होना चाहिए।',
          cityRequired: 'शहर, कस्बा या गाँव का नाम लिखें।',
          cityTooShort: 'शहर, कस्बा या गाँव कम से कम 2 अक्षरों का होना चाहिए।',
          stateRequired: 'निवास का राज्य या केंद्र शासित प्रदेश चुनें।',
          districtRequired: 'जिले का नाम लिखें।',
          districtTooShort: 'जिले का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          pinCodeRequired: '6 अंकों का पिन कोड लिखें।',
          pinCodeInvalid: 'सही 6 अंकों का भारतीय पिन कोड लिखें (0 से शुरू नहीं हो सकता)।',
        },
      },
      placeOfBusiness: {
        errorPrefix: 'त्रुटि:',
        errorSummaryTitle: 'आगे बढ़ने से पहले कृपया नीचे दी गई जानकारी ठीक करें:',
        sections: {
          address: {
            title: 'मुख्य व्यवसाय स्थान का पता',
            subtitle: 'भारत में वह मुख्य पता लिखें जहाँ से आपका व्यवसाय चलता है।',
          },
          possession: {
            title: 'परिसर का प्रकार और व्यापारिक गतिविधियां',
            subtitle: 'इससे आपकी दस्तावेज़ सूची में सही कागज़ात चुने जाते हैं।',
          },
        },
        fields: {
          buildingNo: {
            label: 'बिल्डिंग / दुकान / फ्लैट नंबर और नाम',
            hint: 'दुकान, फ्लैट या बिल्डिंग का नंबर और नाम (यदि हो) लिखें।',
            example: 'उदाहरण: दुकान 14, अरिहंत कॉम्प्लेक्स',
            placeholder: 'जैसे: Shop 14, Arihant Complex',
          },
          street: {
            label: 'मंज़िल / रोड / गली',
            hint: 'मंज़िल और सड़क या गली का नाम लिखें।',
            example: 'उदाहरण: ग्राउंड फ्लोर, एम.आई. रोड',
            placeholder: 'जैसे: Ground Floor, MI Road',
          },
          locality: {
            label: 'इलाका / बाज़ार / नजदीकी पहचान',
            hint: 'मोहल्ला, बाज़ार या आसपास की प्रसिद्ध जगह लिखें।',
            example: 'उदाहरण: पांच बत्ती',
            placeholder: 'जैसे: Panch Batti',
          },
          city: {
            label: 'शहर / कस्बा / गाँव',
            hint: 'व्यवसाय स्थान का शहर, कस्बा या गाँव लिखें।',
            example: 'उदाहरण: जयपुर (Jaipur)',
            placeholder: 'जैसे: Jaipur',
          },
          state: {
            label: 'राज्य / केंद्र शासित प्रदेश',
            hint: 'मुख्य व्यवसाय स्थान का राज्य या केंद्र शासित प्रदेश चुनें।',
            placeholder: 'राज्य / केंद्र शासित प्रदेश चुनें',
          },
          district: {
            label: 'जिला',
            hint: 'मुख्य व्यवसाय स्थान के जिले का नाम लिखें।',
            example: 'उदाहरण: जयपुर (Jaipur)',
            placeholder: 'जैसे: Jaipur',
          },
          pinCode: {
            label: 'पिन कोड (PIN Code)',
            hint: 'ठीक 6 अंकों का भारतीय पिन कोड लिखें।',
            example: 'उदाहरण: 302001',
            placeholder: '6 अंकों का पिन कोड',
          },
          possessionType: {
            label: 'परिसर का अधिकार / उपयोग प्रकार',
            hint: 'चुनें कि यह जगह आपके व्यवसाय के पास किस रूप में है।',
            placeholder: 'परिसर का प्रकार चुनें',
            options: {
              owned: 'स्वयं का (अपनी संपत्ति)',
              rented: 'किराए / लीज़ पर',
              consent: 'सहमति से (परिवार या मालिक की अनुमति से, बिना किराए)',
              shared: 'साझा / को-वर्किंग स्पेस',
            },
            optionDescriptions: {
              owned: 'संपत्ति कानूनी रूप से मालिक, फर्म या कंपनी के नाम पर है।',
              rented: 'आप किराए या लीज़ समझौते के तहत इस जगह का उपयोग करते हैं।',
              consent: 'जगह परिवार के सदस्य या किसी मालिक की है जिन्होंने लिखित सहमति (NOC) दी है।',
              shared: 'आप साझा ऑफिस या को-वर्किंग स्थान से काम करते हैं।',
            },
          },
          businessActivities: {
            label: 'इस स्थान पर होने वाले काम का प्रकार',
            hint: 'आपके मुख्य स्थान पर लागू होने वाले सभी विकल्प चुनें।',
            options: {
              retail: 'खुदरा व्यापार (Retail)',
              wholesale: 'थोक व्यापार (Wholesale)',
              manufacturing: 'विनिर्माण / फैक्ट्री',
              serviceProvision: 'सेवाएं देना (Services)',
              worksContract: 'वर्क्स कॉन्ट्रैक्ट',
              warehouse: 'गोदाम / डिपो / स्टोरेज',
              ecommerceSupply: 'ई-कॉमर्स के माध्यम से बिक्री',
            },
          },
        },
        errors: {
          buildingNoRequired: 'बिल्डिंग, फ्लैट या दुकान नंबर लिखें।',
          streetRequired: 'मंज़िल, रोड या गली का नाम लिखें।',
          streetTooShort: 'सड़क या गली का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          localityRequired: 'इलाका, बाज़ार या पहचान लिखें।',
          localityTooShort: 'इलाका कम से कम 2 अक्षरों का होना चाहिए।',
          cityRequired: 'शहर, कस्बा या गाँव लिखें।',
          cityTooShort: 'शहर का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          stateRequired: 'राज्य या केंद्र शासित प्रदेश चुनें।',
          districtRequired: 'जिले का नाम लिखें।',
          districtTooShort: 'जिले का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          pinCodeRequired: '6 अंकों का पिन कोड लिखें।',
          pinCodeInvalid: 'सही 6 अंकों का भारतीय पिन कोड लिखें (0 से शुरू नहीं हो सकता)।',
          possessionTypeRequired: 'परिसर का उपयोग प्रकार चुनें।',
          businessActivitiesRequired: 'कम से कम एक व्यापारिक गतिविधि चुनें।',
        },
      },
      bankDetails: {
        errorPrefix: 'त्रुटि:',
        errorSummaryTitle: 'आगे बढ़ने से पहले कृपया बैंक विवरण जांचें:',
        optionalBanner:
          'वैकल्पिक चरण: आधिकारिक GST पोर्टल के बैंक खाता FAQ के अनुसार शुरुआती पंजीकरण में बैंक विवरण देना अनिवार्य नहीं है। आप चाहें तो इसे अभी छोड़ सकते हैं और बाद में पोर्टल पर जोड़ सकते हैं।',
        choiceLabel: 'क्या आप अभी बैंक खाता विवरण तैयार करना चाहते हैं?',
        choiceOptions: {
          skip: 'अभी छोड़ें (यदि बैंक खाता अभी तैयार नहीं है)',
          add: 'हाँ, अभी बैंक खाता विवरण भरें',
        },
        skippedSummary:
          'आपने शुरुआती पंजीकरण के लिए बैंक विवरण अभी छोड़ने का विकल्प चुना है। अधिकृत हस्ताक्षरकर्ता चरण पर जाने के लिए आगे बढ़ें दबाएं।',
        privacyHint:
          'आपकी गोपनीयता के लिए बैंक खाता नंबर केवल इसी सत्र में रहता है, ब्राउज़र स्टोरेज में सेव नहीं होता, और सारांश स्क्रीन पर छिपाकर (मास्क करके) दिखाया जाता है।',
        sections: {
          account: 'बैंक खाता जानकारी',
        },
        fields: {
          accountHolderName: {
            label: 'खाताधारक का नाम',
            hint: 'व्यवसाय या मालिक के बैंक खाते पर दर्ज नाम लिखें।',
            example: 'उदाहरण: आरव ट्रेडर्स (Aarav Traders)',
            placeholder: 'जैसे: Aarav Traders',
          },
          bankName: {
            label: 'बैंक का नाम',
            hint: 'बैंक का पूरा नाम लिखें।',
            example: 'उदाहरण: State Bank of India',
            placeholder: 'जैसे: State Bank of India',
          },
          accountType: {
            label: 'खाते का प्रकार',
            hint: 'बैंक खाते का प्रकार चुनें।',
            placeholder: 'खाते का प्रकार चुनें',
            options: {
              current: 'करेंट अकाउंट (Current)',
              savings: 'सेविंग्स अकाउंट (Savings)',
              cashCredit: 'कैश क्रेडिट / ओवरड्राफ्ट',
            },
          },
          accountNumber: {
            label: 'खाता संख्या (Account Number)',
            hint: 'बिना स्पेस के 9 से 18 अंक लिखें। सारांश स्क्रीन पर इसके शुरुआती अंक छिपे रहेंगे।',
            example: 'उदाहरण: 123456789012',
            placeholder: '9 से 18 अंकों का खाता नंबर',
          },
          ifscCode: {
            label: 'IFSC कोड',
            hint: 'शाखा का 11-अक्षर वाला IFSC कोड (4 अक्षर, 0, फिर 6 अक्षर/अंक)। छोटे अक्षर अपने-आप बड़े हो जाएंगे।',
            example: 'नमूना प्रारूप: SBIN0001234',
            placeholder: 'SBIN0001234',
          },
          branchAddress: {
            label: 'शाखा का नाम या पता',
            hint: 'वैकल्पिक — अपनी सुविधा के लिए शाखा का शहर या पता लिखें।',
            example: 'उदाहरण: एम.आई. रोड शाखा, जयपुर',
            placeholder: 'जैसे: MI Road Branch, Jaipur',
          },
        },
        errors: {
          accountHolderNameRequired: 'खाताधारक का नाम लिखें।',
          accountHolderNameTooShort: 'खाताधारक का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          bankNameRequired: 'बैंक का नाम लिखें।',
          bankNameTooShort: 'बैंक का नाम कम से कम 2 अक्षरों का होना चाहिए।',
          accountTypeRequired: 'खाते का प्रकार चुनें।',
          accountNumberRequired: 'बैंक खाता संख्या लिखें।',
          accountNumberInvalid: 'सही 9 से 18 अंकों की बैंक खाता संख्या लिखें।',
          ifscCodeRequired: '11 अक्षरों का IFSC कोड लिखें।',
          ifscCodeInvalid:
            'सही 11-अक्षर वाला IFSC कोड लिखें (4 अक्षर, 0, 6 अक्षर/अंक, जैसे SBIN0001234)।',
        },
      },
      authorisedSignatory: {
        errorPrefix: 'त्रुटि:',
        errorSummaryTitle: 'आगे बढ़ने से पहले कृपया नीचे दी गई जानकारी जांचें:',
        designatedCardTitle: 'मुख्य अधिकृत हस्ताक्षरकर्ता (चरण 2 से)',
        changeSignatoryLabel: 'मुख्य अधिकृत हस्ताक्षरकर्ता बदलें',
        noSignatoryText: 'अभी कोई हस्ताक्षरकर्ता नहीं चुना गया है। चुनने के लिए चरण 2 पर जाएं।',
        maskedPanLabel: 'मास्क किया गया PAN:',
        contactLabel: 'संपर्क:',
        sections: {
          verification: 'पोर्टल सत्यापन और अधिकार पत्र की तैयारी',
        },
        fields: {
          verificationMethod: {
            label: 'GST पोर्टल पर सत्यापन का संभावित तरीका',
            hint: 'gst.gov.in पर प्रोप्राइटरशिप और पार्टनरशिप आमतौर पर आधार OTP / EVC से सत्यापन करते हैं, जबकि कंपनी और LLP सामान्यतः डिजिटल सिग्नेचर (DSC) का उपयोग करते हैं।',
            placeholder: 'सत्यापन का तरीका चुनें',
            options: {
              aadhaarOtpEvc: 'आधार OTP / इलेक्ट्रॉनिक सत्यापन कोड (EVC)',
              dsc: 'डिजिटल सिग्नेचर सर्टिफिकेट (DSC)',
            },
          },
          isIndianResident: {
            label: 'क्या मुख्य अधिकृत हस्ताक्षरकर्ता भारत के निवासी हैं?',
            hint: 'आधिकारिक GST पोर्टल पर मुख्य अधिकृत हस्ताक्षरकर्ता सामान्यतः भारत के निवासी होते हैं।',
            options: {
              yes: 'हाँ',
              no: 'नहीं',
            },
          },
          authorisationProof: {
            label: 'तैयार रखने के लिए अधिकार प्रमाण पत्र',
            hint: 'अपने व्यवसाय के प्रकार से मेल खाने वाला अधिकार दस्तावेज़ चुनें।',
            placeholder: 'अधिकार प्रमाण चुनें',
            options: {
              selfAuthorised: 'स्व-अधिकृत (एकल प्रोप्राइटर)',
              letterOfAuthorisation: 'अधिकार पत्र (साझेदारों / प्रमोटरों द्वारा हस्ताक्षरित)',
              boardResolution: 'बोर्ड प्रस्ताव / प्रबंधन समिति प्रस्ताव',
            },
          },
          confirmedAccuracy: {
            label:
              'मैं समझता/समझती हूँ कि GST Ready एक स्वतंत्र तैयारी उपकरण है और यह सरकारी पोर्टल पर मेरा GST आवेदन जमा नहीं करता।',
          },
        },
        errors: {
          signatoryPersonRequired: 'चरण 2 में एक मुख्य अधिकृत हस्ताक्षरकर्ता चुनें।',
          verificationMethodRequired: 'सत्यापन का संभावित तरीका चुनें।',
          isIndianResidentRequired: 'चुनें कि हस्ताक्षरकर्ता भारत के निवासी हैं या नहीं।',
          authorisationProofRequired: 'अधिकार प्रमाण पत्र का प्रकार चुनें।',
          confirmedAccuracyRequired:
            'कृपया पुष्टि करें कि GST Ready सरकारी पोर्टल पर फ़ॉर्म जमा नहीं करता।',
        },
      },
      goodsAndServices: {
        errorPrefix: 'त्रुटि:',
        errorSummaryTitle: 'कृपया नीचे दिए गए वस्तु या सेवा विवरण जांचें:',
        hsnSacBanner:
          'याद रखें: वस्तुओं (सामान) के लिए HSN कोड लागू होते हैं और सेवाओं के लिए SAC कोड लागू होते हैं।',
        sections: {
          supplyType: 'आपका व्यवसाय क्या आपूर्ति करता है?',
          goods: 'मुख्य बेची जाने वाली वस्तुएं (अधिकतम 5)',
          services: 'मुख्य दी जाने वाली सेवाएं (अधिकतम 5)',
        },
        fields: {
          supplyType: {
            label: 'मुख्य आपूर्ति प्रकार',
            hint: 'चुनें कि आपका व्यवसाय सामान बेचता है, सेवाएं देता है, या दोनों।',
            options: {
              goods: 'केवल वस्तुएं / सामान (HSN कोड लागू)',
              services: 'केवल सेवाएं (SAC कोड लागू)',
              both: 'वस्तुएं और सेवाएं दोनों (HSN व SAC दोनों लागू)',
            },
          },
          goodDescription: {
            label: 'वस्तु का विवरण #{index}',
            hint: 'आप जो सामान बेचते हैं उसका सामान्य नाम लिखें।',
            example: 'उदाहरण: सूती कपड़े या हार्डवेयर टूल्स',
            placeholder: 'जैसे: Cotton Garments',
          },
          hsnCode: {
            label: 'HSN कोड',
            hint: 'वस्तुओं के लिए 2 से 8 अंकों का HSN कोड (यदि आप पोर्टल पर खोजना चाहते हैं तो खाली छोड़ सकते हैं)।',
            example: 'उदाहरण: 6205',
            placeholder: 'जैसे: 6205',
          },
          serviceDescription: {
            label: 'सेवा का विवरण #{index}',
            hint: 'आप जो सेवा देते हैं उसका सामान्य नाम लिखें।',
            example: 'उदाहरण: सिलाई सेवा या IT परामर्श',
            placeholder: 'जैसे: Tailoring Services',
          },
          sacCode: {
            label: 'SAC कोड',
            hint: 'सेवाओं के लिए 4 से 6 अंकों का SAC कोड (यदि आप पोर्टल पर खोजना चाहते हैं तो खाली छोड़ सकते हैं)।',
            example: 'उदाहरण: 9988',
            placeholder: 'जैसे: 9988',
          },
        },
        addGoodButton: '+ एक और वस्तु जोड़ें',
        addServiceButton: '+ एक और सेवा जोड़ें',
        removeItemButton: 'हटाएं',
        removeGoodAriaLabel: 'वस्तु #{index} हटाएं',
        removeServiceAriaLabel: 'सेवा #{index} हटाएं',
        errors: {
          supplyTypeRequired: 'चुनें कि आपका व्यवसाय वस्तुएं बेचता है, सेवाएं देता है, या दोनों।',
          atLeastOneGoodRequired: 'कम से कम एक वस्तु का विवरण लिखें।',
          atLeastOneServiceRequired: 'कम से कम एक सेवा का विवरण लिखें।',
          descriptionRequired: 'इस कोड के लिए विवरण लिखें।',
          descriptionTooShort: 'विवरण कम से कम 2 अक्षरों का होना चाहिए।',
          hsnInvalid: 'सही 2 से 8 अंकों का HSN कोड लिखें या खाली छोड़ दें।',
          sacInvalid: 'सही 4 से 6 अंकों का SAC कोड लिखें या खाली छोड़ दें।',
        },
      },
      documentChecklist: {
        progressText: '{total} में से {checked} दस्तावेज़ तैयार चिह्नित',
        helperNote:
          'यह सूची आपके व्यवसाय प्रकार, स्थान के अधिकार, हस्ताक्षरकर्ता और बैंक विकल्प के आधार पर तैयार की गई है। gst.gov.in खोलने से पहले तैयार दस्तावेज़ों पर टिक करें।',
        requiredBadge: 'आवश्यक',
        optionalBadge: 'वैकल्पिक',
        categories: {
          identity: 'पहचान और PAN दस्तावेज़',
          business: 'व्यवसाय संरचना प्रमाण',
          premises: 'मुख्य व्यवसाय स्थान प्रमाण',
          signatory: 'अधिकृत हस्ताक्षरकर्ता प्रमाण',
          bank: 'बैंक खाता प्रमाण (वैकल्पिक)',
        },
        items: {
          panCardTitle: 'PAN कार्ड की प्रति',
          panCardDescProprietor:
            'चरण 1 में दर्ज कानूनी नाम से मेल खाती प्रोप्राइटर के PAN कार्ड की स्पष्ट प्रति।',
          panCardDescEntity:
            'व्यवसाय (पार्टनरशिप, LLP, कंपनी या ट्रस्ट) के PAN कार्ड की स्पष्ट प्रति।',
          promoterIdentityTitle: 'प्रमोटर / पार्टनर के आधार व पहचान विवरण ({count})',
          promoterIdentityDesc:
            'सूची में शामिल हर प्रमोटर, पार्टनर या निदेशक का आधार और PAN विवरण पास रखें।',
          promoterPhotosTitle: 'पासपोर्ट साइज़ फोटो ({count})',
          promoterPhotosDesc:
            'हर प्रमोटर/पार्टनर और अधिकृत हस्ताक्षरकर्ता की हालिया डिजिटल पासपोर्ट फोटो (JPEG)।',
          partnershipDeedTitle: 'पार्टनरशिप डीड',
          partnershipDeedDesc: 'हस्ताक्षरित या नोटराइज़्ड पार्टनरशिप डीड की प्रति।',
          llpProofTitle: 'LLP निगमन प्रमाणपत्र और LLP समझौता',
          llpProofDesc: 'MCA द्वारा जारी निगमन प्रमाणपत्र और LLP समझौते की प्रति।',
          companyProofTitle: 'निगमन प्रमाणपत्र, MOA और AOA',
          companyProofDesc: 'MCA निगमन प्रमाणपत्र तथा मेमोरेंडम व आर्टिकल्स ऑफ एसोसिएशन।',
          societyOtherProofTitle: 'पंजीकरण प्रमाणपत्र / ट्रस्ट डीड / संस्था दस्तावेज़',
          societyOtherProofDesc: 'संस्था का आधिकारिक पंजीकरण प्रमाणपत्र, नियम या ट्रस्ट डीड।',
          ownedPremisesTitle: 'स्वयं के व्यवसाय स्थान का मालिकाना प्रमाण',
          ownedPremisesDesc:
            'मालिक या व्यवसाय के नाम पर नवीनतम बिजली बिल, नगर निगम खाता या संपत्ति कर रसीद।',
          rentedPremisesTitle: 'मान्य किराया या लीज़ समझौता',
          rentedPremisesDesc:
            'व्यवसाय पते और मकान मालिक के विवरण वाला हस्ताक्षरित किराया या लीज़ समझौता।',
          consentPremisesTitle: 'सहमति पत्र / अनापत्ति प्रमाण पत्र (NOC)',
          consentPremisesDesc:
            'व्यवसाय उपयोग की अनुमति देते हुए संपत्ति मालिक द्वारा हस्ताक्षरित सहमति पत्र (NOC)।',
          ownerUtilityBillTitle: 'मालिक का बिजली बिल या संपत्ति कर रसीद',
          ownerUtilityBillDesc:
            'मकान मालिक / संपत्ति मालिक के नाम पर हालिया बिजली/पानी बिल या नगर निगम रसीद।',
          boardResolutionTitle: 'बोर्ड प्रस्ताव / प्रबंधन समिति प्रस्ताव',
          boardResolutionDesc:
            'मुख्य अधिकृत हस्ताक्षरकर्ता की नियुक्ति वाला हस्ताक्षरित प्रस्ताव।',
          authLetterTitle: 'अधिकार पत्र (Letter of Authorisation)',
          authLetterDesc:
            'मुख्य अधिकृत हस्ताक्षरकर्ता को नामित करने वाला हस्ताक्षरित अधिकार पत्र।',
          bankProofPreparedTitle: 'कैंसल चेक या पासबुक का पहला पन्ना',
          bankProofPreparedDesc:
            'खाता संख्या, IFSC और नाम दिखाने वाला कैंसल चेक, पासबुक का पहला पन्ना या बैंक स्टेटमेंट।',
          bankProofOptionalTitle: 'बैंक खाता प्रमाण (वैकल्पिक — अभी छोड़ा गया)',
          bankProofOptionalDesc:
            'शुरुआती पंजीकरण के लिए अनिवार्य नहीं है। जब आप बाद में gst.gov.in पर बैंक विवरण जोड़ें तब कैंसल चेक या पासबुक तैयार रखें।',
        },
      },
      reviewSummary: {
        privacyBannerTitle: 'तैयारी सारांश — GST पोर्टल पर आवेदन जमा नहीं करता',
        privacyBannerBody:
          'GST Ready एक स्वतंत्र स्थानीय तैयारी उपकरण है। गोपनीयता के लिए संवेदनशील नंबर (PAN, आधार और बैंक खाता संख्या) नीचे छिपाकर (मास्क करके) दिखाए गए हैं, ब्राउज़र स्टोरेज में सहेजे नहीं जाते और कहीं भेजे नहीं जाते।',
        printButton: 'प्रिंट करें / PDF के रूप में सहेजें',
        officialPortalButton: 'आधिकारिक GST पोर्टल खोलें (gst.gov.in)',
        editButton: 'बदलें',
        notProvided: 'दर्ज नहीं किया गया',
        skippedBank: 'छोड़ा गया (शुरुआती GST पंजीकरण में वैकल्पिक)',
        checklistSummary: '{total} में से {checked} दस्तावेज़ तैयार चिह्नित',
        sections: {
          business: '1. व्यवसाय विवरण',
          promoters: '2. प्रमोटर / पार्टनर',
          premises: '3. मुख्य व्यवसाय स्थान',
          bank: '4. बैंक खाता जानकारी (वैकल्पिक)',
          signatory: '5. अधिकृत हस्ताक्षरकर्ता तैयारी',
          goodsServices: '6. वस्तुएं और सेवाएं (HSN/SAC)',
          checklist: '7. दस्तावेज़ सूची स्थिति',
        },
        labels: {
          legalName: 'कानूनी नाम',
          maskedPan: 'मास्क किया गया PAN',
          tradeName: 'व्यापारिक नाम',
          constitution: 'संरचना',
          stateDistrict: 'राज्य / जिला',
          commencementDate: 'शुरुआत तिथि',
          reason: 'पंजीकरण कारण',
          contact: 'ईमेल / मोबाइल',
          personTitle: 'व्यक्ति {index}',
          designation: 'पद',
          maskedAadhaar: 'मास्क किया गया आधार',
          address: 'पता',
          possessionType: 'परिसर प्रकार',
          activities: 'व्यापारिक गतिविधियां',
          accountHolder: 'खाताधारक',
          bankName: 'बैंक व प्रकार',
          maskedAccount: 'मास्क किया गया खाता नंबर',
          ifsc: 'IFSC कोड',
          primarySignatory: 'मुख्य अधिकृत हस्ताक्षरकर्ता',
          verificationMethod: 'सत्यापन तरीका',
          indianResident: 'भारत के निवासी',
          authorisationProof: 'अधिकार प्रमाण',
          supplyType: 'आपूर्ति प्रकार',
          goodsList: 'वस्तुएं (HSN)',
          servicesList: 'सेवाएं (SAC)',
          codeLabel: 'कोड',
          noCode: 'कोड पोर्टल पर जांचें',
        },
      },
      upcoming: {
        badge: 'आगामी चरण',
        optionalNotice:
          'वैकल्पिक चरण: शुरुआती GST पंजीकरण के समय बैंक खाता विवरण देना अनिवार्य नहीं है।',
        hsnsacNotice:
          'वर्गीकरण नियम: वस्तुओं के लिए HSN कोड और सेवाओं के लिए SAC कोड लागू होते हैं।',
        savedSnapshotTitle: 'सहेजा गया तैयारी विवरण (इस सत्र में सुरक्षित)',
        noValue: 'दर्ज नहीं किया गया',
        summaryLabels: {
          legalName: 'कानूनी नाम',
          pan: 'PAN',
          tradeName: 'व्यापारिक नाम',
          constitution: 'संरचना',
          location: 'राज्य / जिला',
          commencementDate: 'शुरुआत तिथि',
          reason: 'पंजीकरण कारण',
          contact: 'ईमेल / मोबाइल',
          promoters: 'प्रमोटर / पार्टनर',
          signatory: 'मुख्य अधिकृत हस्ताक्षरकर्ता',
        },
      },
    },
    footer: {
      notice:
        'GST Ready एक स्वतंत्र तैयारी उपकरण है। यह आपके व्यवसाय का पंजीकरण नहीं करता, कोई फ़ॉर्म जमा नहीं करता और न ही कर सलाह देता है।',
      portalLink: 'आधिकारिक GST पोर्टल (gst.gov.in)',
    },
  },
}
