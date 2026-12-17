import Link from "next/link";
import AnimatedBrandLogo from "./AnimatedBrandLogo";
import { getCopy } from "@/lib/content";

export default function Footer({ locale, copy }: { locale:string; copy:ReturnType<typeof getCopy> }) {
 const p=`/${locale}`;
 return <footer className="footer"><div className="container-wide footer-grid"><div data-reveal><Link href={p} className="brand footer-brand" aria-label="Swastik Constructions home"><AnimatedBrandLogo compact/></Link><p>{copy.hero.title}</p></div><div><b>{copy.nav.services}</b><Link href={`${p}/services`}>{copy.services.items[0][0]}</Link><Link href={`${p}/services`}>{copy.services.items[1][0]}</Link><Link href={`${p}/services`}>{copy.services.items[2][0]}</Link></div><div><b>Swastik</b><Link href={`${p}/about`}>{copy.nav.about}</Link><Link href={`${p}/capabilities`}>{copy.nav.capabilities}</Link><Link href={`${p}/contact`}>{copy.nav.contact}</Link></div><div><b>{locale==="hi"?"परंपरा से विश्वास":locale==="te"?"పరంపర నుంచి విశ్వాసం":"Parampara se Vishwas"}</b><p>परंपरा से विश्वास, निर्माण से पहचान।</p></div></div><div className="container-wide footer-bottom"><span>© 2026 Swastik Constructions</span><span>{copy.hero.detail}</span></div></footer>;
}
