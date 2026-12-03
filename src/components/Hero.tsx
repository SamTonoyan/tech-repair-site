import { site } from "../data/site";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-b from-white to-zinc-50">
      <div className="mx-auto max-w-6xl px-6 py-24 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Nous réparons ordinateurs, téléphones et imprimantes.</h1>
          <p className="mt-4 text-lg text-zinc-600">Service professionnel, rapide et transparent — diagnostic, réparation et assistance.</p>
          <div className="mt-6 flex gap-4">
            <a href={site.cta.href} className="rounded-full bg-foreground text-white px-6 py-3 shadow-sm">
              {site.cta.label}
            </a>
            <a href="#services" className="rounded-full border px-6 py-3">Nos services</a>
          </div>
        </div>
        <div className="w-full md:w-1/2 flex-1 flex items-center justify-center">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
