import { motion } from "framer-motion";
import { Scene } from "../lib/Scene";

export function Hero() {
  return (
    <section className="hero">
      <Scene />
      <div className="hero__vignette" />
      <div className="hero__inner">
        <header className="topbar">
          <span className="topbar__mark">Atelier Volute</span>
          <nav>
            <span>Index</span>
            <span>Studio</span>
            <span>Journal</span>
            <span>Contact</span>
          </nav>
          <span>NYC · 40.71°N</span>
        </header>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        >
          A study in <em>motion</em>, texture &amp; light.
        </motion.h1>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: "easeOut" }}
        >
          <div>
            <strong>Issue 04</strong>
            Volume MMXXVI · Spring
          </div>
          <div>
            <strong>Focus</strong>
            Cinematic web motion, scroll choreography, three-dimensional space
          </div>
          <div>
            <strong>
              <span className="arrow">↓</span>Scroll
            </strong>
            Begin sequence
          </div>
        </motion.div>
      </div>
    </section>
  );
}
