
/* =========================================
   TASKFREE - 12 LANGUAGE SYSTEM
   Offline translation engine
========================================= */

const TASKFREE_LANGUAGES = [
  { code: "en", native: "English", direction: "ltr" },
  { code: "mr", native: "मराठी", direction: "ltr" },
  { code: "hi", native: "हिन्दी", direction: "ltr" },
  { code: "ja", native: "日本語", direction: "ltr" },
  { code: "ur", native: "اردو", direction: "rtl" },
  { code: "fr", native: "Français", direction: "ltr" },
  { code: "es", native: "Español", direction: "ltr" },
  { code: "de", native: "Deutsch", direction: "ltr" },
  { code: "zh", native: "中文", direction: "ltr" },
  { code: "bn", native: "বাংলা", direction: "ltr" },
  { code: "ta", native: "தமிழ்", direction: "ltr" },
  { code: "te", native: "తెలుగు", direction: "ltr" }
];

const TASKFREE_LANGUAGE_KEY = "taskfree_language_session";

/* =========================================
   TRANSLATIONS
========================================= */

const TASKFREE_TRANSLATIONS = {
  en: {
    languageHeading: "Select Your Language",
    languageDescription: "Choose your preferred language to continue.",
    selectLanguage: "🌐 Select Language",
    navHome: "Home",
    navAbout: "About",
    navServices: "Services",
    navFounder: "Founder",
    navContact: "Contact",
    navAboutShort: "About",
    navFounderShort: "Founder",
    navContactShort: "Contact",
    toggleNavigation: "Toggle navigation",
    exploreServices: "Explore Services",
    discussProject: "Discuss Your Project",
    meetFounder: "Meet the Founder",
    getInTouch: "Get in Touch",
    contactHeroLabel: "Contact Taskfree",
    contactHeroFirst: "Let's build",
    contactHeroSecond: "together.",
    contactHeroDescription: "Have a business challenge or an automation idea? Tell us about your project and explore how Taskfree can help your business grow.",
    contactGetInTouch: "Get in Touch",
    contactBusinessEnquiries: "Business enquiries",
    contactBusinessDescription: "Contact our team for service enquiries, project discussions and business opportunities.",
    contactBusinessEmail: "Business Email",
    contactLocation: "Location",
    contactAddress: "Nashik, Maharashtra, India",
    contactPhilosophy: "Our Philosophy",
    contactPhilosophyDescription: "We don't automate everything. We automate what actually matters.",
    contactProjectEnquiry: "Project Enquiry",
    contactTellUs: "Tell us about your business",
    contactFullName: "Full Name",
    contactNamePlaceholder: "Enter your name",
    contactBusinessName: "Business Name",
    contactBusinessPlaceholder: "Enter your business name",
    contactEmail: "Business Email",
    contactEmailPlaceholder: "Enter your email",
    contactServiceRequired: "Service Required",
    contactSelectService: "Select a service",
    contactServiceBusiness: "Business Process Automation",
    contactServiceAI: "AI Automation",
    contactServiceAgents: "AI Agents",
    contactServiceChatbots: "AI Chatbots",
    contactServiceVoice: "AI Voice Agents",
    contactServiceWhatsApp: "WhatsApp Automation",
    contactServiceWebsite: "Website Development",
    contactServiceSoftware: "Custom Software & Business Solutions",
    contactServiceOther: "Other / Not Sure",
    contactRequirements: "Project Requirements",
    contactMessagePlaceholder: "Describe your business problem and what you want to achieve.",
    contactPrepareEmail: "Prepare Enquiry Email",
    contactEmailNote: "This opens your email app with the enquiry prepared. Review and send it from your email account.",
    contactEnquiryStatus: "",
    footerTagline: "Your Growth Is Our Purpose.",
    allRightsReserved: "© 2026 Taskfree. All rights reserved."
  },

  mr: {
    languageHeading: "तुमची भाषा निवडा",
    languageDescription: "पुढे जाण्यासाठी तुमची आवडती भाषा निवडा.",
    selectLanguage: "🌐 भाषा निवडा",
    navHome: "मुख्यपृष्ठ",
    navAbout: "आमच्याबद्दल",
    navServices: "सेवा",
    navFounder: "संस्थापक",
    navContact: "संपर्क",
    navAboutShort: "आमच्याबद्दल",
    navFounderShort: "संस्थापक",
    navContactShort: "संपर्क",
    toggleNavigation: "नेव्हिगेशन उघडा किंवा बंद करा",
    exploreServices: "आमच्या सेवा पाहा",
    discussProject: "तुमच्या प्रकल्पाबद्दल चर्चा करा",
    meetFounder: "संस्थापकांना भेटा",
    getInTouch: "संपर्क साधा",
    contactHeroLabel: "Taskfree शी संपर्क साधा",
    contactHeroFirst: "चला, एकत्र",
    contactHeroSecond: "निर्माण करूया.",
    contactHeroDescription: "तुमच्या व्यवसायातील समस्या किंवा ऑटोमेशनची कल्पना आहे का? तुमच्या प्रकल्पाबद्दल आम्हाला सांगा.",
    contactGetInTouch: "संपर्क साधा",
    contactBusinessEnquiries: "व्यावसायिक चौकशी",
    contactBusinessDescription: "सेवा, प्रकल्प आणि व्यावसायिक संधींबद्दल आमच्याशी संपर्क साधा.",
    contactBusinessEmail: "व्यावसायिक ईमेल",
    contactLocation: "ठिकाण",
    contactAddress: "नाशिक, महाराष्ट्र, भारत",
    contactPhilosophy: "आमचे तत्त्वज्ञान",
    contactPhilosophyDescription: "आम्ही प्रत्येक गोष्ट स्वयंचलित करत नाही. आम्ही महत्त्वाच्या गोष्टी स्वयंचलित करतो.",
    contactProjectEnquiry: "प्रकल्प चौकशी",
    contactTellUs: "तुमच्या व्यवसायाबद्दल सांगा",
    contactFullName: "पूर्ण नाव",
    contactNamePlaceholder: "तुमचे नाव लिहा",
    contactBusinessName: "व्यवसायाचे नाव",
    contactBusinessPlaceholder: "व्यवसायाचे नाव लिहा",
    contactEmail: "व्यावसायिक ईमेल",
    contactEmailPlaceholder: "तुमचा ईमेल लिहा",
    contactServiceRequired: "आवश्यक सेवा",
    contactSelectService: "सेवा निवडा",
    contactServiceBusiness: "व्यवसाय प्रक्रिया ऑटोमेशन",
    contactServiceAI: "AI ऑटोमेशन",
    contactServiceAgents: "AI एजंट्स",
    contactServiceChatbots: "AI चॅटबॉट्स",
    contactServiceVoice: "AI व्हॉइस एजंट्स",
    contactServiceWhatsApp: "WhatsApp ऑटोमेशन",
    contactServiceWebsite: "वेबसाइट विकास",
    contactServiceSoftware: "कस्टम सॉफ्टवेअर आणि व्यावसायिक उपाय",
    contactServiceOther: "इतर / निश्चित नाही",
    contactRequirements: "प्रकल्पाच्या गरजा",
    contactMessagePlaceholder: "तुमच्या व्यवसायातील समस्या आणि अपेक्षा सांगा.",
    contactPrepareEmail: "चौकशी ईमेल तयार करा",
    contactEmailNote: "यामुळे तुमच्या ईमेल अॅपमध्ये तयार ईमेल उघडेल. तपासून पाठवा.",
    contactEnquiryStatus: "",
    footerTagline: "तुमची प्रगती हेच आमचे ध्येय.",
    allRightsReserved: "© 2026 Taskfree. सर्व हक्क राखीव."
  },

  hi: {
    languageHeading: "अपनी भाषा चुनें",
    languageDescription: "आगे बढ़ने के लिए अपनी पसंदीदा भाषा चुनें।",
    selectLanguage: "🌐 भाषा चुनें",
    navHome: "होम",
    navAbout: "हमारे बारे में",
    navServices: "सेवाएँ",
    navFounder: "संस्थापक",
    navContact: "संपर्क",
    navAboutShort: "हमारे बारे में",
    navFounderShort: "संस्थापक",
    navContactShort: "संपर्क",
    toggleNavigation: "नेविगेशन खोलें या बंद करें",
    exploreServices: "सेवाएँ देखें",
    discussProject: "अपने प्रोजेक्ट पर चर्चा करें",
    meetFounder: "संस्थापक से मिलें",
    getInTouch: "संपर्क करें",
    contactHeroLabel: "Taskfree से संपर्क करें",
    contactHeroFirst: "आइए, मिलकर",
    contactHeroSecond: "बनाएँ।",
    contactHeroDescription: "क्या आपके व्यवसाय में कोई समस्या है या ऑटोमेशन का विचार है? हमें अपने प्रोजेक्ट के बारे में बताएँ।",
    contactGetInTouch: "संपर्क करें",
    contactBusinessEnquiries: "व्यावसायिक पूछताछ",
    contactBusinessDescription: "सेवाओं, प्रोजेक्ट और व्यावसायिक अवसरों के लिए हमारी टीम से संपर्क करें।",
    contactBusinessEmail: "व्यावसायिक ईमेल",
    contactLocation: "स्थान",
    contactAddress: "नाशिक, महाराष्ट्र, भारत",
    contactPhilosophy: "हमारा सिद्धांत",
    contactPhilosophyDescription: "हम हर चीज़ को ऑटोमेट नहीं करते। हम केवल ज़रूरी चीज़ों को ऑटोमेट करते हैं।",
    contactProjectEnquiry: "प्रोजेक्ट पूछताछ",
    contactTellUs: "अपने व्यवसाय के बारे में बताएँ",
    contactFullName: "पूरा नाम",
    contactNamePlaceholder: "अपना नाम लिखें",
    contactBusinessName: "व्यवसाय का नाम",
    contactBusinessPlaceholder: "अपने व्यवसाय का नाम लिखें",
    contactEmail: "व्यावसायिक ईमेल",
    contactEmailPlaceholder: "अपना ईमेल लिखें",
    contactServiceRequired: "आवश्यक सेवा",
    contactSelectService: "सेवा चुनें",
    contactServiceBusiness: "व्यवसाय प्रक्रिया ऑटोमेशन",
    contactServiceAI: "AI ऑटोमेशन",
    contactServiceAgents: "AI एजेंट",
    contactServiceChatbots: "AI चैटबॉट",
    contactServiceVoice: "AI वॉइस एजेंट",
    contactServiceWhatsApp: "WhatsApp ऑटोमेशन",
    contactServiceWebsite: "वेबसाइट विकास",
    contactServiceSoftware: "कस्टम सॉफ्टवेयर और व्यावसायिक समाधान",
    contactServiceOther: "अन्य / निश्चित नहीं",
    contactRequirements: "प्रोजेक्ट की आवश्यकताएँ",
    contactMessagePlaceholder: "अपने व्यवसाय की समस्या और लक्ष्य बताएँ।",
    contactPrepareEmail: "पूछताछ ईमेल तैयार करें",
    contactEmailNote: "इससे आपका ईमेल ऐप तैयार संदेश के साथ खुलेगा। जाँचकर भेजें।",
    contactEnquiryStatus: "",
    footerTagline: "आपकी प्रगति ही हमारा उद्देश्य है।",
    allRightsReserved: "© 2026 Taskfree. सर्वाधिकार सुरक्षित।"
  },

  ja: {
    languageHeading: "言語を選択",
    languageDescription: "続行するには、お好みの言語を選択してください。",
    selectLanguage: "🌐 言語を選択",
    navHome: "ホーム",
    navAbout: "会社概要",
    navServices: "サービス",
    navFounder: "創業者",
    navContact: "お問い合わせ",
    navAboutShort: "会社概要",
    navFounderShort: "創業者",
    navContactShort: "お問い合わせ",
    toggleNavigation: "ナビゲーションを切り替える",
    exploreServices: "サービスを見る",
    discussProject: "プロジェクトについて相談",
    meetFounder: "創業者について",
    getInTouch: "お問い合わせ",
    contactHeroLabel: "Taskfreeへのお問い合わせ",
    contactHeroFirst: "一緒に",
    contactHeroSecond: "作りましょう。",
    contactHeroDescription: "ビジネスの課題や自動化のアイデアがありますか？プロジェクトについてお聞かせください。",
    contactGetInTouch: "お問い合わせ",
    contactBusinessEnquiries: "ビジネスに関するお問い合わせ",
    contactBusinessDescription: "サービスやプロジェクトについては、チームまでお問い合わせください。",
    contactBusinessEmail: "ビジネスメール",
    contactLocation: "所在地",
    contactAddress: "インド、マハラシュトラ州ナシク",
    contactPhilosophy: "私たちの理念",
    contactPhilosophyDescription: "すべてを自動化するのではなく、本当に重要なことを自動化します。",
    contactProjectEnquiry: "プロジェクトのお問い合わせ",
    contactTellUs: "ビジネスについて教えてください",
    contactFullName: "氏名",
    contactNamePlaceholder: "名前を入力してください",
    contactBusinessName: "会社名",
    contactBusinessPlaceholder: "会社名を入力してください",
    contactEmail: "ビジネスメール",
    contactEmailPlaceholder: "メールアドレスを入力してください",
    contactServiceRequired: "ご希望のサービス",
    contactSelectService: "サービスを選択",
    contactServiceBusiness: "業務プロセス自動化",
    contactServiceAI: "AI自動化",
    contactServiceAgents: "AIエージェント",
    contactServiceChatbots: "AIチャットボット",
    contactServiceVoice: "AI音声エージェント",
    contactServiceWhatsApp: "WhatsApp自動化",
    contactServiceWebsite: "ウェブサイト開発",
    contactServiceSoftware: "カスタムソフトウェアとビジネスソリューション",
    contactServiceOther: "その他 / 未定",
    contactRequirements: "プロジェクトの要件",
    contactMessagePlaceholder: "ビジネスの課題と目標を説明してください。",
    contactPrepareEmail: "問い合わせメールを作成",
    contactEmailNote: "メールアプリが開きます。内容を確認して送信してください。",
    contactEnquiryStatus: "",
    footerTagline: "お客様の成長が私たちの目的です。",
    allRightsReserved: "© 2026 Taskfree. All rights reserved."
  },

  ur: {
    languageHeading: "اپنی زبان منتخب کریں",
    languageDescription: "آگے بڑھنے کے لیے اپنی پسندیدہ زبان منتخب کریں۔",
    selectLanguage: "🌐 زبان منتخب کریں",
    navHome: "ہوم",
    navAbout: "ہمارے بارے میں",
    navServices: "خدمات",
    navFounder: "بانی",
    navContact: "رابطہ",
    navAboutShort: "ہمارے بارے میں",
    navFounderShort: "بانی",
    navContactShort: "رابطہ",
    toggleNavigation: "نیویگیشن کھولیں یا بند کریں",
    exploreServices: "خدمات دیکھیں",
    discussProject: "اپنے منصوبے پر بات کریں",
    meetFounder: "بانی سے ملیں",
    getInTouch: "رابطہ کریں",
    contactHeroLabel: "Taskfree سے رابطہ کریں",
    contactHeroFirst: "آئیے مل کر",
    contactHeroSecond: "بنائیں۔",
    contactHeroDescription: "کیا آپ کے کاروبار میں کوئی مسئلہ ہے یا آٹومیشن کا خیال ہے؟ ہمیں اپنے منصوبے کے بارے میں بتائیں۔",
    contactGetInTouch: "رابطہ کریں",
    contactBusinessEnquiries: "کاروباری پوچھ گچھ",
    contactBusinessDescription: "خدمات اور منصوبوں کے بارے میں ہماری ٹیم سے رابطہ کریں۔",
    contactBusinessEmail: "کاروباری ای میل",
    contactLocation: "مقام",
    contactAddress: "ناسک، مہاراشٹر، بھارت",
    contactPhilosophy: "ہمارا فلسفہ",
    contactPhilosophyDescription: "ہم ہر چیز کو خودکار نہیں بناتے۔ ہم صرف اہم کاموں کو خودکار بناتے ہیں۔",
    contactProjectEnquiry: "منصوبے کے بارے میں پوچھ گچھ",
    contactTellUs: "اپنے کاروبار کے بارے میں بتائیں",
    contactFullName: "پورا نام",
    contactNamePlaceholder: "اپنا نام درج کریں",
    contactBusinessName: "کاروبار کا نام",
    contactBusinessPlaceholder: "کاروبار کا نام درج کریں",
    contactEmail: "کاروباری ای میل",
    contactEmailPlaceholder: "اپنی ای میل درج کریں",
    contactServiceRequired: "درکار خدمت",
    contactSelectService: "خدمت منتخب کریں",
    contactServiceBusiness: "کاروباری عمل کی آٹومیشن",
    contactServiceAI: "AI آٹومیشن",
    contactServiceAgents: "AI ایجنٹس",
    contactServiceChatbots: "AI چیٹ بوٹس",
    contactServiceVoice: "AI وائس ایجنٹس",
    contactServiceWhatsApp: "WhatsApp آٹومیشن",
    contactServiceWebsite: "ویب سائٹ کی تیاری",
    contactServiceSoftware: "کسٹم سافٹ ویئر اور کاروباری حل",
    contactServiceOther: "دیگر / یقین نہیں",
    contactRequirements: "منصوبے کی ضروریات",
    contactMessagePlaceholder: "اپنے کاروبار کے مسئلے اور مقصد کی وضاحت کریں۔",
    contactPrepareEmail: "پوچھ گچھ کی ای میل تیار کریں",
    contactEmailNote: "آپ کی ای میل ایپ تیار پیغام کے ساتھ کھلے گی۔ جائزہ لے کر بھیجیں۔",
    contactEnquiryStatus: "",
    footerTagline: "آپ کی ترقی ہمارا مقصد ہے۔",
    allRightsReserved: "© 2026 Taskfree. جملہ حقوق محفوظ ہیں۔"
  },

  fr: {
    languageHeading: "Choisissez votre langue",
    languageDescription: "Choisissez votre langue préférée pour continuer.",
    selectLanguage: "🌐 Choisir la langue",
    navHome: "Accueil",
    navAbout: "À propos",
    navServices: "Services",
    navFounder: "Fondateur",
    navContact: "Contact",
    navAboutShort: "À propos",
    navFounderShort: "Fondateur",
    navContactShort: "Contact",
    toggleNavigation: "Afficher ou masquer la navigation",
    exploreServices: "Découvrir les services",
    discussProject: "Parler de votre projet",
    meetFounder: "Rencontrer le fondateur",
    getInTouch: "Nous contacter",
    contactHeroLabel: "Contacter Taskfree",
    contactHeroFirst: "Construisons",
    contactHeroSecond: "ensemble.",
    contactHeroDescription: "Vous avez un défi commercial ou une idée d'automatisation ? Parlez-nous de votre projet.",
    contactGetInTouch: "Nous contacter",
    contactBusinessEnquiries: "Demandes professionnelles",
    contactBusinessDescription: "Contactez notre équipe pour vos demandes de services et vos projets.",
    contactBusinessEmail: "E-mail professionnel",
    contactLocation: "Emplacement",
    contactAddress: "Nashik, Maharashtra, Inde",
    contactPhilosophy: "Notre philosophie",
    contactPhilosophyDescription: "Nous n'automatisons pas tout. Nous automatisons ce qui compte vraiment.",
    contactProjectEnquiry: "Demande de projet",
    contactTellUs: "Parlez-nous de votre entreprise",
    contactFullName: "Nom complet",
    contactNamePlaceholder: "Saisissez votre nom",
    contactBusinessName: "Nom de l'entreprise",
    contactBusinessPlaceholder: "Saisissez le nom de votre entreprise",
    contactEmail: "E-mail professionnel",
    contactEmailPlaceholder: "Saisissez votre e-mail",
    contactServiceRequired: "Service souhaité",
    contactSelectService: "Choisir un service",
    contactServiceBusiness: "Automatisation des processus métier",
    contactServiceAI: "Automatisation IA",
    contactServiceAgents: "Agents IA",
    contactServiceChatbots: "Chatbots IA",
    contactServiceVoice: "Agents vocaux IA",
    contactServiceWhatsApp: "Automatisation WhatsApp",
    contactServiceWebsite: "Développement de sites web",
    contactServiceSoftware: "Logiciels personnalisés et solutions métier",
    contactServiceOther: "Autre / Je ne sais pas",
    contactRequirements: "Besoins du projet",
    contactMessagePlaceholder: "Décrivez votre problème commercial et vos objectifs.",
    contactPrepareEmail: "Préparer l'e-mail de demande",
    contactEmailNote: "Votre application de messagerie s'ouvrira avec le message préparé.",
    contactEnquiryStatus: "",
    footerTagline: "Votre croissance est notre objectif.",
    allRightsReserved: "© 2026 Taskfree. Tous droits réservés."
  },

  es: {
    languageHeading: "Selecciona tu idioma",
    languageDescription: "Elige tu idioma preferido para continuar.",
    selectLanguage: "🌐 Seleccionar idioma",
    navHome: "Inicio",
    navAbout: "Acerca de",
    navServices: "Servicios",
    navFounder: "Fundador",
    navContact: "Contacto",
    navAboutShort: "Acerca de",
    navFounderShort: "Fundador",
    navContactShort: "Contacto",
    toggleNavigation: "Mostrar u ocultar navegación",
    exploreServices: "Explorar servicios",
    discussProject: "Hablar sobre tu proyecto",
    meetFounder: "Conocer al fundador",
    getInTouch: "Contáctanos",
    contactHeroLabel: "Contacta con Taskfree",
    contactHeroFirst: "Construyamos",
    contactHeroSecond: "juntos.",
    contactHeroDescription: "¿Tienes un desafío empresarial o una idea de automatización? Cuéntanos tu proyecto.",
    contactGetInTouch: "Contáctanos",
    contactBusinessEnquiries: "Consultas empresariales",
    contactBusinessDescription: "Contacta con nuestro equipo para consultas sobre servicios y proyectos.",
    contactBusinessEmail: "Correo empresarial",
    contactLocation: "Ubicación",
    contactAddress: "Nashik, Maharashtra, India",
    contactPhilosophy: "Nuestra filosofía",
    contactPhilosophyDescription: "No automatizamos todo. Automatizamos lo que realmente importa.",
    contactProjectEnquiry: "Consulta sobre proyectos",
    contactTellUs: "Cuéntanos sobre tu negocio",
    contactFullName: "Nombre completo",
    contactNamePlaceholder: "Introduce tu nombre",
    contactBusinessName: "Nombre del negocio",
    contactBusinessPlaceholder: "Introduce el nombre de tu negocio",
    contactEmail: "Correo empresarial",
    contactEmailPlaceholder: "Introduce tu correo",
    contactServiceRequired: "Servicio requerido",
    contactSelectService: "Selecciona un servicio",
    contactServiceBusiness: "Automatización de procesos empresariales",
    contactServiceAI: "Automatización de IA",
    contactServiceAgents: "Agentes de IA",
    contactServiceChatbots: "Chatbots de IA",
    contactServiceVoice: "Agentes de voz de IA",
    contactServiceWhatsApp: "Automatización de WhatsApp",
    contactServiceWebsite: "Desarrollo web",
    contactServiceSoftware: "Software personalizado y soluciones empresariales",
    contactServiceOther: "Otro / No estoy seguro",
    contactRequirements: "Requisitos del proyecto",
    contactMessagePlaceholder: "Describe el problema de tu negocio y tus objetivos.",
    contactPrepareEmail: "Preparar correo de consulta",
    contactEmailNote: "Tu aplicación de correo se abrirá con el mensaje preparado.",
    contactEnquiryStatus: "",
    footerTagline: "Tu crecimiento es nuestro propósito.",
    allRightsReserved: "© 2026 Taskfree. Todos los derechos reservados."
  },

  de: {
    languageHeading: "Sprache auswählen",
    languageDescription: "Wählen Sie Ihre bevorzugte Sprache, um fortzufahren.",
    selectLanguage: "🌐 Sprache auswählen",
    navHome: "Startseite",
    navAbout: "Über uns",
    navServices: "Dienstleistungen",
    navFounder: "Gründer",
    navContact: "Kontakt",
    navAboutShort: "Über uns",
    navFounderShort: "Gründer",
    navContactShort: "Kontakt",
    toggleNavigation: "Navigation öffnen oder schließen",
    exploreServices: "Dienstleistungen entdecken",
    discussProject: "Projekt besprechen",
    meetFounder: "Gründer kennenlernen",
    getInTouch: "Kontakt aufnehmen",
    contactHeroLabel: "Taskfree kontaktieren",
    contactHeroFirst: "Lassen Sie uns",
    contactHeroSecond: "gemeinsam bauen.",
    contactHeroDescription: "Haben Sie eine geschäftliche Herausforderung oder eine Automatisierungsidee? Erzählen Sie uns von Ihrem Projekt.",
    contactGetInTouch: "Kontakt aufnehmen",
    contactBusinessEnquiries: "Geschäftliche Anfragen",
    contactBusinessDescription: "Kontaktieren Sie unser Team für Serviceanfragen und Projektgespräche.",
    contactBusinessEmail: "Geschäftliche E-Mail",
    contactLocation: "Standort",
    contactAddress: "Nashik, Maharashtra, Indien",
    contactPhilosophy: "Unsere Philosophie",
    contactPhilosophyDescription: "Wir automatisieren nicht alles. Wir automatisieren, was wirklich wichtig ist.",
    contactProjectEnquiry: "Projektanfrage",
    contactTellUs: "Erzählen Sie uns von Ihrem Unternehmen",
    contactFullName: "Vollständiger Name",
    contactNamePlaceholder: "Geben Sie Ihren Namen ein",
    contactBusinessName: "Unternehmensname",
    contactBusinessPlaceholder: "Geben Sie Ihren Unternehmensnamen ein",
    contactEmail: "Geschäftliche E-Mail",
    contactEmailPlaceholder: "Geben Sie Ihre E-Mail ein",
    contactServiceRequired: "Gewünschter Service",
    contactSelectService: "Service auswählen",
    contactServiceBusiness: "Automatisierung von Geschäftsprozessen",
    contactServiceAI: "KI-Automatisierung",
    contactServiceAgents: "KI-Agenten",
    contactServiceChatbots: "KI-Chatbots",
    contactServiceVoice: "KI-Sprachagenten",
    contactServiceWhatsApp: "WhatsApp-Automatisierung",
    contactServiceWebsite: "Webentwicklung",
    contactServiceSoftware: "Individuelle Software und Geschäftslösungen",
    contactServiceOther: "Andere / Noch unsicher",
    contactRequirements: "Projektanforderungen",
    contactMessagePlaceholder: "Beschreiben Sie Ihr Geschäftsproblem und Ihre Ziele.",
    contactPrepareEmail: "Anfrage-E-Mail vorbereiten",
    contactEmailNote: "Ihre E-Mail-App wird mit der vorbereiteten Nachricht geöffnet.",
    contactEnquiryStatus: "",
    footerTagline: "Ihr Wachstum ist unser Ziel.",
    allRightsReserved: "© 2026 Taskfree. Alle Rechte vorbehalten."
  },

  zh: {
    languageHeading: "选择您的语言",
    languageDescription: "请选择您喜欢的语言以继续。",
    selectLanguage: "🌐 选择语言",
    navHome: "首页",
    navAbout: "关于我们",
    navServices: "服务",
    navFounder: "创始人",
    navContact: "联系我们",
    navAboutShort: "关于我们",
    navFounderShort: "创始人",
    navContactShort: "联系",
    toggleNavigation: "切换导航",
    exploreServices: "探索服务",
    discussProject: "讨论您的项目",
    meetFounder: "认识创始人",
    getInTouch: "联系我们",
    contactHeroLabel: "联系 Taskfree",
    contactHeroFirst: "让我们一起",
    contactHeroSecond: "创造。",
    contactHeroDescription: "您有业务挑战或自动化想法吗？请告诉我们您的项目。",
    contactGetInTouch: "联系我们",
    contactBusinessEnquiries: "商务咨询",
    contactBusinessDescription: "如需服务咨询和项目讨论，请联系我们的团队。",
    contactBusinessEmail: "商务邮箱",
    contactLocation: "地点",
    contactAddress: "印度马哈拉施特拉邦纳西克",
    contactPhilosophy: "我们的理念",
    contactPhilosophyDescription: "我们不会自动化所有事情，只自动化真正重要的事情。",
    contactProjectEnquiry: "项目咨询",
    contactTellUs: "告诉我们您的业务",
    contactFullName: "姓名",
    contactNamePlaceholder: "请输入您的姓名",
    contactBusinessName: "企业名称",
    contactBusinessPlaceholder: "请输入企业名称",
    contactEmail: "商务邮箱",
    contactEmailPlaceholder: "请输入您的邮箱",
    contactServiceRequired: "所需服务",
    contactSelectService: "选择服务",
    contactServiceBusiness: "业务流程自动化",
    contactServiceAI: "AI 自动化",
    contactServiceAgents: "AI 智能代理",
    contactServiceChatbots: "AI 聊天机器人",
    contactServiceVoice: "AI 语音代理",
    contactServiceWhatsApp: "WhatsApp 自动化",
    contactServiceWebsite: "网站开发",
    contactServiceSoftware: "定制软件和商业解决方案",
    contactServiceOther: "其他 / 不确定",
    contactRequirements: "项目需求",
    contactMessagePlaceholder: "请描述您的业务问题和目标。",
    contactPrepareEmail: "准备咨询邮件",
    contactEmailNote: "您的邮件应用将打开并显示准备好的邮件。",
    contactEnquiryStatus: "",
    footerTagline: "您的成长就是我们的目标。",
    allRightsReserved: "© 2026 Taskfree. 版权所有。"
  },

  bn: {
    languageHeading: "আপনার ভাষা নির্বাচন করুন",
    languageDescription: "চালিয়ে যেতে আপনার পছন্দের ভাষা নির্বাচন করুন।",
    selectLanguage: "🌐 ভাষা নির্বাচন করুন",
    navHome: "হোম",
    navAbout: "আমাদের সম্পর্কে",
    navServices: "পরিষেবা",
    navFounder: "প্রতিষ্ঠাতা",
    navContact: "যোগাযোগ",
    navAboutShort: "আমাদের সম্পর্কে",
    navFounderShort: "প্রতিষ্ঠাতা",
    navContactShort: "যোগাযোগ",
    toggleNavigation: "নেভিগেশন চালু বা বন্ধ করুন",
    exploreServices: "পরিষেবাগুলি দেখুন",
    discussProject: "আপনার প্রকল্প নিয়ে আলোচনা করুন",
    meetFounder: "প্রতিষ্ঠাতার সঙ্গে পরিচিত হন",
    getInTouch: "যোগাযোগ করুন",
    contactHeroLabel: "Taskfree-এর সঙ্গে যোগাযোগ করুন",
    contactHeroFirst: "আসুন একসঙ্গে",
    contactHeroSecond: "তৈরি করি।",
    contactHeroDescription: "আপনার ব্যবসায় কোনো সমস্যা বা অটোমেশনের ধারণা আছে? আপনার প্রকল্প সম্পর্কে আমাদের জানান।",
    contactGetInTouch: "যোগাযোগ করুন",
    contactBusinessEnquiries: "ব্যবসায়িক অনুসন্ধান",
    contactBusinessDescription: "পরিষেবা ও প্রকল্প সম্পর্কে আমাদের দলের সঙ্গে যোগাযোগ করুন।",
    contactBusinessEmail: "ব্যবসায়িক ইমেল",
    contactLocation: "অবস্থান",
    contactAddress: "নাসিক, মহারাষ্ট্র, ভারত",
    contactPhilosophy: "আমাদের দর্শন",
    contactPhilosophyDescription: "আমরা সবকিছু অটোমেট করি না। আমরা কেবল গুরুত্বপূর্ণ কাজগুলো অটোমেট করি।",
    contactProjectEnquiry: "প্রকল্পের অনুসন্ধান",
    contactTellUs: "আপনার ব্যবসা সম্পর্কে জানান",
    contactFullName: "পুরো নাম",
    contactNamePlaceholder: "আপনার নাম লিখুন",
    contactBusinessName: "ব্যবসার নাম",
    contactBusinessPlaceholder: "আপনার ব্যবসার নাম লিখুন",
    contactEmail: "ব্যবসায়িক ইমেল",
    contactEmailPlaceholder: "আপনার ইমেল লিখুন",
    contactServiceRequired: "প্রয়োজনীয় পরিষেবা",
    contactSelectService: "একটি পরিষেবা নির্বাচন করুন",
    contactServiceBusiness: "ব্যবসায়িক প্রক্রিয়া অটোমেশন",
    contactServiceAI: "AI অটোমেশন",
    contactServiceAgents: "AI এজেন্ট",
    contactServiceChatbots: "AI চ্যাটবট",
    contactServiceVoice: "AI ভয়েস এজেন্ট",
    contactServiceWhatsApp: "WhatsApp অটোমেশন",
    contactServiceWebsite: "ওয়েবসাইট তৈরি",
    contactServiceSoftware: "কাস্টম সফটওয়্যার ও ব্যবসায়িক সমাধান",
    contactServiceOther: "অন্যান্য / নিশ্চিত নই",
    contactRequirements: "প্রকল্পের প্রয়োজনীয়তা",
    contactMessagePlaceholder: "আপনার ব্যবসার সমস্যা এবং লক্ষ্য বর্ণনা করুন।",
    contactPrepareEmail: "অনুসন্ধানের ইমেল তৈরি করুন",
    contactEmailNote: "আপনার ইমেল অ্যাপ প্রস্তুত বার্তাসহ খুলবে।",
    contactEnquiryStatus: "",
    footerTagline: "আপনার উন্নতিই আমাদের লক্ষ্য।",
    allRightsReserved: "© 2026 Taskfree. সর্বস্বত্ব সংরক্ষিত।"
  },

  ta: {
    languageHeading: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    languageDescription: "தொடர உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.",
    selectLanguage: "🌐 மொழியைத் தேர்ந்தெடுக்கவும்",
    navHome: "முகப்பு",
    navAbout: "எங்களைப் பற்றி",
    navServices: "சேவைகள்",
    navFounder: "நிறுவனர்",
    navContact: "தொடர்பு",
    navAboutShort: "எங்களைப் பற்றி",
    navFounderShort: "நிறுவனர்",
    navContactShort: "தொடர்பு",
    toggleNavigation: "வழிசெலுத்தலை மாற்றவும்",
    exploreServices: "சேவைகளைப் பார்க்கவும்",
    discussProject: "உங்கள் திட்டத்தைப் பற்றி பேசுங்கள்",
    meetFounder: "நிறுவனரைச் சந்திக்கவும்",
    getInTouch: "தொடர்பு கொள்ளவும்",
    contactHeroLabel: "Taskfree-ஐ தொடர்பு கொள்ளவும்",
    contactHeroFirst: "ஒன்றாக",
    contactHeroSecond: "உருவாக்குவோம்.",
    contactHeroDescription: "உங்கள் வணிகத்தில் சவால் அல்லது தானியக்க யோசனை உள்ளதா? உங்கள் திட்டத்தைப் பற்றி எங்களிடம் கூறுங்கள்.",
    contactGetInTouch: "தொடர்பு கொள்ளவும்",
    contactBusinessEnquiries: "வணிக விசாரணைகள்",
    contactBusinessDescription: "சேவைகள் மற்றும் திட்டங்கள் குறித்து எங்கள் குழுவைத் தொடர்பு கொள்ளுங்கள்.",
    contactBusinessEmail: "வணிக மின்னஞ்சல்",
    contactLocation: "இடம்",
    contactAddress: "நாசிக், மகாராஷ்டிரா, இந்தியா",
    contactPhilosophy: "எங்கள் கொள்கை",
    contactPhilosophyDescription: "எல்லாவற்றையும் தானியக்கமாக்குவதில்லை. உண்மையில் முக்கியமானவற்றை மட்டுமே தானியக்கமாக்குகிறோம்.",
    contactProjectEnquiry: "திட்ட விசாரணை",
    contactTellUs: "உங்கள் வணிகத்தைப் பற்றி கூறுங்கள்",
    contactFullName: "முழுப் பெயர்",
    contactNamePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
    contactBusinessName: "வணிகப் பெயர்",
    contactBusinessPlaceholder: "உங்கள் வணிகப் பெயரை உள்ளிடவும்",
    contactEmail: "வணிக மின்னஞ்சல்",
    contactEmailPlaceholder: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
    contactServiceRequired: "தேவையான சேவை",
    contactSelectService: "சேவையைத் தேர்ந்தெடுக்கவும்",
    contactServiceBusiness: "வணிக செயல்முறை தானியக்கம்",
    contactServiceAI: "AI தானியக்கம்",
    contactServiceAgents: "AI முகவர்கள்",
    contactServiceChatbots: "AI உரையாடல் கருவிகள்",
    contactServiceVoice: "AI குரல் முகவர்கள்",
    contactServiceWhatsApp: "WhatsApp தானியக்கம்",
    contactServiceWebsite: "இணையதள உருவாக்கம்",
    contactServiceSoftware: "தனிப்பயன் மென்பொருள் மற்றும் வணிகத் தீர்வுகள்",
    contactServiceOther: "மற்றவை / உறுதியாகத் தெரியவில்லை",
    contactRequirements: "திட்டத் தேவைகள்",
    contactMessagePlaceholder: "உங்கள் வணிகச் சிக்கல் மற்றும் இலக்குகளை விவரிக்கவும்.",
    contactPrepareEmail: "விசாரணை மின்னஞ்சலைத் தயாரிக்கவும்",
    contactEmailNote: "தயாரிக்கப்பட்ட செய்தியுடன் உங்கள் மின்னஞ்சல் செயலி திறக்கும்.",
    contactEnquiryStatus: "",
    footerTagline: "உங்கள் வளர்ச்சியே எங்கள் நோக்கம்.",
    allRightsReserved: "© 2026 Taskfree. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
  },

  te: {
    languageHeading: "మీ భాషను ఎంచుకోండి",
    languageDescription: "కొనసాగడానికి మీకు నచ్చిన భాషను ఎంచుకోండి.",
    selectLanguage: "🌐 భాషను ఎంచుకోండి",
    navHome: "హోమ్",
    navAbout: "మా గురించి",
    navServices: "సేవలు",
    navFounder: "వ్యవస్థాపకుడు",
    navContact: "సంప్రదించండి",
    navAboutShort: "మా గురించి",
    navFounderShort: "వ్యవస్థాపకుడు",
    navContactShort: "సంప్రదించండి",
    toggleNavigation: "నావిగేషన్‌ను మార్చండి",
    exploreServices: "సేవలను చూడండి",
    discussProject: "మీ ప్రాజెక్ట్ గురించి చర్చించండి",
    meetFounder: "వ్యవస్థాపకుడిని కలవండి",
    getInTouch: "సంప్రదించండి",
    contactHeroLabel: "Taskfreeను సంప్రదించండి",
    contactHeroFirst: "కలిసి",
    contactHeroSecond: "నిర్మిద్దాం.",
    contactHeroDescription: "మీ వ్యాపారంలో సమస్య లేదా ఆటోమేషన్ ఆలోచన ఉందా? మీ ప్రాజెక్ట్ గురించి మాకు తెలియజేయండి.",
    contactGetInTouch: "సంప్రదించండి",
    contactBusinessEnquiries: "వ్యాపార విచారణలు",
    contactBusinessDescription: "సేవలు మరియు ప్రాజెక్టుల కోసం మా బృందాన్ని సంప్రదించండి.",
    contactBusinessEmail: "వ్యాపార ఇమెయిల్",
    contactLocation: "ప్రాంతం",
    contactAddress: "నాసిక్, మహారాష్ట్ర, భారతదేశం",
    contactPhilosophy: "మా విధానం",
    contactPhilosophyDescription: "మేము ప్రతిదీ ఆటోమేట్ చేయము. నిజంగా ముఖ్యమైన వాటినే ఆటోమేట్ చేస్తాము.",
    contactProjectEnquiry: "ప్రాజెక్ట్ విచారణ",
    contactTellUs: "మీ వ్యాపారం గురించి మాకు చెప్పండి",
    contactFullName: "పూర్తి పేరు",
    contactNamePlaceholder: "మీ పేరును నమోదు చేయండి",
    contactBusinessName: "వ్యాపార పేరు",
    contactBusinessPlaceholder: "మీ వ్యాపార పేరును నమోదు చేయండి",
    contactEmail: "వ్యాపార ఇమెయిల్",
    contactEmailPlaceholder: "మీ ఇమెయిల్ నమోదు చేయండి",
    contactServiceRequired: "అవసరమైన సేవ",
    contactSelectService: "సేవను ఎంచుకోండి",
    contactServiceBusiness: "వ్యాపార ప్రక్రియ ఆటోమేషన్",
    contactServiceAI: "AI ఆటోమేషన్",
    contactServiceAgents: "AI ఏజెంట్లు",
    contactServiceChatbots: "AI చాట్‌బాట్‌లు",
    contactServiceVoice: "AI వాయిస్ ఏజెంట్లు",
    contactServiceWhatsApp: "WhatsApp ఆటోమేషన్",
    contactServiceWebsite: "వెబ్‌సైట్ అభివృద్ధి",
    contactServiceSoftware: "కస్టమ్ సాఫ్ట్‌వేర్ మరియు వ్యాపార పరిష్కారాలు",
    contactServiceOther: "ఇతర / తెలియదు",
    contactRequirements: "ప్రాజెక్ట్ అవసరాలు",
    contactMessagePlaceholder: "మీ వ్యాపార సమస్య మరియు లక్ష్యాలను వివరించండి.",
    contactPrepareEmail: "విచారణ ఇమెయిల్‌ను సిద్ధం చేయండి",
    contactEmailNote: "సిద్ధం చేసిన సందేశంతో మీ ఇమెయిల్ యాప్ తెరుచుకుంటుంది.",
    contactEnquiryStatus: "",
    footerTagline: "మీ అభివృద్ధే మా లక్ష్యం.",
    allRightsReserved: "© 2026 Taskfree. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి."
  }
};

