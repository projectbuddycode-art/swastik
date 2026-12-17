import Link from "next/link";
import { whatsappUrl, WhatsAppContext } from "@/lib/contact";

export default function WhatsAppLink({ context="general", label, className="", external=true }: { context?:WhatsAppContext; label:string; className?:string; external?:boolean }) {
  const href=whatsappUrl(context);
  if (external && href.startsWith("https://")) return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true">↗</span></a>;
  return <Link className={className} href={href}>{label}<span aria-hidden="true">↗</span></Link>;
}
