export type Locale = "en" | "hi" | "te";

export const locales: Locale[] = ["en", "hi", "te"];

export const copy = {
  en: {
    nav: { home:"Home", about:"About", services:"Services", capabilities:"Capabilities", contact:"Contact", discuss:"Discuss Your Project" },
    hero: { eyebrow:"Civil Construction & Contracting", title:"Building Foundations. Delivering Trust.", copy:"From building construction to roads and infrastructure, we bring experience, commitment and practical engineering expertise to every project.", explore:"Explore Our Services", contact:"Discuss Your Project", detail:"25+ Years of Founder Experience" },
    heritage: { eyebrow:"Parampara | Vishwas", title:"Where Strong Values Meet Strong Foundations.", copy:"Every successful project begins with a clear understanding, careful planning and a commitment to quality. At Swastik Constructions, we bring these values to every construction assignment." },
founder:{eyebrow:"Leadership",title:"Experience That Builds Confidence.",name:"Mr. Matashankar Dubey",role:"Founder & CEO, Swastik Constructions",copy:"Mr. Matashankar Dubey brings more than 25 years of professional experience in the construction field. His experience includes site execution, project coordination and civil construction assignments, including contractual work involving L&T and multiple private companies. His approach focuses on understanding project requirements, maintaining professional coordination and delivering work according to the agreed scope."},
    services: { eyebrow:"What We Do", title:"Construction Capabilities. Built Around Your Requirements.", intro:"Practical civil contracting services for buildings, infrastructure and improvement work.", items:[
      ["Building Construction","Execution support for residential and commercial building requirements."],["Road Construction","Planning and civil works for roads and access infrastructure."],["Society Renovation","Improvement and repair work for existing residential societies."],["Commercial Construction","Civil work planned for functional business environments."],["Industrial Civil Works","Groundwork and civil execution for industrial requirements."],["General Contracting","Coordinated civil contracting based on agreed project scope."],["Turnkey Construction","An integrated approach from initial planning through execution."]
    ] },
    process: { eyebrow:"Execution Approach", title:"A Clear Process. A Stronger Foundation.", steps:[["01","Understand the Requirement","We begin by understanding your scope, site context and priorities."],["02","Inspect the Site","We assess the practical conditions that will shape the work."],["03","Plan the Work","Scope, sequencing and resources are discussed clearly."],["04","Share the Proposal","We explain the agreed scope and proposed approach."],["05","Execute the Agreed Scope","Work is coordinated through practical site management."]] },
    cinema:{eyebrow:"Built With Purpose",title:"From Groundwork to Greater Possibilities.",copy:"From enabling civil work to infrastructure-scale assignments, we approach each project through careful planning and accountable execution."},
    industrial:{eyebrow:"Commercial & Industrial",title:"Built for Business. Planned for Performance.",copy:"We undertake suitable commercial and industrial civil work according to project requirements and agreed scope."},
    renovation:{eyebrow:"Renewal",title:"Giving Existing Spaces a Stronger Future.",copy:"Society renovation and improvement work begins with a careful inspection of existing conditions and a clear plan for the required work."},
    capabilities:{eyebrow:"Our Capabilities",title:"Our Capabilities",copy:"Explore the types of construction and civil work we are equipped to undertake.",action:"View Capabilities"},
    enquiry:{eyebrow:"Start a Conversation",title:"Have a Project in Mind? Let's Build It Together.",copy:"Tell us what you are planning. Our team will understand your requirement and help you take the next step."}
  },
  hi: {
    nav:{home:"मुख्य पृष्ठ",about:"हमारे बारे में",services:"सेवाएं",capabilities:"क्षमताएं",contact:"संपर्क",discuss:"अपना प्रोजेक्ट बताएं"},
    hero:{eyebrow:"सिविल निर्माण एवं ठेकेदारी",title:"मज़बूत नींव। भरोसेमंद निर्माण।",copy:"भवन निर्माण से लेकर सड़क और इंफ्रास्ट्रक्चर तक, हम अनुभव, प्रतिबद्धता और व्यावहारिक इंजीनियरिंग विशेषज्ञता हर प्रोजेक्ट में देते हैं।",explore:"हमारी सेवाएं देखें",contact:"अपना प्रोजेक्ट बताएं",detail:"25+ वर्ष संस्थापक का पेशेवर अनुभव"},
    heritage:{eyebrow:"परंपरा | विश्वास",title:"मज़बूत मूल्यों से, मज़बूत नींव तक।",copy:"हर सफल परियोजना स्पष्ट समझ, सावधानीपूर्वक योजना और गुणवत्ता के संकल्प से शुरू होती है। स्वस्तिक कंस्ट्रक्शन हर निर्माण कार्य में इन्हीं मूल्यों को लेकर आगे बढ़ती है।"},
    founder:{eyebrow:"नेतृत्व",title:"अनुभव जो विश्वास बनाता है।",name:"श्री माताशंकर दुबे",role:" संस्थापक एवं सीईओ, स्वस्तिक कंस्ट्रक्शन",copy:"निर्माण क्षेत्र में 25 वर्षों से अधिक के पेशेवर अनुभव के साथ, श्री माताशंकर दुबे साइट निष्पादन, परियोजना समन्वय और सिविल निर्माण का व्यावहारिक ज्ञान रखते हैं। उनका पेशेवर सफर एल एंड टी और कई निजी कंपनियों से जुड़े अनुबंध कार्यों में रहा है।"},
    services:{eyebrow:"हम क्या करते हैं",title:"आपकी आवश्यकताओं के अनुरूप निर्माण क्षमताएं।",intro:"भवन, इंफ्रास्ट्रक्चर और सुधार कार्यों के लिए व्यावहारिक सिविल ठेकेदारी सेवाएं।",items:[["भवन निर्माण","आवासीय और वाणिज्यिक भवन आवश्यकताओं के लिए निष्पादन सहयोग।"],["सड़क निर्माण","सड़कों और पहुंच के इंफ्रास्ट्रक्चर के लिए योजना एवं सिविल कार्य।"],["सोसाइटी नवीनीकरण","मौजूदा आवासीय सोसाइटी के सुधार और मरम्मत कार्य।"],["वाणिज्यिक निर्माण","व्यावसायिक वातावरण के लिए नियोजित सिविल कार्य।"],["औद्योगिक सिविल कार्य","औद्योगिक आवश्यकताओं के लिए आधारभूत और सिविल निष्पादन।"],["सामान्य ठेकेदारी","स्वीकृत परियोजना कार्य के अनुसार समन्वित सिविल ठेकेदारी।"],["टर्नकी निर्माण","प्रारंभिक योजना से निष्पादन तक समेकित दृष्टिकोण."]]},
    process:{eyebrow:"निर्वाह दृष्टिकोण",title:"स्पष्ट प्रक्रिया। मज़बूत नींव।",steps:[["01","आवश्यकता समझना","हम आपकी कार्य सीमा, साइट परिस्थिति और प्राथमिकताओं को समझकर शुरुआत करते हैं।"],["02","साइट निरीक्षण","हम उन व्यावहारिक परिस्थितियों का आकलन करते हैं जो कार्य को प्रभावित करेंगी।"],["03","कार्य की योजना","कार्य सीमा, क्रम और संसाधनों पर स्पष्ट चर्चा होती है।"],["04","प्रस्ताव साझा करना","हम स्वीकृत कार्य और प्रस्तावित दृष्टिकोण की जानकारी देते हैं।"],["05","स्वीकृत कार्य निष्पादित करना","कार्य का संचालन व्यावहारिक साइट प्रबंधन के माध्यम से किया जाता है."]]},
    cinema:{eyebrow:"उद्देश्यपूर्ण निर्माण",title:"नींव से बड़े अवसरों की ओर।",copy:"सिविल कार्य से इंफ्रास्ट्रक्चर परियोजनाओं तक, हम प्रत्येक कार्य को सावधानीपूर्ण योजना और जिम्मेदार निष्पादन के साथ करते हैं।"},
    industrial:{eyebrow:"वाणिज्यिक और औद्योगिक",title:"व्यवसाय के लिए बना। प्रदर्शन के लिए नियोजित।",copy:"हम परियोजना की आवश्यकताओं और स्वीकृत कार्य सीमा के अनुसार उपयुक्त वाणिज्यिक और औद्योगिक सिविल कार्य करते हैं।"},
    renovation:{eyebrow:"नवीकरण",title:"मौजूदा जगहों को मज़बूत भविष्य देना।",copy:"सोसाइटी नवीकरण और सुधार कार्य मौजूदा परिस्थितियों के सावधानीपूर्ण निरीक्षण और आवश्यक कार्य की स्पष्ट योजना से शुरू होता है।"},
    capabilities:{eyebrow:"हमारी क्षमताएं",title:"हमारी क्षमताएं",copy:"उन निर्माण और सिविल कार्यों को देखें जिन्हें हम करने के लिए तैयार हैं।",action:"क्षमताएं देखें"},
    enquiry:{eyebrow:"बातचीत शुरू करें",title:"क्या आपके मन में कोई परियोजना है? आइए मिलकर बनाएं।",copy:"अपने योजना के बारे में बताएं। हमारी टीम आपकी आवश्यकता समझकर अगले कदम में मदद करेगी।"}
  },
  te: {
    nav:{home:"హోమ్",about:"మా గురించి",services:"సేవలు",capabilities:"సామర్థ్యాలు",contact:"సంప్రదించండి",discuss:"మీ ప్రాజెక్ట్ చర్చించండి"},
    hero:{eyebrow:"సివిల్ నిర్మాణం మరియు కాంట్రాక్టింగ్",title:"బలమైన పునాదులు. నమ్మకమైన విశ్వాసం.",copy:"భవన నిర్మాణం, రోడ్లు మరియు ఇన్‌ఫ్రాస్ట్రక్చర్ పనుల కోసం అనుభవం, నిబద్ధత మరియు ఆచరణాత్మక ఇంజనీరింగ్ నైపుణ్యాన్ని ప్రతి ప్రాజెక్టుకు తీసుకువస్తాము.",explore:"మా సేవలను చూడండి",contact:"మీ ప్రాజెక్ట్ చర్చించండి",detail:"25+ సంవత్సరాల వ్యవస్థాపకుడి అనుభవం"},
    heritage:{eyebrow:"పరంపర | విశ్వాసం",title:"బలమైన విలువలు, బలమైన పునాదులు కలిసే చోటు.",copy:"ప్రతి విజయవంతమైన ప్రాజెక్టు స్పష్టమైన అవగాహన, శ్రద్ధగల ప్రణాళిక మరియు నాణ్యతపై నిబద్ధతతో ప్రారంభమవుతుంది. స్వస్తిక్ కన్‌స్ట్రక్షన్స్ ప్రతి నిర్మాణ పనిలో ఈ విలువలను తీసుకువస్తుంది."},
    founder:{eyebrow:"నాయకత్వం",title:"నమ్మకాన్ని పెంచే అనుభవం.",name:"శ్రీ మాతాశంకర్ దుబే",role:"వ్యవస్థాపకుడు & CEO, స్వస్తిక్ కన్‌స్ట్రక్షన్స్",copy:"నిర్మాణ రంగంలో 25 సంవత్సరాలకు పైగా వృత్తిపర అనుభవం ఉన్న శ్రీ మాతాశంకర్ దుబేకు సైట్ అమలు, ప్రాజెక్ట్ సమన్వయం మరియు సివిల్ నిర్మాణం గురించి ఆచరణాత్మక పరిజ్ఞానం ఉంది. ఆయన వృత్తిపర ప్రయాణంలో L&T మరియు అనేక ప్రైవేట్ సంస్థలతో సంబంధిత కాంట్రాక్టు పనులు ఉన్నాయి."},
    services:{eyebrow:"మేము ఏమి చేస్తాము",title:"మీ అవసరాలకు అనుగుణంగా నిర్మాణ సామర్థ్యాలు.",intro:"భవనాలు, ఇన్‌ఫ్రాస్ట్రక్చర్ మరియు మెరుగుదల పనులకు ఆచరణాత్మక సివిల్ కాంట్రాక్టింగ్ సేవలు.",items:[["భవన నిర్మాణం","Residential మరియు commercial భవన అవసరాలకు అమలు సహాయం."],["రోడ్డు నిర్మాణం","రోడ్లు మరియు ఇన్‌ఫ్రాస్ట్రక్చర్ పనుల అమలు."],["సొసైటీ నవీకరణ","Residential societiesకు improvement మరియు repair పనులు."],["వాణిజ్య నిర్మాణం","వ్యాపార ఉపయోగాల కోసం సివిల్ పనుల ప్రణాళిక."],["పారిశ్రామిక సివిల్ పనులు","పారిశ్రామిక అవసరాలకు groundwork మరియు civil అమలు."],["సాధారణ కాంట్రాక్టింగ్","అంగీకరించిన scope ఆధారంగా coordinated civil contracting."],["టర్న్‌కీ నిర్మాణం","ప్రారంభ ప్రణాళిక నుంచి అమలు వరకు సమన్వయ విధానం."]]},
    process:{eyebrow:"అమలు విధానం",title:"స్పష్టమైన ప్రక్రియ. బలమైన పునాది.",steps:[["01","అవసరాన్ని అర్థం చేసుకోవడం","మీ scope, site పరిస్థితి మరియు ప్రాధాన్యతలను అర్థం చేసుకుని ప్రారంభిస్తాము."],["02","సైట్ పరిశీలన","పనిని ప్రభావితం చేసే ఆచరణాత్మక పరిస్థితులను అంచనా వేస్తాము."],["03","పని ప్రణాళిక","Scope, sequence మరియు resourcesపై स्पष्टంగా चर्चा జరుగుతుంది."],["04","Proposal భాగస్వామ్యం","అంగీకరించిన scope మరియు proposed approach వివరంగా అందిస్తాము."],["05","అంగీకరించిన Scope అమలు","ఆచరణాత్మక site management ద్వారా పని సమన్వయం చేస్తాము."]]},
    cinema:{eyebrow:"ఉద్దేశపూర్వక నిర్మాణం",title:"పునాదుల నుంచి గొప్ప అవకాశాల వరకు.",copy:"సివిల్ enabling పనులు మరియు infrastructure assignmentsలో ప్రతి ప్రాజెక్టును careful planning మరియు accountable executionతో ముందుకు తీసుకువెళ్తాము."},
    industrial:{eyebrow:"Commercial & Industrial",title:"వ్యాపారానికి నిర్మితం. Performance కోసం ప్రణాళిక.",copy:"Project requirements మరియు agreed scope ఆధారంగా అనుకూల commercial మరియు industrial civil పనులను చేపడుతాము."},
    renovation:{eyebrow:"పునరుద్ధరణ",title:"ఉన్న ప్రదేశాలకు బలమైన భవిష్యత్తు.",copy:"Society renovation మరియు improvement పని కోసం ఉన్న పరిస్థితులను meticulousగా inspect చేసి అవసరమైన పనికి clear planతో ప్రారంభిస్తాము."},
    capabilities:{eyebrow:"మా సామర్థ్యాలు",title:"మా సామర్థ్యాలు",copy:"మేము చేపట్టగల Construction మరియు civil పనులను చూడండి.",action:"సామర్థ్యాలు చూడండి"},
    enquiry:{eyebrow:"సంభాషణ ప్రారంభించండి",title:"మీ ప్రాజెక్ట్ ప్లాన్ ఉందా? కలిసి నిర్మిద్దాం.",copy:"మీ ప్రణాళిక గురించి చెప్పండి. మీ అవసరాన్ని అర్థం చేసుకుని తదుపరి అడుగులో మా బృందం సహాయం చేస్తుంది."}
  }
} as const;

