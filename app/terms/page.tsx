import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Terms", "Website terms and disclaimers for ProsthetiLink.", "/terms");

export default function TermsPage() {
  const terms = ["Educational information disclaimer", "No medical diagnosis online", "No guaranteed outcome", "Use of website", "External links", "Intellectual property", "Limitation of liability", "Contact information"];
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/terms", label: "Terms" }]} /><h1 className="text-4xl font-bold text-navy">Terms of Use</h1><ul className="list-disc space-y-1 pl-6">{terms.map((t) => <li key={t}>{t}</li>)}</ul></div>;
}
