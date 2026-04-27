export default function JourneyTimeline({ steps }: { steps: string[] }) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {steps.map((step, i) => (
        <li key={step} className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-soft">
          <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-orange text-sm font-bold text-white">{i + 1}</span>
          <span className="text-navy">{step}</span>
        </li>
      ))}
    </ol>
  );
}
