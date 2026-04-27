import Breadcrumbs from "@/components/Breadcrumbs";
import LegalNotice from "@/components/LegalNotice";
import ServiceCard from "@/components/ServiceCard";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Services", "Overview of prosthetics, orthotics, paediatric care and rehabilitation support services.", "/services");

export default function ServicesPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }]} /><h1 className="text-4xl font-bold text-navy">Services</h1><LegalNotice text="Information on this website is educational and does not replace assessment by a qualified healthcare professional." /><div className="grid gap-4 md:grid-cols-2"><ServiceCard href="/services/prosthetics" title="Prosthetics" body="Assessment-required prosthetic options for upper and lower limb mobility support." /><ServiceCard href="/services/orthotics" title="Orthotics" body="Bracing and support devices designed to assist alignment, protection and movement." /><ServiceCard href="/services/paediatric-care" title="Paediatric Care" body="Child-friendly and family-centred orthotic and prosthetic care." /><ServiceCard href="/services/rehabilitation-support" title="Rehabilitation Support" body="Pre and post-fitting education, adaptation and referral-led support." /></div></div>;
}
