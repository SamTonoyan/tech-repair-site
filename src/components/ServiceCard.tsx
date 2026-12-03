export default function ServiceCard({ title, description, price }:{title:string;description:string;price?:string}){
  return (
    <div className="rounded-lg border p-6 bg-white shadow-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-zinc-600">{description}</p>
      {price && <div className="mt-4 text-sm font-medium">{price}</div>}
    </div>
  );
}
