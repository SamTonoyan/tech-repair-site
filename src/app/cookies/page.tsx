import { LegalPage, LegalSection } from "../_components/LegalPage";

export default function CookiesPage() {
  return (
    <LegalPage title="Cookies et traceurs" intro="Informations relatives aux cookies et autres traceurs susceptibles d'être utilisés sur le site BYTTEC.">
      <LegalSection title="Fonctionnement actuel déclaré">
        <p>Le site BYTTEC est un site vitrine. Il ne propose pas de compte client, de panier, de paiement en ligne ni de formulaire de contact.</p>
        <p>Les boutons de téléphone, email, WhatsApp et le lien vers Google Maps sont des liens vers des services externes. Un simple lien externe n'intègre pas automatiquement le contenu du service tiers dans la page BYTTEC.</p>
      </LegalSection>

      <LegalSection title="Vérification technique nécessaire">
        <p>La présence éventuelle de cookies ou traceurs dépend des scripts réellement chargés par le site et de sa configuration de déploiement. Avant publication, l'éditeur doit vérifier qu'aucun outil de mesure d'audience, publicité, vidéo intégrée, carte intégrée ou autre traceur non exempté n'est activé sans mécanisme de consentement adapté.</p>
        <p>Si des traceurs soumis au consentement sont ajoutés, le site devra permettre à l'utilisateur d'accepter, de refuser et de retirer son consentement aussi facilement que possible.</p>
      </LegalSection>

      <LegalSection title="Gérer les cookies">
        <p>Vous pouvez également configurer votre navigateur pour bloquer ou supprimer certains cookies. Le blocage de cookies strictement nécessaires au fonctionnement du site peut toutefois affecter certaines fonctionnalités.</p>
        <p>Pour en savoir plus : <a className="text-[#48d6b5] hover:underline" href="https://www.cnil.fr/fr/cookies-et-autres-traceurs" target="_blank" rel="noopener noreferrer">CNIL — Cookies et autres traceurs</a>.</p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Pour toute question relative aux données personnelles : <a className="text-[#48d6b5] hover:underline" href="mailto:contact@byttec.fr">contact@byttec.fr</a>.</p>
      </LegalSection>
    </LegalPage>
  );
}
