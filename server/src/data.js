// Real service and office data verified from official Government of Nepal sources.
// Verified on 2026-12-15 (Asia/Kathmandu). Fees and rules can change - each
// service links to its official source, and the UI shows the verification date.
//
// Official sources used:
// - Citizenship: DAO Sindhuli official FAQ (moha.gov.np) - https://daosindhuli.moha.gov.np/index.php/service/805
// - Passport: Department of Passports - https://nepalpassport.gov.np/process/-41 and /process/-4 and /process/-3
// - Driving licence: Department of Transport Management EDLVRS notice - https://dotm.gov.np/content/106/driver-s-license/
//   Bagmati Province FY 2083/84 fee schedule (as reported by Merolagani, 2026-07-01).
// - Land registration: Department of Land Management and Archive (dolma.gov.np);
//   Gandaki Province FY 2083/84 economic bill (registration fee 4-5% by local level);
//   Lalitpur Metropolitan City Ward 3 citizen charter for supporting documents.
// - Ward recommendation: Lalitpur Metropolitan City Ward 3 citizen charter & fee list,
//   and Siddhalek Rural Municipality service page (fee examples).
// - PAN: Inland Revenue Department FAQ - https://ird.gov.np/faq/
// - Birth registration: Department of National ID and Civil Registration FAQ;
//   DAO Baitadi birth registration FAQ.
// - Voter registration: Election Commission Nepal voter registration FAQ.
// - Offices: official contact pages of DAO Kathmandu/Lalitpur/Bhaktapur, Department of
//   Passports, Transport Management Office Ekantakuna, DoLMA office contacts, IRD, EC.

const LAST_VERIFIED = "2026-12-15";

