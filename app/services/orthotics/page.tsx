import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Orthotics Services", "Orthotic braces, splints and support devices.", "/services/orthotics");

export default function OrthoticsPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/services/orthotics", label: "Orthotics" }]} /><h1 className="text-4xl font-bold text-navy">Orthotics</h1><ul className="list-disc space-y-1 pl-6"><li>Braces, splints and supports</li><li>Spinal, lower-limb and upper-limb orthotics</li><li>Foot orthotics and post-operative bracing</li><li>Neurological and musculoskeletal support</li><li>Comfort, fit and periodic adjustment</li></ul><CTASection title="Need orthotic support?" primaryText="Request an Orthotics Consultation" primaryHref="/contact" secondaryText="Explore patient journey" secondaryHref="/patient-journey" /></div>;
}
