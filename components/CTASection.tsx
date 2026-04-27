import Link from "next/link";

export default function CTASection({ title, primaryText, primaryHref, secondaryText, secondaryHref }: { title: string; primaryText: string; primaryHref: string; secondaryText: string; secondaryHref: string }) {
  return (
    <section className="rounded-3xl bg-navy p-8 text-white md:p-12">
      <h2 className="text-3xl font-bold">{title}</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={primaryHref} className="rounded-full bg-orange px-6 py-3 font-semibold text-white">{primaryText}</Link>
        <Link href={secondaryHref} className="rounded-full border border-white/60 px-6 py-3 font-semibold">{secondaryText}</Link>
      </div>
    </section>
  );
}