const services = [
  {
    "slug": "citizenship",
    "icon": "🪪",
    "category": "Identity",
    "titleEn": "Citizenship Certificate",
    "titleNe": "नेपाली नागरिकता प्रमाणपत्र",
    "descEn": "New Nepal citizenship certificate or a copy (pratilipi) from your District Administration Office (DAO).",
    "descNe": "जिल्ला प्रशासन कार्यालयबाट नयाँ नेपाली नागरिकता प्रमाणपत्र वा प्रतिलिपि।",
    "eligibility": "Nepali citizen who has completed 16 years. Apply at the DAO or Ilaka Administration Office of your permanent address.",
    "steps": [
      {
        "en": "Fill the citizenship application form (Anusuchi 1) and get it recommended by your permanent ward office. Have the photo certified by the ward office.",
        "ne": "नागरिकता आवेदन फारम (अनुसूची १) भरेर स्थायी ठेगानाको वडा कार्यालयबाट सिफारिस गराउनुहोस्। फोटोमा वडा कार्यालयको प्रमाणीकरण गराउनुहोस्।"
      },
      {
        "en": "Collect the originals and photocopies: parents' citizenship, birth registration certificate, educational certificate (if any) and other applicable documents.",
        "ne": "अभिभावकको नागरिकता, जन्म दर्ता प्रमाणपत्र, शैक्षिक प्रमाणपत्र (भए) लगायत लागू हुने कागजातका सक्कल र प्रतिलिपि तयार राख्नुहोस्।"
      },
      {
        "en": "Visit the DAO with a parent or close relative (within three generations) for sanakhat (witness verification).",
        "ne": "सनाखतका लागि बाबु/आमा वा तीन पुस्ताभित्रका नातेदारसहित जिल्ला प्रशासन कार्यालय जानुहोस्।"
      },
      {
        "en": "Submit at the citizenship counter. Original documents are checked and you sign/thumbprint.",
        "ne": "नागरिकता फाँटमा आवेदन बुझाउनुहोस्। सक्कल कागजात रुजु गरी सहिछाप/ल्याप्चे गराइन्छ।"
      },
      {
        "en": "Collect the citizenship certificate, often within a few hours once the ward recommendation and documents are complete.",
        "ne": "वडा सिफारिस र कागजात पूरा भएपछि प्रायः केही घण्टाभित्रै नागरिकता प्रमाणपत्र पाइन्छ।"
      }
    ],
    "documents": [
      {
        "nameEn": "Citizenship application form (Anusuchi 1), recommended by the ward office",
        "nameNe": "वडा कार्यालयबाट सिफारिस भएको नागरिकता आवेदन फारम (अनुसूची १)",
        "type": "Original",
        "note": "Photo on the form must be certified by the ward office.",
        "noteNe": "फारममा टाँसिएको फोटो वडा कार्यालयले प्रमाणित गर्नुपर्छ।"
      },
      {
        "nameEn": "Father's and mother's citizenship certificates",
        "nameNe": "बाबु र आमाको नागरिकता प्रमाणपत्र",
        "type": "Original + Photocopy",
        "note": "Lineage must be clear; if the mother's certificate does not show the father's name, marriage registration may be needed.",
        "noteNe": "वंशावली स्पष्ट हुनुपर्छ; आमाको नागरिकतामा बुबाको नाम नभए विवाह दर्ता आवश्यक हुन सक्छ।"
      },
      {
        "nameEn": "Birth registration certificate",
        "nameNe": "जन्म दर्ता प्रमाणपत्र",
        "type": "Original + Photocopy",
        "note": ""
      },
      {
        "nameEn": "Educational certificate (SLC/SEE or above), if available",
        "nameNe": "शैक्षिक प्रमाणपत्र (एसएलसी/एसईई वा माथि), भए",
        "type": "Original + Photocopy",
        "note": "Used to confirm name and date of birth.",
        "noteNe": "नाम र जन्म मिति पुष्टि गर्न प्रयोग हुन्छ।"
      },
      {
        "nameEn": "Three identical passport-size photos (2.5 x 3 cm, colour)",
        "nameNe": "एउटै खालका तीन प्रति पासपोर्ट साइज (२.५ x ३ से.मी.) रंगीन फोटो",
        "type": "Original",
        "note": "No red background, no border, both ears visible, no glasses, no cap except religious/cultural.",
        "noteNe": "रातो पृष्ठभूमि नहुने, बोर्डर नहुने, दुवै कान देखिने, चस्मा नलगाएको, धार्मिक/सांस्कृतिक बाहेक टोपी नलगाएको हुनुपर्छ।"
      },
      {
        "nameEn": "Revenue tickets: Rs 10 for a new application, Rs 13 for a copy",
        "nameNe": "नयाँ आवेदनका लागि रु. १० र प्रतिलिपिका लागि रु. १३ को राजस्व टिकट",
        "type": "Original",
        "note": "The ward/municipality may charge its own recommendation fee.",
        "noteNe": "वडा/नगरपालिकाले आफ्नो सिफारिस शुल्क लिन सक्छ।"
      }
    ],
    "fee": "Rs 10 revenue ticket for a new application; Rs 13 for a copy. The DAO does not charge any other service fee. Ward or municipality recommendation fees may apply separately.",
    "officeHours": "DAO Kathmandu, Lalitpur and Bhaktapur: 9:00 AM - 5:00 PM, Monday-Friday (as published by the offices).",
    "counter": "Citizenship section / citizenship counter at the DAO. Ask at the enquiry desk.",
    "estimatedTime": "Usually a few hours after the ward recommendation and documents are complete.",
    "commonMistakes": [
      "Name or date of birth differs between the birth certificate, school certificate and parents' citizenship.",
      "Ward recommendation is not signed or the photo is not certified by the ward office.",
      "Parent or witness is not present for sanakhat.",
      "Photocopies missing. Every original document needs a photocopy.",
      "Photo does not meet the size/background/no-glasses requirements."
    ],
    "officialSource": "https://daosindhuli.moha.gov.np/index.php/service/805",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "१६ वर्ष पूरा भएका नेपाली नागरिक। आफ्नो स्थायी बासस्थानको जिल्ला प्रशासन कार्यालय वा इलाका प्रशासन कार्यालयमा आवेदन दिनुहोस्।",
    "feeNe": "नयाँ आवेदनका लागि राजस्व टिकट रु. १०; प्रतिलिपिका लागि रु. १३। जिल्ला प्रशासन कार्यालयले अन्य कुनै सेवा शुल्क लिँदैन। वडा वा नगरपालिकाको सिफारिस शुल्क छुट्टै लाग्न सक्छ।",
    "officeHoursNe": "काठमाडौँ, ललितपुर र भक्तपुरका जिल्ला प्रशासन कार्यालय: सोमबारदेखि शुक्रबार, बिहान ९:०० बजे - बेलुका ५:०० बजे (कार्यालयबाट प्रकाशित समय)।",
    "counterNe": "जिल्ला प्रशासन कार्यालयको नागरिकता इकाई / नागरिकता काउन्टर। सोधपुछ डेस्कमा सोध्नुहोस्।",
    "estimatedTimeNe": "वडा सिफारिस र कागजात पूरा भएपछि सामान्यतया केही घण्टा।",
    "commonMistakesNe": [
      "जन्म प्रमाणपत्र, शैक्षिक प्रमाणपत्र र बाबुआमाको नागरिकतामा नाम वा जन्म मिति फरक परेको।",
      "वडा सिफारिसमा हस्ताक्षर नभएको वा फोटो वडा कार्यालयले प्रमाणित नगरेको।",
      "सनाखतका लागि बाबुआमा वा साक्षी उपस्थित नभएको।",
      "फोटोकपी नल्याइएको। हरेक सक्कल कागजातको फोटोकपी चाहिन्छ।",
      "फोटोको आकार, पृष्ठभूमि वा चस्मा नलगाउने सर्त पूरा नभएको।"
    ]
  },
  {
    "slug": "passport",
    "icon": "🛂",
    "category": "Travel",
    "titleEn": "Passport (New / Renewal)",
    "titleNe": "राहदानी (नयाँ / नवीकरण)",
    "descEn": "Apply online for an ePassport, then visit the enrollment centre for document verification, fee payment, photo and biometrics.",
    "descNe": "अनलाइन ePassport फाराम भरेपछि कागजात रुजु, शुल्क भुक्तानी, फोटो र बायोमेट्रिकका लागि दर्ता केन्द्रमा जानुहोस्।",
    "eligibility": "Nepali citizen with a citizenship certificate. Minors apply with a minor ID card / birth registration and parents' citizenship as applicable.",
    "steps": [
      {
        "en": "Fill the online pre-enrollment form at online.nepalpassport.gov.np. Choose an enrollment centre and appointment, and save/print the form with barcode and QR code.",
        "ne": "online.nepalpassport.gov.np मा अनलाइन pre-enrollment फाराम भर्नुहोस्। दर्ता केन्द्र र मिति छानी बारकोड र QR कोडसहितको फाराम प्रिन्ट वा मोबाइलमा सुरक्षित गर्नुहोस्।"
      },
      {
        "en": "Visit the chosen enrollment centre with the form and all required originals.",
        "ne": "छानिएको दर्ता केन्द्रमा फाराम र सबै आवश्यक सक्कल कागजात लिएर जानुहोस्।"
      },
      {
        "en": "At the centre: form verification, revenue payment, then registration (photo and biometrics).",
        "ne": "केन्द्रमा: फाराम रुजु, राजस्व भुक्तानी, त्यसपछि दर्ता (फोटो र जैविक विवरण)।"
      },
      {
        "en": "After the passport is ready, an email/SMS notification is sent. Collect it from the same enrolment centre with the required documents.",
        "ne": "राहदानी तयार भएपछि इमेल/एसएमएस सूचना आउँछ। आवश्यक कागजातसहित त्यही दर्ता केन्द्रबाट संकलन गर्नुहोस्।"
      }
    ],
    "documents": [
      {
        "nameEn": "Pre-enrollment form with barcode and QR code (printed preferred; digital copy accepted, not a screenshot)",
        "nameNe": "बारकोड र QR कोडसहितको pre-enrollment फाराम",
        "type": "Original",
        "note": "A screenshot is not accepted.",
        "noteNe": "स्क्रिनसट स्वीकार गरिँदैन।"
      },
      {
        "nameEn": "Original Nepali citizenship certificate",
        "nameNe": "नेपाली नागरिकता प्रमाणपत्रको सक्कल प्रति",
        "type": "Original",
        "note": "For minors: minor ID card + parents' citizenship copies as required.",
        "noteNe": "नाबालकका लागि: नाबालक परिचयपत्र र आवश्यक अनुसार बाबुआमाको नागरिकता प्रतिलिपि।"
      },
      {
        "nameEn": "Current passport (original), if renewing",
        "nameNe": "हालको राहदानी (सक्कल), नवीकरण भए",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "National ID card, or proof of National ID application with number",
        "nameNe": "राष्ट्रिय परिचयपत्र वा आवेदन गरी नम्बर सहित प्राप्त कागजात",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Bank voucher or cash receipt for the passport fee",
        "nameNe": "राजस्व दस्तुर बुझाएको बैंक भौचर वा नगद रसिद",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Additional documents as applicable (name/DOB mismatch, marriage, divorce, pension, etc.)",
        "nameNe": "आवश्यकता अनुसार थप कागजात (नाम/जन्ममिति फरक, विवाह, सम्बन्धविच्छेद, पेन्सन आदि)",
        "type": "As required",
        "note": ""
      }
    ],
    "fee": "34 pages: Rs 12,000; 66 pages: Rs 20,000. Under 10 years: Rs 9,500 / Rs 14,500. Lost/damaged: Rs 17,000 / Rs 25,000 (minors: Rs 14,500 / Rs 19,500). Official error: free. Source: Department of Passports fee page.",
    "officeHours": "Department of Passports, Tripureshwor: Monday-Friday, 9:00 AM - 4:00 PM (as published).",
    "counter": "Online pre-enrollment first; at the centre go through form verification → revenue payment → registration (photo and biometrics).",
    "estimatedTime": "Apply online and visit the centre for biometrics; the collection date is sent by email or SMS.",
    "commonMistakes": [
      "Coming without the pre-enrollment form, or showing a screenshot instead of the full form.",
      "Name or date of birth differs from the citizenship certificate; bring the extra proof required.",
      "Forgetting the National ID card or the National ID application slip.",
      "Paying outside the official bank/counter. Always keep the receipt.",
      "Renewing a lost/damaged passport without the extra documents and fee."
    ],
    "officialSource": "https://nepalpassport.gov.np/process/-41",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "नागरिकता प्रमाणपत्र भएका नेपाली नागरिक। नाबालकले नाबालक परिचयपत्र / जन्म दर्ता र आवश्यक अनुसार बाबुआमाको नागरिकतासहित आवेदन दिनुपर्छ।",
    "feeNe": "३४ पृष्ठ: रु. १२,०००; ६६ पृष्ठ: रु. २०,०००। १० वर्षमुनिका: रु. ९,५०० / रु. १४,५००। हराएको/बिग्रिएको: रु. १७,००० / रु. २५,००० (नाबालक: रु. १४,५०० / रु. १९,५००)। कार्यालयको त्रुटि भए निःशुल्क। स्रोत: राहदानी विभागको शुल्क पृष्ठ।",
    "officeHoursNe": "राहदानी विभाग, त्रिपुरेश्वर: सोमबारदेखि शुक्रबार, बिहान ९:०० बजे - दिउँसो ४:०० बजे (प्रकाशित समय)।",
    "counterNe": "पहिले अनलाइन पूर्व-दर्ता गर्नुहोस्; केन्द्रमा फारम प्रमाणीकरण, राजस्व भुक्तानी र दर्ता (फोटो र बायोमेट्रिक्स) गर्नुहोस्।",
    "estimatedTimeNe": "अनलाइन आवेदन गरी बायोमेट्रिक्सका लागि केन्द्रमा जानुहोस्; संकलन मिति इमेल वा SMS मार्फत पठाइन्छ।",
    "commonMistakesNe": [
      "पूर्व-दर्ता फारम नलिई आउनु वा पूरा फारमको सट्टा स्क्रिनसट देखाउनु।",
      "नागरिकतासँग नाम वा जन्म मिति मिल्न नआएमा आवश्यक अतिरिक्त प्रमाण नल्याउनु।",
      "राष्ट्रिय परिचयपत्र वा राष्ट्रिय परिचयपत्र आवेदन पर्ची बिर्सनु।",
      "आधिकारिक बैंक/काउन्टर बाहिर तिर्नु। सधैँ रसिद राख्नुहोस्।",
      "हराएको/बिग्रिएको राहदानी नवीकरण गर्दा आवश्यक अतिरिक्त कागजात र शुल्क नबुझाउनु।"
    ]
  },
  {
    "slug": "license-renewal",
    "icon": "🚗",
    "category": "Transport",
    "titleEn": "Driving Licence Renewal",
    "titleNe": "सवारी चालक अनुमति पत्र नवीकरण",
    "descEn": "Renew your electronic driving licence online through your province's EDLVRS system or at your Transport Management Office.",
    "descNe": "प्रादेशिक EDLVRS प्रणालीबाट अनलाइन वा यातायात व्यवस्था कार्यालयमा गई विद्युतीय सवारी चालक अनुमति पत्र नवीकरण गर्नुहोस्।",
    "eligibility": "Existing driving licence holder. Renewal fees, validity and late fines are set by the province; apply as your licence approaches or passes its expiry date.",
    "steps": [
      {
        "en": "Apply online through your province's EDLVRS / DoTM system (since 2083/04/01, licence services and payment are available online) or visit the Transport Management Office.",
        "ne": "आफ्नो प्रदेशको EDLVRS / DoTM प्रणालीबाट अनलाइन आवेदन गर्नुहोस् (यातायात व्यवस्था विभागको सूचना अनुसार २०८३/०४/०१ देखि अनलाइन सेवा र राजस्व भुक्तानी उपलब्ध) वा यातायात व्यवस्था कार्यालय जानुहोस्।"
      },
      {
        "en": "Complete the form and attach/upload the required documents (old licence, citizenship copy, photo, health certificate where required).",
        "ne": "फाराम भरी आवश्यक कागजात (पुरानो लाइसेन्स, नागरिकता प्रतिलिपि, फोटो, आवश्यक भए स्वास्थ्य प्रमाणपत्र) संलग्न/अपलोड गर्नुहोस्।"
      },
      {
        "en": "Pay the renewal fee online or at the designated bank/counter and keep the receipt.",
        "ne": "नवीकरण शुल्क अनलाइन वा तोकिएको बैंक/काउन्टरमा बुझाई रसिद सुरक्षित राख्नुहोस्।"
      },
      {
        "en": "Complete photo/biometric/health verification as directed by the portal or office, then collect the smart licence or follow the delivery instructions.",
        "ne": "पोर्टल वा कार्यालयको निर्देशन अनुसार फोटो/बायोमेट्रिक/स्वास्थ्य प्रक्रिया पूरा गरी स्मार्ट लाइसेन्स संकलन वा डेलिभरी निर्देशन पालना गर्नुहोस्।"
      }
    ],
    "documents": [
      {
        "nameEn": "Existing driving licence (original)",
        "nameNe": "हालको सवारी चालक अनुमति पत्र (सक्कल)",
        "type": "Original",
        "note": "Bring the old card.",
        "noteNe": "पुरानो कार्ड ल्याउनुहोस्।"
      },
      {
        "nameEn": "Citizenship certificate copy",
        "nameNe": "नागरिकता प्रमाणपत्रको प्रतिलिपि",
        "type": "Photocopy",
        "note": "Some provinces require the National ID.",
        "noteNe": "केही प्रदेशले राष्ट्रिय परिचयपत्र माग्छन्।"
      },
      {
        "nameEn": "Recent passport-size photographs",
        "nameNe": "हालसालै खिचिएको पासपोर्ट साइज फोटो",
        "type": "Original",
        "note": "As requested by the portal/office.",
        "noteNe": "पोर्टल/कार्यालयले माग गरे अनुसार।"
      },
      {
        "nameEn": "Health certificate from a recognised doctor",
        "nameNe": "सरकारद्वारा मान्यता प्राप्त चिकित्सकको स्वास्थ्य प्रमाणपत्र",
        "type": "Original",
        "note": "Where required for renewal.",
        "noteNe": "नवीकरणका लागि आवश्यक भएमा।"
      },
      {
        "nameEn": "Fee payment receipt / bank voucher",
        "nameNe": "शुल्क भुक्तानी रसिद / बैंक भौचर",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Additional documents for new category or lost/damaged licence",
        "nameNe": "नयाँ वर्ग थप वा हराएको/च्यातिएको लाइसेन्सका लागि थप कागजात",
        "type": "As required",
        "note": ""
      }
    ],
    "fee": "Bagmati Province fiscal year 2083/84 rates (from Shrawan 1): renewal and licence fee: A (motorcycle/scooter) Rs 3,000; B/C/D (car/jeep/van, tempo, power tiller) Rs 4,000; E/F (tractor, minibus/mini truck) Rs 5,000; G/H/I/J heavy vehicles Rs 6,000. Adding a new class: Rs 1,000 (A-F), Rs 2,000 (G-J). Fees differ by province; confirm with your office.",
    "officeHours": "Transport Management Office, Ekantakuna: Sunday-Thursday, 10:00 AM - 5:00 PM (as published). Confirm other offices.",
    "counter": "Complete the online EDLVRS/Antaryaan application first, then use the licence counter at the Transport Management Office for verification/biometrics.",
    "estimatedTime": "Online application plus office verification; smart-card printing and delivery timing varies. Check the portal and office.",
    "commonMistakes": [
      "Paying an agent instead of the official online/bank counter.",
      "Late renewal: the province sets the late fine.",
      "Missing the health certificate or photo where required.",
      "Using the wrong province's portal or fee schedule."
    ],
    "officialSource": "https://dotm.gov.np/content/106/driver-s-license/",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "सवारी चालक अनुमति पत्र भएका व्यक्ति। नवीकरण शुल्क, म्याद र बिलम्ब जरिवाना प्रदेशले तोक्छ; अनुमति पत्रको म्याद नजिकिँदै वा सकिँदै गर्दा आवेदन दिनुहोस्।",
    "feeNe": "बागमती प्रदेश आर्थिक वर्ष २०८३/८४ (श्रावण १ देखि): नवीकरण र लाइसेन्स शुल्क: A (मोटरसाइकल/स्कुटर) रु. ३,०००; B/C/D (कार/जिप/भ्यान, टेम्पो, पावर टिलर) रु. ४,०००; E/F (ट्र्याक्टर, मिनीबस/मिनी ट्रक) रु. ५,०००; G/H/I/J ठूला सवारी रु. ६,०००। नयाँ वर्ग थप्न: रु. १,००० (A-F), रु. २,००० (G-J)। प्रदेश अनुसार शुल्क फरक हुन्छ; आफ्नो कार्यालयमा पुष्टि गर्नुहोस्।",
    "officeHoursNe": "यातायात व्यवस्था कार्यालय, एकान्तकुना: आइतबारदेखि बिहीबार, बिहान १०:०० बजे - बेलुका ५:०० बजे (प्रकाशित समय)। अन्य कार्यालयको समय पुष्टि गर्नुहोस्।",
    "counterNe": "पहिले अनलाइन EDLVRS/Antaryaan आवेदन पूरा गर्नुहोस्, त्यसपछि प्रमाणीकरण/बायोमेट्रिक्सका लागि यातायात व्यवस्था कार्यालयको लाइसेन्स काउन्टरमा जानुहोस्।",
    "estimatedTimeNe": "अनलाइन आवेदन र कार्यालय प्रमाणीकरण; स्मार्ट कार्ड छाप्ने र वितरण गर्ने समय फरक पर्न सक्छ। पोर्टल र कार्यालयमा जाँच गर्नुहोस्।",
    "commonMistakesNe": [
      "आधिकारिक अनलाइन/बैंक काउन्टरको सट्टा एजेन्टलाई पैसा दिनु।",
      "बिलम्ब नवीकरण: प्रदेशले बिलम्ब जरिवाना तोक्छ।",
      "आवश्यक परेको स्वास्थ्य प्रमाणपत्र वा फोटो नहुनु।",
      "गलत प्रदेशको पोर्टल वा शुल्क दर प्रयोग गर्नु।"
    ]
  },
  {
    "slug": "malpot",
    "icon": "🏞️",
    "category": "Land",
    "titleEn": "Land Registration (Malpot)",
    "titleNe": "घरजग्गा दर्ता (मालपोत)",
    "descEn": "Register a land or house transfer (name transfer / likhat) at the Land Reform and Land Revenue Office (Malpot).",
    "descNe": "भूमिसुधार तथा मालपोत कार्यालयमा घरजग्गा नामसारी (दर्ता) गर्नुहोस्।",
    "eligibility": "Buyer, seller or legal heir with a valid land ownership certificate (lalpurja) and supporting documents. Inheritance, partition and gift transfers have their own requirements.",
    "steps": [
      {
        "en": "Confirm the land record, current-year land revenue (tirou) and any dues; get a recent certified cadastral map (napi naksa) if needed.",
        "ne": "जग्गा अभिलेख, चालु आर्थिक वर्षको मालपोत (तिरो) र बाँकी रकम पक्का गर्नुहोस्; आवश्यक भए हालसालै प्रमाणित नापी नक्सा लिनुहोस्।"
      },
      {
        "en": "Prepare the transfer deed (kararnama) / application with the buyer and seller (or legal heirs), witnesses and the prescribed forms.",
        "ne": "खरिदकर्ता र बिक्रेता (वा कानूनी हकवाला), साक्षी सहित करारनामा/निवेदन र तोकिएका फाराम तयार गर्नुहोस्।"
      },
      {
        "en": "For a sale transfer, obtain the capital gains tax clearance from the Inland Revenue Office where applicable.",
        "ne": "बिक्रीबाट हस्तान्तरण भए लागू हुने अवस्थामा आन्तरिक राजस्व कार्यालयबाट पूँजीगत लाभ करको प्रमाण लिनुहोस्।"
      },
      {
        "en": "Submit the application with original lalpurja, current tax receipt, map, citizenship documents and fee at the Land Revenue Office; keep the receipt.",
        "ne": "सक्कल लालपुर्जा, चालु तिरो रसिद, नक्सा, नागरिकता कागजात र शुल्कसहित मालपोत कार्यालयमा निवेदन बुझाई रसिद राख्नुहोस्।"
      },
      {
        "en": "Complete verification (sarjamin) if required, then collect the updated land record/lalpurja.",
        "ne": "आवश्यक भए सर्जमिन/रुजु प्रक्रिया पूरा गरी अद्यावधिक जग्गा अभिलेख/लालपुर्जा लिनुहोस्।"
      }
    ],
    "documents": [
      {
        "nameEn": "Original land ownership certificate (lalpurja)",
        "nameNe": "जग्गाधनी प्रमाणपत्र (लालपुर्जा) सक्कल",
        "type": "Original",
        "note": "Current owner's copy.",
        "noteNe": "हालको धनीको प्रति।"
      },
      {
        "nameEn": "Current fiscal year land revenue/tax receipt (tirou)",
        "nameNe": "चालु आर्थिक वर्षको मालपोत/तिरो रसिद",
        "type": "Original",
        "note": "Or tax assessment approval.",
        "noteNe": "वा कर निर्धारण स्वीकृति।"
      },
      {
        "nameEn": "Recent certified cadastral map (napi naksa) and field-book copy",
        "nameNe": "हालसालै प्रमाणित नापी नक्सा र फिल्डबुक प्रतिलिपि",
        "type": "Photocopy",
        "note": "As required by the office.",
        "noteNe": "कार्यालयले माग गरे अनुसार।"
      },
      {
        "nameEn": "Citizenship certificate copies of both parties and witnesses",
        "nameNe": "दुवै पक्ष र साक्षीको नागरिकता प्रमाणपत्रको प्रतिलिपि",
        "type": "Photocopy",
        "note": ""
      },
      {
        "nameEn": "Transfer deed (kararnama); for inheritance: death/relationship proof or court order where applicable",
        "nameNe": "हस्तान्तरण करारनामा; वंशीय हकका लागि मृत्यु/नाता प्रमाण वा अदालतको आदेश",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Capital gains tax clearance (for sale transfers, where applicable)",
        "nameNe": "पूँजीगत लाभ करको प्रमाण (बिक्री हस्तान्तरणमा, लागू भए)",
        "type": "Original",
        "note": "From the Inland Revenue Office.",
        "noteNe": "आन्तरिक राजस्व कार्यालयबाट।"
      },
      {
        "nameEn": "Photos and registration fee payment voucher",
        "nameNe": "फोटो र दर्ता शुल्क भुक्तानी भौचर",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Ward/local-level recommendation where required by the office",
        "nameNe": "कार्यालयले मागेको अवस्थामा वडा/स्थानीय तहको सिफारिस",
        "type": "Original",
        "note": ""
      }
    ],
    "fee": "The registration fee is a percentage of the land value set by the province/local level. Example: Gandaki Province's fiscal year 2083/84 economic bill lists 5% (metropolitan/sub-metropolitan) and 4% (municipality/rural municipality) for house-and-land deeds. Service fees and capital gains tax apply separately. Confirm the current rate at your Land Revenue Office.",
    "officeHours": "Call your Land Revenue Office or check its official website for current office hours; hours can vary.",
    "counter": "Likhat / name-transfer (registration) section at the Land Revenue Office. Ask at the enquiry desk with your lalpurja.",
    "estimatedTime": "Varies with document completeness, tax clearance and office queue; confirm at the office.",
    "commonMistakes": [
      "Unpaid land tax or missing current-year tirou receipt.",
      "Name/land details differ between the lalpurja, map and citizenship certificate.",
      "Selling/buying without a written deed or capital gains tax clearance.",
      "Paying an agent extra instead of the official counter. Always take the receipt.",
      "Not checking whether sarjamin or a map correction is required."
    ],
    "officialSource": "https://dolma.gov.np/",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "लालपुर्जा र सहयोगी कागजात भएका खरिदकर्ता, बिक्रेता वा कानुनी उत्तराधिकारी। अंश, बाँडफाँट र बकस हस्तान्तरणका आफ्नै आवश्यकताहरू हुन्छन्।",
    "feeNe": "दर्ता शुल्क प्रदेश/स्थानीय तहले तोकेको जग्गा मूल्यको प्रतिशत हो। उदाहरण: गण्डकी प्रदेशको आर्थिक वर्ष २०८३/८४ को आर्थिक विधेयकमा घरजग्गा लिखतका लागि ५% (महानगर/उपमहानगर) र ४% (नगरपालिका/गाउँपालिका) उल्लेख छ। सेवा शुल्क र पूँजीगत लाभकर छुट्टै लाग्छ। हालको दर मालपोत कार्यालयमा पुष्टि गर्नुहोस्।",
    "officeHoursNe": "हालको कार्यालय समयका लागि मालपोत कार्यालयमा फोन गर्नुहोस् वा आधिकारिक वेबसाइट हेर्नुहोस्; समय फरक हुन सक्छ।",
    "counterNe": "मालपोत कार्यालयको लिखत / नामसारी (दर्ता) शाखा। लालपुर्जा लिएर सोधपुछ डेस्कमा सोध्नुहोस्।",
    "estimatedTimeNe": "कागजात पूरा भएको, कर फछ्र्यौट भएको र कार्यालयको लाइन अनुसार फरक पर्छ; कार्यालयमा पुष्टि गर्नुहोस्।",
    "commonMistakesNe": [
      "जग्गा कर नतिरेको वा चालू आर्थिक वर्षको तिरो रसिद नभएको।",
      "लालपुर्जा, नक्सा र नागरिकतामा नाम/जग्गा विवरण नमिलेको।",
      "लिखित लिखत वा पूँजीगत लाभकर फछ्र्यौट बिना बिक्री/खरिद गर्नु।",
      "आधिकारिक काउन्टरको सट्टा एजेन्टलाई अतिरिक्त पैसा दिनु। सधैँ रसिद लिनुहोस्।",
      "सर्जमिन वा नक्सा सुधार आवश्यक छ वा छैन जाँच नगर्नु।"
    ]
  },
  {
    "slug": "ward-recommendation",
    "icon": "🏘️",
    "category": "Local",
    "titleEn": "Ward Recommendation (Sifaris)",
    "titleNe": "वडा सिफारिस",
    "descEn": "Get a recommendation letter from your ward office for citizenship, passport, school, job, residence and other paperwork.",
    "descNe": "नागरिकता, राहदानी, विद्यालय, जागिर, बसोबास लगायतका कामका लागि वडा कार्यालयबाट सिफारिस पत्र लिनुहोस्।",
    "eligibility": "Any resident of the ward needing a recommendation. The exact documents and fee depend on the purpose and the local level's citizen charter.",
    "steps": [
      {
        "en": "Check your ward office's citizen charter / fee list for the exact recommendation type you need.",
        "ne": "आफूलाई चाहिएको सिफारिसको प्रकारका लागि वडा कार्यालयको नागरिक वडापत्र/दररेट हेर्नुहोस्।"
      },
      {
        "en": "Write an application stating the purpose and submit it with the required documents (citizenship, proof of address, photos, etc.).",
        "ne": "प्रयोजन खुल्ने निवेदन लेखी नागरिकता, ठेगानाको प्रमाण, फोटो लगायत आवश्यक कागजातसहित बुझाउनुहोस्।"
      },
      {
        "en": "If verification (sarjamin) is needed, provide witnesses and their citizenship copies; the ward may visit or verify.",
        "ne": "सर्जमिन आवश्यक भए साक्षी र निजको नागरिकता प्रतिलिपि उपलब्ध गराउनुहोस्; वडाले स्थलगत रुजु गर्न सक्छ।"
      },
      {
        "en": "Pay the ward fee (if any) and collect the recommendation, usually the same day, or within 3 days if sarjamin is required.",
        "ne": "वडा शुल्क (भए) बुझाई सिफारिस लिनुहोस्। प्रायः सोही दिन, सर्जमिन भए बढीमा ३ दिनभित्र।"
      }
    ],
    "documents": [
      {
        "nameEn": "Application letter stating the purpose",
        "nameNe": "प्रयोजन खुल्ने निवेदन पत्र",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Citizenship certificate copy",
        "nameNe": "नागरिकता प्रमाणपत्रको प्रतिलिपि",
        "type": "Photocopy",
        "note": "Original may be shown for verification.",
        "noteNe": "प्रमाणीकरणका लागि सक्कल देखाउन सकिन्छ।"
      },
      {
        "nameEn": "Proof of permanent residence: lalpurja/current land tax receipt, or rent agreement and landlord verification if renting",
        "nameNe": "स्थायी बसोबासको प्रमाण: लालपुर्जा/चालु मालपोत रसिद, वा भाडामा बसे घरबहाल सम्झौता र घरधनीको सनाखत",
        "type": "Photocopy",
        "note": ""
      },
      {
        "nameEn": "Passport-size photo(s) as required by the recommendation type",
        "nameNe": "सिफारिसको प्रकार अनुसार आवश्यक पासपोर्ट साइज फोटो",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "For citizenship recommendation: parents' citizenship copies, birth registration certificate; for married women: husband's citizenship and marriage registration",
        "nameNe": "नागरिकता सिफारिसका लागि: आमा-बाबुको नागरिकता प्रतिलिपि, जन्म दर्ता; विवाहित महिलाका लागि पतिको नागरिकता र विवाह दर्ता",
        "type": "Photocopy",
        "note": ""
      },
      {
        "nameEn": "Migration certificate (basaai sarai) if you have moved",
        "nameNe": "बसाइँ सराई गरी आएको भए बसाइँ सराई दर्ता प्रमाणपत्र",
        "type": "Photocopy",
        "note": ""
      },
      {
        "nameEn": "Witnesses' citizenship copies if verification (sarjamin) is required",
        "nameNe": "सर्जमिन आवश्यक भए साक्षीको नागरिकता प्रतिलिपि",
        "type": "Photocopy",
        "note": ""
      }
    ],
    "fee": "Set by your local level. Examples (fiscal year 2083/84): Rs 200 for a personal-details recommendation in Siddhalek Rural Municipality; Rs 500 for personal-details and Rs 600 for land name-transfer recommendation at Lalitpur Metropolitan City Ward 3. Check your ward's current rate.",
    "officeHours": "Check your ward office notice or municipality website; hours vary by local level.",
    "counter": "Ward office: ward secretary / recommendation desk. Some wards accept applications online.",
    "estimatedTime": "Usually the same day; up to 3 days if sarjamin (site verification) is required (Lalitpur Ward 3 citizen charter).",
    "commonMistakes": [
      "Wrong ward/municipality. Apply at the ward of your permanent address.",
      "Application does not clearly state the purpose.",
      "Missing current-year land tax receipt or proof of residence.",
      "Not bringing witnesses when sarjamin is required.",
      "Assuming every ward charges the same fee. Local levels set their own rates."
    ],
    "officialSource": "https://lmcityward3.com/nagarik-badapatra-part-1",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "सिफारिस आवश्यक पर्ने वडाका कुनै पनि बासिन्दा। कागजात र शुल्क प्रयोजन र स्थानीय तहको नागरिक बडापत्र अनुसार फरक हुन्छ।",
    "feeNe": "स्थानीय तहले तोक्छ। उदाहरण (आर्थिक वर्ष २०८३/८४): सिद्धलेक गाउँपालिकामा व्यक्तिगत विवरण सिफारिस रु. २००; ललितपुर महानगरपालिका वडा ३ मा व्यक्तिगत विवरण रु. ५०० र जग्गा नामसारी सिफारिस रु. ६००। आफ्नो वडाको हालको दर हेर्नुहोस्।",
    "officeHoursNe": "वडा कार्यालयको सूचना वा नगरपालिकाको वेबसाइट हेर्नुहोस्; स्थानीय तह अनुसार समय फरक पर्छ।",
    "counterNe": "वडा कार्यालय: वडा सचिव / सिफारिस डेस्क। केही वडाले अनलाइन आवेदन लिन्छन्।",
    "estimatedTimeNe": "सामान्यतया सोही दिन; सर्जमिन (स्थलगत जाँच) आवश्यक भएमा बढीमा ३ दिन (ललितपुर वडा ३ नागरिक बडापत्र)।",
    "commonMistakesNe": [
      "गलत वडा/नगरपालिकामा आवेदन दिनु। स्थायी ठेगानाको वडामा आवेदन दिनुहोस्।",
      "आवेदनमा प्रयोजन स्पष्ट नलेख्नु।",
      "चालू वर्षको जग्गा कर रसिद वा बासस्थानको प्रमाण नहुनु।",
      "सर्जमिन आवश्यक परे साक्षी नल्याउनु।",
      "हरेक वडाले एउटै शुल्क लिन्छ भन्ने ठान्नु। स्थानीय तहले आफ्नै दर तोक्छ।"
    ]
  },
  {
    "slug": "pan",
    "icon": "🧾",
    "category": "Tax",
    "titleEn": "PAN Registration",
    "titleNe": "स्थायी लेखा नम्बर (PAN) दर्ता",
    "descEn": "Register for a Permanent Account Number (PAN) online through the IRD taxpayer portal or at your Inland Revenue Office.",
    "descNe": "आन्तरिक राजस्व विभागको करदाता पोर्टलबाट अनलाइन वा आन्तरिक राजस्व कार्यालयमा गई स्थायी लेखा नम्बर (PAN) दर्ता गर्नुहोस्।",
    "eligibility": "Nepali citizens (individual or business), foreigners with a valid passport or consular ID, and other eligible taxpayers under Inland Revenue Department rules.",
    "steps": [
      {
        "en": "Apply online through the IRD taxpayer portal (taxpayerportalb.ird.gov.np) or get the PAN application form from ird.gov.np / your Inland Revenue Office.",
        "ne": "आन्तरिक राजस्व विभागको करदाता पोर्टल (taxpayerportalb.ird.gov.np) बाट अनलाइन वा ird.gov.np/आन्तरिक राजस्व कार्यालयबाट PAN आवेदन फाराम लिनुहोस्।"
      },
      {
        "en": "For an individual: provide name, surname, permanent address, father's name, date of birth and citizenship/national ID number.",
        "ne": "व्यक्तिका लागि: नाम, थर, स्थायी ठेगाना, बाबुको नाम, जन्ममिति र नागरिकता/राष्ट्रिय परिचयपत्र नम्बर खुलाउनुहोस्।"
      },
      {
        "en": "Attach a copy of the citizenship certificate (or passport/consular ID for foreign nationals), two passport-size photos, and business documents for a business PAN.",
        "ne": "नागरिकता प्रमाणपत्रको प्रतिलिपि (विदेशी नागरिकका लागि राहदानी/कुटनैतिक नियोगको परिचयपत्र), दुई प्रति फोटो र व्यावसायिक PAN का लागि व्यवसायका कागजात संलग्न गर्नुहोस्।"
      },
      {
        "en": "Submit online or at the Inland Revenue Office / Taxpayer Service Office and save the submission number.",
        "ne": "अनलाइन वा आन्तरिक राजस्व कार्यालय/करदाता सेवा कार्यालयमा बुझाई submission number सुरक्षित राख्नुहोस्।"
      },
      {
        "en": "Complete verification and obtain the PAN card/registration as directed.",
        "ne": "रुजु प्रक्रिया पूरा गरी निर्देशन अनुसार PAN कार्ड/दर्ता प्रमाण प्राप्त गर्नुहोस्।"
      }
    ],
    "documents": [
      {
        "nameEn": "Citizenship certificate copy (front and back)",
        "nameNe": "नागरिकता प्रमाणपत्रको प्रतिलिपि (अगाडि र पछाडि)",
        "type": "Photocopy",
        "note": "Foreigners: passport or ID issued by the diplomatic mission.",
        "noteNe": "विदेशी: पासपोर्ट वा कूटनीतिक नियोगले दिएको परिचयपत्र।"
      },
      {
        "nameEn": "Two passport-size photographs",
        "nameNe": "दुई प्रति पासपोर्ट साइज फोटो",
        "type": "Original",
        "note": "For an individual applicant.",
        "noteNe": "व्यक्तिगत आवेदकका लागि।"
      },
      {
        "nameEn": "Proof of office/business address: office map and rent agreement if rented, or ownership proof",
        "nameNe": "कार्यालय/व्यवसायको ठेगानाको प्रमाण: कार्यालयको नक्सा र भाडामा बसे घरबहाल सम्झौता, वा आफ्नै भए मालिकाना प्रमाण",
        "type": "Photocopy",
        "note": "For a business PAN.",
        "noteNe": "व्यवसाय PAN का लागि।"
      },
      {
        "nameEn": "Business registration certificate, PAN application form and other documents requested by the IRD",
        "nameNe": "व्यवसाय दर्ता प्रमाणपत्र, PAN आवेदन फाराम र आन्तरिक राजस्व विभागले मागेका अन्य कागजात",
        "type": "Original/Photocopy",
        "note": "As applicable.",
        "noteNe": "लागू हुने अनुसार।"
      },
      {
        "nameEn": "Personal details: father's name, date of birth, permanent address, professional certificate if applicable",
        "nameNe": "व्यक्तिगत विवरण: बाबुको नाम, जन्ममिति, स्थायी ठेगाना, लागू भए पेशागत प्रमाणपत्र",
        "type": "Information",
        "note": ""
      },
      {
        "nameEn": "Not required: tax clearance certificate or old income returns (per Inland Revenue Department guidance)",
        "nameNe": "आवश्यक पर्दैन: कर चुक्ता प्रमाणपत्र वा पुरानो आय विवरण (आन्तरिक राजस्व विभागको निर्देशन अनुसार)",
        "type": "Not required",
        "note": ""
      }
    ],
    "fee": "Free. The Inland Revenue Department charges no fee for PAN registration.",
    "officeHours": "Check ird.gov.np for current office hours and the list of Inland Revenue Offices.",
    "counter": "Apply online via the IRD taxpayer portal (taxpayerportalb.ird.gov.np) or use the PAN / taxpayer service counter at an Inland Revenue Office.",
    "estimatedTime": "Online submission is quick; PAN card/registration collection timing depends on IRD office processing.",
    "commonMistakes": [
      "Name or address differs from the citizenship certificate.",
      "Business PAN without an office map or rent agreement.",
      "Paying a middleman. PAN registration is free.",
      "Not saving the online submission number."
    ],
    "officialSource": "https://ird.gov.np/faq/",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "नेपाली नागरिक (व्यक्ति वा व्यवसाय), मान्य पासपोर्ट वा कन्सुलर परिचयपत्र भएका विदेशी र आन्तरिक राजस्व विभागको नियमअनुसार अन्य योग्य करदाता।",
    "feeNe": "निःशुल्क। आन्तरिक राजस्व विभागले PAN दर्ताका लागि कुनै शुल्क लिँदैन।",
    "officeHoursNe": "हालको कार्यालय समय र आन्तरिक राजस्व कार्यालयको सूचीका लागि ird.gov.np हेर्नुहोस्।",
    "counterNe": "आन्तरिक राजस्व करदाता पोर्टल (taxpayerportalb.ird.gov.np) मार्फत अनलाइन आवेदन गर्नुहोस् वा आन्तरिक राजस्व कार्यालयको PAN / करदाता सेवा काउन्टरमा जानुहोस्।",
    "estimatedTimeNe": "अनलाइन आवेदन छिटो हुन्छ; PAN कार्ड/दर्ता संकलन समय आन्तरिक राजस्व कार्यालयको प्रक्रियामा निर्भर हुन्छ।",
    "commonMistakesNe": [
      "नागरिकतासँग नाम वा ठेगाना नमिलेको।",
      "कार्यालयको नक्सा वा भाडा सम्झौता बिना व्यवसाय PAN।",
      "मध्यस्थकर्तालाई पैसा दिनु। PAN दर्ता निःशुल्क हो।",
      "अनलाइन आवेदन नम्बर सुरक्षित नराख्नु।"
    ],
    "onlinePortal": "https://taxpayerportalb.ird.gov.np/"
  },
  {
    "slug": "birth-registration",
    "icon": "👶",
    "category": "Local",
    "titleEn": "Birth Registration",
    "titleNe": "जन्म दर्ता",
    "descEn": "Register a child's birth at the ward office within 35 days. It is free if registered on time; a late fee applies afterwards.",
    "descNe": "बच्चा जन्मिएको ३५ दिनभित्र वडा कार्यालयमा जन्म दर्ता गराउनुहोस्, समयमै गरे निःशुल्क; त्यसपछि बिलम्ब शूल्क लाग्छ।",
    "eligibility": "Parents/guardians of a newborn. A parent or an adult family member (18+) can be the informant. Register at the ward office of permanent residence or where the birth occurred.",
    "steps": [
      {
        "en": "Visit the ward office (local registrar) of your permanent address or where the birth occurred within 35 days.",
        "ne": "बच्चा जन्मिएको ३५ दिनभित्र स्थायी ठेगाना वा जन्म भएको स्थानको वडा कार्यालय (स्थानीय पञ्जिकाधिकारी) मा जानुहोस्।"
      },
      {
        "en": "Submit the birth registration form with the parent's citizenship copy and birth proof (hospital birth certificate or vaccination card).",
        "ne": "जन्म दर्ता फारामसहित आमा/बाबुको नागरिकता प्रतिलिपि र जन्मको प्रमाण (स्वास्थ्य संस्थाको जन्म प्रमाणपत्र वा खोप कार्ड) बुझाउनुहोस्।"
      },
      {
        "en": "For a home birth, bring the vaccination card. If parent details are missing, bring the court order/police report/HRC report as applicable.",
        "ne": "घरमा जन्म भए खोप कार्ड ल्याउनुहोस्। बाबु/आमाको विवरण नभए अदालतको आदेश/प्रहरी प्रतिवेदन/मानव अधिकार आयोगको प्रतिवेदन लागू अनुसार ल्याउनुहोस्।"
      },
      {
        "en": "Pay the late fee if more than 35 days have passed; collect the birth registration certificate and check the details before leaving.",
        "ne": "३५ दिन नाघेको भए बिलम्ब शुल्क बुझाउनुहोस्; जन्म दर्ता प्रमाणपत्र लिई विवरण रुजु गर्नुहोस्।"
      }
    ],
    "documents": [
      {
        "nameEn": "Birth registration application form",
        "nameNe": "जन्म दर्ता आवेदन फाराम",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Mother's or father's citizenship certificate copy",
        "nameNe": "आमा वा बाबुको नागरिकता प्रमाणपत्रको प्रतिलिपि",
        "type": "Photocopy",
        "note": "Original may be shown for verification.",
        "noteNe": "प्रमाणीकरणका लागि सक्कल देखाउन सकिन्छ।"
      },
      {
        "nameEn": "Birth certificate from the health facility where the birth occurred, or vaccination card",
        "nameNe": "जन्म भएको स्वास्थ्य संस्थाको जन्म प्रमाणित कागज, वा खोप कार्ड",
        "type": "Original",
        "note": "For a hospital birth.",
        "noteNe": "अस्पतालमा जन्म भएको अवस्थामा।"
      },
      {
        "nameEn": "For a home birth: vaccination card",
        "nameNe": "घरमा जन्म भए: खोप लगाएको कार्ड",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "If father/mother is missing or unknown: court order, NHRC report or police report as applicable",
        "nameNe": "बाबु/आमा बेपत्ता वा ठेगाना नभए: अदालतको आदेश, मानव अधिकार आयोग वा प्रहरी प्रतिवेदन",
        "type": "As applicable",
        "note": ""
      },
      {
        "nameEn": "Informant's citizenship certificate",
        "nameNe": "सूचकको नागरिकता प्रमाणपत्र",
        "type": "Original",
        "note": "Parent or adult family member (18+).",
        "noteNe": "बुबा/आमा वा १८+ परिवारका वयस्क सदस्य।"
      }
    ],
    "fee": "Free within 35 days. After 35 days a late fee applies. Local government citizen charters commonly list Rs 50 (confirm with your ward office).",
    "officeHours": "Ward office hours; check your municipality/rural municipality website or ward notice.",
    "counter": "Ward office: registrar / birth-death registration desk.",
    "estimatedTime": "Same day at the ward office when documents are complete.",
    "commonMistakes": [
      "Registering after 35 days without knowing a late fee applies.",
      "Parent's citizenship copy not attached.",
      "Hospital birth certificate or vaccination card left at home.",
      "Going to the wrong ward or municipality.",
      "Not checking name spelling and date of birth before leaving."
    ],
    "officialSource": "https://donidcr.gov.np/pages/about-frequently-asked-questions--registration-5/",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "नवजात शिशुका बुबाआमा/संरक्षक। बुबा/आमा वा १८ वर्ष पूरा भएका परिवारका वयस्क सदस्यले सूचक बन्न सक्नुहुन्छ। स्थायी बासस्थान वा जन्म भएको वडा कार्यालयमा दर्ता गर्नुहोस्।",
    "feeNe": "३५ दिनभित्र निःशुल्क। ३५ दिनपछि बिलम्ब शुल्क लाग्छ। स्थानीय सरकारका नागरिक बडापत्रमा सामान्यतया रु. ५० उल्लेख हुन्छ (आफ्नो वडा कार्यालयमा पुष्टि गर्नुहोस्)।",
    "officeHoursNe": "वडा कार्यालयको समय; नगरपालिका/गाउँपालिकाको वेबसाइट वा वडा सूचना हेर्नुहोस्।",
    "counterNe": "वडा कार्यालय: रजिस्ट्रार / जन्म-मृत्यु दर्ता डेस्क।",
    "estimatedTimeNe": "कागजात पूरा भए वडा कार्यालयमा सोही दिन।",
    "commonMistakesNe": [
      "३५ दिन नाघेपछि बिलम्ब शुल्क लाग्छ भन्ने नजानी दर्ता गराउनु।",
      "बुबा/आमाको नागरिकता प्रतिलिपि नसंलग्न गर्नु।",
      "अस्पतालको जन्म प्रमाणपत्र वा खोप कार्ड घरमै छोड्नु।",
      "गलत वडा वा नगरपालिकामा जानु।",
      "जानुअघि नामको हिज्जे र जन्म मिति नजाँच्नु।"
    ]
  },
  {
    "slug": "voter-id",
    "icon": "🗳️",
    "category": "Identity",
    "titleEn": "Voter Registration (Voter ID)",
    "titleNe": "मतदाता नामावली दर्ता (मतदाता परिचयपत्र)",
    "descEn": "Register your name in the voter roll at the District Election Office or a registration place designated by the Election Commission.",
    "descNe": "जिल्ला निर्वाचन कार्यालय वा निर्वाचन आयोगले तोकेको दर्ता स्थलमा गई मतदाता नामावलीमा नाम दर्ता गराउनुहोस्।",
    "eligibility": "Nepali citizen aged 18 or older.",
    "steps": [
      {
        "en": "Pre-register or update your details online at applyvr.election.gov.np, or visit the District Election Office or the place designated by the Election Commission.",
        "ne": "applyvr.election.gov.np बाट अनलाइन पूर्व-दर्ता वा विवरण अद्यावधिक गर्न सकिन्छ, वा जिल्ला निर्वाचन कार्यालय वा निर्वाचन आयोगले तोकेको स्थानमा जानुहोस्।"
      },
      {
        "en": "Take your original Nepali citizenship certificate.",
        "ne": "नेपाली नागरिकताको प्रमाणपत्र सक्कल लिएर जानुहोस्।"
      },
      {
        "en": "Fill/submit the voter registration form and provide the required details and photo/biometrics as directed.",
        "ne": "मतदाता नामावली दर्ता फाराम भरी/बुझाई निर्देशन अनुसार विवरण र फोटो/बायोमेट्रिक दिनुहोस्।"
      },
      {
        "en": "If your current permanent address differs from the citizenship certificate, bring extra proof of current residence.",
        "ne": "हालको स्थायी ठेगाना नागरिकतासँग फरक भए हालको बसोबासको थप प्रमाण ल्याउनुहोस्।"
      },
      {
        "en": "Verify your name in the voter list and collect the voter ID/verification as directed.",
        "ne": "मतदाता नामावलीमा नाम रुजु गरी निर्देशन अनुसार मतदाता परिचयपत्र/प्रमाणीकरण लिनुहोस्।"
      }
    ],
    "documents": [
      {
        "nameEn": "Original Nepali citizenship certificate",
        "nameNe": "नेपाली नागरिकताको प्रमाणपत्र सक्कल",
        "type": "Original",
        "note": "Mandatory for registration.",
        "noteNe": "दर्ताका लागि अनिवार्य।"
      },
      {
        "nameEn": "Proof of current permanent address if different from the citizenship certificate",
        "nameNe": "नागरिकताभन्दा फरक भए हालको स्थायी बसोबासको प्रमाण",
        "type": "As required",
        "note": "As required by the election office.",
        "noteNe": "निर्वाचन कार्यालयले माग गरे अनुसार।"
      },
      {
        "nameEn": "Voter registration form and details requested by the election office",
        "nameNe": "मतदाता दर्ता फाराम र निर्वाचन कार्यालयले मागेका विवरण",
        "type": "Original",
        "note": ""
      },
      {
        "nameEn": "Photograph/biometrics as directed at the registration place",
        "nameNe": "दर्तास्थलमा निर्देशन अनुसार फोटो/बायोमेट्रिक",
        "type": "As required",
        "note": ""
      }
    ],
    "fee": "Free: no fee for voter list registration.",
    "officeHours": "District Election Office / registration place: check election.gov.np or call for current hours.",
    "counter": "Voter registration / voter list desk at the District Election Office or the EC-designated registration place.",
    "estimatedTime": "Same visit once the citizenship certificate and form are ready; voter ID/roll verification timing is announced by the EC.",
    "commonMistakes": [
      "Name/address does not match the citizenship certificate.",
      "Not bringing the original citizenship certificate.",
      "Missing a scheduled voter registration programme.",
      "Not checking the current voter roll or EC notice."
    ],
    "officialSource": "https://election.gov.np/np/page/faqs-on-voter-registration",
    "lastVerified": LAST_VERIFIED,
    "eligibilityNe": "१८ वर्ष पूरा भएका नेपाली नागरिक।",
    "feeNe": "निःशुल्क: मतदाता नामावली दर्ताका लागि कुनै शुल्क लाग्दैन।",
    "officeHoursNe": "जिल्ला निर्वाचन कार्यालय / दर्ता स्थल: हालको समयका लागि election.gov.np हेर्नुहोस् वा फोन गर्नुहोस्।",
    "counterNe": "जिल्ला निर्वाचन कार्यालय वा निर्वाचन आयोगले तोकेको दर्ता स्थलको मतदाता दर्ता / नामावली डेस्क।",
    "estimatedTimeNe": "नागरिकता प्रमाणपत्र र फारम तयार भए एकै भ्रमण; मतदाता परिचयपत्र/नामावली प्रमाणीकरणको समय निर्वाचन आयोगले घोषणा गर्छ।",
    "commonMistakesNe": [
      "नागरिकता प्रमाणपत्रसँग नाम/ठेगाना नमिलेको।",
      "सक्कल नागरिकता प्रमाणपत्र नल्याएको।",
      "तोकिएको मतदाता दर्ता कार्यक्रम छुटाउनु।",
      "हालको मतदाता नामावली वा निर्वाचन आयोगको सूचना नजाँच्नु।"
    ],
    "onlinePortal": "https://applyvr.election.gov.np/"
  }
];

