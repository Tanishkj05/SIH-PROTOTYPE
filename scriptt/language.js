// language.js

// Define translations for each language
const translations = {
  en: {
    about: "About Us",
    login: "Login",
    title: "Paralay",
    subtitle: "Real-time crowdsourced ocean hazard reporting",
    submitReport: "Submit Report",
    connectIncois: "Connect to INCOIS",
    totalReports: "Total Reports",
    verified: "Verified",
    topHazard: "Top Detected Hazard",
    sentiment: "Sentiment",
    filters: "Filters",
    observation: "Observation",
    damage: "Damage",
    request: "Request Assistance",
    searchPlaceholder: "Search text...",
    recentReports: "Recent Reports",
    socialPosts: "Social Posts",
    integration: "Integration",
    citizen: "Citizen",
    official: "Official",
    analyst: "Analyst",
    footer: "CoastalWatch prototype • Demo only. Replace local storage with secure backend & authentication for production."
  },

  hi: {
    about: "हमारे बारे में",
    login: "लॉगिन",
    title: "परालय",
    subtitle: "वास्तविक समय में महासागर खतरों की रिपोर्टिंग",
    submitReport: "रिपोर्ट सबमिट करें",
    connectIncois: "इनकॉइस से कनेक्ट करें",
    totalReports: "कुल रिपोर्ट",
    verified: "सत्यापित",
    topHazard: "शीर्ष पहचाना गया खतरा",
    sentiment: "भावना",
    filters: "फ़िल्टर",
    observation: "अवलोकन",
    damage: "नुकसान",
    request: "सहायता का अनुरोध",
    searchPlaceholder: "पाठ खोजें...",
    recentReports: "हाल की रिपोर्टें",
    socialPosts: "सोशल पोस्ट",
    integration: "इंटीग्रेशन",
    citizen: "नागरिक",
    official: "अधिकारी",
    analyst: "विश्लेषक",
    footer: "कोस्टलवॉच प्रोटोटाइप • केवल डेमो। उत्पादन के लिए सुरक्षित बैकएंड और प्रमाणीकरण जोड़ें।"
  },

  ta: {
    about: "எங்களை பற்றி",
    login: "உள்நுழைய",
    title: "பரலே",
    subtitle: "உண்மை நேர கடல் அபாய அறிக்கை",
    submitReport: "அறிக்கை சமர்ப்பிக்கவும்",
    connectIncois: "INCOIS-இன் இணைக்கவும்",
    totalReports: "மொத்த அறிக்கைகள்",
    verified: "சரிபார்க்கப்பட்டது",
    topHazard: "முக்கிய ஆபத்து",
    sentiment: "உணர்வு",
    filters: "வடிகட்டிகள்",
    observation: "கண்காணிப்பு",
    damage: "சேதம்",
    request: "உதவி கோரிக்கை",
    searchPlaceholder: "உரைத் தேடல்...",
    recentReports: "சமீபத்திய அறிக்கைகள்",
    socialPosts: "சமூக பதிவுகள்",
    integration: "இணைப்பு",
    citizen: "குடிமகன்",
    official: "அதிகாரி",
    analyst: "ஆய்வாளர்",
    footer: "CoastalWatch மாதிரி • டெமோ மட்டுமே. உற்பத்திக்கு பாதுகாப்பான பின்புலம் மற்றும் அங்கீகாரம் சேர்க்கவும்."
  },

  te: {
    about: "మా గురించి",
    login: "లాగిన్",
    title: "పరలే",
    subtitle: "తక్షణ సముద్ర ప్రమాద నివేదిక",
    submitReport: "నివేదిక సమర్పించండి",
    connectIncois: "INCOIS కి కనెక్ట్ చేయండి",
    totalReports: "మొత్తం నివేదికలు",
    verified: "సరియైనది",
    topHazard: "అత్యధిక గుర్తించిన ప్రమాదం",
    sentiment: "భావన",
    filters: "ఫిల్టర్లు",
    observation: "పరిశీలన",
    damage: "నష్టం",
    request: "సహాయం అభ్యర్థన",
    searchPlaceholder: "పాఠ్యాన్ని శోధించండి...",
    recentReports: "తాజా నివేదికలు",
    socialPosts: "సోషల్ పోస్టులు",
    integration: "ఇంటిగ్రేషన్",
    citizen: "పౌరుడు",
    official: "అధికారి",
    analyst: "విశ్లేషకుడు",
    footer: "CoastalWatch నమూనా • డెమో మాత్రమే. ఉత్పత్తికి సురక్షితమైన బ్యాక్ ఎండ్ మరియు ధృవీకరణ జోడించండి."
  },

  kn: {
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    login: "ಲಾಗಿನ್",
    title: "ಪರಲೇ",
    subtitle: "ನೈಜ ಸಮಯದ ಸಮುದ್ರ ಅಪಾಯ ವರದಿ",
    submitReport: "ವರದಿ ಸಲ್ಲಿಸಿ",
    connectIncois: "INCOIS ಗೆ ಸಂಪರ್ಕಿಸಿ",
    totalReports: "ಒಟ್ಟು ವರದಿಗಳು",
    verified: "ಪರಿಶೀಲಿಸಲಾಗಿದೆ",
    topHazard: "ಅತ್ಯಧಿಕ ಪತ್ತೆಯಾದ ಅಪಾಯ",
    sentiment: "ಭಾವನೆ",
    filters: "ಫಿಲ್ಟರ್‌ಗಳು",
    observation: "ಅವಲೋಕನ",
    damage: "ಹಾನಿ",
    request: "ಸಹಾಯ ವಿನಂತಿ",
    searchPlaceholder: "ಪಠ್ಯ ಹುಡುಕಿ...",
    recentReports: "ಇತ್ತೀಚಿನ ವರದಿಗಳು",
    socialPosts: "ಸಾಮಾಜಿಕ ಪೋಸ್ಟ್‌ಗಳು",
    integration: "ಇಂಟಿಗ್ರೇಷನ್",
    citizen: "ನಾಗರಿಕ",
    official: "ಅಧಿಕಾರಿ",
    analyst: "ವಿಶ್ಲೇಷಕ",
    footer: "CoastalWatch ಮಾದರಿ • ಡೆಮೋ ಮಾತ್ರ. ಉತ್ಪಾದನೆಗೆ ಸುರಕ್ಷಿತ ಬ್ಯಾಕ್‌ಎಂಡ್ ಮತ್ತು ಪ್ರಮಾಣೀಕರಣವನ್ನು ಸೇರಿಸಿ."
  },

  or: {
    about: "ଆମ ବିଷୟରେ",
    login: "ଲଗଇନ୍",
    title: "ପରାଲେ",
    subtitle: "ସତ୍ୟ ସମୟ ସମୁଦ୍ର ଜଟିଳତା ରିପୋର୍ଟିଂ",
    submitReport: "ରିପୋର୍ଟ ସମର୍ପଣ କରନ୍ତୁ",
    connectIncois: "INCOIS ସହିତ ସଂଯୋଗ କରନ୍ତୁ",
    totalReports: "ମୋଟ ରିପୋର୍ଟ",
    verified: "ସତ୍ୟାପିତ",
    topHazard: "ସର୍ବୋଚ୍ଚ ଚିହ୍ନିତ ବିପଦ",
    sentiment: "ଭାବନା",
    filters: "ଫିଲ୍ଟର୍",
    observation: "ପର୍ଯ୍ୟବେକ୍ଷଣ",
    damage: "କ୍ଷତି",
    request: "ସାହାଯ୍ୟ ଅନୁରୋଧ",
    searchPlaceholder: "ଟେକ୍ସଟ୍ ସନ୍ଧାନ...",
    recentReports: "ସମ୍ପ୍ରତି ରିପୋର୍ଟଗୁଡ଼ିକ",
    socialPosts: "ସୋସିଆଲ୍ ପୋଷ୍ଟଗୁଡ଼ିକ",
    integration: "ଇଣ୍ଟିଗ୍ରେସନ୍",
    citizen: "ନାଗରିକ",
    official: "ଅଧିକାରୀ",
    analyst: "ବିଶ୍ଲେଷକ",
    footer: "CoastalWatch ପ୍ରୋଟୋଟାଇପ • କେବଳ ଡେମୋ। ସୁରକ୍ଷିତ ବ୍ୟାକେଣ୍ଡ ଏବଂ ପ୍ରମାଣିକରଣ ଯୋଡନ୍ତୁ।"
  },

  mr: {
    about: "आमच्याबद्दल",
    login: "लॉगिन",
    title: "परलाय",
    subtitle: "रिअल-टाइम समुद्र धोक्यांचा अहवाल",
    submitReport: "अहवाल सबमिट करा",
    connectIncois: "INCOIS शी कनेक्ट करा",
    totalReports: "एकूण अहवाल",
    verified: "सत्यापित",
    topHazard: "सर्वोच्च ओळखलेला धोका",
    sentiment: "भावना",
    filters: "फिल्टर",
    observation: "निरीक्षण",
    damage: "हानी",
    request: "मदतीची विनंती",
    searchPlaceholder: "मजकूर शोधा...",
    recentReports: "अलीकडील अहवाल",
    socialPosts: "सोशल पोस्ट्स",
    integration: "इंटिग्रेशन",
    citizen: "नागरिक",
    official: "अधिकृत",
    analyst: "विश्लेषक",
    footer: "CoastalWatch प्रोटोटाइप • डेमो फक्त. उत्पादनासाठी सुरक्षित बॅकएंड आणि प्रमाणीकरण जोडा."
  },

  bn: {
    about: "আমাদের সম্পর্কে",
    login: "লগইন",
    title: "পরলয়",
    subtitle: "রিয়েল-টাইম সমুদ্র বিপদ রিপোর্টিং",
    submitReport: "রিপোর্ট জমা দিন",
    connectIncois: "INCOIS-এর সাথে সংযোগ করুন",
    totalReports: "মোট রিপোর্ট",
    verified: "যাচাই করা হয়েছে",
    topHazard: "শীর্ষ সনাক্তকৃত বিপদ",
    sentiment: "ভাব",
    filters: "ফিল্টার",
    observation: "পর্যবেক্ষণ",
    damage: "ক্ষতি",
    request: "সহায়তা অনুরোধ",
    searchPlaceholder: "টেক্সট অনুসন্ধান...",
    recentReports: "সাম্প্রতিক রিপোর্ট",
    socialPosts: "সোশ্যাল পোস্ট",
    integration: "ইন্টিগ্রেশন",
    citizen: "নাগরিক",
    official: "কর্মকর্তা",
    analyst: "বিশ্লেষক",
    footer: "CoastalWatch প্রোটোটাইপ • কেবল ডেমো। প্রোডাকশনের জন্য নিরাপদ ব্যাকএন্ড এবং প্রমাণীকরণ যোগ করুন।"
  }
};

function changeLanguage(lang) {
  const selectedTranslations = translations[lang];

  if (!selectedTranslations) {
    console.error(`Language '${lang}' not found.`);
    return;
  }

  // Update all elements with `data-translate`
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (selectedTranslations[key]) {
      el.textContent = selectedTranslations[key];
    }
  });

  // Also update placeholders like search box, etc.
  const searchBox = document.getElementById('filterQuery');
  if (searchBox && selectedTranslations.searchPlaceholder) {
    searchBox.setAttribute('placeholder', selectedTranslations.searchPlaceholder);
  }
}

// Automatically set to default language (English)
document.addEventListener('DOMContentLoaded', () => {
  changeLanguage('en');
});