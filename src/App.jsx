import Header from "./components/Header.jsx";
import { site } from "./data/site.js";

// Temporary stand-ins so scroll behaviour and active links can be tested.
// Replace with real sections as they are built.
const sections = [...site.nav.map((n) => n.id).filter((id) => id !== "top"), "contact"];

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <div id="top" className="stub" style={{ minHeight: "100svh" }}>
          <p>Hero section goes here</p>
        </div>
        {sections.map((id) => (
          <section key={id} id={id} className="stub">
            <p>{id} section goes here</p>
          </section>
        ))}
      </main>
    </>
  );
}
