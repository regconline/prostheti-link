import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Privacy Policy", "POPIA-aligned privacy policy for ProsthetiLink.", "/privacy-policy");

export default function PrivacyPage() {
  const sections = ["Who we are", "What information we collect", "Health-related information", "Why we collect information", "Consent", "How information is stored", "Who information may be shared with", "Security safeguards", "User rights", "Cookies", "Contact for privacy requests", "Updates to policy"];
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/privacy-policy", label: "Privacy Policy" }]} /><h1 className="text-4xl font-bold text-navy">Privacy Policy (POPIA)</h1><p>Editable policy template aligned to South African POPIA principles including lawful processing, purpose limitation, minimisation, and data subject rights.</p><ul className="list-disc space-y-1 pl-6">{sections.map((s) => <li key={s}>{s}</li>)}</ul></div>;
}
