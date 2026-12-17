import Link from "next/link";
import AnimatedBrandLogo from "./AnimatedBrandLogo";
import { getCopy } from "@/lib/content";
import WhatsAppLink from "./WhatsAppLink";
import { getUi } from "@/lib/content";

export default function Footer({ locale, copy }: { locale:string; copy:ReturnType<typeof getCopy> }) {
 const p=`/${locale}`;
 const ui=getUi(locale);
 return <><footer className="footer"><div className="container-wide footer-grid"><div><Link href={p} className="brand footer-brand" aria-label="Swastik Constructions home"><AnimatedBrandLogo compact/></Link><p>{copy.hero.title}</p></div><div><b>{copy.nav.services}</b><Link href={`${p}/services`}>{copy.services.items[0][0]}</Link><Link href={`${p}/services`}>{copy.services.items[1][0]}</Link><Link href={`${p}/services`}>{copy.services.items[2][0]}</Link></div><div><b>Swastik</b><Link href={`${p}/about`}>{copy.nav.about}</Link><Link href={`${p}/services`}>{copy.nav.services}</Link><Link href={`${p}/contact`}>{copy.nav.contact}</Link></div><div><b>{locale==="hi"?"WhatsApp Enquiry":locale==="te"?"WhatsApp Enquiry":"WhatsApp Enquiry"}</b><WhatsAppLink locale={locale as "en"|"hi"|"te"} context="general" label={ui.mobileWhatsapp==="WhatsApp"?"Discuss on WhatsApp":`${ui.mobileWhatsapp} enquiry`}/></div></div><div className="container-wide footer-bottom"><span>© 2026 Swastik Constructions</span><span>{copy.hero.detail}</span></div></footer><div className="mobile-enquiry-bar"><WhatsAppLink locale={locale as "en"|"hi"|"te"} context="general" label={locale==="hi"?"WhatsApp":locale==="te"?"WhatsApp":"WhatsApp"}/><Link href={`${p}/contact`}>{locale==="hi"?"परियोजना पूछें":locale==="te"?"ప్రాజెక్ట్ enquiry":"Enquiry"}</Link></div></>;
}
