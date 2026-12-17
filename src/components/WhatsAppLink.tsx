import Link from "next/link";
import { whatsappUrl, WhatsAppContext } from "@/lib/contact";
import type { Locale } from "@/lib/content";

export default function WhatsAppLink({ context="general", locale="en", label, className="", external=true }: { context?:WhatsAppContext; locale?:Locale; label:string; className?:string; external?:boolean }) {
  const href=whatsappUrl(context, locale);
  if (external && href.startsWith("https://")) return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true">↗</span></a>;
  return <Link className={className} href={href}>{label}<span aria-hidden="true">↗</span></Link>;
}
