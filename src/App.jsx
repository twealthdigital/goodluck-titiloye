import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import { site } from "./data/site.js";

// Temporary stand-ins so scroll behaviour and active links can be tested.
// Replace with real sections as they are built.
const sections = [...site.nav.map((n) => n.id).filter((id) => id !== "top" && id !== "about" && id !== "experience"), "contact"];

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        {sections.map((id) => (
          <section key={id} id={id} className="stub">
            <p>{id} section goes here</p>
          </section>
        ))}
      </main>
    </>
  );
}
