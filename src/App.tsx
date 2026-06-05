import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { Solutions } from "./components/Solutions";
import { HowItWorks } from "./components/HowItWorks";
import { Projects } from "./components/Projects";
import { TechStack } from "./components/TechStack";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Solutions />
        <HowItWorks />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
