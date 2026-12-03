import Link from "next/link";
import { site } from "../data/site";

export default function Header() {
  return (
    <header className="w-full border-b border-black/[.06] bg-white/50 backdrop-blur sticky top-0 z-30">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <div className="text-lg font-semibold">{site.name}</div>
        <nav className="flex items-center gap-4">
          <Link href="#services" className="text-sm hover:underline">
            Services
          </Link>
          <Link href="#pricing" className="text-sm hover:underline">
            Tarifs
          </Link>
          <Link href="#contact" className="text-sm hover:underline">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
