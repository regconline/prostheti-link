export default function LegalNotice({ text }: { text: string }) {
  return <aside className="rounded-2xl border-l-4 border-orange bg-orange/10 p-4 text-sm text-slate">{text}</aside>;
}
