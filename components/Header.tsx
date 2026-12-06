import Link from "next/link";
import Logo from "@/components/Logo";
import PoweredBy from "@/components/PoweredBy";
import { CATEGORIES, SITE_NAME } from "@/lib/tools";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-ink bg-paper/90 backdrop-blur dark:border-slate-300 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
            <Logo />
            {SITE_NAME}
          </Link>
          <PoweredBy className="border-l-2 border-slate-300 pl-3 dark:border-slate-600" />
        </div>
        <nav className="hidden items-center gap-5 text-sm text-slate-600 dark:text-slate-300 md:flex" aria-label="Tools">
          {CATEGORIES.map((c) => <Link key={c.id} href={`/#${c.id}`} className="hover:text-brand-600 hover:underline hover:decoration-2 hover:underline-offset-4">{c.title.split(" ")[0]}</Link>)}
          <Link href="/guides" className="hover:text-brand-600 hover:underline hover:decoration-2 hover:underline-offset-4">Guides</Link>
          <Link href="/request" className="btn !py-1">Request a tool</Link>
        </nav>
      </div>
    </header>
  );
}
