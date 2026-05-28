import { motion } from "framer-motion";
import { Scene } from "../lib/Scene";
import { Portrait } from "./Portrait";

export function Hero() {
  return (
    <section className="hero">
      <Scene />
      <div className="hero__vignette" />
      <div className="hero__inner">
        <header className="topbar">
          <span className="topbar__mark">Torie White</span>
          <nav>
            <a href="#work" style={{ color: "inherit", textDecoration: "none" }}>Work</a>
            <a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a>
            <a href="#dossier" style={{ color: "inherit", textDecoration: "none" }}>Dossier</a>
            <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
          </nav>
          <span>Portfolio · MMXXVI</span>
        </header>

        <div className="hero__split">
          <div className="hero__left">
            <span />
            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            >
              Torie <em>White</em>
            </motion.h1>
            <motion.p
              className="hero__tagline"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
            >
              Designer, developer &amp; maker working at the intersection of code, brand &amp; craft.
            </motion.p>
          </div>

          <motion.div
            className="hero__right"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Portrait />
          </motion.div>
        </div>

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3, ease: "easeOut" }}
        >
          <div>
            <strong>Early Career</strong>
            Design · Development · UX
          </div>
          <div>
            <strong>Open To</strong>
            On-staff, contract, and freelance opportunities
          </div>
          <div>
            <strong>
              <span className="arrow">↓</span>Scroll
            </strong>
            Begin
          </div>
        </motion.div>
      </div>
    </section>
  );
}
