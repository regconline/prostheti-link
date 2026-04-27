import Breadcrumbs from "@/components/Breadcrumbs";
import FAQAccordion from "@/components/FAQAccordion";
import { buildMetadata } from "@/lib/metadata";

const faqs = [
  ["What is the difference between orthotics and prosthetics?", "Orthotics support existing body parts; prosthetics replace missing limbs or limb sections."],
  ["Do I need a referral?", "A referral may be recommended depending on your medical aid, condition and practitioner advice."],
  ["Can children receive prosthetic or orthotic care?", "Yes, with child-friendly assessment and growth-focused follow-up."],
  ["How long does fitting take?", "Timeframes vary by assessment findings and device complexity."],
  ["Will medical aid cover the device?", "Coverage depends on your plan benefits and motivation requirements."],
  ["How often are adjustments needed?", "Adjustment frequency depends on growth, wear, comfort and clinical review."],
  ["What should I bring to my first appointment?", "Bring medical history, referral notes (if any), and questions."],
  ["Is my personal health information protected?", "Yes. We process personal data in line with POPIA and our privacy policy."],
  ["How do I find a specialist near me?", "Use the network page filters or submit a contact enquiry."]
].map(([q, a]) => ({ q, a }));

export const metadata = buildMetadata("FAQ", "Frequently asked questions about orthotics and prosthetics care.", "/resources/faq");

export default function FAQPage() {
  const schema = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map((f)=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))};
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/resources", label: "Resources" }, { href: "/resources/faq", label: "FAQ" }]} /><h1 className="text-4xl font-bold text-navy">Frequently Asked Questions</h1><FAQAccordion faqs={faqs} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /></div>;
}
