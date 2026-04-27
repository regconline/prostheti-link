import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Resources", "Guides and practical information about orthotics and prosthetics care.", "/resources");

export default function ResourcesPage() {
  const items = ["Device care basics", "Funding questions", "Preparing for assessment", "Children and growth adjustments", "Prosthetics vs orthotics explainer"];
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/resources", label: "Resources" }]} /><h1 className="text-4xl font-bold text-navy">Resources</h1><ul className="list-disc pl-6">{items.map((i) => <li key={i}>{i}</li>)}</ul><Link className="font-semibold text-deep-blue" href="/resources/faq">Visit FAQ →</Link></div>;
}
