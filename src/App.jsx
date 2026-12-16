import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Writing from "./components/Writing.jsx";

// Temporary stand-ins so scroll behaviour and active links can be tested.
// Replace with real sections as they are built.
const stubsBefore = ["ventures", "milestones"];
const stubsAfter = ["contact"];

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
        {stubsBefore.map((id) => <Stub key={id} id={id} />)}
        <Writing />
        {stubsAfter.map((id) => <Stub key={id} id={id} />)}
      </main>
    </>
  );
}
