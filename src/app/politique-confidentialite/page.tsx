import { LegalPage, LegalSection } from "../_components/LegalPage";

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité" intro="Cette page explique les traitements de données susceptibles d'être réalisés lors de la consultation du site BYTTEC.">
      <LegalSection title="Responsable du traitement">
        <p>Sirarpi SAHAGIAN (NAZARETYAN), entrepreneure individuelle exerçant sous le nom commercial BYTTEC, 4 Rue Victor Hugo, 31250 Revel, France.</p>
        <p>Contact : <a className="text-[#48d6b5] hover:underline" href="mailto:contact@byttec.fr">contact@byttec.fr</a> · 09 64 40 11 72.</p>
      </LegalSection>

      <LegalSection title="Données collectées">
        <p>Le site ne propose actuellement ni formulaire de contact, ni espace client, ni commande en ligne. BYTTEC ne demande donc pas de données via un formulaire sur ce site.</p>
        <p>Lorsqu'un visiteur contacte BYTTEC de sa propre initiative par téléphone, email ou WhatsApp, les informations communiquées dans cet échange peuvent être utilisées pour répondre à sa demande et assurer le suivi de la relation précontractuelle ou contractuelle.</p>
        <p>Comme pour tout site hébergé en ligne, des données techniques de connexion (par exemple adresse IP, date et heure de requête, informations navigateur et journaux de sécurité) peuvent être traitées par les prestataires techniques pour fournir, sécuriser et dépanner le site. Les données exactes et durées de conservation dépendent de la configuration et des paramètres du service d'hébergement.</p>
      </LegalSection>

      <LegalSection title="Finalités et bases juridiques">
        <ul className="list-disc space-y-2 pl-5">
          <li>Répondre aux demandes que les personnes adressent directement à BYTTEC : mesures précontractuelles ou intérêt légitime selon le contexte.</li>
          <li>Gérer les prestations, devis, factures et obligations comptables : exécution du contrat et obligations légales.</li>
          <li>Assurer la sécurité, la disponibilité et le bon fonctionnement du site : intérêt légitime de l'éditeur et du prestataire technique.</li>
        </ul>
      </LegalSection>

      <LegalSection title="Destinataires et prestataires">
        <p>Les données sont accessibles uniquement aux personnes qui en ont besoin pour les finalités indiquées et, le cas échéant, aux prestataires techniques concernés.</p>
        <p>Le site est hébergé par Vercel Inc. Les échanges initiés par le visiteur via WhatsApp ou son logiciel de messagerie sont également soumis aux politiques de confidentialité des services utilisés.</p>
      </LegalSection>

      <LegalSection title="Transferts hors de l'Union européenne">
        <p>Le prestataire d'hébergement Vercel est établi aux États-Unis. Selon la configuration du service, certaines données techniques peuvent être traitées hors de l'Union européenne. Les garanties applicables doivent être vérifiées dans le contrat et les documents de protection des données de Vercel utilisés par BYTTEC.</p>
      </LegalSection>

      <LegalSection title="Durées de conservation">
        <p>Les données échangées directement avec BYTTEC sont conservées pendant la durée nécessaire au traitement de la demande, à la gestion de la relation et au respect des obligations légales applicables. Les documents comptables et commerciaux sont conservés selon les durées légales applicables.</p>
        <p>Les durées exactes des journaux techniques dépendent des paramètres du fournisseur d'hébergement et doivent être confirmées dans le tableau de bord ou le contrat Vercel.</p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>Conformément à la réglementation applicable, vous pouvez demander l'accès à vos données, leur rectification, leur effacement lorsque cela est possible, la limitation du traitement, vous opposer à certains traitements et demander la portabilité lorsque ce droit s'applique.</p>
        <p>Pour exercer vos droits : <a className="text-[#48d6b5] hover:underline" href="mailto:contact@byttec.fr">contact@byttec.fr</a>. Vous pouvez également introduire une réclamation auprès de la CNIL : <a className="text-[#48d6b5] hover:underline" href="https://www.cnil.fr/" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.</p>
      </LegalSection>

      <LegalSection title="Liens externes">
        <p>Le site peut proposer des liens vers WhatsApp, Google Maps ou d'autres sites tiers. Lorsque vous cliquez sur ces liens, vous quittez le site BYTTEC et les traitements réalisés ensuite relèvent des services tiers concernés. Consultez leurs politiques avant de leur transmettre des informations.</p>
      </LegalSection>

      <LegalSection title="Mise à jour">
        <p>Cette politique peut être mise à jour en cas d'évolution du site, des outils utilisés ou de la réglementation.</p>
      </LegalSection>
    </LegalPage>
  );
}
