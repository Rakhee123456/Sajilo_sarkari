// DEMO DATA ONLY. Every fee, document list, counter and hour must be verified
// with the official office / official website before real use.
const LAST_VERIFIED = "2026-12-15 (demo seed - verify)";

const services = [
  {
    slug: "citizenship", icon: "🪪", category: "Identity",
    titleEn: "Citizenship Card", titleNe: "नागरिकता प्रमाणपत्र",
    descEn: "First citizenship card or copy from your District Administration Office (DAO).",
    descNe: "जिल्ला प्रशासन कार्यालयबाट पहिलो नागरिकता वा प्रतिलिपि।",
    eligibility: "Nepali citizen who has completed 16 years (demo - verify current rule).",
    steps: [
      { en: "Get ward recommendation letter first", ne: "पहिले वडा सिफारिस लिनुहोस्" },
      { en: "Fill the citizenship application form", ne: "नागरिकता आवेदन फारम भर्नुहोस्" },
      { en: "Go to DAO with parent / witness and documents", ne: "अभिभावक / साक्षीसहित जिल्ला प्रशासन जानुहोस्" },
      { en: "Photo, signature and thumbprint at the office", ne: "कार्यालयमा फोटो, हस्ताक्षर र ल्याप्चे" },
      { en: "Collect card from the distribution counter", ne: "वितरण काउन्टरबाट कार्ड लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Ward recommendation letter", nameNe: "वडा सिफारिस पत्र", type: "Original", note: "From your ward office" },
      { nameEn: "Birth registration certificate", nameNe: "जन्म दर्ता प्रमाणपत्र", type: "Original + Photocopy", note: "" },
      { nameEn: "Parent citizenship card", nameNe: "अभिभावकको नागरिकता", type: "Original + Photocopy", note: "Father and/or mother" },
      { nameEn: "Passport size photos", nameNe: "पासपोर्ट साइज फोटो", type: "Original", note: "Demo: 2-4 copies, verify" },
      { nameEn: "Education certificate (if available)", nameNe: "शैक्षिक प्रमाणपत्र", type: "Photocopy", note: "For name / date matching" }
    ],
    feeDemo: "Demo fee: Rs. 0 - 500 range shown for demo only - VERIFY official fee",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify, winter hours may differ)",
    counter: "Start at Citizenship Section / enquiry counter (demo - confirm at gate)",
    estimatedTime: "Same day to few days (demo)",
    commonMistakes: ["Name spelling different in birth certificate and school certificate", "Old ward recommendation", "Parent not present when required", "Photo background wrong"],
    officialSource: "https://www.nepal.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "passport", icon: "🛂", category: "Travel",
    titleEn: "Passport (New / Renew)", titleNe: "राहदानी (नयाँ / नवीकरण)",
    descEn: "Apply online first, then visit Department of Passports or DAO for photo and biometrics.",
    descNe: "पहिले अनलाइन आवेदन, त्यसपछि फोटो र बायोमेट्रिकका लागि राहदानी विभाग वा जिल्ला प्रशासन।",
    eligibility: "Nepali citizen with citizenship card (demo - verify).",
    steps: [
      { en: "Fill online pre-enrollment form on official passport site", ne: "आधिकारिक राहदानी साइटमा अनलाइन फारम भर्नुहोस्" },
      { en: "Choose appointment date and office", ne: "मिति र कार्यालय छान्नुहोस्" },
      { en: "Print form and pay official fee as instructed", ne: "फारम छाप्नुहोस् र आधिकारिक शुल्क तिर्नुहोस्" },
      { en: "Visit office for photo, fingerprint and signature", ne: "फोटो, औंठाछाप र हस्ताक्षरका लागि कार्यालय जानुहोस्" },
      { en: "Collect passport with receipt on given date", ne: "रसिदसहित तोकिएको मितिमा राहदानी लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Citizenship card", nameNe: "नागरिकता प्रमाणपत्र", type: "Original + Photocopy", note: "" },
      { nameEn: "Printed online application form", nameNe: "छापिएको अनलाइन फारम", type: "Original", note: "With barcode" },
      { nameEn: "Old passport (for renewal)", nameNe: "पुरानो राहदानी", type: "Original + Photocopy", note: "Renewal only" },
      { nameEn: "Marriage / divorce / death certificate if name change", nameNe: "विवाह / सम्बन्धविच्छेद प्रमाणपत्र", type: "Original + Photocopy", note: "Only if applicable" }
    ],
    feeDemo: "Demo fee: varies by pages / urgent - VERIFY on official site before paying",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify)",
    counter: "Online appointment counter first, then biometrics room (demo)",
    estimatedTime: "Normal / urgent options differ (demo - verify)",
    commonMistakes: ["English spelling different from citizenship", "Going without appointment print", "Paying middleman instead of official bank / online payment"],
    officialSource: "https://www.dopm.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "license-renewal", icon: "🚗", category: "Transport",
    titleEn: "Driving License Renewal", titleNe: "सवारी चालक अनुमतिपत्र नवीकरण",
    descEn: "Renew expired license at Transport Management Office. Medical check may be required.",
    descNe: "यातायात व्यवस्था कार्यालयमा म्याद सकिएको लाइसेन्स नवीकरण। स्वास्थ्य परीक्षण लाग्न सक्छ।",
    eligibility: "License holder with expired or expiring license (demo - verify).",
    steps: [
      { en: "Check expiry date and fine period", ne: "म्याद र जरिवाना अवधि हेर्नुहोस्" },
      { en: "Do medical / eye check if office asks", ne: "कार्यालयले भने स्वास्थ्य / आँखा परीक्षण गर्नुहोस्" },
      { en: "Fill renewal form and submit at counter", ne: "नवीकरण फारम भरी काउन्टरमा बुझाउनुहोस्" },
      { en: "Pay official renewal fee and fine if any", ne: "आधिकारिक शुल्क र जरिवाना तिर्नुहोस्" },
      { en: "Photo / biometrics and collect receipt or smart card date", ne: "फोटो / बायोमेट्रिक गरी रसिद लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Old driving license", nameNe: "पुरानो लाइसेन्स", type: "Original + Photocopy", note: "" },
      { nameEn: "Citizenship card", nameNe: "नागरिकता", type: "Photocopy", note: "" },
      { nameEn: "Medical report (if required)", nameNe: "स्वास्थ्य प्रतिवेदन", type: "Original", note: "Verify requirement" },
      { nameEn: "Passport size photos", nameNe: "फोटो", type: "Original", note: "Demo: 2 copies" }
    ],
    feeDemo: "Demo fee: renewal + possible late fine - VERIFY official fee chart",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify)",
    counter: "License renewal counter (demo - ask at enquiry)",
    estimatedTime: "Few hours to few days for smart card (demo)",
    commonMistakes: ["Going to wrong transport office", "No photocopy of citizenship", "Paying extra to dalal outside gate"],
    officialSource: "https://www.dotm.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "malpot", icon: "🏠", category: "Land",
    titleEn: "Land Registration (Malpot)", titleNe: "जग्गा दर्ता / नामसारी (मालपोत)",
    descEn: "Land ownership transfer, registration and lalpurja work at Land Revenue Office.",
    descNe: "मालपोत कार्यालयमा जग्गा नामसारी, दर्ता र लालपुर्जा सम्बन्धी काम।",
    eligibility: "Buyer and seller / legal heir with land documents (demo - verify).",
    steps: [
      { en: "Check lalpurja, map and land tax status", ne: "लालपुर्जा, नक्सा र मालपोत कर हेर्नुहोस्" },
      { en: "Prepare deed (likhat) with correct details", ne: "सही विवरणसहित लिखत तयार गर्नुहोस्" },
      { en: "Both parties visit Malpot office with witnesses", ne: "साक्षीसहित दुवै पक्ष मालपोत जानुहोस्" },
      { en: "Pay registration fee and capital gain tax if applicable", ne: "दर्ता शुल्क र पुँजीगत लाभकर तिर्नुहोस्" },
      { en: "Collect new lalpurja from distribution counter", ne: "नयाँ लालपुर्जा लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Lalpurja (land ownership certificate)", nameNe: "लालपुर्जा", type: "Original + Photocopy", note: "" },
      { nameEn: "Citizenship of buyer and seller", nameNe: "किने / बेच्नेको नागरिकता", type: "Original + Photocopy", note: "" },
      { nameEn: "Land map / field book copy", nameNe: "नक्सा / फिल्डबुक", type: "Photocopy", note: "From Survey Office if needed" },
      { nameEn: "Land tax paid receipt", nameNe: "मालपोत कर तिरेको रसिद", type: "Original", note: "Up to current year" },
      { nameEn: "Photos of buyer and seller", nameNe: "दुवैको फोटो", type: "Original", note: "" }
    ],
    feeDemo: "Demo fee: % of land value + tax - VERIFY valuation and rate at office",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify)",
    counter: "Registration (likhat) section first (demo)",
    estimatedTime: "1 day if documents complete (demo)",
    commonMistakes: ["Land tax not paid", "Kitta number mismatch in deed", "Witness citizenship missing", "Undervaluation causing legal problem later"],
    officialSource: "https://www.nepal.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "ward-recommendation", icon: "🏘️", category: "Local",
    titleEn: "Ward Recommendation", titleNe: "वडा सिफारिस",
    descEn: "Recommendation letter from ward office for citizenship, passport, school, job and other work.",
    descNe: "नागरिकता, राहदानी, विद्यालय, जागिर आदिका लागि वडा कार्यालयको सिफारिस।",
    eligibility: "Resident of that ward (demo - verify).",
    steps: [
      { en: "Go to your own ward office", ne: "आफ्नै वडा कार्यालय जानुहोस्" },
      { en: "Fill recommendation application form", ne: "सिफारिस निवेदन फारम भर्नुहोस्" },
      { en: "Submit documents and pay ward fee if any", ne: "कागजात बुझाई शुल्क तिर्नुहोस्" },
      { en: "Ward chairperson / secretary signs letter", ne: "वडा अध्यक्ष / सचिवको हस्ताक्षर" },
      { en: "Collect stamped recommendation letter", ne: "छापसहित सिफारिस पत्र लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Citizenship / birth certificate", nameNe: "नागरिकता / जन्म दर्ता", type: "Photocopy", note: "As per purpose" },
      { nameEn: "House / land paper or rent agreement", nameNe: "घर / जग्गा कागज वा भाडा सम्झौता", type: "Photocopy", note: "For residence proof" },
      { nameEn: "Photos", nameNe: "फोटो", type: "Original", note: "Demo: 1-2 copies" }
    ],
    feeDemo: "Demo fee: small ward fee may apply - VERIFY at ward office",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify)",
    counter: "Ward secretary desk (demo)",
    estimatedTime: "Same day (demo)",
    commonMistakes: ["Going to wrong ward", "No residence proof for tenants", "Purpose of recommendation not clear"],
    officialSource: "https://www.nepal.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "pan", icon: "🧾", category: "Tax",
    titleEn: "PAN Card", titleNe: "स्थायी लेखा नम्बर (PAN)",
    descEn: "Personal PAN for job, bank and tax work from Inland Revenue Office / online.",
    descNe: "जागिर, बैंक र करका लागि आन्तरिक राजस्व कार्यालय / अनलाइनबाट PAN।",
    eligibility: "Nepali citizen / resident earning income (demo - verify).",
    steps: [
      { en: "Register online on official tax portal", ne: "आधिकारिक कर पोर्टलमा अनलाइन दर्ता गर्नुहोस्" },
      { en: "Fill personal PAN form", ne: "व्यक्तिगत PAN फारम भर्नुहोस्" },
      { en: "Visit revenue office with citizenship if asked", ne: "नागरिकतासहित राजस्व कार्यालय जानुहोस्" },
      { en: "Collect PAN certificate / card", ne: "PAN प्रमाणपत्र लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Citizenship card", nameNe: "नागरिकता", type: "Original + Photocopy", note: "" },
      { nameEn: "Photos", nameNe: "फोटो", type: "Original", note: "" }
    ],
    feeDemo: "Demo fee: verify - personal PAN often low / free (demo only)",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify)",
    counter: "PAN registration counter (demo)",
    estimatedTime: "Same day (demo)",
    commonMistakes: ["Wrong mobile / email in online form", "Duplicate PAN"],
    officialSource: "https://www.ird.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "birth-registration", icon: "👶", category: "Local",
    titleEn: "Birth Registration", titleNe: "जन्म दर्ता",
    descEn: "Register child birth at ward office. Needed for school and citizenship later.",
    descNe: "वडा कार्यालयमा बच्चाको जन्म दर्ता। विद्यालय र नागरिकताका लागि आवश्यक।",
    eligibility: "Parent / guardian of child (demo - verify time limit and late fee).",
    steps: [
      { en: "Go to ward office of birth / residence", ne: "जन्म / बसोबासको वडा कार्यालय जानुहोस्" },
      { en: "Fill birth registration form", ne: "जन्म दर्ता फारम भर्नुहोस्" },
      { en: "Submit hospital birth paper and parent citizenship", ne: "अस्पताल कागज र अभिभावक नागरिकता बुझाउनुहोस्" },
      { en: "Collect birth registration certificate", ne: "जन्म दर्ता प्रमाणपत्र लिनुहोस्" }
    ],
    documents: [
      { nameEn: "Hospital birth notification", nameNe: "अस्पताल जन्म सूचना", type: "Original", note: "If born in hospital" },
      { nameEn: "Father and mother citizenship", nameNe: "बुबा आमाको नागरिकता", type: "Photocopy", note: "" },
      { nameEn: "Marriage registration certificate", nameNe: "विवाह दर्ता", type: "Photocopy", note: "If asked" }
    ],
    feeDemo: "Demo fee: free within time limit, late fee after - VERIFY",
    officeHours: "Sun-Fri, 10 AM - 5 PM (demo - verify)",
    counter: "Vital registration desk (demo)",
    estimatedTime: "Same day (demo)",
    commonMistakes: ["Child name spelling", "Late registration without extra documents"],
    officialSource: "https://www.nepal.gov.np", lastVerified: LAST_VERIFIED
  },
  {
    slug: "voter-id", icon: "🗳️", category: "Identity",
    titleEn: "Voter ID Registration", titleNe: "मतदाता नामावली दर्ता",
    descEn: "Register in voter list at District Election Office when registration is open.",
    descNe: "दर्ता खुला हुँदा जिल्ला निर्वाचन कार्यालयमा मतदाता दर्ता।",
    eligibility: "Nepali citizen 18 years or above (demo - verify).",
    steps: [
      { en: "Check if voter registration is open", ne: "मतदाता दर्ता खुला छ कि हेर्नुहोस्" },
      { en: "Go to District Election Office with citizenship", ne: "नागरिकतासहित जिल्ला निर्वाचन कार्यालय जानुहोस्" },
      { en: "Photo, fingerprint and signature", ne: "फोटो, औंठाछाप र हस्ताक्षर" },
      { en: "Keep registration receipt", ne: "दर्ता रसिद राख्नुहोस्" }
    ],
    documents: [
      { nameEn: "Citizenship card", nameNe: "नागरिकता", type: "Original + Photocopy", note: "" }
    ],
    feeDemo: "Demo fee: free (demo - verify)",
    officeHours: "As announced by Election Commission (demo)",
    counter: "Voter registration desk (demo)",
    estimatedTime: "Few hours (demo)",
    commonMistakes: ["Going after registration closed", "Wrong permanent address ward"],
    officialSource: "https://www.election.gov.np", lastVerified: LAST_VERIFIED
  }
];

