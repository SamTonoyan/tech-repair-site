import { LegalPage, LegalSection } from "../_components/LegalPage";

export default function MediationPage() {
  return (
    <LegalPage title="Médiation de la consommation" intro="Informations destinées aux consommateurs concernant le règlement amiable des litiges.">
      <LegalSection title="Réclamation préalable">
        <p>En cas de difficulté concernant une prestation, le consommateur est invité à contacter BYTTEC en premier lieu afin de rechercher une solution amiable.</p>
        <p>Email : <a className="text-[#48d6b5] hover:underline" href="mailto:contact@byttec.fr">contact@byttec.fr</a> · Téléphone : 09 64 40 11 72.</p>
      </LegalSection>

      <LegalSection title="Médiateur de la consommation">
        <p className="text-amber-300 font-semibold">À COMPLÉTER AVANT PUBLICATION : BYTTEC doit choisir et adhérer à un médiateur de la consommation référencé par la CECMC et compétent pour son activité.</p>
        <p><strong>Nom du médiateur :</strong> [À COMPLÉTER APRÈS ADHÉSION]</p>
        <p><strong>Adresse postale :</strong> [À COMPLÉTER]</p>
        <p><strong>Site internet :</strong> [À COMPLÉTER]</p>
        <p>La médiation ne peut être engagée qu'après une réclamation écrite préalable adressée à BYTTEC et dans les conditions prévues par le Code de la consommation.</p>
        <p>Liste officielle : <a className="text-[#48d6b5] hover:underline" href="https://www.economie.gouv.fr/mediation-conso" target="_blank" rel="noopener noreferrer">Économie.gouv.fr — Médiation de la consommation</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
