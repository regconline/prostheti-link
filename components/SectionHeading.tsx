import { ReactNode } from "react";

export default function SectionHeading({ title, description, eyebrow }: { title: string; description?: string; eyebrow?: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-3">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-wider text-orange">{eyebrow}</p> : null}
      <h2 className="text-3xl font-bold text-navy md:text-4xl">{title}</h2>
      {description ? <p className="text-slate text-lg">{description}</p> : null}
    </div>
  );
}
