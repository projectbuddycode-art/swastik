"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/content";
import { getCopy } from "@/lib/content";
import { useRouter } from "next/navigation";
import WhatsAppLink from "./WhatsAppLink";

export default function Header({ locale, copy }: { locale: Locale; copy: ReturnType<typeof getCopy> }) {
  const [open, setOpen] = useState(false);
  const router=useRouter();
  const [scrolled,setScrolled]=useState(false);
  useEffect(() => { localStorage.setItem("swastik-language", locale); }, [locale]);
  useEffect(() => { const onScroll=()=>setScrolled(window.scrollY>24); onScroll(); window.addEventListener("scroll",onScroll,{passive:true}); return ()=>window.removeEventListener("scroll",onScroll); }, []);
  const prefix = `/${locale}`;
  const items = [[copy.nav.home, ""],[copy.nav.about,"/about"],[copy.nav.services,"/services"],[locale === "hi" ? "कार्य प्रक्रिया" : locale === "te" ? "మా విధానం" : "Our Approach","/services#approach"],[copy.nav.contact,"/contact"]];

  return <>
    <header className={`site-header${scrolled?" is-scrolled":""}`}>
      <Link href={prefix} className="brand" aria-label="Swastik Constructions home">
        <span className="brand-mark">S</span><span><strong>SWASTIK</strong><small>CONSTRUCTIONS</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {items.map(([label, path]) => <Link key={path} href={`${prefix}${path}`}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <label className="language-select"><span className="sr-only">Language</span><select value={locale} onChange={(e) => { const value=e.target.value; const path=window.location.pathname.split("/").slice(2).join("/"); router.push(`/${value}${path ? `/${path}` : ""}`); }}><option value="en">EN</option><option value="hi">हिं</option><option value="te">తెలు</option></select></label>
        <WhatsAppLink context="general" label={locale === "hi" ? "WhatsApp Enquiry" : locale === "te" ? "WhatsApp Enquiry" : "WhatsApp Enquiry"} className="header-cta" />
        <button className="menu-button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}><span/><span/></button>
      </div>
    </header>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{items.map(([label,path]) => <Link key={path} href={`${prefix}${path}`} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}
  </>;
}
