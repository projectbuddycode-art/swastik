import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base="https://swastikconstructions.example";
  const locales=["en","hi","te"];
  const pages=["","about","services","capabilities","contact"];
  return locales.flatMap((locale)=>pages.map((page)=>({ url:`${base}/${locale}${page?`/${page}`:""}`, changeFrequency:"monthly" as const, priority:page?0.7:1 })));
}
