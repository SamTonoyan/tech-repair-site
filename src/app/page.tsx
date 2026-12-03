import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Pricing from "../components/Pricing";
import About from "../components/About";
import OpeningHours from "../components/OpeningHours";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ScrollStory from "../components/animations/ScrollStory";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <main className="flex-1">
        <Hero />
        <ScrollStory />
        <Services />
        <Pricing />
        <About />
        <OpeningHours />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
