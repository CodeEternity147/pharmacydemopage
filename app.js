const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
let currentLanguage = "en";

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }
});

const searchInput = document.querySelector("#medicine-search");
const categoryButtons = [...document.querySelectorAll(".category-chip")];
const productCards = [...document.querySelectorAll(".product-card")];
const emptyState = document.querySelector("#empty-state");
const resultsCount = document.querySelector("#results-count");
let selectedCategory = "all";

function filterProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase(currentLanguage === "hi" ? "hi-IN" : "en-IN");
  const hindiAliases = [
    ["पैरासिटामोल", "paracetamol"],
    ["बुखार", "fever"],
    ["टैबलेट", "tablet"],
    ["खांसी", "cough"],
    ["सिरप", "syrup"],
    ["पट्टी", "bandages"],
    ["थर्मामीटर", "thermometer"],
    ["विटामिन", "vitamin"],
    ["कॉटन", "cotton"],
    ["सैनिटाइज़र", "sanitiser"],
    ["एंटासिड", "antacid"],
    ["सेलाइन", "saline"],
    ["ओआरएस", "ors"],
    ["मास्क", "masks"],
    ["गरम पानी", "hot water"],
    ["एंटीसेप्टिक", "antiseptic"],
  ];
  const translatedTerms = hindiAliases
    .filter(([hindi]) => query.includes(hindi))
    .map(([, english]) => english);
  let visibleCount = 0;

  productCards.forEach((card) => {
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesSearch = card.dataset.search.includes(query)
      || (translatedTerms.length > 0 && translatedTerms.every((term) => card.dataset.search.includes(term)));
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
  resultsCount.textContent = currentLanguage === "hi"
    ? `${visibleCount} नमूना उत्पाद दिखाए जा रहे हैं`
    : `Showing ${visibleCount} sample ${visibleCount === 1 ? "product" : "products"}`;
}

searchInput.addEventListener("input", filterProducts);

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    categoryButtons.forEach((chip) => {
      const isActive = chip === button;
      chip.classList.toggle("active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });
    filterProducts();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#copyright-year").textContent = String(new Date().getFullYear());

const hindiTranslations = {
  "Skip to content": "मुख्य सामग्री पर जाएँ",
  "DEMO WEBSITE · All business and stock information shown is illustrative": "डेमो वेबसाइट · व्यवसाय और स्टॉक की सभी जानकारी केवल उदाहरण हेतु है",
  "PHARMACY & WELLNESS": "फ़ार्मेसी एवं वेलनेस",
  "Our pharmacy": "हमारी फ़ार्मेसी",
  "Pharmacist": "फ़ार्मासिस्ट",
  "Medicine stock": "दवाओं का स्टॉक",
  "Visit us": "हमसे मिलें",
  "Call the pharmacy": "फ़ार्मेसी को कॉल करें",
  "YOUR NEIGHBOURHOOD PHARMACY": "आपकी पड़ोस की फ़ार्मेसी",
  "Care that’s": "आपके घर के",
  "closer to": "पास भरोसेमंद",
  "home.": "देखभाल।",
  "A friendly local pharmacy for everyday health essentials, thoughtful guidance and care you can count on.": "रोज़मर्रा की स्वास्थ्य ज़रूरतों, सही मार्गदर्शन और भरोसेमंद देखभाल के लिए आपकी अपनी स्थानीय फ़ार्मेसी।",
  "Visit our store": "हमारी दुकान पर आएँ",
  "Call us": "हमें कॉल करें",
  "Open today · 9:00 AM – 9:00 PM": "आज खुले हैं · सुबह 9:00 – रात 9:00 बजे",
  "Gomti Nagar, Lucknow": "गोमती नगर, लखनऊ",
  "Here for your health": "आपकी सेहत के लिए",
  "Friendly care, every day": "हर दिन अपनापन भरी देखभाल",
  "CARE": "देखभाल",
  "WELLNESS": "सेहत",
  "GOOD HEALTH, GOOD NEIGHBOURS": "अच्छी सेहत, अपने पड़ोस में",
  "YOUR LOCAL PHARMACY IN LUCKNOW": "लखनऊ में आपकी स्थानीय फ़ार्मेसी",
  "Pharmacy highlights": "फ़ार्मेसी की खास बातें",
  "Personal, local care": "अपनों जैसी देखभाल",
  "A familiar face when you need one": "ज़रूरत पर भरोसेमंद साथ",
  "Registered pharmacist": "पंजीकृत फ़ार्मासिस्ट",
  "Professional guidance in store": "दुकान पर पेशेवर मार्गदर्शन",
  "Here every day": "हर दिन आपकी सेवा में",
  "Convenient neighbourhood hours": "आपके लिए सुविधाजनक समय",
  "Easy to find": "आसानी से पहुँचें",
  "A LITTLE ABOUT US": "हमारे बारे में",
  "Good health starts": "अच्छी सेहत की शुरुआत",
  "with": "होती है",
  "good people.": "अच्छे लोगों से।",
  "At Evergreen Pharmacy, we believe looking after your health should feel simple and personal. Our neighbourhood team is here to help you find everyday essentials and point you towards trusted advice.": "एवरग्रीन फ़ार्मेसी में हमारा मानना है कि सेहत का ख्याल रखना आसान और व्यक्तिगत होना चाहिए। हमारी स्थानीय टीम रोज़मर्रा की ज़रूरतों में मदद और सही सलाह पाने में आपका साथ देती है।",
  "Drop in, say hello, and let us help you feel your best.": "आइए, मिलिए और बेहतर महसूस करने में हमारी मदद लीजिए।",
  "DEMO IMAGE": "डेमो चित्र",
  "Come say hello": "आइए, मिलते हैं",
  "EVERGREEN": "एवरग्रीन",
  "PHARMACY": "फ़ार्मेसी",
  "Right here": "यहीं आपके पास",
  "for your health.": "आपकी सेहत के लिए।",
  "Neighbourhood care,": "पड़ोस में देखभाल,",
  "with a personal touch.": "अपनापन के साथ।",
  "YOUR LOCAL HEALTH & WELLNESS STOP": "आपकी स्थानीय स्वास्थ्य एवं वेलनेस दुकान",
  "DEMO PROFILE PHOTO": "डेमो प्रोफ़ाइल फ़ोटो",
  "Verify details before publishing": "प्रकाशित करने से पहले विवरण जाँचें",
  "HERE TO HELP": "मदद के लिए हमेशा तैयार",
  "Meet your": "मिलिए अपने",
  "pharmacist.": "फ़ार्मासिस्ट से।",
  "A familiar face, a listening ear, and professional guidance whenever you need it.": "एक जाना-पहचाना चेहरा, आपकी बात सुनने वाला साथी और ज़रूरत पड़ने पर पेशेवर मार्गदर्शन।",
  "REGISTERED PHARMACIST": "पंजीकृत फ़ार्मासिस्ट",
  "QUALIFICATION": "योग्यता",
  "B. Pharm": "बी. फ़ार्मा",
  "· Demo profile": "· डेमो प्रोफ़ाइल",
  "REGISTRATION": "पंजीकरण",
  "Placeholder — to be provided": "जानकारी फ़ार्मेसी द्वारा दी जानी है",
  "COUNCIL": "परिषद",
  "To be provided by the pharmacy": "फ़ार्मेसी द्वारा जानकारी दी जानी है",
  "IN STORE": "दुकान पर उपलब्ध",
  "Mon – Sat · 9:00 AM – 6:00 PM": "सोम – शनि · सुबह 9:00 – शाम 6:00 बजे",
  "Illustrative profile only. Pharmacist identity, qualification and registration details must be verified and supplied by the pharmacy owner before publication.": "यह केवल डेमो प्रोफ़ाइल है। प्रकाशित करने से पहले फ़ार्मासिस्ट की पहचान, योग्यता और पंजीकरण की जानकारी मालिक द्वारा सत्यापित कर दी जानी चाहिए।",
  "TRANSPARENCY MATTERS": "पारदर्शिता ज़रूरी है",
  "Drug licence information": "दवा लाइसेंस की जानकारी",
  "LICENCE NUMBER": "लाइसेंस नंबर",
  "To be provided by the pharmacy": "फ़ार्मेसी द्वारा जानकारी दी जानी है",
  "LICENCE TYPE": "लाइसेंस का प्रकार",
  "Retail · confirm before publishing": "रिटेल · प्रकाशित करने से पहले पुष्टि करें",
  "ISSUING AUTHORITY": "जारी करने वाला प्राधिकरण",
  "To be confirmed by owner": "मालिक द्वारा पुष्टि की जानी है",
  "VALIDITY / DOCUMENT": "वैधता / दस्तावेज़",
  "Details and document pending": "जानकारी और दस्तावेज़ देना बाकी है",
  "Demo content only. No licence number, certificate, government approval or regulatory status is represented here.": "यह केवल डेमो सामग्री है। यहाँ कोई लाइसेंस नंबर, प्रमाणपत्र, सरकारी अनुमोदन या नियामक स्थिति दर्शाई नहीं गई है।",
  "DEMO RECORD PREVIEW": "डेमो रिकॉर्ड पूर्वावलोकन",
  "Not an official licence or government document": "आधिकारिक लाइसेंस या सरकारी दस्तावेज़ नहीं",
  "PHARMACIST RECORD PREVIEW": "फ़ार्मासिस्ट रिकॉर्ड पूर्वावलोकन",
  "Not an actual registration certificate": "वास्तविक पंजीकरण प्रमाणपत्र नहीं",
  "HERE’S WHAT YOU’LL FIND": "यहाँ आपको मिलेगा",
  "Everyday essentials,": "रोज़मर्रा की ज़रूरतें,",
  "close at hand.": "अब आपके पास।",
  "Browse a sample of the products we carry. Give us a call to check current availability before visiting.": "हमारे उत्पादों के नमूने देखें। आने से पहले मौजूदा उपलब्धता जानने के लिए हमें कॉल करें।",
  "Search medicines or products...": "दवा या उत्पाद खोजें...",
  "BROWSE BY": "श्रेणी चुनें",
  "All products": "सभी उत्पाद",
  "Tablets & capsules": "टैबलेट और कैप्सूल",
  "Syrups": "सिरप",
  "Injections": "इंजेक्शन",
  "First aid": "प्राथमिक उपचार",
  "Healthcare": "स्वास्थ्य देखभाल",
  "Medical supplies": "चिकित्सा सामग्री",
  "Other products": "अन्य उत्पाद",
  "Indicative availability · DEMO DATA": "संकेतात्मक उपलब्धता · डेमो डेटा",
  "TABLETS": "टैबलेट",
  "SYRUP": "सिरप",
  "FIRST AID": "प्राथमिक उपचार",
  "HEALTHCARE": "स्वास्थ्य देखभाल",
  "SUPPLIES": "चिकित्सा सामग्री",
  "INJECTIONS": "इंजेक्शन",
  "OTHER PRODUCTS": "अन्य उत्पाद",
  "Paracetamol Tablets": "पैरासिटामोल टैबलेट",
  "Paracetamol · 500 mg · Strip of 10": "पैरासिटामोल · 500 mg · 10 की स्ट्रिप",
  "Soothing Cough Syrup": "खांसी का सिरप",
  "Herbal blend · 100 ml bottle": "हर्बल मिश्रण · 100 ml बोतल",
  "Adhesive Bandages": "चिपकने वाली पट्टियाँ",
  "Flexible fabric · Pack of 10": "लचीला कपड़ा · 10 का पैक",
  "Digital Thermometer": "डिजिटल थर्मामीटर",
  "Digital · 1 unit · Reusable": "डिजिटल · 1 नग · दोबारा इस्तेमाल योग्य",
  "Vitamin C Chewables": "विटामिन C चबाने योग्य टैबलेट",
  "Vitamin C · 500 mg · Bottle of 30": "विटामिन C · 500 mg · 30 की बोतल",
  "Absorbent Cotton Roll": "सोखने वाला कॉटन रोल",
  "Medical cotton · 100 g pack": "मेडिकल कॉटन · 100 g पैक",
  "Hand Sanitiser Gel": "हैंड सैनिटाइज़र जेल",
  "Hand gel · 100 ml bottle": "हैंड जेल · 100 ml बोतल",
  "Antacid Suspension": "एंटासिड सस्पेंशन",
  "Digestive suspension · 170 ml": "डाइजेस्टिव सस्पेंशन · 170 ml",
  "Normal Saline": "नॉर्मल सेलाइन",
  "Sodium chloride · 0.9% · 500 ml": "सोडियम क्लोराइड · 0.9% · 500 ml",
  "ORS Sachets": "ORS के सैशे",
  "Oral rehydration salts · 1 sachet": "ओरल रिहाइड्रेशन सॉल्ट · 1 सैशे",
  "Vitamin B-Complex": "विटामिन B-कॉम्प्लेक्स",
  "Vitamin supplement · Strip of 15": "विटामिन सप्लीमेंट · 15 की स्ट्रिप",
  "Antiseptic Liquid": "एंटीसेप्टिक लिक्विड",
  "Topical solution · 100 ml bottle": "त्वचा पर लगाने का घोल · 100 ml बोतल",
  "Hot Water Bottle": "गरम पानी की थैली",
  "Reusable · 1 unit": "दोबारा इस्तेमाल योग्य · 1 नग",
  "Disposable Face Masks": "डिस्पोज़ेबल फेस मास्क",
  "3-ply · Pack of 3": "3-लेयर · 3 का पैक",
  "Available": "उपलब्ध",
  "Limited stock": "सीमित स्टॉक",
  "Unavailable": "अनुपलब्ध",
  "Demo rate": "डेमो दर",
  "OTC example": "OTC उदाहरण",
  "Sample listing": "नमूना सूची",
  "Demo only": "केवल डेमो",
  "No matching products": "कोई मिलता-जुलता उत्पाद नहीं",
  "Try a different search or browse another category.": "दूसरी खोज करें या कोई और श्रेणी चुनें।",
  "Demo prices are illustrative only—not current pharmacy prices or MRP. Confirm current price and stock with the pharmacy. Product names and availability are sample data, not live inventory. Prescription medicines are dispensed only in accordance with applicable requirements. No online sales or ordering is available on this website.": "डेमो कीमतें केवल उदाहरण हैं—ये फ़ार्मेसी की मौजूदा कीमतें या MRP नहीं हैं। मौजूदा कीमत और स्टॉक की पुष्टि फ़ार्मेसी से करें। उत्पादों के नाम और उपलब्धता डेमो डेटा हैं, लाइव इन्वेंटरी नहीं। प्रिस्क्रिप्शन वाली दवाएँ लागू नियमों के अनुसार ही दी जाती हैं। इस वेबसाइट पर ऑनलाइन बिक्री या ऑर्डर की सुविधा नहीं है।",
  "WE’RE JUST AROUND THE CORNER": "हम आपके पास ही हैं",
  "Pop in.": "आइए।",
  "We’re here.": "हम यहीं हैं।",
  "Have a question about an item or want to check what’s in stock? Call us before you visit—we’ll be happy to help.": "किसी उत्पाद के बारे में पूछना है या स्टॉक जानना है? आने से पहले कॉल करें—हमें मदद करके खुशी होगी।",
  "FIND OUR STORE": "हमारा पता",
  "12, Sample Market, Gomti Nagar": "12, सैंपल मार्केट, गोमती नगर",
  "Lucknow, Uttar Pradesh 226010": "लखनऊ, उत्तर प्रदेश 226010",
  "DEMO ADDRESS": "डेमो पता",
  "GIVE US A CALL": "हमें कॉल करें",
  "EMAIL US": "ईमेल करें",
  "STORE HOURS": "दुकान का समय",
  "Every day · 9:00 AM – 9:00 PM": "रोज़ · सुबह 9:00 – रात 9:00 बजे",
  "WhatsApp us": "WhatsApp पर संपर्क करें",
  "Get directions": "रास्ता देखें",
  "Demo contact details — replace before publishing": "डेमो संपर्क जानकारी — प्रकाशित करने से पहले बदलें",
  "Map showing the demo location in Gomti Nagar, Lucknow": "गोमती नगर, लखनऊ में डेमो लोकेशन का नक्शा",
  "Evergreen Pharmacy": "एवरग्रीन फ़ार्मेसी",
  "Gomti Nagar, Lucknow · Demo location": "गोमती नगर, लखनऊ · डेमो लोकेशन",
  "OWNER / PROPRIETOR": "मालिक / प्रोप्राइटर",
  "Details to be provided": "जानकारी दी जानी है",
  "EMAIL": "ईमेल",
  "YEARS SERVING THE COMMUNITY": "समुदाय की सेवा के वर्ष",
  "To be provided by the owner": "मालिक द्वारा जानकारी दी जानी है",
  "STORE NAME": "दुकान का नाम",
  "Your neighbourhood pharmacy. Here for your health, every day.": "आपके पड़ोस की फ़ार्मेसी। हर दिन आपकी सेहत के लिए।",
  "DEMO WEBSITE · SAMPLE DETAILS": "डेमो वेबसाइट · उदाहरण जानकारी",
  "Find us": "हमारा पता",
  "Store information": "दुकान की जानकारी",
  "Drug licence: details to be provided": "दवा लाइसेंस: जानकारी दी जानी है",
  "Registered pharmacist: details to be verified": "पंजीकृत फ़ार्मासिस्ट: जानकारी सत्यापित की जानी है",
  "Open daily · 9:00 AM – 9:00 PM": "रोज़ खुले · सुबह 9:00 – रात 9:00 बजे",
  "Good to know": "ज़रूरी जानकारी",
  "Privacy policy": "गोपनीयता नीति",
  "Terms & conditions": "नियम और शर्तें",
  "Stock information": "स्टॉक की जानकारी",
  "Evergreen Pharmacy. All rights reserved.": "एवरग्रीन फ़ार्मेसी। सर्वाधिकार सुरक्षित।",
  "Demonstration only.": "केवल डेमो।",
  "Designed with care in Lucknow, India": "लखनऊ, भारत में देखभाल से बनाया गया",
  "Privacy policy (demo).": "गोपनीयता नीति (डेमो)।",
  "This sample site has no forms, accounts or online ordering. Embedded map services may process requests under their own privacy terms. Add a pharmacy-specific policy before publishing.": "इस डेमो वेबसाइट पर कोई फ़ॉर्म, अकाउंट या ऑनलाइन ऑर्डर सुविधा नहीं है। एम्बेडेड मैप सेवाएँ अपनी गोपनीयता शर्तों के अनुसार अनुरोध संसाधित कर सकती हैं। प्रकाशित करने से पहले फ़ार्मेसी की अपनी नीति जोड़ें।",
  "Terms & conditions (demo).": "नियम और शर्तें (डेमो)।",
  "Product listings, prices and stock indicators are illustrative only; confirm current price and availability directly with the pharmacy. This site does not provide medical advice or online sales. Add pharmacy-specific terms before publishing.": "उत्पाद सूची, कीमतें और स्टॉक संकेत केवल उदाहरण हैं; मौजूदा कीमत और उपलब्धता की पुष्टि सीधे फ़ार्मेसी से करें। यह साइट चिकित्सीय सलाह या ऑनलाइन बिक्री प्रदान नहीं करती। प्रकाशित करने से पहले फ़ार्मेसी की अपनी शर्तें जोड़ें।",
};

const translatedTextNodes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = textWalker.nextNode())) {
  if (!textNode.parentElement.closest("#language-toggle")) {
    translatedTextNodes.push({ node: textNode, original: textNode.nodeValue });
  }
}

const languageToggle = document.querySelector("#language-toggle");
const searchPlaceholder = "Search medicines or products...";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "hi" ? "hi-IN" : "en-IN";

  translatedTextNodes.forEach(({ node, original }) => {
    if (language === "en") {
      node.nodeValue = original;
      return;
    }

    const phrase = original.trim();
    const translation = hindiTranslations[phrase];
    if (translation) {
      const leadingSpace = original.match(/^\s*/)[0];
      const trailingSpace = original.match(/\s*$/)[0];
      node.nodeValue = `${leadingSpace}${translation}${trailingSpace}`;
    }
  });

  const isHindi = language === "hi";
  document.querySelectorAll(".product-photo").forEach((image) => {
    const productName = image.closest(".product-card").querySelector("h3").textContent;
    image.alt = isHindi ? `डेमो उत्पाद की फ़ोटो: ${productName}` : `Demo product photo: ${productName}`;
  });
  languageToggle.textContent = isHindi ? "English" : "हिंदी";
  languageToggle.setAttribute("aria-label", isHindi ? "Switch language to English" : "Switch language to Hindi");
  languageToggle.setAttribute("aria-pressed", String(isHindi));
  menuToggle.setAttribute(
    "aria-label",
    menuToggle.getAttribute("aria-expanded") === "true"
      ? (isHindi ? "नेविगेशन बंद करें" : "Close navigation")
      : (isHindi ? "नेविगेशन खोलें" : "Open navigation"),
  );
  primaryNav.setAttribute("aria-label", isHindi ? "मुख्य नेविगेशन" : "Main navigation");
  searchInput.placeholder = isHindi ? "दवा या उत्पाद खोजें..." : searchPlaceholder;
  searchInput.setAttribute("aria-label", isHindi ? "दवा या उत्पाद खोजें" : "Search medicines or products");
  document.querySelector(".category-list").setAttribute("aria-label", isHindi ? "उत्पाद श्रेणी के अनुसार छाँटें" : "Filter by product category");
  document.querySelector(".trust-row").setAttribute("aria-label", isHindi ? "फ़ार्मेसी की खास बातें" : "Pharmacy highlights");
  document.querySelector(".hero-art").setAttribute("aria-label", isHindi ? "स्वागत करती फ़ार्मेसी का चित्र" : "Illustration of a welcoming pharmacy counter");
  document.querySelector(".map-card iframe").title = isHindi
    ? "गोमती नगर, लखनऊ में डेमो लोकेशन का नक्शा"
    : "Map showing the demo location in Gomti Nagar, Lucknow";
  document.querySelector(".about-photo img").alt = isHindi
    ? "फ़ार्मेसी के अंदरूनी हिस्से का उदाहरणात्मक डेमो चित्र; यह सत्यापित स्टोर लोकेशन नहीं है"
    : "Illustrative demo image of a pharmacy interior, not a verified store location";
  document.querySelector(".pharmacist-portrait img").alt = isHindi
    ? "डेमो फ़ार्मासिस्ट प्रोफ़ाइल के लिए दिया गया फ़ोटो"
    : "Photo provided for the demo pharmacist profile";
  document.querySelector(".licence-record-preview img").alt = isHindi
    ? "गैर-आधिकारिक डेमो दवा लाइसेंस रिकॉर्ड का नमूना; वैध लाइसेंस नहीं"
    : "Nonofficial demo drug licence record preview; not a valid licence";
  document.querySelector(".pharmacist-record-preview img").alt = isHindi
    ? "गैर-आधिकारिक डेमो फ़ार्मासिस्ट रिकॉर्ड का नमूना; पंजीकरण प्रमाणपत्र नहीं"
    : "Nonofficial demo pharmacist record preview, not a registration certificate";
  document.querySelector(".brand").setAttribute("aria-label", isHindi ? "एवरग्रीन फ़ार्मेसी का होम पेज" : "Evergreen Pharmacy home");
  document.title = isHindi
    ? "एवरग्रीन फ़ार्मेसी | आपकी पड़ोस की फ़ार्मेसी"
    : "Evergreen Pharmacy | Your neighbourhood pharmacy";
  document.querySelector('meta[name="description"]').content = isHindi
    ? "अपने पड़ोस की फ़ार्मेसी से मिलें। दुकान की जानकारी, फ़ार्मासिस्ट विवरण और उदाहरण स्टॉक उपलब्धता देखें। उपलब्धता की पुष्टि के लिए कॉल करें।"
    : "Meet your neighbourhood pharmacy. View store information, pharmacist details and indicative stock availability. Call to confirm availability.";
  filterProducts();
}

languageToggle.addEventListener("click", () => {
  setLanguage(currentLanguage === "en" ? "hi" : "en");
});
