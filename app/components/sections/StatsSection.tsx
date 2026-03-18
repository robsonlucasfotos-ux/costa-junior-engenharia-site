"use client";

import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    { value: "10+", label: "Anos de Experiência", desc: "Atuando no mercado com excelência e credibilidade." },
    { value: "200+", label: "Projetos Entregues", desc: "Obras residenciais, comerciais e industriais." },
    { value: "100%", label: "Projetos Aprovados", desc: "Rigor técnico em cada entrega ao cliente." },
    { value: "CREA", label: "Registro Ativo", desc: "Habilitação técnica conforme normas vigentes." },
  ];

  return (
    <section
      aria-label="Nossos números"
      style={{
        background: "var(--color-graphite)",
        paddingBlock: "3.5rem",
        borderTop: "3px solid var(--color-gold)",
      }}
    >
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "2rem",
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                textAlign: "center",
                padding: "1.5rem 1rem",
                borderRight: "1px solid rgba(255,255,255,0.08)",
              }}
              className="stat-item"
            >
              <div style={{
                fontFamily: "var(--font-heading)",
                fontWeight: 700,
                fontSize: "2.5rem",
                color: "var(--color-gold-light)",
                lineHeight: 1,
                marginBottom: "0.5rem",
              }}>
                {stat.value}
              </div>
              <div style={{
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: "0.875rem",
                color: "white",
                marginBottom: "0.375rem",
                letterSpacing: "0.02em",
              }}>
                {stat.label}
              </div>
              <div style={{
                fontSize: "0.8125rem",
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.5,
              }}>
                {stat.desc}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .stat-item:last-child { border-right: none; }
        @media (max-width: 600px) { .stat-item { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.08); } }
      `}</style>
    </section>
  );
}
