"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/content";

export default function Header({ locale, copy }: { locale: Locale; copy: any }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { localStorage.setItem("swastik-language", locale); }, [locale]);
  const prefix = `/${locale}`;
  const items = [[copy.nav.home, ""],[copy.nav.about,"/about"],[copy.nav.services,"/services"],[copy.nav.capabilities,"/capabilities"],[copy.nav.contact,"/contact"]];

  return <>
    <header className="site-header">
      <Link href={prefix} className="brand" aria-label="Swastik Constructions home" onClick={() => window.dispatchEvent(new CustomEvent("swastik:replay-brand"))}>
        <span className="brand-mark">S</span><span><strong>SWASTIK</strong><small>CONSTRUCTIONS</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {items.map(([label, path]) => <Link key={path} href={`${prefix}${path}`}>{label}</Link>)}
      </nav>
      <div className="header-actions">
        <label className="language-select"><span className="sr-only">Language</span><select value={locale} onChange={(e) => { const value=e.target.value; const path=window.location.pathname.split("/").slice(2).join("/"); window.location.href=`/${value}${path ? `/${path}` : ""}`; }}><option value="en">EN</option><option value="hi">हिं</option><option value="te">తెలు</option></select></label>
        <Link className="header-cta" href={`${prefix}/contact`}>{copy.nav.discuss}</Link>
        <button className="menu-button" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen(!open)}><span/><span/></button>
      </div>
    </header>
    {open && <nav className="mobile-nav" aria-label="Mobile navigation">{items.map(([label,path]) => <Link key={path} href={`${prefix}${path}`} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}
  </>;
}
