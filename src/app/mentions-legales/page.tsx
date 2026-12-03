import { LegalPage, LegalSection } from "../_components/LegalPage";

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales" intro="Informations légales relatives au site byttec.fr et à l'entreprise qui l'édite.">
      <LegalSection title="Éditeur du site">
        <p><strong>Nom et prénom :</strong> Sirarpi SAHAGIAN (NAZARETYAN)</p>
        <p><strong>Nom commercial :</strong> BYTTEC</p>
        <p><strong>Forme juridique :</strong> Entrepreneur individuel (EI)</p>
        <p><strong>SIREN :</strong> 131 595 969</p>
        <p><strong>SIRET du siège :</strong> 131 595 969 00018</p>
        <p><strong>Code APE/NAF :</strong> 95.11Z</p>
        <p><strong>Adresse professionnelle déclarée :</strong> 4 Rue Victor Hugo, 31250 Revel, France</p>
        <p><strong>Téléphone :</strong> <a className="text-[#48d6b5] hover:underline" href="tel:0964401172">09 64 40 11 72</a></p>
        <p><strong>WhatsApp :</strong> <a className="text-[#48d6b5] hover:underline" href="https://wa.me/33698421200" target="_blank" rel="noopener noreferrer">+33 6 98 42 12 00</a></p>
        <p><strong>Email :</strong> <a className="text-[#48d6b5] hover:underline" href="mailto:contact@byttec.fr">contact@byttec.fr</a></p>
        <p><strong>TVA intracommunautaire :</strong> Le document d'immatriculation communiqué indique « Pas de n° TVA valide ». Cette mention devra être actualisée si la situation change.</p>
      </LegalSection>

      <LegalSection title="Directeur de la publication">
        <p>Sirarpi SAHAGIAN (NAZARETYAN), en qualité d'entrepreneure individuelle et éditrice du site.</p>
      </LegalSection>

      <LegalSection title="Hébergement du site">
        <p><strong>Hébergeur :</strong> Vercel Inc.</p>
        <p><strong>Adresse figurant dans des documents juridiques officiels de Vercel :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.</p>
        <p><strong>Site :</strong> <a className="text-[#48d6b5] hover:underline" href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></p>
        <p><strong>Contact :</strong> <a className="text-[#48d6b5] hover:underline" href="https://vercel.com/help" target="_blank" rel="noopener noreferrer">Centre d'aide Vercel</a> · privacy@vercel.com</p>
        <p className="text-amber-300"><strong>À compléter avant publication :</strong> le numéro de téléphone de l'hébergeur doit être confirmé auprès de Vercel ou dans les documents contractuels. Ne pas inventer ce numéro.</p>
      </LegalSection>

      <LegalSection title="Nom de domaine">
        <p><strong>Nom de domaine :</strong> byttec.fr</p>
        <p><strong>Bureau d'enregistrement communiqué :</strong> OVHcloud. OVHcloud intervient ici pour le nom de domaine ; le site est hébergé sur Vercel.</p>
        <p><a className="text-[#48d6b5] hover:underline" href="https://www.ovhcloud.com/fr/" target="_blank" rel="noopener noreferrer">Site OVHcloud</a></p>
      </LegalSection>

      <LegalSection title="Activité">
        <p>BYTTEC propose notamment des prestations de réparation et d'entretien d'ordinateurs et d'équipements de communication, ainsi que des services liés aux téléphones et aux imprimantes.</p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>Les éléments du site (textes, identité visuelle, logo, photographies et graphismes) sont protégés par les règles applicables en matière de propriété intellectuelle. Toute reproduction non autorisée est interdite, sous réserve des exceptions légales et des droits de tiers.</p>
      </LegalSection>

      <LegalSection title="Responsabilité">
        <p>BYTTEC s'efforce de maintenir les informations du site à jour. Les tarifs et descriptions présentés sont indicatifs et peuvent nécessiter une confirmation après diagnostic. Un devis ou un ordre de réparation précisera les prestations acceptées et leur prix.</p>
      </LegalSection>
    </LegalPage>
  );
}
