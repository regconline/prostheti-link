import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Prosthetics Services", "Personalised prosthetic solutions and follow-up support.", "/services/prosthetics");

export default function ProstheticsPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/services/prosthetics", label: "Prosthetics" }]} /><h1 className="text-4xl font-bold text-navy">Prosthetics</h1><ul className="list-disc space-y-1 pl-6"><li>Upper and lower-limb prosthetics</li><li>Partial foot and limb-difference solutions</li><li>Cosmetic and functional options</li><li>Socket comfort, alignment and gait support</li><li>Maintenance, follow-up and emotional adjustment support</li></ul><CTASection title="Need prosthetic guidance?" primaryText="Request a Prosthetics Consultation" primaryHref="/contact" secondaryText="Find a Specialist" secondaryHref="/network" /></div>;
}
