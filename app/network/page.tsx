import Breadcrumbs from "@/components/Breadcrumbs";
import ProvinceFilter from "@/components/ProvinceFilter";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Network", "Search by province and service to find ProsthetiLink specialists.", "/network");

export default function NetworkPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/network", label: "Network" }]} /><h1 className="text-4xl font-bold text-navy">Find a Specialist</h1><p>Use filters to prepare for our upcoming dynamic directory. If you do not find a listing yet, contact us and we will help route your enquiry.</p><ProvinceFilter /><CTASection title="Directory still growing" primaryText="Contact ProsthetiLink" primaryHref="/contact" secondaryText="View services" secondaryHref="/services" /></div>;
}
