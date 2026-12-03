import { socials } from "../data/socials";

export default function Footer(){
  return (
    <footer className="w-full border-t border-black/[.04] bg-white mt-12">
      <div className="mx-auto max-w-6xl px-6 py-8 flex items-center justify-between">
        <div className="text-sm">© {new Date().getFullYear()} Tech Repair</div>
        <div className="flex gap-4">
          {socials.map(s=> (
            <a key={s.name} href={s.href} className="text-sm">{s.name}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
