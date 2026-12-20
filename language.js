
/* =========================================================
   TASKFREE AUTOMATIONS & AI STUDIO
   LANGUAGE SYSTEM — ENGLISH / HINDI / MARATHI
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "taskfree_language_session";

  const languages = {
    en: { name: "English", native: "English" },
    hi: { name: "Hindi", native: "हिन्दी" },
    mr: { name: "Marathi", native: "मराठी" }
  };

  /*
    Each entry contains:
    [English, Hindi, Marathi]
  */

  const words = {
    languageHeading: [
      "Select Your Language",
      "अपनी भाषा चुनें",
      "तुमची भाषा निवडा"
    ],
    languageSelectorTitle: [
      "Select Your Language",
      "अपनी भाषा चुनें",
      "तुमची भाषा निवडा"
    ],
    languageDescription: [
      "Choose your preferred language to continue.",
      "आगे बढ़ने के लिए अपनी पसंदीदा भाषा चुनें।",
      "पुढे जाण्यासाठी तुमची पसंतीची भाषा निवडा."
    ],
    languageSelectorDescription: [
      "Choose your preferred language to continue.",
      "आगे बढ़ने के लिए अपनी पसंदीदा भाषा चुनें।",
      "पुढे जाण्यासाठी तुमची पसंतीची भाषा निवडा."
    ],

    toggleNavigation: [
      "Toggle navigation",
      "नेविगेशन खोलें या बंद करें",
      "नेव्हिगेशन उघडा किंवा बंद करा"
    ],
    openNavigation: [
      "Open navigation",
      "नेविगेशन खोलें",
      "नेव्हिगेशन उघडा"
    ],
    selectLanguage: [
      "🌐 Select Language",
      "🌐 भाषा चुनें",
      "🌐 भाषा निवडा"
    ],

    navHome: ["Home", "होम", "मुख्यपृष्ठ"],
    navAbout: ["About Us", "हमारे बारे में", "आमच्याबद्दल"],
    navAboutShort: ["About", "परिचय", "परिचय"],
    navServices: ["Services", "सेवाएँ", "सेवा"],
    navFounder: ["Founder & CEO", "संस्थापक और CEO", "संस्थापक आणि CEO"],
    navFounderShort: ["Founder", "संस्थापक", "संस्थापक"],
    navContact: ["Contact Us", "संपर्क करें", "संपर्क साधा"],
    navContactShort: ["Contact", "संपर्क", "संपर्क"],

    exploreServices: [
      "Explore Services",
      "सेवाएँ देखें",
      "सेवा पहा"
    ],
    discussProject: [
      "Discuss Your Project",
      "अपने प्रोजेक्ट पर चर्चा करें",
      "तुमच्या प्रोजेक्टबद्दल चर्चा करा"
    ],
    meetFounder: [
      "Meet the Founder",
      "संस्थापक से मिलें",
      "संस्थापकांना भेटा"
    ],
    aboutTaskfree: [
      "About Taskfree",
      "Taskfree के बारे में",
      "Taskfree बद्दल"
    ],
    readJourney: [
      "Read the Journey",
      "सफ़र के बारे में पढ़ें",
      "प्रवासाबद्दल वाचा"
    ],
    getInTouch: [
      "Get in Touch",
      "संपर्क करें",
      "संपर्क साधा"
    ],
    allRightsReserved: [
      "All rights reserved.",
      "सर्वाधिकार सुरक्षित।",
      "सर्व हक्क राखीव."
    ],

    /* HOME PAGE */

    pageTitle: [
      "Taskfree | Automations & AI Studio",
      "Taskfree | ऑटोमेशन और AI स्टूडियो",
      "Taskfree | ऑटोमेशन आणि AI स्टुडिओ"
    ],
    pageDescription: [
      "Taskfree Automations & AI Studio builds practical automation, AI and technology solutions for businesses.",
      "Taskfree Automations & AI Studio व्यवसायों के लिए उपयोगी ऑटोमेशन, AI और टेक्नोलॉजी समाधान बनाता है।",
      "Taskfree Automations & AI Studio व्यवसायांसाठी उपयुक्त ऑटोमेशन, AI आणि तंत्रज्ञान उपाय तयार करते."
    ],
    heroEyebrow: [
      "AUTOMATION • AI • TECHNOLOGY",
      "ऑटोमेशन • AI • तकनीक",
      "ऑटोमेशन • AI • तंत्रज्ञान"
    ],
    heroTitleFirst: [
      "Your Growth",
      "आपकी प्रगति",
      "तुमची प्रगती"
    ],
    heroTitleSecond: [
      "Is Our Purpose.",
      "हमारा उद्देश्य है।",
      "हेच आमचे ध्येय आहे."
    ],
    heroDescription: [
      "Taskfree develops practical automation, AI and digital solutions designed to simplify business operations and support sustainable growth.",
      "Taskfree ऐसे उपयोगी ऑटोमेशन, AI और डिजिटल समाधान बनाता है जो व्यावसायिक काम को आसान बनाते हैं और विकास में मदद करते हैं।",
      "Taskfree व्यवसायाचे काम सोपे करण्यासाठी आणि सातत्यपूर्ण प्रगतीसाठी उपयुक्त ऑटोमेशन, AI आणि डिजिटल उपाय तयार करते."
    ],
    whatWeDo: [
      "WHAT WE DO",
      "हम क्या करते हैं",
      "आम्ही काय करतो"
    ],
    servicesHeading: [
      "Solutions That Move Your Business Forward",
      "आपके व्यवसाय को आगे बढ़ाने वाले समाधान",
      "तुमच्या व्यवसायाला पुढे नेणारे उपाय"
    ],
    servicesDescription: [
      "We combine technology and practical thinking to create solutions that help businesses work smarter.",
      "हम तकनीक और व्यावहारिक सोच को मिलाकर ऐसे समाधान बनाते हैं जो व्यवसायों को बेहतर तरीके से काम करने में मदद करते हैं।",
      "तंत्रज्ञान आणि व्यावहारिक विचार एकत्र करून आम्ही व्यवसायांना अधिक चांगल्या पद्धतीने काम करण्यास मदत करणारे उपाय तयार करतो."
    ],

    serviceBusinessProcess: [
      "Business Process Automation",
      "व्यावसायिक प्रक्रिया ऑटोमेशन",
      "व्यवसाय प्रक्रिया ऑटोमेशन"
    ],
    serviceBusinessProcessDesc: [
      "Reduce repetitive work and make everyday business processes more efficient.",
      "बार-बार किए जाने वाले काम कम करें और रोज़मर्रा की व्यावसायिक प्रक्रियाओं को बेहतर बनाएँ।",
      "वारंवार करावे लागणारे काम कमी करा आणि दैनंदिन व्यावसायिक प्रक्रिया अधिक कार्यक्षम बनवा."
    ],
    serviceAIAutomation: [
      "AI Automation",
      "AI ऑटोमेशन",
      "AI ऑटोमेशन"
    ],
    serviceAIAutomationDesc: [
      "Connect intelligent tools with your workflows to simplify complex tasks.",
      "जटिल काम आसान बनाने के लिए स्मार्ट टूल्स को अपने वर्कफ़्लो से जोड़ें।",
      "कठीण कामे सोपी करण्यासाठी स्मार्ट टूल्स तुमच्या कामाच्या प्रक्रियेशी जोडा."
    ],
    serviceAIAgents: [
      "AI Agents",
      "AI एजेंट",
      "AI एजंट"
    ],
    serviceAIAgentsDesc: [
      "Build smart assistants that can understand tasks and support business operations.",
      "ऐसे स्मार्ट सहायक बनाएँ जो काम समझकर व्यावसायिक गतिविधियों में मदद कर सकें।",
      "काम समजून व्यवसायाच्या कामकाजात मदत करणारे स्मार्ट सहाय्यक तयार करा."
    ],
    serviceAIChatbots: [
      "AI Chatbots",
      "AI चैटबॉट",
      "AI चॅटबॉट"
    ],
    serviceAIChatbotsDesc: [
      "Help customers get useful answers and information through automated conversations.",
      "ऑटोमेटेड बातचीत के ज़रिए ग्राहकों को उपयोगी जवाब और जानकारी दें।",
      "ऑटोमेटेड संभाषणाद्वारे ग्राहकांना उपयुक्त उत्तरे आणि माहिती द्या."
    ],
    serviceAIVoiceAgents: [
      "AI Voice Agents",
      "AI वॉइस एजेंट",
      "AI व्हॉइस एजंट"
    ],
    serviceAIVoiceAgentsDesc: [
      "Support customer communication with intelligent voice-based experiences.",
      "स्मार्ट वॉइस तकनीक से ग्राहकों के साथ बातचीत में मदद करें।",
      "स्मार्ट व्हॉइस तंत्रज्ञानाद्वारे ग्राहकांशी संवाद साधण्यास मदत करा."
    ],
    serviceWhatsApp: [
      "WhatsApp Automation",
      "WhatsApp ऑटोमेशन",
      "WhatsApp ऑटोमेशन"
    ],
    serviceWhatsAppDesc: [
      "Make customer communication, enquiries and updates easier through WhatsApp.",
      "WhatsApp के ज़रिए ग्राहक संवाद, पूछताछ और अपडेट आसान बनाएँ।",
      "WhatsApp द्वारे ग्राहकांशी संवाद, चौकशी आणि अपडेट्स सोपे करा."
    ],
    serviceWebsite: [
      "Website Development",
      "वेबसाइट डेवलपमेंट",
      "वेबसाइट डेव्हलपमेंट"
    ],
    serviceWebsiteDesc: [
      "Create modern, responsive websites that present your business professionally.",
      "आधुनिक और सभी डिवाइस पर काम करने वाली वेबसाइट बनाएँ जो आपके व्यवसाय को पेशेवर रूप से दिखाए।",
      "तुमचा व्यवसाय व्यावसायिक पद्धतीने सादर करणाऱ्या आधुनिक आणि सर्व उपकरणांवर चालणाऱ्या वेबसाइट तयार करा."
    ],
    serviceCustomSoftware: [
      "Custom Software",
      "कस्टम सॉफ्टवेयर",
      "कस्टम सॉफ्टवेअर"
    ],
    serviceCustomSoftwareDesc: [
      "Develop digital solutions designed around your business needs.",
      "आपके व्यवसाय की ज़रूरतों के अनुसार डिजिटल समाधान विकसित करें।",
      "तुमच्या व्यवसायाच्या गरजांनुसार डिजिटल उपाय विकसित करा."
    ],

    ourApproach: [
      "OUR APPROACH",
      "हमारा तरीका",
      "आमचा दृष्टिकोन"
    ],
    businessFirstHeading: [
      "Business First. Technology Second.",
      "पहले व्यवसाय। फिर तकनीक।",
      "आधी व्यवसाय. नंतर तंत्रज्ञान."
    ],
    approachDescription: [
      "Technology should solve real problems, not create unnecessary complexity.",
      "तकनीक का काम असली समस्याएँ हल करना है, अनावश्यक जटिलता बढ़ाना नहीं।",
      "तंत्रज्ञानाने खऱ्या समस्या सोडवल्या पाहिजेत; अनावश्यक गुंतागुंत निर्माण करू नये."
    ],
    approachQuote: [
      "We don't automate everything. We automate what actually matters.",
      "हम हर चीज़ को ऑटोमेट नहीं करते। हम उसी काम को ऑटोमेट करते हैं जो वास्तव में ज़रूरी है।",
      "आम्ही प्रत्येक गोष्ट ऑटोमेट करत नाही. जे खरोखर महत्त्वाचे आहे तेच ऑटोमेट करतो."
    ],
    approachUnderstand: ["Understand", "समझें", "समजून घ्या"],
    approachUnderstandDesc: [
      "We first understand your business, challenges and the work that needs improvement.",
      "हम पहले आपके व्यवसाय, चुनौतियों और सुधार की ज़रूरत वाले काम को समझते हैं।",
      "आम्ही सर्वप्रथम तुमचा व्यवसाय, अडचणी आणि सुधारणा आवश्यक असलेली कामे समजून घेतो."
    ],
    approachDesign: ["Design", "योजना बनाएँ", "रचना करा"],
    approachDesignDesc: [
      "We plan a practical solution that fits your workflow and business requirements.",
      "हम आपकी कार्यप्रणाली और व्यावसायिक ज़रूरतों के अनुसार उपयोगी समाधान की योजना बनाते हैं।",
      "तुमच्या कामाच्या पद्धती आणि व्यावसायिक गरजांनुसार आम्ही उपयुक्त उपायाची योजना तयार करतो."
    ],
    approachBuild: ["Build", "बनाएँ", "तयार करा"],
    approachBuildDesc: [
      "We develop and improve the solution with a focus on usefulness and reliability.",
      "हम उपयोगिता और भरोसे को ध्यान में रखकर समाधान बनाते और बेहतर करते हैं।",
      "उपयुक्तता आणि विश्वासार्हता लक्षात घेऊन आम्ही उपाय तयार करतो आणि सुधारतो."
    ],
    readyToGrow: [
      "READY TO GROW?",
      "क्या आप आगे बढ़ने के लिए तैयार हैं?",
      "प्रगतीसाठी तयार आहात?"
    ],
    ctaHeading: [
      "Let's Build Your Next Solution.",
      "आइए, आपका अगला समाधान बनाएँ।",
      "चला, तुमचा पुढचा उपाय तयार करूया."
    ],
    ctaDescription: [
      "Have a business challenge? Let's discuss how the right technology can help.",
      "क्या आपके व्यवसाय में कोई चुनौती है? आइए चर्चा करें कि सही तकनीक कैसे मदद कर सकती है।",
      "व्यवसायात काही अडचण आहे का? योग्य तंत्रज्ञान कशी मदत करू शकते याबद्दल चर्चा करूया."
    ],

    footerDescription: [
      "Your Growth Is Our Purpose. Practical automation, AI and technology solutions for businesses.",
      "आपकी प्रगति हमारा उद्देश्य है। व्यवसायों के लिए उपयोगी ऑटोमेशन, AI और तकनीकी समाधान।",
      "तुमची प्रगती हेच आमचे ध्येय आहे. व्यवसायांसाठी उपयुक्त ऑटोमेशन, AI आणि तंत्रज्ञान उपाय."
    ],
    footerLocation: [
      "Nashik, Maharashtra, India",
      "नाशिक, महाराष्ट्र, भारत",
      "नाशिक, महाराष्ट्र, भारत"
    ],
    footerCompany: ["Company", "कंपनी", "कंपनी"],
    footerQuickLinks: ["Quick Links", "त्वरित लिंक", "महत्त्वाच्या लिंक"],
    footerTagline: [
      "Your Growth Is Our Purpose.",
      "आपकी प्रगति हमारा उद्देश्य है।",
      "तुमची प्रगती हेच आमचे ध्येय आहे."
    ],

    /* ABOUT PAGE */

    aboutPageTitle: [
      "About Us | Taskfree Automations & AI Studio",
      "हमारे बारे में | Taskfree Automations & AI Studio",
      "आमच्याबद्दल | Taskfree Automations & AI Studio"
    ],
    aboutPageDescription: [
      "Discover Taskfree's mission, vision and business-first approach to intelligent automation.",
      "Taskfree का उद्देश्य, दृष्टिकोण और व्यवसाय-केंद्रित ऑटोमेशन का तरीका जानें।",
      "Taskfree चे ध्येय, दृष्टी आणि व्यवसाय-केंद्रित ऑटोमेशनचा दृष्टिकोन जाणून घ्या."
    ],
    aboutEyebrow: ["ABOUT TASKFREE", "TASKFREE के बारे में", "TASKFREE बद्दल"],
    aboutHeroFirst: [
      "Technology with",
      "उद्देश्य के साथ",
      "ध्येयासह"
    ],
    aboutHeroSecond: [
      "a purpose.",
      "तकनीक।",
      "तंत्रज्ञान."
    ],
    aboutHeroDescription: [
      "Taskfree Automations & AI Studio is a technology agency focused on helping businesses grow through intelligent automation, AI agents and practical digital solutions.",
      "Taskfree Automations & AI Studio एक टेक्नोलॉजी एजेंसी है जो स्मार्ट ऑटोमेशन, AI एजेंट और उपयोगी डिजिटल समाधानों के ज़रिए व्यवसायों को आगे बढ़ने में मदद करती है।",
      "Taskfree Automations & AI Studio ही एक तंत्रज्ञान संस्था आहे जी स्मार्ट ऑटोमेशन, AI एजंट आणि उपयुक्त डिजिटल उपायांद्वारे व्यवसायांना प्रगती करण्यास मदत करते."
    ],
    whoWeAre: ["WHO WE ARE", "हम कौन हैं", "आम्ही कोण आहोत"],
    businessFirstHeading: [
      "Business first. Technology second.",
      "पहले व्यवसाय। फिर तकनीक।",
      "आधी व्यवसाय. नंतर तंत्रज्ञान."
    ],
    whoWeAreParagraph1: [
      "We believe technology should solve real business problems, reduce repetitive work and create meaningful opportunities for growth.",
      "हमारा मानना है कि तकनीक को वास्तविक व्यावसायिक समस्याएँ हल करनी चाहिए, बार-बार होने वाले काम कम करने चाहिए और विकास के नए अवसर बनाने चाहिए।",
      "तंत्रज्ञानाने खऱ्या व्यावसायिक समस्या सोडवाव्यात, वारंवार करावे लागणारे काम कमी करावे आणि प्रगतीच्या संधी निर्माण कराव्यात, असा आमचा विश्वास आहे."
    ],
    whoWeAreParagraph2: [
      "At Taskfree, our approach starts with understanding the business, its challenges and its goals before choosing the right technology.",
      "Taskfree में हमारा तरीका सही तकनीक चुनने से पहले व्यवसाय, उसकी चुनौतियों और उसके लक्ष्यों को समझने से शुरू होता है।",
      "Taskfree मध्ये योग्य तंत्रज्ञान निवडण्यापूर्वी व्यवसाय, त्यातील अडचणी आणि उद्दिष्टे समजून घेण्यापासून आमचा दृष्टिकोन सुरू होतो."
    ],
    ourDirection: ["OUR DIRECTION", "हमारी दिशा", "आमची दिशा"],
    missionVisionHeading: [
      "Mission & Vision",
      "मिशन और विज़न",
      "ध्येय आणि दृष्टी"
    ],
    missionNumber: ["01 / MISSION", "01 / मिशन", "01 / ध्येय"],
    ourMission: ["Our Mission", "हमारा मिशन", "आमचे ध्येय"],
    missionDescription: [
      "To make intelligent automation accessible and useful for businesses of every size, helping teams save time, improve operations and focus on growth.",
      "हर आकार के व्यवसाय के लिए स्मार्ट ऑटोमेशन को उपयोगी और सुलभ बनाना, ताकि टीमें समय बचाएँ, कामकाज सुधारें और विकास पर ध्यान दें।",
      "प्रत्येक आकाराच्या व्यवसायासाठी स्मार्ट ऑटोमेशन उपयुक्त आणि सहज उपलब्ध करणे, जेणेकरून टीमचा वेळ वाचेल, कामकाज सुधारेल आणि प्रगतीवर लक्ष केंद्रित करता येईल."
    ],
    visionNumber: ["02 / VISION", "02 / विज़न", "02 / दृष्टी"],
    ourVision: ["Our Vision", "हमारा विज़न", "आमची दृष्टी"],
    visionDescription: [
      "To contribute to a future where businesses use technology thoughtfully to create better experiences and sustainable growth.",
      "ऐसे भविष्य में योगदान देना जहाँ व्यवसाय बेहतर अनुभव और सतत विकास के लिए तकनीक का सही उपयोग करें।",
      "अशा भविष्याच्या निर्मितीत योगदान देणे जिथे व्यवसाय उत्तम अनुभव आणि शाश्वत प्रगतीसाठी तंत्रज्ञानाचा योग्य वापर करतील."
    ],
    ourPhilosophy: ["OUR PHILOSOPHY", "हमारा सिद्धांत", "आमचे तत्त्वज्ञान"],
    meaningfulAutomation: [
      "Meaningful Automation",
      "उपयोगी ऑटोमेशन",
      "अर्थपूर्ण ऑटोमेशन"
    ],
    philosophyFirst: [
      "Technology should have",
      "तकनीक का होना चाहिए",
      "तंत्रज्ञानाचा असावा"
    ],
    philosophySecond: [
      "a clear purpose.",
      "एक स्पष्ट उद्देश्य।",
      "एक स्पष्ट उद्देश."
    ],
    philosophyDescription: [
      "We focus on practical solutions that address real needs instead of adding technology without a reason.",
      "हम बिना वजह तकनीक जोड़ने के बजाय वास्तविक ज़रूरतों को पूरा करने वाले उपयोगी समाधानों पर ध्यान देते हैं।",
      "कारण नसताना तंत्रज्ञान जोडण्याऐवजी खऱ्या गरजा पूर्ण करणाऱ्या उपयुक्त उपायांवर आम्ही लक्ष केंद्रित करतो."
    ],
    ourApproach: ["OUR APPROACH", "हमारा तरीका", "आमचा दृष्टिकोन"],
    howWeThink: ["How We Think", "हम कैसे सोचते हैं", "आमचा विचार"],
    approachPlan: ["Plan", "योजना", "नियोजन"],
    approachPlanDesc: [
      "We identify the right approach for the business.",
      "हम व्यवसाय के लिए सही तरीका तय करते हैं।",
      "आम्ही व्यवसायासाठी योग्य मार्ग ठरवतो."
    ],
    approachBuild: ["Build", "बनाएँ", "तयार करा"],
    approachBuildDesc: [
      "We create a solution around the identified needs.",
      "हम पहचानी गई ज़रूरतों के अनुसार समाधान बनाते हैं।",
      "ओळखलेल्या गरजांनुसार आम्ही उपाय तयार करतो."
    ],
    approachImprove: ["Improve", "सुधारें", "सुधारणा करा"],
    approachImproveDesc: [
      "We review and improve the solution over time.",
      "हम समय के साथ समाधान की समीक्षा और सुधार करते हैं।",
      "आम्ही वेळोवेळी उपायाचे परीक्षण करून त्यात सुधारणा करतो."
    ],
    approachUnderstand: ["Understand", "समझें", "समजून घ्या"],
    approachUnderstandDesc: [
      "We take time to understand the business and its challenges.",
      "हम व्यवसाय और उसकी चुनौतियों को समझने के लिए समय देते हैं।",
      "व्यवसाय आणि त्यातील अडचणी समजून घेण्यासाठी आम्ही वेळ देतो."
    ],
    ourCommitment: ["OUR COMMITMENT", "हमारी प्रतिबद्धता", "आमची बांधिलकी"],
    whatMatters: ["What Matters", "क्या महत्वपूर्ण है", "काय महत्त्वाचे आहे"],
    businessValue: ["Business Value", "व्यावसायिक मूल्य", "व्यावसायिक मूल्य"],
    businessValueDescription: [
      "Solutions should deliver useful outcomes for the business.",
      "समाधानों से व्यवसाय को वास्तविक लाभ मिलना चाहिए।",
      "उपायांमुळे व्यवसायाला प्रत्यक्ष फायदा झाला पाहिजे."
    ],
    transparency: ["Transparency", "पारदर्शिता", "पारदर्शकता"],
    transparencyDescription: [
      "Clear communication and honest expectations matter.",
      "स्पष्ट बातचीत और सही अपेक्षाएँ महत्वपूर्ण हैं।",
      "स्पष्ट संवाद आणि योग्य अपेक्षा महत्त्वाच्या आहेत."
    ],
    practicalInnovation: [
      "Practical Innovation",
      "व्यावहारिक नवाचार",
      "व्यावहारिक नावीन्य"
    ],
    practicalInnovationDescription: [
      "We focus on innovation that can be useful in everyday work.",
      "हम ऐसे नवाचार पर ध्यान देते हैं जो रोज़मर्रा के काम में उपयोगी हो।",
      "दैनंदिन कामात उपयोगी ठरणाऱ्या नावीन्यावर आम्ही लक्ष केंद्रित करतो."
    ],
    continuousGrowth: [
      "Continuous Growth",
      "निरंतर विकास",
      "सतत प्रगती"
    ],
    continuousGrowthDescription: [
      "We believe in learning, reviewing and improving continuously.",
      "हम लगातार सीखने, समीक्षा करने और सुधार करने में विश्वास रखते हैं।",
      "सतत शिकणे, परीक्षण करणे आणि सुधारणा करणे यावर आमचा विश्वास आहे."
    ],
    ourAmbition: ["OUR AMBITION", "हमारी महत्वाकांक्षा", "आमची महत्त्वाकांक्षा"],
    globalImpactHeading: [
      "A Wider Impact",
      "व्यापक प्रभाव",
      "व्यापक प्रभाव"
    ],
    globalImpactParagraph1: [
      "We aim to build solutions that can support businesses across industries and locations.",
      "हम ऐसे समाधान बनाना चाहते हैं जो अलग-अलग उद्योगों और स्थानों के व्यवसायों की मदद कर सकें।",
      "विविध उद्योगांतील आणि ठिकाणांवरील व्यवसायांना मदत करणारे उपाय तयार करण्याचे आमचे उद्दिष्ट आहे."
    ],
    globalImpactParagraph2: [
      "Our ambition is to keep learning, improving and contributing to a more thoughtful use of technology.",
      "हमारा उद्देश्य लगातार सीखना, सुधार करना और तकनीक के बेहतर उपयोग में योगदान देना है।",
      "सतत शिकणे, सुधारणा करणे आणि तंत्रज्ञानाच्या अधिक योग्य वापरात योगदान देणे हे आमचे उद्दिष्ट आहे."
    ],
    taskfreeStudio: ["TASKFREE STUDIO", "TASKFREE स्टूडियो", "TASKFREE स्टुडिओ"],
    brandSlogan: [
      "Your Growth Is Our Purpose.",
      "आपकी प्रगति हमारा उद्देश्य है।",
      "तुमची प्रगती हेच आमचे ध्येय आहे."
    ],
    ctaAboutDescription: [
      "Discover how practical technology can support your business.",
      "जानें कि उपयोगी तकनीक आपके व्यवसाय की कैसे मदद कर सकती है।",
      "उपयुक्त तंत्रज्ञान तुमच्या व्यवसायाला कशी मदत करू शकते ते जाणून घ्या."
    ],
    founderStory: ["Meet the Founder", "संस्थापक से मिलें", "संस्थापकांना भेटा"],

    /* FOUNDER PAGE */

    founderPageTitle: [
      "Founder & CEO | Taskfree Automations & AI Studio",
      "संस्थापक और CEO | Taskfree Automations & AI Studio",
      "संस्थापक आणि CEO | Taskfree Automations & AI Studio"
    ],
    founderPageDescription: [
      "Meet the founder of Taskfree Automations & AI Studio and discover the vision behind the company.",
      "Taskfree Automations & AI Studio के संस्थापक और कंपनी के पीछे की सोच को जानें।",
      "Taskfree Automations & AI Studio चे संस्थापक आणि कंपनीमागील दृष्टी जाणून घ्या."
    ],
    founderEyebrow: [
      "THE FOUNDER",
      "संस्थापक",
      "संस्थापक"
    ],
    founderHeroFirst: [
      "Building with",
      "निर्माण की शुरुआत",
      "निर्मितीची सुरुवात"
    ],
    founderHeroSecond: [
      "Purpose & Vision.",
      "उद्देश्य और दृष्टि के साथ।",
      "ध्येय आणि दृष्टीसह."
    ],
    founderHeroDescription: [
      "The journey behind Taskfree is driven by curiosity, practical thinking and a belief in using technology to solve real problems.",
      "Taskfree की यात्रा जिज्ञासा, व्यावहारिक सोच और वास्तविक समस्याओं को हल करने के लिए तकनीक के उपयोग में विश्वास से प्रेरित है।",
      "Taskfree चा प्रवास जिज्ञासा, व्यावहारिक विचार आणि खऱ्या समस्या सोडवण्यासाठी तंत्रज्ञान वापरण्याच्या विश्वासातून प्रेरित आहे."
    ],
    founderRole: [
      "Founder & CEO",
      "संस्थापक और CEO",
      "संस्थापक आणि CEO"
    ],
    founderBeginning: [
      "THE BEGINNING",
      "शुरुआत",
      "सुरुवात"
    ],
    founderJourneyHeading: [
      "The Journey",
      "सफ़र",
      "प्रवास"
    ],
    founderJourney1: [
      "An early interest in business and technology created the curiosity to look for better ways of working.",
      "व्यवसाय और तकनीक में शुरुआती रुचि ने काम करने के बेहतर तरीकों को खोजने की जिज्ञासा पैदा की।",
      "व्यवसाय आणि तंत्रज्ञानातील सुरुवातीच्या आवडीमुळे काम करण्याचे अधिक चांगले मार्ग शोधण्याची जिज्ञासा निर्माण झाली."
    ],
    founderJourney2: [
      "Seeing repetitive tasks in everyday business operations highlighted opportunities for improvement.",
      "रोज़मर्रा के व्यावसायिक कामों में बार-बार होने वाले कार्यों को देखकर सुधार के अवसर समझ आए।",
      "दैनंदिन व्यावसायिक कामांमधील वारंवार होणारी कामे पाहून सुधारणेच्या संधी लक्षात आल्या."
    ],
    founderJourney3: [
      "Learning about automation and AI opened new possibilities for solving practical problems.",
      "ऑटोमेशन और AI के बारे में सीखने से व्यावहारिक समस्याएँ हल करने की नई संभावनाएँ सामने आईं।",
      "ऑटोमेशन आणि AI बद्दल शिकल्यामुळे व्यावहारिक समस्या सोडवण्याच्या नवीन शक्यता समोर आल्या."
    ],
    founderJourney4: [
      "Taskfree was shaped around the idea of building useful technology solutions for businesses.",
      "Taskfree को व्यवसायों के लिए उपयोगी तकनीकी समाधान बनाने के विचार के साथ विकसित किया गया।",
      "व्यवसायांसाठी उपयुक्त तंत्रज्ञान उपाय तयार करण्याच्या विचारातून Taskfree ची निर्मिती झाली."
    ],
    founderJourney5: [
      "The journey continues through learning, building and improving one solution at a time.",
      "यह सफ़र लगातार सीखने, बनाने और हर समाधान को बेहतर करने के साथ आगे बढ़ रहा है।",
      "शिकत, तयार करत आणि प्रत्येक उपाय सुधारत हा प्रवास पुढे सुरू आहे."
    ],
    founderVisionLabel: ["THE VISION", "दृष्टि", "दृष्टी"],
    founderVisionHeading: [
      "A Vision for the Future",
      "भविष्य के लिए एक दृष्टि",
      "भविष्यासाठी एक दृष्टी"
    ],
    founderVision1: [
      "Build practical technology that makes everyday business work simpler.",
      "ऐसी उपयोगी तकनीक बनाना जो रोज़मर्रा के व्यावसायिक काम को आसान बनाए।",
      "दैनंदिन व्यावसायिक काम सोपे करणारे उपयुक्त तंत्रज्ञान तयार करणे."
    ],
    founderVision2: [
      "Create solutions that grow through learning, reliability and meaningful innovation.",
      "ऐसे समाधान बनाना जो सीखने, भरोसे और उपयोगी नवाचार के साथ आगे बढ़ें।",
      "शिकणे, विश्वासार्हता आणि अर्थपूर्ण नावीन्य यांच्या मदतीने विकसित होणारे उपाय तयार करणे."
    ],
    leadershipLabel: ["LEADERSHIP PRINCIPLES", "नेतृत्व के सिद्धांत", "नेतृत्वाची तत्त्वे"],
    leadershipHeading: [
      "Principles That Guide Us",
      "हमारे मार्गदर्शक सिद्धांत",
      "आम्हाला मार्गदर्शन करणारी तत्त्वे"
    ],
    leadershipBusinessFirst: [
      "Business First",
      "पहले व्यवसाय",
      "आधी व्यवसाय"
    ],
    leadershipBusinessFirstDesc: [
      "Understand the problem before choosing the technology.",
      "तकनीक चुनने से पहले समस्या को समझें।",
      "तंत्रज्ञान निवडण्यापूर्वी समस्या समजून घ्या."
    ],
    leadershipInnovation: ["Innovation", "नवाचार", "नावीन्य"],
    leadershipInnovationDesc: [
      "Explore better ways to solve practical challenges.",
      "व्यावहारिक चुनौतियों को हल करने के बेहतर तरीके खोजें।",
      "व्यावहारिक अडचणी सोडवण्याचे अधिक चांगले मार्ग शोधा."
    ],
    leadershipTrust: ["Trust", "विश्वास", "विश्वास"],
    leadershipTrustDesc: [
      "Build clear communication and dependable solutions.",
      "स्पष्ट बातचीत और भरोसेमंद समाधान बनाएँ।",
      "स्पष्ट संवाद आणि विश्वासार्ह उपाय तयार करा."
    ],
    leadershipLearning: ["Continuous Learning", "लगातार सीखना", "सतत शिकणे"],
    leadershipLearningDesc: [
      "Keep learning, testing and improving.",
      "सीखते रहें, परीक्षण करें और सुधार करें।",
      "शिकत राहा, चाचणी करा आणि सुधारणा करा."
    ],
    founderBeliefLabel: ["CORE BELIEF", "मुख्य विश्वास", "मुख्य विश्वास"],
    founderBeliefHeading: [
      "What We Believe",
      "हमारा विश्वास",
      "आमचा विश्वास"
    ],
    founderBeliefFirst: [
      "Technology should serve people and businesses.",
      "तकनीक को लोगों और व्यवसायों के काम आना चाहिए।",
      "तंत्रज्ञानाने लोकांना आणि व्यवसायांना मदत केली पाहिजे."
    ],
    founderBeliefSecond: [
      "A good solution begins with understanding the real problem.",
      "एक अच्छा समाधान वास्तविक समस्या को समझने से शुरू होता है।",
      "चांगल्या उपायाची सुरुवात खरी समस्या समजून घेण्यापासून होते."
    ],
    founderBeliefDescription: [
      "At Taskfree, we want every solution to have a clear purpose and practical value.",
      "Taskfree में हम चाहते हैं कि हर समाधान का एक स्पष्ट उद्देश्य और व्यावहारिक मूल्य हो।",
      "Taskfree मध्ये प्रत्येक उपायामागे स्पष्ट उद्देश आणि व्यावहारिक मूल्य असावे, असे आम्हाला वाटते."
    ],
    founderRoadAhead: ["THE ROAD AHEAD", "आगे का रास्ता", "पुढील वाटचाल"],
    founderRoadHeading: [
      "Looking Ahead",
      "आगे की ओर",
      "पुढील वाटचाल"
    ],
    founderRoad1: [
      "Keep building useful solutions and learning from real-world challenges.",
      "उपयोगी समाधान बनाते रहना और वास्तविक चुनौतियों से सीखना।",
      "उपयुक्त उपाय तयार करत राहणे आणि प्रत्यक्ष अडचणींमधून शिकणे."
    ],
    founderRoad2: [
      "Grow Taskfree through thoughtful work, strong values and continuous improvement.",
      "सोच-समझकर किए गए काम, मजबूत मूल्यों और निरंतर सुधार के साथ Taskfree को आगे बढ़ाना।",
      "विचारपूर्वक काम, मजबूत मूल्ये आणि सतत सुधारणांद्वारे Taskfree ची प्रगती करणे."
    ],
    founderCtaLabel: ["CONNECT WITH TASKFREE", "TASKFREE से जुड़ें", "TASKFREE शी जोडा"],
    founderCtaHeading: [
      "Let's Build Something Meaningful.",
      "आइए, कुछ उपयोगी बनाएँ।",
      "चला, काहीतरी अर्थपूर्ण तयार करूया."
    ],
    founderCtaDescription: [
      "Explore our services and discover how we approach business challenges.",
      "हमारी सेवाएँ देखें और जानें कि हम व्यावसायिक चुनौतियों को कैसे हल करते हैं।",
      "आमच्या सेवा पाहा आणि आम्ही व्यावसायिक अडचणी कशा सोडवतो ते जाणून घ्या."
    ],
    founderRoadAhead: ["THE ROAD AHEAD", "आगे का रास्ता", "पुढील वाटचाल"],

    /* SERVICES PAGE */

    servicesPageTitle: [
      "Our Services | Taskfree Automations & AI Studio",
      "हमारी सेवाएँ | Taskfree Automations & AI Studio",
      "आमच्या सेवा | Taskfree Automations & AI Studio"
    ],
    servicesPageDescription: [
      "Explore Taskfree's business technology, automation and AI services.",
      "Taskfree की व्यावसायिक तकनीक, ऑटोमेशन और AI सेवाएँ देखें।",
      "Taskfree च्या व्यावसायिक तंत्रज्ञान, ऑटोमेशन आणि AI सेवा जाणून घ्या."
    ],
    breadcrumbServices: ["OUR SERVICES", "हमारी सेवाएँ", "आमच्या सेवा"],
    servicesEyebrow: ["WHAT WE OFFER", "हम क्या प्रदान करते हैं", "आम्ही काय देतो"],
    servicesHeroFirst: [
      "Technology That",
      "ऐसी तकनीक जो",
      "असे तंत्रज्ञान जे"
    ],
    servicesHeroSecond: [
      "Works For You.",
      "आपके लिए काम करे।",
      "तुमच्यासाठी काम करते."
    ],
    servicesHeroDescription: [
      "Explore practical technology solutions designed around your business needs.",
      "आपके व्यवसाय की ज़रूरतों के अनुसार बनाए गए उपयोगी तकनीकी समाधान देखें।",
      "तुमच्या व्यवसायाच्या गरजांनुसार तयार केलेले उपयुक्त तंत्रज्ञान उपाय जाणून घ्या."
    ],
    serviceNavBusiness: ["Business Automation", "बिज़नेस ऑटोमेशन", "व्यवसाय ऑटोमेशन"],
    serviceNavAI: ["AI Automation", "AI ऑटोमेशन", "AI ऑटोमेशन"],
    serviceNavAgents: ["AI Agents", "AI एजेंट", "AI एजंट"],
    serviceNavChatbots: ["AI Chatbots", "AI चैटबॉट", "AI चॅटबॉट"],
    serviceNavVoice: ["Voice Agents", "वॉइस एजेंट", "व्हॉइस एजंट"],
    serviceNavWhatsApp: ["WhatsApp Automation", "WhatsApp ऑटोमेशन", "WhatsApp ऑटोमेशन"],
    serviceNavWebsites: ["Website Development", "वेबसाइट डेवलपमेंट", "वेबसाइट डेव्हलपमेंट"],
    serviceNavSoftware: ["Custom Software", "कस्टम सॉफ्टवेयर", "कस्टम सॉफ्टवेअर"],
    serviceNumber01: ["01 / BUSINESS AUTOMATION", "01 / बिज़नेस ऑटोमेशन", "01 / व्यवसाय ऑटोमेशन"],
    serviceNumber02: ["02 / AI AUTOMATION", "02 / AI ऑटोमेशन", "02 / AI ऑटोमेशन"],
    serviceNumber03: ["03 / AI AGENTS", "03 / AI एजेंट", "03 / AI एजंट"],
    serviceNumber04: ["04 / AI CHATBOTS", "04 / AI चैटबॉट", "04 / AI चॅटबॉट"],
    serviceNumber05: ["05 / VOICE AGENTS", "05 / वॉइस एजेंट", "05 / व्हॉइस एजंट"],
    serviceNumber06: ["06 / WHATSAPP AUTOMATION", "06 / WhatsApp ऑटोमेशन", "06 / WhatsApp ऑटोमेशन"],
    serviceNumber07: ["07 / WEBSITE DEVELOPMENT", "07 / वेबसाइट डेवलपमेंट", "07 / वेबसाइट डेव्हलपमेंट"],
    serviceNumber08: ["08 / CUSTOM SOFTWARE", "08 / कस्टम सॉफ्टवेयर", "08 / कस्टम सॉफ्टवेअर"],
    businessAutomationTitle: ["Business Process Automation", "व्यावसायिक प्रक्रिया ऑटोमेशन", "व्यवसाय प्रक्रिया ऑटोमेशन"],
    businessAutomationDescription: [
      "Reduce repetitive work and connect everyday business processes.",
      "बार-बार होने वाले काम कम करें और रोज़मर्रा की व्यावसायिक प्रक्रियाओं को जोड़ें।",
      "वारंवार होणारे काम कमी करा आणि दैनंदिन व्यावसायिक प्रक्रिया एकत्र जोडा."
    ],
    keyCapabilities: ["KEY CAPABILITIES", "मुख्य क्षमताएँ", "मुख्य क्षमता"],
    businessAutomationItem1: ["Workflow automation", "वर्कफ़्लो ऑटोमेशन", "वर्कफ्लो ऑटोमेशन"],
    businessAutomationItem2: ["Data handling and organisation", "डेटा प्रबंधन और व्यवस्था", "डेटा व्यवस्थापन आणि मांडणी"],
    businessAutomationItem3: ["Task and process coordination", "काम और प्रक्रिया समन्वय", "काम आणि प्रक्रिया समन्वय"],
    businessAutomationItem4: ["Operational efficiency", "कामकाज में सुधार", "कामकाजातील कार्यक्षमता"],
    businessBenefit: ["BUSINESS BENEFIT", "व्यावसायिक लाभ", "व्यावसायिक फायदा"],
    businessAutomationBenefit: [
      "Save time and make routine operations more efficient.",
      "समय बचाएँ और नियमित कामकाज को अधिक कुशल बनाएँ।",
      "वेळ वाचवा आणि नियमित कामकाज अधिक कार्यक्षम बनवा."
    ],
    discussProject: ["Discuss Your Project", "अपने प्रोजेक्ट पर चर्चा करें", "तुमच्या प्रोजेक्टबद्दल चर्चा करा"],
    aiAutomationTitle: ["AI Automation", "AI ऑटोमेशन", "AI ऑटोमेशन"],
    aiAutomationDescription: [
      "Connect AI tools with business workflows to support intelligent task handling.",
      "बुद्धिमान तरीके से काम करने के लिए AI टूल्स को व्यावसायिक वर्कफ़्लो से जोड़ें।",
      "स्मार्ट पद्धतीने काम करण्यासाठी AI टूल्स व्यवसायाच्या वर्कफ्लोशी जोडा."
    ],
    aiAutomationItem1: ["AI-powered workflows", "AI आधारित वर्कफ़्लो", "AI आधारित वर्कफ्लो"],
    aiAutomationItem2: ["Information processing", "जानकारी का प्रसंस्करण", "माहिती प्रक्रिया"],
    aiAutomationItem3: ["Automated task support", "ऑटोमेटेड कार्य सहायता", "स्वयंचलित कामासाठी मदत"],
    aiAutomationItem4: ["Connected digital tools", "जुड़े हुए डिजिटल टूल्स", "एकमेकांशी जोडलेली डिजिटल साधने"],
    aiAutomationBenefit: [
      "Make complex workflows easier to manage.",
      "जटिल वर्कफ़्लो को संभालना आसान बनाएँ।",
      "कठीण वर्कफ्लो हाताळणे सोपे करा."
    ],
    aiAgentsTitle: ["AI Agents", "AI एजेंट", "AI एजंट"],
    aiAgentsDescription: [
      "Create task-focused digital assistants to support defined business activities.",
      "विशिष्ट व्यावसायिक कामों में मदद करने वाले डिजिटल सहायक बनाएँ।",
      "ठरावीक व्यावसायिक कामांमध्ये मदत करणारे डिजिटल सहाय्यक तयार करा."
    ],
    aiAgentsItem1: ["Task understanding", "काम को समझना", "काम समजून घेणे"],
    aiAgentsItem2: ["Multi-step task support", "कई चरणों वाले काम में सहायता", "अनेक टप्प्यांच्या कामात मदत"],
    aiAgentsItem3: ["Business workflow integration", "व्यावसायिक वर्कफ़्लो से जुड़ाव", "व्यावसायिक वर्कफ्लोशी जोडणी"],
    aiAgentsItem4: ["Controlled task execution", "नियंत्रित कार्य निष्पादन", "नियंत्रित कामाची अंमलबजावणी"],
    aiAgentsBenefit: [
      "Support teams with digital assistance for defined tasks.",
      "टीम को तय कामों के लिए डिजिटल सहायता दें।",
      "ठरावीक कामांसाठी टीमला डिजिटल सहाय्य द्या."
    ],
    aiChatbotsTitle: ["AI Chatbots", "AI चैटबॉट", "AI चॅटबॉट"],
    aiChatbotsDescription: [
      "Help customers find information and get answers through automated conversations.",
      "ऑटोमेटेड बातचीत के ज़रिए ग्राहकों को जानकारी और जवाब पाने में मदद करें।",
      "स्वयंचलित संभाषणाद्वारे ग्राहकांना माहिती आणि उत्तरे मिळवण्यास मदत करा."
    ],
    aiChatbotsItem1: ["Customer enquiry handling", "ग्राहक पूछताछ प्रबंधन", "ग्राहकांच्या चौकशीचे व्यवस्थापन"],
    aiChatbotsItem2: ["Frequently asked questions", "अक्सर पूछे जाने वाले सवाल", "वारंवार विचारले जाणारे प्रश्न"],
    aiChatbotsItem3: ["Information assistance", "जानकारी सहायता", "माहिती सहाय्य"],
    aiChatbotsItem4: ["Conversation workflows", "बातचीत की प्रक्रियाएँ", "संभाषण प्रक्रिया"],
    aiChatbotsBenefit: [
      "Help customers access useful information more easily.",
      "ग्राहकों को उपयोगी जानकारी आसानी से पाने में मदद करें।",
      "ग्राहकांना उपयुक्त माहिती सहज मिळवण्यास मदत करा."
    ],
    voiceAgentsTitle: ["AI Voice Agents", "AI वॉइस एजेंट", "AI व्हॉइस एजंट"],
    voiceAgentsDescription: [
      "Support calls and customer communication through intelligent voice experiences.",
      "स्मार्ट वॉइस तकनीक के ज़रिए कॉल और ग्राहक संवाद में सहायता करें।",
      "स्मार्ट व्हॉइस तंत्रज्ञानाद्वारे कॉल आणि ग्राहक संवादाला मदत करा."
    ],
    voiceAgentsItem1: ["Voice-based assistance", "वॉइस आधारित सहायता", "व्हॉइस आधारित सहाय्य"],
    voiceAgentsItem2: ["Call enquiry support", "कॉल पूछताछ सहायता", "कॉल चौकशी सहाय्य"],
    voiceAgentsItem3: ["Information responses", "जानकारी के जवाब", "माहितीची उत्तरे"],
    voiceAgentsItem4: ["Call workflow integration", "कॉल वर्कफ़्लो एकीकरण", "कॉल वर्कफ्लो एकत्रीकरण"],
    voiceAgentsBenefit: [
      "Support customer communication through voice.",
      "वॉइस के ज़रिए ग्राहक संवाद में मदद करें।",
      "व्हॉइसद्वारे ग्राहक संवादाला मदत करा."
    ],
    whatsappAutomationTitle: ["WhatsApp Automation", "WhatsApp ऑटोमेशन", "WhatsApp ऑटोमेशन"],
    whatsappAutomationDescription: [
      "Simplify customer communication, enquiries, updates and routine interactions.",
      "ग्राहक संवाद, पूछताछ, अपडेट और नियमित बातचीत को आसान बनाएँ।",
      "ग्राहक संवाद, चौकशी, अपडेट्स आणि नियमित संभाषण सोपे करा."
    ],
    whatsappItem1: ["Automated replies", "ऑटोमेटेड जवाब", "स्वयंचलित उत्तरे"],
    whatsappItem2: ["Customer enquiry workflows", "ग्राहक पूछताछ वर्कफ़्लो", "ग्राहक चौकशी वर्कफ्लो"],
    whatsappItem3: ["Booking and update messages", "बुकिंग और अपडेट संदेश", "बुकिंग आणि अपडेट संदेश"],
    whatsappItem4: ["Connected business tools", "जुड़े हुए व्यावसायिक टूल्स", "जोडलेली व्यावसायिक साधने"],
    whatsappBenefit: [
      "Make customer communication more organised and convenient.",
      "ग्राहक संवाद को अधिक व्यवस्थित और सुविधाजनक बनाएँ।",
      "ग्राहक संवाद अधिक व्यवस्थित आणि सोयीस्कर करा."
    ],
    websiteDevelopmentTitle: ["Website Development", "वेबसाइट डेवलपमेंट", "वेबसाइट डेव्हलपमेंट"],
    websiteDevelopmentDescription: [
      "Build modern websites that communicate your business clearly across devices.",
      "ऐसी आधुनिक वेबसाइट बनाएँ जो सभी डिवाइस पर आपके व्यवसाय को स्पष्ट रूप से दिखाए।",
      "सर्व उपकरणांवर तुमचा व्यवसाय स्पष्टपणे सादर करणाऱ्या आधुनिक वेबसाइट तयार करा."
    ],
    websiteItem1: ["Responsive layouts", "रिस्पॉन्सिव लेआउट", "रिस्पॉन्सिव लेआउट"],
    websiteItem2: ["Business-focused pages", "व्यवसाय-केंद्रित पेज", "व्यवसाय-केंद्रित पृष्ठे"],
    websiteItem3: ["Clear navigation", "आसान नेविगेशन", "सोपे नेव्हिगेशन"],
    websiteItem4: ["Modern visual design", "आधुनिक दृश्य डिज़ाइन", "आधुनिक दृश्य रचना"],
    websiteBenefit: [
      "Present your business professionally online.",
      "अपने व्यवसाय को ऑनलाइन पेशेवर रूप से प्रस्तुत करें।",
      "तुमचा व्यवसाय ऑनलाइन व्यावसायिक पद्धतीने सादर करा."
    ],
    customSoftwareTitle: ["Custom Software", "कस्टम सॉफ्टवेयर", "कस्टम सॉफ्टवेअर"],
    customSoftwareDescription: [
      "Develop digital tools and systems around specific business requirements.",
      "विशिष्ट व्यावसायिक ज़रूरतों के अनुसार डिजिटल टूल्स और सिस्टम विकसित करें।",
      "विशिष्ट व्यावसायिक गरजांनुसार डिजिटल साधने आणि प्रणाली विकसित करा."
    ],
    softwareItem1: ["Business-specific systems", "व्यवसाय के अनुसार सिस्टम", "व्यवसायानुसार प्रणाली"],
    softwareItem2: ["Custom functionality", "कस्टम सुविधाएँ", "सानुकूल सुविधा"],
    softwareItem3: ["Workflow-focused tools", "वर्कफ़्लो आधारित टूल्स", "वर्कफ्लो आधारित साधने"],
    softwareItem4: ["Practical digital solutions", "उपयोगी डिजिटल समाधान", "उपयुक्त डिजिटल उपाय"],
    softwareBenefit: [
      "Use digital systems designed around your needs.",
      "अपनी ज़रूरतों के अनुसार बनाए गए डिजिटल सिस्टम का उपयोग करें।",
      "तुमच्या गरजांनुसार तयार केलेल्या डिजिटल प्रणाली वापरा."
    ],
    servicesPhilosophyEyebrow: ["OUR PHILOSOPHY", "हमारा सिद्धांत", "आमचे तत्त्वज्ञान"],
    servicesPurposeFirst: ["Technology should", "तकनीक को", "तंत्रज्ञानाने"],
    servicesPurposeSecond: ["serve a purpose.", "उद्देश्य पूरा करना चाहिए।", "एक उद्देश साध्य केला पाहिजे."],
    servicesPhilosophyQuote: [
      "The right solution starts with the right understanding.",
      "सही समाधान की शुरुआत सही समझ से होती है।",
      "योग्य उपायाची सुरुवात योग्य समजुतीने होते."
    ],
    servicesPhilosophyDescription: [
      "We focus on understanding business needs and choosing technology that delivers practical value.",
      "हम व्यावसायिक ज़रूरतों को समझने और वास्तविक लाभ देने वाली तकनीक चुनने पर ध्यान देते हैं।",
      "व्यावसायिक गरजा समजून घेणे आणि प्रत्यक्ष फायदा देणारे तंत्रज्ञान निवडणे यावर आम्ही लक्ष केंद्रित करतो."
    ],
    servicesContactEyebrow: ["LET'S CONNECT", "आइए जुड़ें", "चला जोडले जाऊया"],
    servicesContactHeading: [
      "Have a Project in Mind?",
      "क्या आपके पास कोई प्रोजेक्ट है?",
      "तुमच्या मनात एखादा प्रोजेक्ट आहे का?"
    ],
    servicesContactDescription: [
      "Tell us about your business needs and let's explore a practical solution.",
      "हमें अपनी व्यावसायिक ज़रूरतें बताएँ और एक उपयोगी समाधान पर चर्चा करें।",
      "तुमच्या व्यावसायिक गरजा सांगा आणि उपयुक्त उपाय शोधूया."
    ],
    footerStudio: ["AUTOMATIONS & AI STUDIO", "ऑटोमेशन और AI स्टूडियो", "ऑटोमेशन आणि AI स्टुडिओ"],
    footerTagline: [
      "Your Growth Is Our Purpose.",
      "आपकी प्रगति हमारा उद्देश्य है।",
      "तुमची प्रगती हेच आमचे ध्येय आहे."
    ],
    footerLocation: [
      "Nashik, Maharashtra, India",
      "नाशिक, महाराष्ट्र, भारत",
      "नाशिक, महाराष्ट्र, भारत"
    ],

    /* CONTACT PAGE */

    contactPageTitle: [
      "Contact Us | Taskfree Automations & AI Studio",
      "संपर्क करें | Taskfree Automations & AI Studio",
      "संपर्क साधा | Taskfree Automations & AI Studio"
    ],
    contactPageDescription: [
      "Contact Taskfree Automations & AI Studio to discuss your business and technology requirements.",
      "अपने व्यावसायिक और तकनीकी आवश्यकताओं पर चर्चा करने के लिए Taskfree से संपर्क करें।",
      "तुमच्या व्यावसायिक आणि तांत्रिक गरजांबद्दल चर्चा करण्यासाठी Taskfree शी संपर्क साधा."
    ],
    contactHeroLabel: ["GET IN TOUCH", "संपर्क करें", "संपर्क साधा"],
    contactHeroFirst: ["Let's Start", "आइए शुरू करें", "चला सुरुवात करूया"],
    contactHeroSecond: ["a Conversation.", "बातचीत।", "संवाद."],
    contactHeroDescription: [
      "Tell us about your business needs, ideas or project. We would be glad to understand what you are looking to build.",
      "हमें अपनी व्यावसायिक ज़रूरतों, विचारों या प्रोजेक्ट के बारे में बताएँ। हम आपकी योजना को समझना चाहेंगे।",
      "तुमच्या व्यावसायिक गरजा, कल्पना किंवा प्रोजेक्टबद्दल आम्हाला सांगा. तुम्हाला काय तयार करायचे आहे हे समजून घेण्यास आम्हाला आनंद होईल."
    ],
    contactGetInTouch: ["Get in Touch", "संपर्क करें", "संपर्क साधा"],
    contactBusinessEnquiries: ["Business Enquiries", "व्यावसायिक पूछताछ", "व्यावसायिक चौकशी"],
    contactBusinessDescription: [
      "For projects, collaborations and business-related questions, contact us by email.",
      "प्रोजेक्ट, सहयोग और व्यावसायिक सवालों के लिए हमें ईमेल करें।",
      "प्रोजेक्ट, सहकार्य आणि व्यावसायिक प्रश्नांसाठी आम्हाला ईमेल करा."
    ],
    contactBusinessEmail: ["Business Email", "व्यावसायिक ईमेल", "व्यावसायिक ईमेल"],
    contactLocation: ["Location", "स्थान", "ठिकाण"],
    contactAddress: ["Nashik, Maharashtra, India", "नाशिक, महाराष्ट्र, भारत", "नाशिक, महाराष्ट्र, भारत"],
    contactPhilosophy: ["Our Philosophy", "हमारा सिद्धांत", "आमचे तत्त्वज्ञान"],
    contactPhilosophyDescription: [
      "We believe every good solution begins with understanding the real need.",
      "हम मानते हैं कि हर अच्छे समाधान की शुरुआत वास्तविक ज़रूरत को समझने से होती है।",
      "प्रत्येक चांगल्या उपायाची सुरुवात खरी गरज समजून घेण्यापासून होते, असा आमचा विश्वास आहे."
    ],
    contactProjectEnquiry: ["PROJECT ENQUIRY", "प्रोजेक्ट पूछताछ", "प्रोजेक्ट चौकशी"],
    contactTellUs: ["Tell Us About Your Project", "अपने प्रोजेक्ट के बारे में बताएँ", "तुमच्या प्रोजेक्टबद्दल सांगा"],
    contactFullName: ["Full Name", "पूरा नाम", "पूर्ण नाव"],
    contactNamePlaceholder: ["Enter your full name", "अपना पूरा नाम लिखें", "तुमचे पूर्ण नाव लिहा"],
    contactBusinessName: ["Business Name", "व्यवसाय का नाम", "व्यवसायाचे नाव"],
    contactBusinessPlaceholder: ["Enter your business name", "अपने व्यवसाय का नाम लिखें", "तुमच्या व्यवसायाचे नाव लिहा"],
    contactEmail: ["Email Address", "ईमेल पता", "ईमेल पत्ता"],
    contactEmailPlaceholder: ["Enter your email address", "अपना ईमेल पता लिखें", "तुमचा ईमेल पत्ता लिहा"],
    contactServiceRequired: ["Service Required", "आवश्यक सेवा", "आवश्यक सेवा"],
    contactSelectService: ["Select a service", "सेवा चुनें", "सेवा निवडा"],
    contactServiceBusiness: ["Business Process Automation", "व्यावसायिक प्रक्रिया ऑटोमेशन", "व्यवसाय प्रक्रिया ऑटोमेशन"],
    contactServiceAI: ["AI Automation", "AI ऑटोमेशन", "AI ऑटोमेशन"],
    contactServiceAgents: ["AI Agents", "AI एजेंट", "AI एजंट"],
    contactServiceChatbots: ["AI Chatbots", "AI चैटबॉट", "AI चॅटबॉट"],
    contactServiceVoice: ["AI Voice Agents", "AI वॉइस एजेंट", "AI व्हॉइस एजंट"],
    contactServiceWhatsApp: ["WhatsApp Automation", "WhatsApp ऑटोमेशन", "WhatsApp ऑटोमेशन"],
    contactServiceWebsite: ["Website Development", "वेबसाइट डेवलपमेंट", "वेबसाइट डेव्हलपमेंट"],
    contactServiceSoftware: ["Custom Software", "कस्टम सॉफ्टवेयर", "कस्टम सॉफ्टवेअर"],
    contactServiceOther: ["Other", "अन्य", "इतर"],
    contactRequirements: ["Project Requirements", "प्रोजेक्ट की ज़रूरतें", "प्रोजेक्टच्या गरजा"],
    contactMessagePlaceholder: [
      "Tell us about your requirements...",
      "अपनी ज़रूरतों के बारे में बताएँ...",
      "तुमच्या गरजांबद्दल सांगा..."
    ],
    contactPrepareEmail: ["Prepare Email", "ईमेल तैयार करें", "ईमेल तयार करा"],
    contactEmailNote: [
      "Your email app will open so you can review and send your enquiry.",
      "आपका ईमेल ऐप खुलेगा, जहाँ आप अपनी पूछताछ जाँचकर भेज सकते हैं।",
      "तुमचे ईमेल अॅप उघडेल. तिथे तुम्ही चौकशी तपासून पाठवू शकता."
    ],
    contactEnquiryStatus: [
      "Your enquiry is ready.",
      "आपकी पूछताछ तैयार है।",
      "तुमची चौकशी तयार आहे."
    ],
    contactEmailOpenStatus: [
      "Open your email app to review and send the enquiry.",
      "पूछताछ जाँचने और भेजने के लिए अपना ईमेल ऐप खोलें।",
      "चौकशी तपासून पाठवण्यासाठी तुमचे ईमेल अॅप उघडा."
    ]
  };

  const translations = {
    en: {},
    hi: {},
    mr: {}
  };

  Object.keys(words).forEach(function (key) {
    translations.en[key] = words[key][0];
    translations.hi[key] = words[key][1];
    translations.mr[key] = words[key][2];
  });

  let currentLanguage = "en";

  function translate(key, language) {
    const selected = language || currentLanguage;
    const dictionary = translations[selected];

    if (!dictionary || !Object.prototype.hasOwnProperty.call(dictionary, key)) {
      console.warn("Taskfree translation missing:", key, selected);
      return null;
    }

    return dictionary[key];
  }

  function applyTranslations(language) {
    if (!languages[language]) {
      console.warn("Unsupported Taskfree language:", language);
      return;
    }

    currentLanguage = language;

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      const key = element.getAttribute("data-i18n");
      const value = translate(key, language);

      if (value !== null) {
        element.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-title");
      const value = translate(key, language);

      if (value !== null) {
        element.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-content]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-content");
      const value = translate(key, language);

      if (value !== null) {
        element.setAttribute("content", value);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-placeholder");
      const value = translate(key, language);

      if (value !== null) {
        element.setAttribute("placeholder", value);
      }
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-aria-label");
      const value = translate(key, language);

      if (value !== null) {
        element.setAttribute("aria-label", value);
      }
    });

    document.querySelectorAll("[data-i18n-value]").forEach(function (element) {
      const key = element.getAttribute("data-i18n-value");
      const value = translate(key, language);

      if (value !== null) {
        element.textContent = value;
      }
    });

    updateLanguageButtons();
  }

  function updateLanguageButtons() {
    document.querySelectorAll(".language-option").forEach(function (button) {
      const isActive = button.dataset.language === currentLanguage;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function buildLanguageSelector() {
    const grid = document.getElementById("languageGrid");

    if (!grid) return;

    grid.innerHTML = "";

    Object.keys(languages).forEach(function (code) {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "language-option";
      button.dataset.language = code;

      const strong = document.createElement("strong");
      strong.textContent = languages[code].native;

      const small = document.createElement("span");
      small.textContent = languages[code].name;

      button.appendChild(strong);
      button.appendChild(small);

      button.addEventListener("click", function () {
        selectLanguage(code);
      });

      grid.appendChild(button);
    });

    updateLanguageButtons();
  }

  function openLanguageSelector() {
    const overlay = document.getElementById("languageOverlay");

    if (!overlay) return;

    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";

    const firstButton = overlay.querySelector(".language-option");

    if (firstButton) {
      firstButton.focus();
    }
  }

  function closeLanguageSelector() {
    const overlay = document.getElementById("languageOverlay");

    if (!overlay) return;

    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function selectLanguage(language) {
    if (!languages[language]) return;

    applyTranslations(language);

    try {
      sessionStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      console.warn("Taskfree could not save language preference.", error);
    }

    closeLanguageSelector();
  }

  /* Public helper for dynamic messages */

  window.taskfreeTranslate = function (key) {
    return translate(key, currentLanguage);
  };

  window.taskfreeSetLanguage = selectLanguage;

  window.taskfreeOpenLanguageSelector = openLanguageSelector;

  window.taskfreeGetLanguage = function () {
    return currentLanguage;
  };

  /* Initialise */

  function initialiseLanguageSystem() {
    buildLanguageSelector();

    let savedLanguage = null;

    try {
      savedLanguage = sessionStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.warn("Taskfree could not read saved language.", error);
    }

    if (savedLanguage && languages[savedLanguage]) {
      applyTranslations(savedLanguage);
      closeLanguageSelector();
    } else {
      applyTranslations("en");
      openLanguageSelector();
    }

    document.querySelectorAll(".language-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function (event) {
        event.preventDefault();
        openLanguageSelector();
      });
    });

    const overlay = document.getElementById("languageOverlay");

    if (overlay) {
      overlay.addEventListener("click", function (event) {
        if (event.target === overlay && sessionStorage.getItem(STORAGE_KEY)) {
          closeLanguageSelector();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialiseLanguageSystem);
  } else {
    initialiseLanguageSystem();
  }

})();
