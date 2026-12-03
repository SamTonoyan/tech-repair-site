export const siteConfig = {
  name: "BYTTEC",
  tagline: "Réparation informatique, téléphone et imprimante",
  description:
    "Service local à Revel pour la réparation, l’entretien et l’installation de vos ordinateurs, téléphones et autres appareils.",
  phone: "09 64 40 11 72",
  phoneHref: "tel:+33964401172",
  whatsapp: "+33 6 98 42 12 00",
  whatsappHref: "https://wa.me/33698421200",
  email: "contact@byttec.fr",
  emailHref: "mailto:contact@byttec.fr",
  address: "4 Rue Victor Hugo, 31250 Revel, France",
  mapsHref: "https://maps.google.com/?q=4+Rue+Victor+Hugo,+31250+Revel,+France",
  city: "Revel",
  ctaPrimary: "Voir nos services",
  ctaSecondary: "Nous contacter",
} as const;

export const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "A propos", href: "#a-propos" },
  { label: "Horaires", href: "#horaires" },
  { label: "Contact", href: "#contact" },
] as const;
