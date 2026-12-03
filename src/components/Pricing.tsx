import { services } from "../data/services";

export default function Pricing(){
  const priceItems = services.filter(s=>s.visible !== false).map(s=>({title:s.title, price:s.price}));
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-12 bg-white">
      <h2 className="text-2xl font-bold">Tarifs</h2>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {priceItems.map(item=> (
          <div key={item.title} className="flex items-center justify-between border rounded p-4">
            <div className="text-sm">{item.title}</div>
            <div className="text-sm font-medium">{item.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
