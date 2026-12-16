import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Ventures from "./components/Ventures.jsx";
import Writing from "./components/Writing.jsx";
import Footer from "./components/Footer.jsx";

// Temporary stand-ins so scroll behaviour and active links can be tested.
// Replace with real sections as they are built.
const stubs = ["milestones"];

function Stub({ id }) {
  return (
    <section id={id} className="stub">
      <p>{id} section goes here</p>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Ventures />
        {stubs.map((id) => <Stub key={id} id={id} />)}
        <Writing />
      </main>
      <Footer />
    </>
  );
}
