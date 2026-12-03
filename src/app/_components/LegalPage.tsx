import type { ReactNode } from "react";
import Link from "next/link";

const shell = "min-h-screen bg-[#101717] px-5 py-14 text-white md:px-8 md:py-20";
const panel = "rounded-2xl border border-white/10 bg-[#151d1d] p-6 md:p-8";

export function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className={shell}>
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-[#48d6b5] hover:underline">← Retour à l'accueil</Link>
        <header className="mb-12 mt-10 border-b border-white/10 pb-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#48d6b5]">BYTTEC · INFORMATIONS</p>
          <h1 className="text-4xl font-black md:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl leading-7 text-gray-400">{intro}</p>
        </header>
        <div className="space-y-6">{children}</div>
        <footer className="mt-12 border-t border-white/10 pt-6 text-sm text-gray-500">
          © {new Date().getFullYear()} BYTTEC · 4 Rue Victor Hugo, 31250 Revel
        </footer>
      </div>
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className={panel}>
    <h2 className="mb-4 text-xl font-bold text-[#48d6b5]">{title}</h2>
    <div className="space-y-3 leading-7 text-gray-300">{children}</div>
  </section>;
}
