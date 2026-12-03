import Nav from "./components/Nav";
import Hero from "./components/Hero";
import PracticeSheet from "./components/PracticeSheet";
import FeaturedWork from "./components/FeaturedWork";
import Experience from "./components/Experience";
import OpenProjects from "./components/OpenProjects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <div className="intro">
          <Hero />
          <PracticeSheet />
        </div>
        <FeaturedWork />
        <Experience />
        <OpenProjects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
