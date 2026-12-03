import Link from "next/link";

const links = [
  ["Mentions légales", "/mentions-legales"],
  ["Confidentialité", "/politique-confidentialite"],
  ["Cookies", "/cookies"],
  ["Médiation de la consommation", "/mediation-consommation"],
  ["Conditions de prestation", "/conditions-prestations"],
];

export default function LegalLinks() {
  return (
    <nav aria-label="Informations légales" className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-gray-400">
      {links.map(([label, href]) => (
        <Link key={href} href={href} className="transition hover:text-[#48d6b5]">
          {label}
        </Link>
      ))}
    </nav>
  );
}
