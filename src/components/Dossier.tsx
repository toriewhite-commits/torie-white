import { motion } from "framer-motion";

export function Dossier() {
  return (
    <section className="dossier" id="dossier">
      <div className="section-label" style={{ justifyContent: "center" }}>
        Dossier — Resume
      </div>
      <motion.a
        className="dossier__link"
        href={`${import.meta.env.BASE_URL}resume.pdf`}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        Read the dossier
        <span className="dossier__arrow">↗</span>
      </motion.a>
      <div className="dossier__caption">
        PDF · Updated 2026 · Open in new tab
      </div>
    </section>
  );
}
