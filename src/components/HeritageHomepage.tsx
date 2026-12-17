import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Video from "@/components/Video";
import WhatsAppLink from "@/components/WhatsAppLink";
import EnquiryForm from "@/components/EnquiryForm";
import { videos } from "@/lib/videos";
import { getCopy, Locale } from "@/lib/content";

const text = {
  en: {
    eyebrow:"Indian Construction & Engineering",
    introTitle:"Construction Built on Experience and Commitment",
    intro:"Swastik Constructions undertakes building construction, civil contracting, road works, renovation and industrial civil work. Our approach begins with understanding the requirement, planning the scope and coordinating the work responsibly.",
    founderTitle:"Experience That Guides Every Foundation",
    founderCopy:"Mr. Matashankar Dubey brings more than 25 years of personal professional experience in the construction field. His experience includes contractual assignments involving L&T and multiple private companies. He brings practical understanding of site execution, project coordination and responsible communication.",
    servicesTitle:"Our Services",
    serviceIntro:"Practical construction and civil contracting capabilities for different project requirements.",
    processTitle:"Our Working Process",
    trustTitle:"Why Choose Swastik Constructions?",
    industriesTitle:"Industries and Clients We Can Serve",
    qualityTitle:"Project Execution and Quality Approach",
    quality:"We approach each assignment through clear requirement discussions, site assessment, resource coordination, practical work sequencing, on-site supervision and communication with the client about agreed progress.",
    faqTitle:"Frequently Asked Questions",
    enquiryTitle:"Planning a Construction Project?",
    enquiry:"Tell us what you are planning. Our team can discuss your requirement and the next steps.",
  },
  hi: {
    eyebrow:"भारतीय निर्माण एवं इंजीनियरिंग",
    introTitle:"अनुभव और प्रतिबद्धता पर आधारित निर्माण",
    intro:"स्वस्तिक कंस्ट्रक्शन भवन निर्माण, सिविल ठेकेदारी, सड़क कार्य, नवीनीकरण और औद्योगिक सिविल कार्य करता है। हमारा दृष्टिकोण आवश्यकता समझने, कार्य सीमा की योजना और जिम्मेदार समन्वय से शुरू होता है।",
    founderTitle:"हर नींव को मार्गदर्शन देने वाला अनुभव",
    founderCopy:"श्री माताशंकर दुबे के पास निर्माण क्षेत्र में 25 वर्षों से अधिक का व्यक्तिगत पेशेवर अनुभव है। उनका अनुभव एल एंड टी और कई निजी कंपनियों से जुड़े अनुबंध कार्यों तक फैला है। वे साइट निष्पादन, परियोजना समन्वय और स्पष्ट संवाद की व्यावहारिक समझ रखते हैं।",
    servicesTitle:"हमारी सेवाएं",
    serviceIntro:"विभिन्न परियोजना आवश्यकताओं के लिए व्यावहारिक निर्माण और सिविल ठेकेदारी क्षमताएं।",
    processTitle:"हमारी कार्य प्रक्रिया",
    trustTitle:"स्वस्तिक कंस्ट्रक्शन क्यों चुनें?",
    industriesTitle:"हम किन क्षेत्रों और ग्राहकों के लिए काम कर सकते हैं",
    qualityTitle:"परियोजना निष्पादन और गुणवत्ता दृष्टिकोण",
    quality:"हम प्रत्येक कार्य की शुरुआत स्पष्ट आवश्यकता चर्चा, साइट आकलन, संसाधन समन्वय, व्यावहारिक कार्य क्रम, साइट निगरानी और स्वीकृत प्रगति पर संवाद से करते हैं।",
    faqTitle:"अक्सर पूछे जाने वाले प्रश्न",
    enquiryTitle:"क्या आप निर्माण परियोजना की योजना बना रहे हैं?",
    enquiry:"अपनी योजना बताएं। हमारी टीम आपकी आवश्यकता और अगले कदम पर चर्चा कर सकती है।",
  },
  te: {
    eyebrow:"భారతీయ నిర్మాణం & ఇంజనీరింగ్",
    introTitle:"అనుభవం మరియు నిబద్ధతతో నిర్మాణం",
    intro:"స్వస్తిక్ కన్‌స్ట్రక్షన్స్ భవన నిర్మాణం, సివిల్ కాంట్రాక్టింగ్, రోడ్ పనులు, నవీకరణ మరియు పారిశ్రామిక సివిల్ పనులను చేపడుతుంది. అవసరాన్ని అర్థం చేసుకోవడం, పని పరిధిని ప్రణాళిక చేయడం మరియు బాధ్యతతో సమన్వయం చేయడం మా విధానం.",
    founderTitle:"ప్రతి పునాదికి మార్గదర్శకం అయిన అనుభవం",
    founderCopy:"శ్రీ మాతాశంకర్ దుబేకు నిర్మాణ రంగంలో 25 సంవత్సరాలకు పైగా వ్యక్తిగత వృత్తిపర అనుభవం ఉంది. ఆయన అనుభవంలో L&T మరియు అనేక ప్రైవేట్ సంస్థలతో చేసిన కాంట్రాక్టు పనులు ఉన్నాయి. ఆయనకు సైట్ అమలు, ప్రాజెక్ట్ సమన్వయం మరియు నిబద్ధతతో కూడిన కమ్యూనికేషన్‌పై ఆచరణాత్మక పరిజ్ఞానం ఉంది.",
    servicesTitle:"మా సేవలు",
    serviceIntro:"వివిధ ప్రాజెక్ట్ అవసరాలకు అనుగుణంగా ఆచరణాత్మక నిర్మాణం మరియు సివిల్ కాంట్రాక్టింగ్ సామర్థ్యాలు.",
    processTitle:"మా పని విధానం",
    trustTitle:"స్వస్తిక్ కన్‌స్ట్రక్షన్స్‌ను ఎందుకు ఎంచుకోవాలి?",
    industriesTitle:"మేము సేవలందించగల రంగాలు మరియు వినియోగదారులు",
    qualityTitle:"ప్రాజెక్ట్ అమలు మరియు నాణ్యత విధానం",
    quality:"ప్రతి పనిని స్పష్టమైన అవసరాల చర్చ, సైట్ అంచనా, వనరుల సమన్వయం, ఆచరణాత్మక పనుల క్రమం, సైట్ పర్యవేక్షణ మరియు అంగీకరించిన ప్రగతి గురించి క్లయింట్తో కమ్యూనికేషన్‌తో చేపడుతాము.",
    faqTitle:"తరచుగా అడిగే ప్రశ్నలు",
    enquiryTitle:"నిర్మాణ ప్రాజెక్ట్‌ను ప్లాన్ చేస్తున్నారా?",
    enquiry:"మీ ప్రణాళిక గురించి చెప్పండి. మీ అవసరం మరియు తదుపరి అడుగులపై మా బృందం మీతో చర్చిస్తుంది.",
  },
};

