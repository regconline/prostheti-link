import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Stories", "Illustrative patient and specialist stories about mobility journeys.", "/stories");

const stories = ["A child returning to play", "An adult rebuilding independence", "A family navigating a new diagnosis", "A specialist solving a complex fit"];

export default function StoriesPage() {
  return <div className="space-y-6"><Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/stories", label: "Stories" }]} /><h1 className="text-4xl font-bold text-navy">Every device tells a story.</h1><p className="text-slate">Illustrative stories below are examples and are not real patient testimonials unless explicitly identified.</p><div className="grid gap-4 md:grid-cols-2">{stories.map((s) => <article key={s} className="rounded-2xl bg-white p-5 shadow-soft"><h2 className="text-xl font-semibold text-navy">{s}</h2><p className="mt-2 text-slate">Illustrative story content placeholder (editable).</p></article>)}</div></div>;
}
