import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("About", "Learn about ProsthetiLink's mission, vision, values, and nationwide access model.", "/about");

export default function AboutPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/about", label: "About" }]} /><h1 className="text-4xl font-bold text-navy">About ProsthetiLink</h1><p>We exist to improve access to orthotics and prosthetics care across South Africa for children, adults, families and practitioners.</p><h2 className="text-2xl font-semibold text-navy">Mission</h2><p>Connect people with trusted specialists and coordinated mobility support.</p><h2 className="text-2xl font-semibold text-navy">Vision</h2><p>A South Africa where mobility support is accessible, ethical and human-centred.</p><h2 className="text-2xl font-semibold text-navy">Values</h2><ul className="list-disc pl-6"><li>Dignity</li><li>Access</li><li>Clinical excellence</li><li>Innovation</li><li>Compassion</li><li>Accountability</li></ul></div>;
}
