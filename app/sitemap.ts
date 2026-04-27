import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const routes = ["", "/about", "/services", "/services/prosthetics", "/services/orthotics", "/services/paediatric-care", "/services/rehabilitation-support", "/network", "/patient-journey", "/stories", "/resources", "/resources/faq", "/contact", "/privacy-policy", "/paia", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${siteConfig.url}${route}`, lastModified: new Date() }));
}
