import { motion } from "framer-motion";

export function Statement() {
  return (
    <section className="statement" id="about">
      <div className="section-label">Statement</div>
      <motion.p
        className="statement__body"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        Torie White is a multi-disciplinary designer and developer building at the intersection of <em>code, brand &amp; craft</em>. Her work spans full-stack applications, client identity systems, and her own small-batch product brand. Currently open to design, front-end, and product roles — on staff or freelance.
      </motion.p>
    </section>
  );
}
