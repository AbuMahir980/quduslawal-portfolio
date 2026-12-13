import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";
import Work from "@/components/sections/Work";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Work />
    </main>
  );
}