const offices = [
  {
    "name": "District Administration Office, Kathmandu",
    "district": "Kathmandu",
    "address": "Babarmahal, Kathmandu",
    "hours": "9:00 AM - 5:00 PM, Monday-Friday",
    "services": [
      "citizenship",
      "passport"
    ],
    "counterNote": "Citizenship section / passport enquiry counter",
    "phone": "01-5971880",
    "nameNe": "जिल्ला प्रशासन कार्यालय, काठमाडौँ",
    "addressNe": "बबरमहल, काठमाडौँ",
    "hoursNe": "बिहान ९:०० - बेलुका ५:००, सोमबारदेखि शुक्रबार",
    "counterNoteNe": "नागरिकता इकाई / राहदानी सोधपुछ काउन्टर"
  },
  {
    "name": "District Administration Office, Lalitpur",
    "district": "Lalitpur",
    "address": "Manbhawan, Lalitpur",
    "hours": "9:00 AM - 5:00 PM, Monday-Friday",
    "services": [
      "citizenship",
      "passport"
    ],
    "counterNote": "Citizenship section / enquiry counter",
    "phone": "01-5421165",
    "nameNe": "जिल्ला प्रशासन कार्यालय, ललितपुर",
    "addressNe": "मानभवन, ललितपुर",
    "hoursNe": "बिहान ९:०० - बेलुका ५:००, सोमबारदेखि शुक्रबार",
    "counterNoteNe": "नागरिकता इकाई / सोधपुछ काउन्टर"
  },
  {
    "name": "District Administration Office, Bhaktapur",
    "district": "Bhaktapur",
    "address": "Bhaktapur Municipality-3, Durbar Square, Bhaktapur",
    "hours": "9:00 AM - 5:00 PM, Monday-Friday",
    "services": [
      "citizenship",
      "passport"
    ],
    "counterNote": "Citizenship section / enquiry counter",
    "phone": "01-6614437",
    "nameNe": "जिल्ला प्रशासन कार्यालय, भक्तपुर",
    "addressNe": "भक्तपुर नगरपालिका-३, दरबार क्षेत्र, भक्तपुर",
    "hoursNe": "बिहान ९:०० - बेलुका ५:००, सोमबारदेखि शुक्रबार",
    "counterNoteNe": "नागरिकता इकाई / सोधपुछ काउन्टर"
  },
  {
    "name": "Department of Passports",
    "district": "Kathmandu",
    "address": "Tripureshwor, Kathmandu",
    "hours": "Monday-Friday, 9:00 AM - 4:00 PM",
    "services": [
      "passport"
    ],
    "counterNote": "Online pre-enrollment first; enrollment centre for verification, payment, photo and biometrics",
    "phone": "+977-1-5970330",
    "nameNe": "राहदानी विभाग",
    "addressNe": "त्रिपुरेश्वर, काठमाडौँ",
    "hoursNe": "सोमबारदेखि शुक्रबार, बिहान ९:०० बजे - दिउँसो ४:०० बजे",
    "counterNoteNe": "पहिले अनलाइन पूर्व-दर्ता; प्रमाणीकरण, भुक्तानी, फोटो र बायोमेट्रिक्सका लागि दर्ता केन्द्र"
  },
  {
    "name": "Transport Management Office, Ekantakuna",
    "district": "Lalitpur",
    "address": "Ekantakuna, Lalitpur",
    "hours": "Sunday-Thursday, 10:00 AM - 5:00 PM",
    "services": [
      "license-renewal"
    ],
    "counterNote": "Driving licence counter. Complete the online EDLVRS/Antaryaan application first",
    "phone": "01-5193173",
    "nameNe": "यातायात व्यवस्था कार्यालय, एकान्तकुना",
    "addressNe": "एकान्तकुना, ललितपुर",
    "hoursNe": "आइतबारदेखि बिहीबार, बिहान १०:०० बजे - बेलुका ५:०० बजे",
    "counterNoteNe": "सवारी चालक अनुमति पत्र काउन्टर। पहिले अनलाइन EDLVRS/Antaryaan आवेदन पूरा गर्नुहोस्"
  },
  {
    "name": "Transport Management Office, Radhe Radhe",
    "district": "Bhaktapur",
    "address": "Radhe Radhe, Bhaktapur",
    "hours": "Check dotm.gov.np / call before visiting",
    "services": [
      "license-renewal"
    ],
    "counterNote": "Driving licence counter. Complete the online application first",
    "phone": "Website: dotm.gov.np",
    "nameNe": "यातायात व्यवस्था कार्यालय, राधे राधे",
    "addressNe": "राधे राधे, भक्तपुर",
    "hoursNe": "जानुअघि dotm.gov.np हेर्नुहोस् वा फोन गर्नुहोस्",
    "counterNoteNe": "सवारी चालक अनुमति पत्र काउन्टर। पहिले अनलाइन आवेदन पूरा गर्नुहोस्"
  },
  {
    "name": "Transport Management Service Office, Sano Bharyang",
    "district": "Kathmandu",
    "address": "Sano Bharyang, Kathmandu",
    "hours": "Check dotm.gov.np / call before visiting",
    "services": [
      "license-renewal"
    ],
    "counterNote": "Licence services. Check the online portal first",
    "phone": "Website: dotm.gov.np",
    "nameNe": "यातायात व्यवस्था सेवा कार्यालय, सानो भार्याङ",
    "addressNe": "सानो भार्याङ, काठमाडौँ",
    "hoursNe": "जानुअघि dotm.gov.np हेर्नुहोस् वा फोन गर्नुहोस्",
    "counterNoteNe": "लाइसेन्स सेवा। पहिले अनलाइन पोर्टलमा जाँच गर्नुहोस्"
  },
  {
    "name": "Land Reform and Land Revenue Office (Malpot), Dillibazar",
    "district": "Kathmandu",
    "address": "Dillibazar, Kathmandu",
    "hours": "Call office / check dillibazar.dolma.gov.np for current hours",
    "services": [
      "malpot"
    ],
    "counterNote": "Likhat / name-transfer section; ask at the enquiry desk",
    "phone": "9851325448",
    "nameNe": "भूमि सुधार तथा मालपोत कार्यालय, डिल्लीबजार",
    "addressNe": "डिल्लीबजार, काठमाडौँ",
    "hoursNe": "हालको समयका लागि कार्यालयमा फोन गर्नुहोस् वा dillibazar.dolma.gov.np हेर्नुहोस्",
    "counterNoteNe": "लिखत / नामसारी शाखा; सोधपुछ डेस्कमा सोध्नुहोस्"
  },
  {
    "name": "Land Reform and Land Revenue Office (Malpot), Lagankhel",
    "district": "Lalitpur",
    "address": "Lagankhel, Lalitpur",
    "hours": "Call office / check lalitpur.dolma.gov.np for current hours",
    "services": [
      "malpot"
    ],
    "counterNote": "Likhat / name-transfer section; ask at the enquiry desk",
    "phone": "9851216753",
    "nameNe": "भूमि सुधार तथा मालपोत कार्यालय, लगनखेल",
    "addressNe": "लगनखेल, ललितपुर",
    "hoursNe": "हालको समयका लागि कार्यालयमा फोन गर्नुहोस् वा lalitpur.dolma.gov.np हेर्नुहोस्",
    "counterNoteNe": "लिखत / नामसारी शाखा; सोधपुछ डेस्कमा सोध्नुहोस्"
  },
  {
    "name": "Inland Revenue Department (PAN services)",
    "district": "Kathmandu",
    "address": "Lazimpat, Kathmandu",
    "hours": "Check ird.gov.np for current office hours",
    "services": [
      "pan"
    ],
    "counterNote": "Apply online via taxpayerportalb.ird.gov.np or visit your nearest Inland Revenue Office",
    "phone": "01-5970081",
    "nameNe": "आन्तरिक राजस्व विभाग (PAN सेवा)",
    "addressNe": "लाजिम्पाट, काठमाडौँ",
    "hoursNe": "हालको कार्यालय समयका लागि ird.gov.np हेर्नुहोस्",
    "counterNoteNe": "taxpayerportalb.ird.gov.np बाट अनलाइन आवेदन गर्नुहोस् वा नजिकको आन्तरिक राजस्व कार्यालयमा जानुहोस्"
  },
  {
    "name": "Election Commission Nepal",
    "district": "Kathmandu",
    "address": "Kantipath, Kathmandu",
    "hours": "Check election.gov.np for current office hours",
    "services": [
      "voter-id"
    ],
    "counterNote": "Voter registration information / District Election Office guidance",
    "phone": "Website: election.gov.np",
    "nameNe": "निर्वाचन आयोग नेपाल",
    "addressNe": "कान्तिपथ, काठमाडौँ",
    "hoursNe": "हालको कार्यालय समयका लागि election.gov.np हेर्नुहोस्",
    "counterNoteNe": "मतदाता दर्ता जानकारी / जिल्ला निर्वाचन कार्यालय मार्गदर्शन"
  },
  {
    "name": "District Election Office, Kathmandu",
    "district": "Kathmandu",
    "address": "Kathmandu (see election.gov.np office list)",
    "hours": "Check election.gov.np / call for current hours",
    "services": [
      "voter-id"
    ],
    "counterNote": "Voter list registration and enquiry desk",
    "phone": "01-5172190, 01-5172244",
    "nameNe": "जिल्ला निर्वाचन कार्यालय, काठमाडौँ",
    "addressNe": "काठमाडौँ (election.gov.np कार्यालय सूची हेर्नुहोस्)",
    "hoursNe": "हालको समयका लागि election.gov.np हेर्नुहोस् वा फोन गर्नुहोस्",
    "counterNoteNe": "मतदाता नामावली दर्ता र सोधपुछ डेस्क"
  },
  {
    "name": "District Election Office, Lalitpur",
    "district": "Lalitpur",
    "address": "Lalitpur (see election.gov.np office list)",
    "hours": "Check election.gov.np / call for current hours",
    "services": [
      "voter-id"
    ],
    "counterNote": "Voter list registration and enquiry desk",
    "phone": "Website: election.gov.np",
    "nameNe": "जिल्ला निर्वाचन कार्यालय, ललितपुर",
    "addressNe": "ललितपुर (election.gov.np कार्यालय सूची हेर्नुहोस्)",
    "hoursNe": "हालको समयका लागि election.gov.np हेर्नुहोस् वा फोन गर्नुहोस्",
    "counterNoteNe": "मतदाता नामावली दर्ता र सोधपुछ डेस्क"
  },
  {
    "name": "District Election Office, Bhaktapur",
    "district": "Bhaktapur",
    "address": "Bhaktapur (see election.gov.np office list)",
    "hours": "Check election.gov.np / call for current hours",
    "services": [
      "voter-id"
    ],
    "counterNote": "Voter list registration and enquiry desk",
    "phone": "Website: election.gov.np",
    "nameNe": "जिल्ला निर्वाचन कार्यालय, भक्तपुर",
    "addressNe": "भक्तपुर (election.gov.np कार्यालय सूची हेर्नुहोस्)",
    "hoursNe": "हालको समयका लागि election.gov.np हेर्नुहोस् वा फोन गर्नुहोस्",
    "counterNoteNe": "मतदाता नामावली दर्ता र सोधपुछ डेस्क"
  },
  {
    "name": "Kathmandu Metropolitan City Ward Offices",
    "district": "Kathmandu",
    "address": "Your own ward office in Kathmandu Metropolitan City",
    "hours": "Check your ward office notice for hours",
    "services": [
      "ward-recommendation",
      "birth-registration"
    ],
    "counterNote": "Ward secretary / registrar desk. Visit the ward of your permanent address",
    "phone": "Website: kathmandu.gov.np",
    "nameNe": "काठमाडौँ महानगरपालिका वडा कार्यालयहरू",
    "addressNe": "काठमाडौँ महानगरपालिकाभित्रको आफ्नो वडा कार्यालय",
    "hoursNe": "वडा कार्यालयको सूचनामा समय हेर्नुहोस्",
    "counterNoteNe": "वडा सचिव / रजिस्ट्रार डेस्क। स्थायी ठेगानाको वडामा जानुहोस्"
  },
  {
    "name": "Lalitpur Metropolitan City Ward Offices",
    "district": "Lalitpur",
    "address": "Your own ward office in Lalitpur Metropolitan City",
    "hours": "Check your ward office notice for hours",
    "services": [
      "ward-recommendation",
      "birth-registration"
    ],
    "counterNote": "Ward secretary / registrar desk. Visit the ward of your permanent address",
    "phone": "Website: lalitpurmun.gov.np",
    "nameNe": "ललितपुर महानगरपालिका वडा कार्यालयहरू",
    "addressNe": "ललितपुर महानगरपालिकाभित्रको आफ्नो वडा कार्यालय",
    "hoursNe": "वडा कार्यालयको सूचनामा समय हेर्नुहोस्",
    "counterNoteNe": "वडा सचिव / रजिस्ट्रार डेस्क। स्थायी ठेगानाको वडामा जानुहोस्"
  },
  {
    "name": "Bhaktapur Municipality Ward Offices",
    "district": "Bhaktapur",
    "address": "Your own ward office in Bhaktapur Municipality",
    "hours": "Check your ward office notice for hours",
    "services": [
      "ward-recommendation",
      "birth-registration"
    ],
    "counterNote": "Ward secretary / registrar desk. Visit the ward of your permanent address",
    "phone": "Website: bhaktapurmun.gov.np",
    "nameNe": "भक्तपुर नगरपालिका वडा कार्यालयहरू",
    "addressNe": "भक्तपुर नगरपालिकाभित्रको आफ्नो वडा कार्यालय",
    "hoursNe": "वडा कार्यालयको सूचनामा समय हेर्नुहोस्",
    "counterNoteNe": "वडा सचिव / रजिस्ट्रार डेस्क। स्थायी ठेगानाको वडामा जानुहोस्"
  }
];

module.exports = { services, offices, LAST_VERIFIED };
