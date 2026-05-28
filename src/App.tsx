import { SmoothScroll } from "./lib/SmoothScroll";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Statement } from "./components/Statement";
import { IndexList } from "./components/IndexList";
import { Cards } from "./components/Cards";
import { Dossier } from "./components/Dossier";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <div className="page">
      <SmoothScroll />
      <Hero />
      <Marquee />
      <Statement />
      <IndexList />
      <Cards />
      <Dossier />
      <Contact />
      <footer className="foot">
        <div className="foot__big">
          Let's build <span>something</span>.
        </div>
        <div>© Torie White — MMXXVI</div>
        <div className="foot__right">Built with Vite, GSAP, Three.js &amp; care</div>
      </footer>
    </div>
  );
}
