import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import SignalLine from "@/components/SignalLine";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <SignalLine />

      <main className="pl-[48px] md:pl-[72px] transition-all duration-300">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Experience />
      </main>

      <div className="pl-[48px] md:pl-[72px] transition-all duration-300">
        <Contact />
      </div>
    </div>
  );
}


