import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Contact", "Contact ProsthetiLink for specialist routing and support.", "/contact");

export default function ContactPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/contact", label: "Contact" }]} /><h1 className="text-4xl font-bold text-navy">Contact</h1><p className="rounded-xl bg-orange/10 p-3 text-sm text-slate">ProsthetiLink is not an emergency medical service. For urgent medical assistance, contact local emergency services or visit the nearest healthcare facility.</p><div className="grid gap-6 md:grid-cols-2"><ContactForm /><div className="rounded-2xl bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold text-navy">Contact details</h2><p className="mt-2">Email: hello@prosthetilink.co.za</p><p>Phone: +27 XX XXX XXXX</p><p>Nationwide South Africa</p><div className="mt-6 rounded-xl bg-slate-100 p-6 text-sm text-slate">Map placeholder (editable).</div></div></div></div>;
}
