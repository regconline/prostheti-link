import Breadcrumbs from "@/components/Breadcrumbs";
import CTASection from "@/components/CTASection";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Paediatric Care", "Family-centred paediatric prosthetic and orthotic support.", "/services/paediatric-care");

export default function PaediatricPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/services/paediatric-care", label: "Paediatric Care" }]} /><h1 className="text-4xl font-bold text-navy">Paediatric Care</h1><p>Warm, child-friendly support designed for growth, play, school participation and family confidence.</p><ul className="list-disc space-y-1 pl-6"><li>Child-friendly assessments and parent guidance</li><li>Growth-related adjustments and long-term follow-up</li><li>Paediatric prosthetics and orthotics</li><li>Emotional support for children and caregivers</li></ul><CTASection title="Support your child's mobility journey" primaryText="Support My Child’s Mobility Journey" primaryHref="/contact" secondaryText="Read stories" secondaryHref="/stories" /></div>;
}
