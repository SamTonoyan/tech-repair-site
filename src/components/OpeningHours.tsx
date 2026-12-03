import { openingHours } from "../data/hours";

export default function OpeningHours(){
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-2xl font-bold">Horaires</h2>
      <ul className="mt-4">
        {openingHours.map(h=> (
          <li key={h.day} className="text-sm text-zinc-700">{h.day}: {h.hours}</li>
        ))}
      </ul>
    </section>
  );
}