export const ui = {
  en: {
    approach:"Our Approach", whatsapp:"WhatsApp Enquiry", mobileWhatsapp:"WhatsApp", mobileEnquiry:"Enquiry",
    founderLabel:"Founder & CEO", representative:"Representative capability imagery. Actual project references can be shared where available.",
    guidingValues:"Our Guiding Values", leadership:"Leadership", execution:"Execution", businessContact:"Business Contact",
    verifiedDetails:"Add phone, WhatsApp and verified office details when available.",
  },
  hi: {
    approach:"हमारी कार्य प्रक्रिया", whatsapp:"व्हाट्सऐप पूछताछ", mobileWhatsapp:"व्हाट्सऐप", mobileEnquiry:"पूछताछ",
    founderLabel:"संस्थापक एवं मुख्य कार्यकारी अधिकारी", representative:"यह केवल प्रतिनिधि क्षमता चित्रण है। उपलब्ध होने पर वास्तविक परियोजना संदर्भ साझा किए जा सकते हैं।",
    guidingValues:"हमारे मूल मूल्य", leadership:"नेतृत्व", execution:"निष्पादन", businessContact:"व्यावसायिक संपर्क",
    verifiedDetails:"सत्यापित फोन, व्हाट्सऐप और कार्यालय विवरण उपलब्ध होने पर यहां शामिल किए जाएंगे।",
  },
  te: {
    approach:"మా పని విధానం", whatsapp:"WhatsApp Enquiry", mobileWhatsapp:"WhatsApp", mobileEnquiry:"Enquiry",
    founderLabel:"వ్యవస్థాపకుడు & CEO", representative:"ఇది ప్రాతినిధ్య సామర్థ్య చిత్రం మాత్రమే. అంగీకరించిన project వివరాలను అందుబాటులో ఉన్నప్పుడు share చేయవచ్చు.",
    guidingValues:"మా ప్రధాన విలువలు", leadership:"నాయకత్వం", execution:"అమలు", businessContact:"వ్యాపార సంప్రదింపు",
    verifiedDetails:"ధృవీకరించిన phone, WhatsApp మరియు office వివరాలు అందుబాటులో వచ్చినప్పుడు ఇక్కడ చూపిస్తాము.",
  },
} as const;

export function getCopy(locale: string) {
  return copy[(locales.includes(locale as Locale) ? locale : "en") as Locale];
}

export function getUi(locale: string) {
  return ui[(locales.includes(locale as Locale) ? locale : "en") as Locale];
}
