import { identity,projects } from "@/content/portfolio";
import type { MetadataRoute } from "next";
export default function sitemap():MetadataRoute.Sitemap{return [{url:identity.url,changeFrequency:"monthly",priority:1},...projects.map(p=>({url:`${identity.url}/projects/${p.slug}`,changeFrequency:"monthly" as const,priority:0.8}))]}