export default function HeritageHomepage({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const p = `/${locale}`;
  const t = text[locale];

  const services = locale === "en" ? [
    ["Building Construction","Residential and commercial building construction, from planning and site coordination to execution.","building","/videos/engineering-inspection.mp4"],
    ["Road Construction","Road development, civil road works and related infrastructure construction.","road","/videos/infrastructure-roadwork.mp4"],
    ["Society Renovation","Repair, renovation and improvement work for housing societies and residential buildings.","renovation","/videos/society-renovation.mp4"],
    ["Commercial Construction","Construction work for offices, commercial spaces and business properties.","commercial","/videos/industrial-construction.mp4"],
    ["Industrial Civil Works","Civil construction and supporting infrastructure for industrial facilities.","industrial","/videos/industrial-construction.mp4"],
    ["General Civil Contracting","Civil work execution based on project requirements and agreed scope.","general","/videos/engineering-inspection.mp4"],
    ["Turnkey Construction","Coordinated execution of agreed construction activities through a single point of contact.","turnkey","/videos/hero-brand-film.mp4"],
  ] : locale === "hi" ? [
    ["भवन निर्माण","योजना और साइट समन्वय से कार्य निष्पादन तक आवासीय एवं वाणिज्यिक भवन निर्माण।","building","/videos/engineering-inspection.mp4"],
    ["सड़क निर्माण","सड़क विकास, सिविल सड़क कार्य और संबंधित इंफ्रास्ट्रक्चर निर्माण।","road","/videos/infrastructure-roadwork.mp4"],
    ["सोसाइटी नवीनीकरण","हाउसिंग सोसाइटी और आवासीय भवनों के मरम्मत, नवीनीकरण एवं सुधार कार्य।","renovation","/videos/society-renovation.mp4"],
    ["वाणिज्यिक निर्माण","कार्यालय, वाणिज्यिक परिसर और व्यवसायिक संपत्तियों के लिए निर्माण कार्य।","commercial","/videos/industrial-construction.mp4"],
    ["औद्योगिक सिविल कार्य","औद्योगिक सुविधाओं के लिए सिविल निर्माण और सहायक इंफ्रास्ट्रक्चर।","industrial","/videos/industrial-construction.mp4"],
    ["सामान्य सिविल ठेकेदारी","परियोजना आवश्यकताओं और स्वीकृत कार्य सीमा के अनुसार सिविल कार्य।","general","/videos/engineering-inspection.mp4"],
    ["टर्नकी निर्माण","एक समन्वित संपर्क बिंदु के माध्यम से स्वीकृत निर्माण गतिविधियों का निष्पादन।","turnkey","/videos/hero-brand-film.mp4"],
  ] : [
    ["భవన నిర్మాణం","ప్రణాళిక మరియు సైట్ సమన్వయం మొదలుకొని residential, commercial భవన పని వరకు.","building","/videos/engineering-inspection.mp4"],
    ["రోడ్డు నిర్మాణం","రోడ్డు అభివృద్ధి, civil road works మరియు సంబంధిత infrastructure construction.","road","/videos/infrastructure-roadwork.mp4"],
    ["సొసైటీ నవీకరణ","Housing societies మరియు residential buildingsకు repair, renovation మరియు improvement work.","renovation","/videos/society-renovation.mp4"],
    ["వాణిజ్య నిర్మాణం","Offices, commercial spaces మరియు business properties కోసం construction work.","commercial","/videos/industrial-construction.mp4"],
    ["పారిశ్రామిక సివిల్ పనులు","Industrial facilities కోసం civil construction మరియు supporting infrastructure.","industrial","/videos/industrial-construction.mp4"],
    ["సాధారణ సివిల్ కాంట్రాక్టింగ్","Project requirements మరియు agreed scope ఆధారంగా civil work execution.","general","/videos/engineering-inspection.mp4"],
    ["టర్న్‌కీ నిర్మాణం","Agreed construction activitiesను ఒకే సమన్వయ బిందువుతో execute చేయడం.","turnkey","/videos/hero-brand-film.mp4"],
  ];

  const steps = locale === "en" ? [
    ["Understand the Requirement","Understand the client's needs, priorities and project scope."],
    ["Site Visit and Assessment","Review practical site conditions and the scope of work."],
    ["Planning and Quotation","Discuss the work sequence, resources and proposed approach."],
    ["Execution and Coordination","Coordinate agreed work through practical on-site management."],
    ["Review and Handover","Review the agreed scope and discuss the handover steps."],
  ] : locale === "hi" ? [
    ["आवश्यकता समझना","क्लाइंट की जरूरत, प्राथमिकता और परियोजना सीमा समझना।"],
    ["साइट विज़िट और मूल्यांकन","व्यावहारिक साइट स्थितियों और कार्य सीमा का अध्ययन।"],
    ["योजना और कोटेशन","कार्य क्रम, संसाधन और प्रस्तावित दृष्टिकोण पर चर्चा।"],
    ["निष्पादन और समन्वय","स्वीकृत कार्य का व्यावहारिक साइट प्रबंधन से संचालन।"],
    ["समीक्षा और हस्तांतरण","स्वीकृत कार्य की समीक्षा और हस्तांतरण के अगले कदम।"],
  ] : [
    ["Requirementను అర్థం చేసుకోవడం","Client needs, priorities మరియు project scopeను assess చేయడం."],
    ["Site visit మరియు assessment","Practical site conditions మరియు scopeను review చేయడం."],
    ["Planning మరియు quotation","Work sequence, resources మరియు proposed approachను discuss చేయడం."],
    ["Execution మరియు coordination","Agreed workను practical on-site managementతో coordinate చేయడం."],
    ["Review మరియు handover","Agreed scopeను review చేసి handover stepsను discuss చేయడం."],
  ];

  const faqs = locale === "en" ? [
    ["What construction services does Swastik Constructions provide?","Building construction, road and infrastructure works, renovation, commercial and industrial civil works, general contracting and turnkey construction requirements."],
    ["Does the company undertake work outside its home city?","Project locations can be discussed based on requirement, scope and practical feasibility."],
    ["Can I enquire about a residential building?","Yes. Building requirements can be discussed through the project form or WhatsApp."],
    ["Does the company handle road construction?","Road development and related civil road work can be discussed according to project requirements."],
    ["Can housing societies contact the company for renovation?","Yes. Housing societies and residential associations can enquire about renovation and improvement work."],
    ["How can I discuss my construction requirement?","Use WhatsApp for the fastest direct enquiry, or submit the optional project form."],
    ["Can I request a site visit and quotation?","A site visit and quotation can be discussed after understanding the project requirement and location."],
  ] : locale === "hi" ? [
    ["स्वस्तिक कंस्ट्रक्शन कौन-कौन सी सेवाएं देता है?","भवन निर्माण, सड़क एवं इंफ्रास्ट्रक्चर कार्य, नवीनीकरण, वाणिज्यिक एवं औद्योगिक सिविल कार्य, सामान्य ठेकेदारी और टर्नकी निर्माण।"],
    ["क्या कंपनी अपने गृह शहर से बाहर कार्य करती है?","परियोजना स्थान की व्यवहारिकता और कार्य सीमा के आधार पर कार्य पर चर्चा की जा सकती है।"],
    ["क्या आवासीय भवन के लिए enquiry कर सकते हैं?","हाँ। WhatsApp या परियोजना फॉर्म के माध्यम से भवन आवश्यकताओं पर चर्चा की जा सकती है।"],
    ["क्या कंपनी सड़क निर्माण करती है?","परियोजना आवश्यकताओं के अनुसार सड़क विकास और संबंधित सिविल सड़क कार्य पर चर्चा की जा सकती है।"],
    ["क्या हाउसिंग सोसाइटी नवीनीकरण के लिए संपर्क कर सकती है?","हाँ। सोसाइटी और आवासीय संघ सुधार एवं नवीनीकरण कार्य के लिए संपर्क कर सकते हैं।"],
    ["निर्माण आवश्यकता पर चर्चा कैसे करें?","WhatsApp सबसे सीधा विकल्प है; वैकल्पिक परियोजना फॉर्म भी उपलब्ध है।"],
    ["क्या साइट विज़िट और quotation मिल सकता है?","आवश्यकता और स्थान समझने के बाद साइट विज़िट और quotation पर चर्चा की जा सकती है।"],
  ] : [
    ["స్వస్తిక్ కన్‌స్ట్రక్షన్స్ ఏ నిర్మాణ సేవలు అందిస్తుంది?","భవన నిర్మాణం, రోడ్డు మరియు ఇన్‌ఫ్రాస్ట్రక్చర్ పనులు, నవీకరణ, వాణిజ్య మరియు పారిశ్రామిక సివిల్ పనులు, సాధారణ కాంట్రాక్టింగ్ మరియు టర్న్‌కీ నిర్మాణ అవసరాలు."],
    ["కంపెనీ దాని ప్రధాన నగరం వెలుపల పని చేస్తుందా?","ప్రాజెక్ట్ స్థలం, పనిపరిధి మరియు ఆచరణాత్మక feasibilityను చర్చించి అంచనా వేస్తాము."],
    ["Residential building గురించి enquiry చేయవచ్చా?","అవును. WhatsApp లేదా ప్రాజెక్ట్ ఫారం ద్వారా భవన అవసరాలను discuss చేయవచ్చు."],
    ["రోడ్డు నిర్మాణ పనులు చేస్తారా?","ప్రాజెక్ట్ అవసరాలకు అనుగుణంగా రోడ్డు development మరియు civil road work గురించి discuss చేయవచ్చు."],
    ["Housing societies నవీకరణ కోసం సంప్రదించవచ్చా?","అవును. సొసైటీలు మరియు residential associations నవీకరణ మరియు improvement work గురించి inquire చేయవచ్చు."],
    ["నిర్మాణ అవసరాన్ని ఎలా discuss చేయాలి?","WhatsApp direct enquiryకి సులభమైన మార్గం. Optional ప్రాజెక్ట్ ఫారం కూడా అందుబాటులో ఉంది."],
    ["సైట్ సందర్శన మరియు quotation request చేయవచ్చా?","అవసరం మరియు స్థలాన్ని అర్థం చేసుకున్న తర్వాత సైట్ సందర్శన మరియు quotationను discuss చేయవచ్చు."],
  ];

  const industries = locale === "en" ? ["Individual property owners","Builders and developers","Housing societies and residential associations","Commercial property owners","Industrial businesses","Private companies","Institutional and government contract opportunities"] : locale === "hi" ? ["व्यक्तिगत संपत्ति मालिक","निर्माता और डेवलपर","हाउसिंग सोसाइटी और आवासीय संघ","वाणिज्यिक संपत्ति मालिक","औद्योगिक व्यवसाय","निजी कंपनियां","संस्थागत एवं सरकारी अनुबंध अवसर"] : ["వ్యక్తిగత ఆస్తి యజమానులు","బిల్డర్లు మరియు డెవలపర్లు","హౌసింగ్ సొసైటీలు మరియు residential associations","వాణిజ్య ఆస్తి యజమానులు","పారిశ్రామిక సంస్థలు","ప్రైవేట్ కంపెనీలు","సంస్థాగత మరియు ప్రభుత్వ కాంట్రాక్ట్ అవకాశాలు"];

  const strengths = locale === "en" ? ["More than 25 years of founder-level professional experience","Practical construction and site knowledge","Multiple civil construction service capabilities","Focus on planning and work coordination","Clear communication with clients","Commitment to agreed scope and quality","Flexible approach to different project requirements"] : locale === "hi" ? ["25 वर्षों से अधिक संस्थापक-स्तर का पेशेवर अनुभव","व्यावहारिक निर्माण एवं साइट ज्ञान","कई सिविल निर्माण सेवा क्षमताएं","योजना और कार्य समन्वय पर ध्यान","क्लाइंट के साथ स्पष्ट संवाद","स्वीकृत कार्य सीमा और गुणवत्ता के प्रति प्रतिबद्धता","विभिन्न परियोजना आवश्यकताओं के लिए लचीला दृष्टिकोण"] : ["25 సంవత్సరాలకు పైగా వ్యవస్థాపకుడి వృత్తిపర అనుభవం","ఆచరణాత్మక నిర్మాణం మరియు సైట్ పరిజ్ఞానం","పలు రకాల సివిల్ నిర్మాణ సామర్థ్యాలు","ప్రణాళిక మరియు పనుల సమన్వయం‌పై దృష్టి","క్లయింట్తో స్పష్టమైన కమ్యూనికేషన్","అంగీకరించిన scope మరియు నాణ్యతపై నిబద్ధత","వివిధ ప్రాజెక్ట్ అవసరాలకు అనుకూల విధానం"];

  return <><Header locale={locale} copy={c}/><main>
    <section className="grand-opening">
      <Video src={videos.hero.desktop} mobileSrc={videos.hero.mobile} className="grand-video" />
      <div className="grand-shade"/><div className="grand-lockup"><p className="grand-eyebrow">{t.eyebrow}</p><h1>{locale === "en" ? <>Building Foundations.<br/>Delivering Trust.</> : c.hero.title}</h1><p>{locale === "en" ? "Swastik Constructions undertakes building construction, road works, renovation and civil engineering contracts across India. With more than 25 years of professional construction experience behind its founder, the company brings practical site knowledge, responsible execution and a commitment to quality." : c.hero.copy}</p><div className="grand-actions"><Link href={`${p}/services`} className="heritage-primary">{c.hero.explore}<span>↗</span></Link><WhatsAppLink locale={locale} context="general" label={locale === "en" ? "Discuss Your Requirement on WhatsApp" : locale === "hi" ? "व्हाट्सऐप पर परियोजना चर्चा करें" : "WhatsAppలో project discuss చేయండి"} className="heritage-secondary" /></div><div className="grand-experience"><span>25+</span><p>{c.hero.detail}</p></div></div>
    </section>

    <section className="philosophy"><div className="philosophy-copy"><p className="section-index">{locale==="hi"?"कंपनी / प्रतिबद्धता":locale==="te"?"కంపెనీ / నిబద్ధత":"Company / Commitment"}</p><h2>{t.introTitle}</h2><p className="philosophy-lead">{t.intro}</p><div className="values-architecture">{(locale==="hi"?[["परंपरा","वारसा और सिद्धांत"],["विश्वास","विश्वास और जिम्मेदारी"],["गुणवत्ता","निरंतर गुणवत्ता और विस्तार पर ध्यान"],["निर्माण","निर्माण और कार्य निष्पादन"]]:locale==="te"?[["పరంపర","వారస్యం మరియు సూత్రాలు"],["విశ్వాసం","నమ్మకం మరియు బాధ్యత"],["గుణవत्ता","నాణ్యత మరియు detailపై శ్రద్ధ"],["నిర్మాణం","నిర్మాణం మరియు అమలు"]]:[["Parampara","Heritage and principles"],["Vishwas","Trust and responsibility"],["Gunvatta","Quality and attention to detail"],["Nirman","Construction and execution"]]).map((v,i)=><article key={v[0]}><span>0{i+1}</span><div><b>{v[0]}</b><p>{v[1]}</p></div></article>)}</div></div></section>

    <section className="heritage-founder"><div className="founder-portrait"><img src="/images/founder-formal.png" alt="Mr. Matashankar Dubey, Founder and CEO"/><span className="portrait-frame"/></div><div className="heritage-founder-copy"><p className="section-index">{locale==="hi"?"संस्थापक एवं मुख्य कार्यकारी अधिकारी":locale==="te"?"వ్యవస్థాపకుడు & CEO":"Founder & CEO"}</p><h2>{t.founderTitle}</h2><h3>Mr. Matashankar Dubey</h3><p className="founder-title">{locale==="hi"?"संस्थापक एवं मुख्य कार्यकारी अधिकारी":locale==="te"?"వ్యవస్థాపకుడు & CEO":"Founder & CEO"}</p><p>{t.founderCopy}</p><p className="founder-experience"><strong>25+</strong><span>Years of Founder Professional Experience</span></p></div></section>

    <section className="construction-gallery"><div className="gallery-heading"><p className="section-index">{locale==="hi"?"निर्माण क्षमताएं":locale==="te"?"నిర్మాణ సామర్థ్యాలు":"Construction Capabilities"}</p><h2>{t.servicesTitle}</h2><p>{t.serviceIntro}</p></div><div className="service-authority-grid">{services.map((service,i)=><article className={`authority-service authority-${i+1}`} key={service[0]}><Video src={service[3]} className="authority-video" secondary/><div><span>0{i+1}</span><h3>{service[0]}</h3><p>{service[1]}</p><WhatsAppLink locale={locale} context={service[2] as never} label={locale === "en" ? "Enquire on WhatsApp" : locale === "hi" ? "WhatsApp पर पूछताछ करें" : "WhatsAppలో enquiry చేయండి"} className="authority-link" /></div></article>)}</div></section>

    <section id="approach" className="engineering-motion"><div className="engineering-heading"><p className="section-index">{locale==="hi"?"संरचित कार्य पद्धति":locale==="te"?"సమర్థవంతమైన పని విధానం":"Structured approach"}</p><h2>{t.processTitle}</h2></div><div className="engineering-steps">{steps.map((step,i)=><article key={step[0]}><span>0{i+1}</span><h3>{step[0]}</h3><p>{step[1]}</p></article>)}</div></section>

    <section className="trust-statement"><div><p className="section-index">{locale==="hi"?"स्पष्टता से विश्वसनीयता":locale==="te"?"స్పష్టత ద్వారా విశ్వాసం":"Credibility through clarity"}</p><h2>{t.trustTitle}</h2></div><div className="trust-lines">{strengths.map((item,i)=><p key={item}><span>0{i+1}</span>{item}</p>)}</div></section>

    <section className="industries-section"><div><p className="section-index">{locale==="hi"?"ग्राहक और संगठन":locale==="te"?"వినియోగదారులు మరియు సంస్థలు":"Clients and organisations"}</p><h2>{t.industriesTitle}</h2></div><div className="industry-list">{industries.map((item,i)=><p key={item}><span>0{i+1}</span>{item}</p>)}</div></section>

    <section className="quality-section"><div><p className="section-index">{locale==="hi"?"निष्पादन":locale==="te"?"అమలు":"Execution"}</p><h2>{t.qualityTitle}</h2></div><div><p>{t.quality}</p><div className="quality-grid"><p><b>{locale==="hi"?"आवश्यकता":locale==="te"?"అవసరం":"Requirements"}</b><span>{locale==="hi"?"कार्यक्षेत्र और प्राथमिकताओं को समझना.":locale==="te"?"పనిపరిధి మరియు ప్రాధాన్యతలను అర్థం చేసుకోవడం.":"Understand scope and priorities."}</span></p><p><b>{locale==="hi"?"तैयारी":locale==="te"?"సిద్ధత":"Preparation"}</b><span>{locale==="hi"?"साइट स्थितियों और संसाधनों की समीक्षा.":locale==="te"?"సైట్ పరిస్థితులు మరియు వనరులను సమీక్షించడం.":"Review site conditions and resources."}</span></p><p><b>{locale==="hi"?"समन्वय":locale==="te"?"సమన్వయం":"Coordination"}</b><span>{locale==="hi"?"कार्य क्रम और संवाद की योजना.":locale==="te"?"పని క్రమం మరియు కమ్యూనికేషన్‌ను ప్రణాళిక చేయడం.":"Plan work sequence and communication."}</span></p><p><b>{locale==="hi"?"गुणवत्ता समीक्षा":locale==="te"?"నాణ్యత సమీక్ష":"Quality review"}</b><span>{locale==="hi"?"हस्तांतरण से पहले स्वीकृत कार्य की जांच.":locale==="te"?"హస్తాంతరం ముందు అంగీకరించిన పనిని పరిశీలించడం.":"Check agreed work before handover."}</span></p></div></div></section>

    <section className="faq-section"><p className="section-index">{locale==="hi"?"उत्तर":locale==="te"?"సమాధానాలు":"Answers"}</p><h2>{t.faqTitle}</h2><div className="faq-list">{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></section>

    <section className="heritage-enquiry"><div className="enquiry-statement"><p className="section-index">{locale==="hi"?"परियोजना पूछताछ":locale==="te"?"ప్రాజెక్ట్ enquiry":"Project enquiry"}</p><h2>{t.enquiryTitle}</h2><p>{t.enquiry}</p><WhatsAppLink locale={locale} context="general" label={locale === "en" ? "Discuss Your Project on WhatsApp" : locale === "hi" ? "WhatsApp पर परियोजना चर्चा करें" : "WhatsAppలో ప్రాజెక్ట్ గురించి discuss చేయండి"} className="button-primary" /></div><EnquiryForm locale={locale}/></section>
  </main><Footer locale={locale} copy={c}/></>;
}
