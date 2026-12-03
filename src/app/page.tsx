export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col items-center justify-center p-8">
      <h1 className="text-5xl font-bold">
        BYTTEC
      </h1>

      <p className="mt-4 text-xl">
        Réparation & Dépannage Informatique
      </p>

      <p className="mt-4">
        4 Rue Victor Hugo, 31250 Revel
      </p>

      <a
        href="/mentions-legales"
        className="mt-8 underline"
      >
        Mentions légales
      </a>
    </main>
  );
}