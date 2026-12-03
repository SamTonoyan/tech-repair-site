export type Service = {
  title: string;
  description: string;
  price?: string;
  visible?: boolean;
};

export const services: Service[] = [
  { title: "Diagnostic ordinateur", description: "Diagnostic complet de votre PC", price: "20 €", visible: true },
  { title: "Installation Windows", description: "Installation et configuration", price: "40 €", visible: true },
  { title: "Nettoyage PC", description: "Nettoyage logiciel et matériel", price: "30 €", visible: true },
  { title: "Installation SSD", description: "Migration et installation de SSD", price: "À partir de 50 €", visible: true },
  { title: "Réparation téléphone", description: "Écran, batterie et plus", price: "Sur devis", visible: true },
  { title: "Récupération de données", description: "Récupération professionnelle", price: "Sur devis", visible: true },
];
