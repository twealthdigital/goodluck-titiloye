import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Ventures from "./components/Ventures.jsx";
import Loader from "./components/Loader.jsx";
import Milestones from "./components/Milestones.jsx";
import Writing from "./components/Writing.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Ventures />
        <Milestones />
        <Writing />
      </main>
      <Footer />
      <Loader />
    </>
  );
}
