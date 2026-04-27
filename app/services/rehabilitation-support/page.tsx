import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Rehabilitation Support", "Adaptation and follow-up support through the mobility journey.", "/services/rehabilitation-support");

export default function RehabPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/services/rehabilitation-support", label: "Rehabilitation Support" }]} /><h1 className="text-4xl font-bold text-navy">Rehabilitation Support</h1><ul className="list-disc space-y-1 pl-6"><li>Pre-fitting education and expectation-setting</li><li>Post-fitting adaptation and care instructions</li><li>Gait training referral language and planning</li><li>Collaboration with physiotherapists, occupational therapists, doctors and families</li></ul></div>;
}
