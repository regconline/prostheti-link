import AnimatedCounter from "@/components/AnimatedCounter";
import CTASection from "@/components/CTASection";
import Hero from "@/components/Hero";
import JourneyTimeline from "@/components/JourneyTimeline";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <Hero />
      <section className="grid gap-4 md:grid-cols-4">
        <AnimatedCounter target={120} label="Nationwide specialist network" />
        <AnimatedCounter target={2500} label="Children and adults supported" />
        <AnimatedCounter target={40} label="Orthotic and prosthetic solutions" />
        <AnimatedCounter target={98} label="Patient-first support rating" />
      </section>
      <section className="space-y-6"><SectionHeading title="Services" description="Specialist-led services designed to assist mobility, posture and long-term confidence." /><div className="grid gap-4 md:grid-cols-2"><ServiceCard href="/services/prosthetics" title="Prosthetics" body="Personalised artificial limb solutions designed around comfort, function, lifestyle, and long-term support." /><ServiceCard href="/services/orthotics" title="Orthotics" body="Bracing and support devices that help stabilise, align, protect, or assist movement." /><ServiceCard href="/services/paediatric-care" title="Paediatric Care" body="Gentle, family-centred support for children who need mobility, posture, or limb-difference care." /><ServiceCard href="/services/rehabilitation-support" title="Rehabilitation Support" body="Guidance, referrals, follow-up support, and education throughout the mobility journey." /></div></section>
      <section className="space-y-6"><SectionHeading title="Patient journey" description="Enquiry → assessment → recommendation → fitting → training → follow-up support." /><JourneyTimeline steps={["Enquiry", "Assessment", "Recommendation", "Measurement & fitting", "Training & adjustment", "Follow-up support"]} /></section>
      <CTASection title="Ready to take the next step?" primaryText="Find a Specialist" primaryHref="/network" secondaryText="Ask a Question" secondaryHref="/contact" />
    </div>
  );
}
