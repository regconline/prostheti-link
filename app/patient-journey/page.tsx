import Breadcrumbs from "@/components/Breadcrumbs";
import JourneyTimeline from "@/components/JourneyTimeline";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Patient Journey", "Understand each step from first enquiry to follow-up care.", "/patient-journey");

export default function PatientJourneyPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/patient-journey", label: "Patient Journey" }]} /><h1 className="text-4xl font-bold text-navy">Patient Journey</h1><JourneyTimeline steps={["Start with a conversation", "Clinical assessment", "Device recommendation", "Funding / medical aid guidance", "Fabrication or sourcing", "Fitting", "Training and adaptation", "Follow-up care"]} /><button className="rounded-full border border-navy px-5 py-3 font-semibold text-navy">Download First Appointment Checklist</button></div>;
}
