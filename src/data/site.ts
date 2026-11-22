export const siteConfig = {
  name: "BytTec",
  tagline: "Reparation informatique, telephone et imprimante",
  description:
    "Un service local, clair et professionnel pour reparer vos appareils, installer vos logiciels et vous aider sans jargon.",
  phone: "09 64 40 11 72",
  phoneHref: "tel:+33964401172",
  whatsapp: "0698421200 ",
  whatsappHref: "https://wa.me/33698421200",
  email: "contact@byttec.fr",
  emailHref: "mailto:contact@example.fr",
  address: "4 Rue de Victor Hugo, 31250 Revel",
  mapsHref: "https://www.google.com/maps/place/4+Rue+Victor+Hugo,+31250+Revel/@43.4592099,2.0018859,17z/data=!3m1!4b1!4m6!3m5!1s0x12ae42a3a6f4be11:0xbac20a43e6855f62!8m2!3d43.459206!4d2.0044608!16s%2Fg%2F11b8zdfz1h?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D",
  city: "Revel",
  ctaPrimary: "Voir nos services",
  ctaSecondary: "Nous contacter",
  replacementNote:
    "PLACEHOLDER: remplacez ces informations par les coordonnees reelles de votre entreprise.",
} as const;

export const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "A propos", href: "#a-propos" },
  { label: "Horaires", href: "#horaires" },
  { label: "Contact", href: "#contact" },
] as const;