const offices = [
  { name: "District Administration Office, Kathmandu", district: "Kathmandu", address: "Babarmahal, Kathmandu (demo address - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["citizenship", "passport"], counterNote: "Citizenship section - ask enquiry (demo)", phone: "Demo - verify official phone" },
  { name: "Department of Passports", district: "Kathmandu", address: "Tripureshwor, Kathmandu (demo address - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["passport"], counterNote: "Online appointment counter (demo)", phone: "Demo - verify official phone" },
  { name: "Transport Management Office, Ekantakuna", district: "Lalitpur", address: "Ekantakuna, Lalitpur (demo address - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["license-renewal"], counterNote: "License renewal counter (demo)", phone: "Demo - verify official phone" },
  { name: "Transport Management Office, Thulo Bharyang", district: "Kathmandu", address: "Thulo Bharyang, Kathmandu (demo - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["license-renewal"], counterNote: "Enquiry first (demo)", phone: "Demo - verify" },
  { name: "Land Revenue Office (Malpot), Dillibazar", district: "Kathmandu", address: "Dillibazar, Kathmandu (demo - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["malpot"], counterNote: "Likhat section (demo)", phone: "Demo - verify" },
  { name: "Land Revenue Office (Malpot), Lagankhel", district: "Lalitpur", address: "Lagankhel, Lalitpur (demo - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["malpot"], counterNote: "Likhat section (demo)", phone: "Demo - verify" },
  { name: "District Administration Office, Lalitpur", district: "Lalitpur", address: "Manbhawan, Lalitpur (demo - verify)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["citizenship", "passport"], counterNote: "Citizenship section (demo)", phone: "Demo - verify" },
  { name: "District Administration Office, Bhaktapur", district: "Bhaktapur", address: "Bhaktapur (demo - verify exact address)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["citizenship", "passport"], counterNote: "Enquiry counter (demo)", phone: "Demo - verify" },
  { name: "Your Ward Office (example)", district: "Kathmandu", address: "Your own ward - find ward number from municipality", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["ward-recommendation", "birth-registration"], counterNote: "Ward secretary desk (demo)", phone: "Demo - verify" },
  { name: "Inland Revenue Office (example)", district: "Kathmandu", address: "Kathmandu (demo - verify nearest office)", hours: "10 AM - 5 PM Sun-Fri (demo)", services: ["pan"], counterNote: "PAN counter (demo)", phone: "Demo - verify" }
];

const demoQueue = [
  { officeName: "Transport Management Office, Ekantakuna", serviceSlug: "license-renewal", waitMinutes: 120, crowd: "High", note: "Demo report: 2-hour wait today", minutesAgo: 25 },
  { officeName: "District Administration Office, Kathmandu", serviceSlug: "citizenship", waitMinutes: 60, crowd: "Medium", note: "Demo report: citizenship line moving slowly", minutesAgo: 40 },
  { officeName: "Department of Passports", serviceSlug: "passport", waitMinutes: 35, crowd: "Medium", note: "Demo report: appointment line normal", minutesAgo: 15 },
  { officeName: "Land Revenue Office (Malpot), Dillibazar", serviceSlug: "malpot", waitMinutes: 90, crowd: "High", note: "Demo report: likhat section busy", minutesAgo: 70 }
];

module.exports = { services, offices, demoQueue, LAST_VERIFIED };
