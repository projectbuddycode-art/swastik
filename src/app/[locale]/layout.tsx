import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locales, Locale } from "@/lib/content";
import ArchitecturalReveal from "@/components/ArchitecturalReveal";
import { Suspense } from "react";

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale }=await params; return { title: locale==="hi"?"स्वस्तिक कंस्ट्रक्शन | मज़बूत नींव, भरोसेमंद निर्माण":locale==="te"?"స్వస్తిక్ కన్‌స్ట్రక్షన్స్ | బలమైన పునాదులు":"Swastik Constructions | Building Foundations, Delivering Trust", description:"Civil construction and contracting services across India.", alternates:{languages:{en:"/en",hi:"/hi",te:"/te"}} }; }
export default function LocaleLayout({ children, params }: { children:React.ReactNode; params:Promise<{locale:string}> }) { return <Suspense fallback={<div>{children}</div>}><LocaleContent params={params}>{children}</LocaleContent></Suspense>; }

async function LocaleContent({ children, params }: { children:React.ReactNode; params:Promise<{locale:string}> }) { const {locale}=await params; if (!locales.includes(locale as Locale)) notFound(); return <div lang={locale}><ArchitecturalReveal/>{children}</div>; }
