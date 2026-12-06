import Link from "next/link";
import ConsentLink from "@/components/ConsentLink";
import PoweredBy from "@/components/PoweredBy";
import { SITE_NAME, TOOLS } from "@/lib/tools";

export default function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-slate-100 dark:border-slate-300 dark:bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold">{SITE_NAME}</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Free document tools, no signup, no watermarks. Basic things should stay free.</p>
        </div>
        <div>
          <p className="text-sm font-semibold">Tools</p>
          <ul className="mt-2 columns-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
            {TOOLS.map((t) => <li key={t.slug}><Link href={t.href} className="hover:text-brand-600">{t.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">About</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-500 dark:text-slate-400">
            <li><Link href="/request" className="hover:text-brand-600">Request a tool or feature</Link></li>
            <li><Link href="/#feedback" className="hover:text-brand-600">Send feedback</Link></li>
            <li><Link href="/guides" className="hover:text-brand-600">PDF guides</Link></li>
            <li><Link href="/about" className="hover:text-brand-600">About</Link></li>
            <li><Link href="/privacy" className="hover:text-brand-600">Privacy</Link></li>
            <ConsentLink />
            <li><a href="https://github.com/TusharBajaj1/doc-customizer-frontend" className="hover:text-brand-600">Source on GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t-2 border-ink/10 dark:border-slate-700">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">&copy; {new Date().getFullYear()} {SITE_NAME}</p>
          <PoweredBy size="md" />
        </div>
      </div>
    </footer>
  );
}
