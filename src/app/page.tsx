import Hero from "../components/Hero";
import Showcase from "../components/Showcase";
import Stats from "../components/Stats";
import Solutions from "../components/Solutions";
import Industries from "../components/Industries";
import Technology from "../components/Technology";
import Media from "../components/Media";
import About from "../components/About";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Showcase />
      <Stats />
      <Solutions />
      <Industries />
      <Technology />
      <Media />
      <About />
      <Contact />
    </main>
  );
}
