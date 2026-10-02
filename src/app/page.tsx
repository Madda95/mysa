import { Footer, Navbar } from "@/components";
import Hero from "./hero";
import Projects from "./projects";
import Resume from "./resume";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Resume />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
