export interface PriceItem {
  id: string;
  label: string;
  description: string;
  price: string;
  category: string;
  visible: boolean;
}

export const pricing: PriceItem[] = [
  { id: "nettoyage-pc-virus", label: "Nettoyage PC + suppression virus", description: "PC — entretien & réparation", price: "79,90 €", category: "PC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "migration-windows-11", label: "Migration vers Windows 11", description: "PC — entretien & réparation", price: "59,90 €", category: "PC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "pate-thermique-pc", label: "Changement de pâte thermique PC classique", description: "PC — entretien & réparation", price: "25 €", category: "PC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "pate-thermique-gaming", label: "Changement de pâte thermique PC Gaming", description: "PC — entretien & réparation", price: "60 €", category: "PC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "ecran-pc-portable", label: "Changement écran PC portable", description: "PC — entretien & réparation", price: "à partir de 150 €", category: "PC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "intervention-domicile", label: "Intervention à domicile", description: "PC — entretien & réparation", price: "50 €", category: "PC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "nettoyage-macos", label: "Nettoyage macOS (suppression fichiers inutiles, optimisation)", description: "MAC — entretien & réparation", price: "79,90 €", category: "MAC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "migration-macos", label: "Migration vers une version plus récente (mise à jour macOS)", description: "MAC — entretien & réparation", price: "à partir de 130 €", category: "MAC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "pate-thermique-mac", label: "Changement de pâte thermique", description: "MAC — entretien & réparation", price: "60 €", category: "MAC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "ecran-macbook", label: "Changement écran MacBook", description: "MAC — entretien & réparation", price: "à partir de 180 €", category: "MAC — ENTRETIEN & RÉPARATION", visible: true },
  { id: "cle-usb-16", label: "Clé USB 16 Go", description: "Stockage portable", price: "24 €", category: "CLÉS USB", visible: true },
  { id: "cle-usb-32", label: "Clé USB 32 Go", description: "Stockage portable", price: "29,90 €", category: "CLÉS USB", visible: true },
  { id: "cle-usb-64", label: "Clé USB 64 Go", description: "Stockage portable", price: "39,90 €", category: "CLÉS USB", visible: true },
  { id: "cle-usb-128", label: "Clé USB 128 Go", description: "Stockage portable", price: "59,90 €", category: "CLÉS USB", visible: true },
  { id: "ssd-128", label: "SSD 128 Go", description: "Stockage interne", price: "56 €", category: "SSD — STOCKAGE INTERNE", visible: true },
  { id: "ssd-256", label: "SSD 256 Go", description: "Stockage interne", price: "89,90 €", category: "SSD — STOCKAGE INTERNE", visible: true },
  { id: "ssd-512", label: "SSD 512 Go", description: "Stockage interne", price: "110 €", category: "SSD — STOCKAGE INTERNE", visible: true },
  { id: "ssd-1to", label: "SSD 1 To", description: "Stockage interne", price: "170 €", category: "SSD — STOCKAGE INTERNE", visible: true },
  { id: "hdd-externe-500", label: "Disque dur externe 500 Go", description: "Stockage externe", price: "79,90 €", category: "STOCKAGE EXTERNE", visible: true },
  { id: "cables", label: "Tous les câbles (USB-C, Lightning, etc.)", description: "Câbles & accessoires", price: "à partir de 15 €", category: "CÂBLES & ACCESSOIRES", visible: true },
  { id: "ecran-smartphone", label: "Remplacement écran", description: "SMARTPHONE — réparation", price: "à partir de 80 €", category: "SMARTPHONE — RÉPARATION", visible: true },
  { id: "batterie-smartphone", label: "Remplacement batterie", description: "SMARTPHONE — réparation", price: "à partir de 80 €", category: "SMARTPHONE — RÉPARATION", visible: true },
  { id: "depannage-smartphone", label: "Dépannage téléphone", description: "SMARTPHONE — réparation", price: "à partir de 80 €", category: "SMARTPHONE — RÉPARATION", visible: true },
  { id: "imprimante", label: "Diagnostic et réparation", description: "Dépannage imprimante", price: "à partir de 30 €", category: "DÉPANNAGE IMPRIMANTE", visible: true },
];
