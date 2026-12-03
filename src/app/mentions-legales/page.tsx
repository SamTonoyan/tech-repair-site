import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Mentions légales | BYTTEC",
  description: "Mentions légales du site BYTTEC.",
};

export default function LegalNoticePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white px-5 pb-20 pt-28 text-ink sm:px-6 lg:px-8">
        <article className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-steel">Informations légales</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Mentions légales</h1>

          <div className="mt-12 grid gap-10">
            <section>
              <h2 className="text-2xl font-semibold">1. Éditeur du site</h2>
              <p className="mt-3 leading-7 text-ink/68">
                Le site byttec.fr est édité par BYTTEC, entreprise individuelle (EI), dont la propriétaire est
                Sirarpi SAHAGIAN (NAZARETYAN).
              </p>
              <p className="mt-2 leading-7 text-ink/68">
                SIREN : 131 595 969<br />
                SIRET : 131 595 969 00018
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">2. Directeur de la publication</h2>
              <p className="mt-3 leading-7 text-ink/68">Sirarpi SAHAGIAN (NAZARETYAN)</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">3. Coordonnées</h2>
              <address className="mt-3 not-italic leading-7 text-ink/68">
                4 Rue Victor Hugo<br />
                31250 Revel, France<br />
                Téléphone : <a className="underline underline-offset-4" href="tel:+33964401172">09 64 40 11 72</a><br />
                WhatsApp : <a className="underline underline-offset-4" href="https://wa.me/33698421200">+33 6 98 42 12 00</a><br />
                E-mail : <a className="underline underline-offset-4" href="mailto:contact@byttec.fr">contact@byttec.fr</a>
              </address>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">4. Hébergement du site</h2>
              <p className="mt-3 leading-7 text-ink/68">Le site est hébergé par Vercel Inc.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">5. Nom de domaine</h2>
              <p className="mt-3 leading-7 text-ink/68">Le nom de domaine byttec.fr est enregistré auprès de OVHcloud.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">6. Propriété intellectuelle</h2>
              <p className="mt-3 leading-7 text-ink/68">
                L’ensemble des contenus présents sur le site — textes, éléments graphiques, photographies,
                illustrations, logo et identité visuelle — est protégé lorsqu’il relève du droit applicable.
                Toute reproduction ou utilisation non autorisée peut être soumise aux dispositions légales en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold">7. Responsabilité</h2>
              <p className="mt-3 leading-7 text-ink/68">
                BYTTEC s’efforce de fournir des informations exactes et à jour. Toutefois, des erreurs ou omissions
                peuvent subsister. L’utilisation du site et des informations qu’il contient relève de la responsabilité
                de l’utilisateur. Pour toute demande relative à une intervention ou à un tarif, il est recommandé de
                contacter directement BYTTEC afin d’obtenir une confirmation adaptée à la situation.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
