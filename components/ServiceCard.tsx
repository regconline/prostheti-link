import Link from "next/link";

export default function ServiceCard({ title, body, href }: { title: string; body: string; href: string }) {
  return (
    <Link href={href} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange">
      <h3 className="text-xl font-semibold text-navy">{title}</h3>
      <p className="mt-3 text-slate">{body}</p>
      <span className="mt-4 inline-block font-semibold text-deep-blue">Learn more →</span>
    </Link>
  );
}
