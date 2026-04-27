import Link from "next/link";

export default function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.href + item.label} className="flex items-center gap-2">
            {i > 0 ? <span>/</span> : null}
            {i === items.length - 1 ? <span aria-current="page">{item.label}</span> : <Link href={item.href} className="hover:text-navy">{item.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
