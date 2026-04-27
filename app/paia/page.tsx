import Breadcrumbs from "@/components/Breadcrumbs";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("PAIA", "Access to information guidance under PAIA.", "/paia");

export default function PaiaPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/paia", label: "PAIA" }]} /><h1 className="text-4xl font-bold text-navy">PAIA / Access to Information</h1><ul className="list-disc space-y-1 pl-6"><li>Access to information notice</li><li>How to request records</li><li>Information officer placeholder</li><li>Contact details for PAIA requests</li><li>Download PAIA manual placeholder</li></ul><Link href="/privacy-policy" className="font-semibold text-deep-blue">Read Privacy Policy →</Link></div>;
}
