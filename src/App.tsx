import { SmoothScroll } from "./lib/SmoothScroll";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { IndexList } from "./components/IndexList";
import { Cards } from "./components/Cards";

export default function App() {
  return (
    <div className="page">
      <SmoothScroll />
      <Hero />
      <Marquee />
      <IndexList />
      <Cards />
      <footer className="foot">
        <div className="foot__big">
          Build the <span>slow</span> web.
        </div>
        <div>© Atelier Volute — MMXXVI</div>
        <div className="foot__right">Scaffolded · Vite + React + TS</div>
      </footer>
    </div>
  );
}
