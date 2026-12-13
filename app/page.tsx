import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Work />
      <Capabilities />
      <Contact />
    </main>
  );
}
