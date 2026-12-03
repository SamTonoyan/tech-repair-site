import ServiceCard from "./ServiceCard";
import { services } from "../data/services";

export default function Services(){
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-2xl font-bold">Nos services</h2>
      <p className="mt-2 text-zinc-600">Des solutions adaptées pour tous types d&apos;appareils.</p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.filter(s=>s.visible !== false).map(s => (
          <ServiceCard key={s.title} title={s.title} description={s.description} price={s.price} />
        ))}
      </div>
    </section>
  );
}