/* =========================================
   LANGUAGE STORAGE
========================================= */

function taskfreeGetSavedLanguage() {
  try {
    return sessionStorage.getItem(TASKFREE_LANGUAGE_KEY);
  } catch (error) {
    return null;
  }
}

function taskfreeSaveLanguage(code) {
  try {
    sessionStorage.setItem(TASKFREE_LANGUAGE_KEY, code);
  } catch (error) {
    console.warn("Taskfree: Could not save language.");
  }
}

/* =========================================
   ORIGINAL TEXT BACKUP
========================================= */

function taskfreeRememberOriginalText() {
  document.querySelectorAll("[data-i18n]").forEach(element => {
    if (!element.hasAttribute("data-original-i18n")) {
      element.setAttribute(
        "data-original-i18n",
        element.textContent
      );
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    if (!element.hasAttribute("data-original-placeholder")) {
      element.setAttribute(
        "data-original-placeholder",
        element.getAttribute("placeholder") || ""
      );
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    if (!element.hasAttribute("data-original-aria-label")) {
      element.setAttribute(
        "data-original-aria-label",
        element.getAttribute("aria-label") || ""
      );
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach(element => {
    if (!element.hasAttribute("data-original-title")) {
      element.setAttribute(
        "data-original-title",
        element.textContent
      );
    }
  });

  document.querySelectorAll("[data-i18n-content]").forEach(element => {
    if (!element.hasAttribute("data-original-content")) {
      element.setAttribute(
        "data-original-content",
        element.getAttribute("content") || ""
      );
    }
  });
}

/* =========================================
   TRANSLATION HELPER
========================================= */

function taskfreeTranslate(key, code) {
  const languageCode = code || taskfreeGetSavedLanguage() || "en";
  const dictionary = TASKFREE_TRANSLATIONS[languageCode] || {};
  const english = TASKFREE_TRANSLATIONS.en || {};

  return dictionary[key] ?? english[key] ?? "";
}

window.taskfreeTranslate = taskfreeTranslate;

/* =========================================
   TRANSLATE CURRENT PAGE
========================================= */

function taskfreeTranslatePage(code) {
  const dictionary = TASKFREE_TRANSLATIONS[code] || TASKFREE_TRANSLATIONS.en;
  const english = TASKFREE_TRANSLATIONS.en;

  taskfreeRememberOriginalText();

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.getAttribute("data-i18n");

    if (dictionary[key] !== undefined) {
      element.textContent = dictionary[key];
    } else if (english[key] !== undefined) {
      element.textContent = english[key];
    } else {
      element.textContent = element.getAttribute("data-original-i18n");
      console.warn("Taskfree missing translation:", key, code);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    const key = element.getAttribute("data-i18n-placeholder");

    if (dictionary[key] !== undefined) {
      element.setAttribute("placeholder", dictionary[key]);
    } else if (english[key] !== undefined) {
      element.setAttribute("placeholder", english[key]);
    } else {
      element.setAttribute(
        "placeholder",
        element.getAttribute("data-original-placeholder")
      );
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    const key = element.getAttribute("data-i18n-aria-label");

    if (dictionary[key] !== undefined) {
      element.setAttribute("aria-label", dictionary[key]);
    } else if (english[key] !== undefined) {
      element.setAttribute("aria-label", english[key]);
    } else {
      element.setAttribute(
        "aria-label",
        element.getAttribute("data-original-aria-label")
      );
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach(element => {
    const key = element.getAttribute("data-i18n-title");

    if (dictionary[key] !== undefined) {
      element.textContent = dictionary[key];
    } else if (english[key] !== undefined) {
      element.textContent = english[key];
    } else {
      element.textContent = element.getAttribute("data-original-title");
    }

    document.title = element.textContent;
  });

  document.querySelectorAll("[data-i18n-content]").forEach(element => {
    const key = element.getAttribute("data-i18n-content");

    if (dictionary[key] !== undefined) {
      element.setAttribute("content", dictionary[key]);
    } else if (english[key] !== undefined) {
      element.setAttribute("content", english[key]);
    } else {
      element.setAttribute(
        "content",
        element.getAttribute("data-original-content")
      );
    }
  });

  document.querySelectorAll("option[data-i18n]").forEach(option => {
    const key = option.getAttribute("data-i18n");

    if (dictionary[key] !== undefined) {
      option.textContent = dictionary[key];
    } else if (english[key] !== undefined) {
      option.textContent = english[key];
    }
  });
}

/* =========================================
   APPLY LANGUAGE
========================================= */

function taskfreeApplyLanguage(code) {
  const language = TASKFREE_LANGUAGES.find(item => item.code === code);

  if (!language) return;

  taskfreeSaveLanguage(language.code);

  document.documentElement.lang = language.code;
  document.documentElement.dir = language.direction;

  document.body.classList.toggle(
    "language-rtl",
    language.direction === "rtl"
  );

  taskfreeTranslatePage(language.code);

  const overlay = document.getElementById("languageOverlay");

  if (overlay) {
    overlay.classList.add("hidden");
  }

  document.dispatchEvent(
    new CustomEvent("taskfreeLanguageChanged", {
      detail: {
        language: language.code,
        direction: language.direction
      }
    })
  );
}

/* =========================================
   CREATE LANGUAGE SELECTOR
========================================= */

function taskfreeCreateLanguageSelector() {
  let overlay = document.getElementById("languageOverlay");

  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "languageOverlay";
    overlay.className = "language-overlay hidden";

    overlay.innerHTML = `
      <div class="language-panel">
        <h2 data-i18n="languageHeading">Select Your Language</h2>
        <p data-i18n="languageDescription">
          Choose your preferred language to continue.
        </p>
        <div class="language-grid" id="languageGrid"></div>
      </div>
    `;

    document.body.appendChild(overlay);
  }

  let grid = document.getElementById("languageGrid");

  if (!grid) {
    grid = document.createElement("div");
    grid.id = "languageGrid";
    grid.className = "language-grid";
    overlay.querySelector(".language-panel").appendChild(grid);
  }

  grid.innerHTML = "";

  TASKFREE_LANGUAGES.forEach(language => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "language-option";
    button.textContent = language.native;
    button.setAttribute("lang", language.code);
    button.setAttribute("dir", language.direction);
    button.setAttribute("aria-label", language.native);

    button.addEventListener("click", () => {
      taskfreeApplyLanguage(language.code);
    });

    grid.appendChild(button);
  });
}

/* =========================================
   OPEN LANGUAGE SELECTOR
========================================= */

function taskfreeOpenLanguageSelector() {
  const overlay = document.getElementById("languageOverlay");

  if (overlay) {
    overlay.classList.remove("hidden");
  }
}

window.taskfreeOpenLanguageSelector = taskfreeOpenLanguageSelector;

/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  taskfreeCreateLanguageSelector();

  const savedLanguage = taskfreeGetSavedLanguage();

  const validLanguage = TASKFREE_LANGUAGES.some(
    language => language.code === savedLanguage
  );

  if (validLanguage) {
    taskfreeApplyLanguage(savedLanguage);
  } else {
    taskfreeOpenLanguageSelector();
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest(".language-trigger");

    if (trigger) {
      event.preventDefault();
      taskfreeOpenLanguageSelector();
    }
  });
});
