import Link from "next/link";
import { serviceLinks, siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <p className="text-2xl font-bold">Prostheti<span className="text-orange">Link</span></p>
          <p className="mt-3 text-sm text-white/80">Every device tells a story of resilience, innovation and hope.</p>
        </div>
        <div>
          <p className="font-semibold">Quick links</p>
          <ul className="mt-2 space-y-1 text-sm text-white/80">
            <li><Link href="/about">About</Link></li><li><Link href="/network">Network</Link></li><li><Link href="/patient-journey">Patient Journey</Link></li><li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Services</p>
          <ul className="mt-2 space-y-1 text-sm text-white/80">{serviceLinks.map((s) => <li key={s.href}><Link href={s.href}>{s.label}</Link></li>)}</ul>
        </div>
        <div>
          <p className="font-semibold">Legal & contact</p>
          <ul className="mt-2 space-y-1 text-sm text-white/80">
            <li><Link href="/privacy-policy">Privacy Policy (POPIA)</Link></li>
            <li><Link href="/paia">PAIA</Link></li>
            <li><Link href="/terms">Terms</Link></li>
            <li>{siteConfig.email}</li><li>{siteConfig.phone}</li><li>Nationwide South Africa</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 py-4 text-center text-xs text-white/70">POPIA notice: enquiry details are processed only for response and care coordination. © {new Date().getFullYear()} ProsthetiLink.</div>
    </footer>
  );
}
