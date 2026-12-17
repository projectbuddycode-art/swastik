import HeritageHomepage from "@/components/HeritageHomepage";
import type { Locale } from "@/lib/content";

export default async function HomePage({ params }: { params:Promise<{locale:string}> }) {
 const {locale: raw}=await params;
 const locale=raw as Locale;
 return <HeritageHomepage locale={locale}/>;
}

