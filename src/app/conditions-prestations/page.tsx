import { LegalPage, LegalSection } from "../_components/LegalPage";

export default function ConditionsPrestationsPage() {
  return (
    <LegalPage title="Conditions de prestation de services" intro="Projet de conditions générales applicable aux demandes de réparation et de maintenance BYTTEC. Les conditions particulières figurent sur le devis ou l'ordre de réparation accepté par le client.">
      <LegalSection title="1. Prestations">
        <p>BYTTEC propose des prestations de diagnostic, réparation, dépannage et maintenance d'ordinateurs, de téléphones et d'imprimantes. La nature exacte de l'intervention est définie avec le client et précisée sur le devis ou l'ordre de réparation.</p>
      </LegalSection>

      <LegalSection title="2. Diagnostic et devis">
        <p>Après examen de l'appareil, BYTTEC peut établir un diagnostic et, lorsque cela est possible, un devis indiquant les opérations prévues et leur prix. Aucune réparation payante supplémentaire ne doit être réalisée sans l'accord préalable du client.</p>
        <p>Si des frais de diagnostic ou de devis sont applicables, leur montant et leurs conditions doivent être communiqués au client avant leur réalisation.</p>
      </LegalSection>

      <LegalSection title="3. Accord du client">
        <p>Le client valide le devis ou l'ordre de réparation avant le commencement des travaux. Toute modification substantielle du prix ou de la prestation doit faire l'objet d'une nouvelle validation du client.</p>
      </LegalSection>

      <LegalSection title="4. Données et sauvegardes">
        <p>Le client est invité à effectuer une sauvegarde de ses données avant de confier son appareil à BYTTEC. Il doit signaler les données ou supports particulièrement sensibles et communiquer uniquement les accès strictement nécessaires à l'intervention.</p>
        <p>BYTTEC ne doit pas accéder aux données personnelles sans nécessité liée au diagnostic ou à la réparation. Les modalités d'accès et de traitement doivent être expliquées au client lorsque cela est pertinent.</p>
      </LegalSection>

      <LegalSection title="5. Pièces détachées">
        <p>Les pièces éventuellement remplacées, leur état (neuf, compatible, reconditionné ou occasion) et leur prix doivent être indiqués au client avant validation de l'intervention.</p>
      </LegalSection>

      <LegalSection title="6. Prix et paiement">
        <p>Les prix affichés sur le site sont indicatifs et peuvent varier selon le modèle, la panne, la disponibilité des pièces et le temps d'intervention. Le prix applicable est celui accepté par le client sur le devis ou le document contractuel.</p>
        <p>Les modalités de paiement sont communiquées au client avant la conclusion de la prestation et figurent sur le devis ou la facture.</p>
      </LegalSection>

      <LegalSection title="7. Délais">
        <p>Les délais annoncés sont estimatifs, notamment lorsque l'intervention dépend de la disponibilité de pièces ou d'un diagnostic complémentaire. BYTTEC informe le client en cas de retard significatif connu.</p>
      </LegalSection>

      <LegalSection title="8. Retrait de l'appareil">
        <p>Le client est invité à vérifier l'appareil lors de sa restitution et à signaler sans délai toute difficulté apparente liée à l'intervention. Cette vérification ne limite pas les droits légaux du client.</p>
      </LegalSection>

      <LegalSection title="9. Garanties et droits légaux">
        <p>Les présentes conditions ne limitent ni n'excluent les garanties légales et droits impératifs dont le consommateur bénéficie en vertu du droit français. Les garanties applicables à une pièce ou à un bien vendu sont celles prévues par la législation et précisées dans les documents remis au client.</p>
      </LegalSection>

      <LegalSection title="10. Réclamation et médiation">
        <p>Pour toute réclamation, le client peut contacter BYTTEC par email à contact@byttec.fr ou par téléphone au 09 64 40 11 72.</p>
        <p className="text-amber-300">Les coordonnées du médiateur choisi par BYTTEC doivent être ajoutées ici avant publication et reportées sur les devis/ordres de réparation lorsque requis.</p>
      </LegalSection>

      <LegalSection title="11. Droit applicable">
        <p>Les présentes conditions sont soumises au droit français, sans préjudice des dispositions impératives applicables aux consommateurs.</p>
      </LegalSection>

      <LegalSection title="12. Contact">
        <p>BYTTEC — 4 Rue Victor Hugo, 31250 Revel, France.</p>
        <p><a className="text-[#48d6b5] hover:underline" href="mailto:contact@byttec.fr">contact@byttec.fr</a> · 09 64 40 11 72.</p>
      </LegalSection>
    </LegalPage>
  );
}
