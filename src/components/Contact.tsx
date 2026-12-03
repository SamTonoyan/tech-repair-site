import { site } from "../data/site";

export default function Contact(){
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-2xl font-bold">Contact</h2>
      <p className="mt-2">Téléphone: <a href={`tel:${site.phone}`}>{site.phone}</a></p>
      <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
      <p className="mt-2">Adresse: {site.address}</p>
    </section>
  );
}
