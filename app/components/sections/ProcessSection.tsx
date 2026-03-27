"use client";

import { motion } from "framer-motion";
import { buildWhatsAppUrl } from "@/lib/contact";

const steps = [
  {
    number: "01",
    title: "Consulta Inicial Gratuita",
    desc: "Você nos contata pelo WhatsApp ou formulário. Entendemos seus objetivos, necessidades e cronograma sem compromisso.",
    color: "var(--color-petrol)",
  },
  {
    number: "02",
    title: "Proposta Técnica",
    desc: "Elaboramos uma proposta com escopo detalhado, prazo e investimento. Tudo com transparência e clareza.",
    color: "var(--color-petrol-light)",
  },
  {
    number: "03",
    title: "Desenvolvimento do Projeto",
    desc: "Com aprovação, iniciamos o projeto com reuniões periódicas, apresentações 3D e revisões conforme sua demanda.",
    color: "var(--color-gold)",
  },
  {
    number: "04",
    title: "Entrega e Acompanhamento",
    desc: "Entregamos os arquivos completos e, se desejar, acompanhamos a execução da obra até a conclusão.",
    color: "var(--color-gold-light)",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="processo"
      aria-label="Processo de atendimento"
      style={{
        paddingBlock: "5rem",
        background: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative background */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "400px",
          height: "100%",
          background: "linear-gradient(to left, var(--color-petrol-pale), transparent)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "4rem", alignItems: "center" }}>
          {/* Left label */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hide-mobile"
          >
            <div className="section-label">Do Contato à Entrega</div>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              color: "var(--color-graphite)",
              marginBottom: "1.25rem",
            }}>
              Como trabalhamos
            </h2>
            <p style={{ fontSize: "1rem", color: "var(--color-mid-gray)", lineHeight: 1.7, marginBottom: "2rem" }}>
              Um processo claro, transparente e orientado ao resultado. Sem surpresas, sem burocracia desnecessária.
            </p>
            <a
              href={buildWhatsAppUrl("Olá, gostaria de iniciar uma consulta gratuita.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Iniciar consulta gratuita
            </a>
          </motion.div>

          {/* Steps */}
          <div>
            {/* Mobile header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="show-mobile" 
              style={{ marginBottom: "2rem" }}
            >
              <div className="section-label">Do Contato à Entrega</div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.75rem, 7vw, 2.5rem)", fontWeight: 700, color: "var(--color-graphite)" }}>Como trabalhamos</h2>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {steps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  style={{
                    display: "flex",
                    gap: "1.25rem",
                    paddingBottom: index < steps.length - 1 ? "2rem" : "0",
                    position: "relative",
                  }}
                >
                  {/* Timeline line */}
                  {index < steps.length - 1 && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        left: "24px",
                        top: "48px",
                        bottom: 0,
                        width: "1px",
                        background: "var(--color-border)",
                      }}
                    />
                  )}

                  {/* Step number */}
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: step.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontFamily: "var(--font-heading)",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    color: "white",
                    position: "relative",
                    zIndex: 1,
                  }}>
                    {step.number}
                  </div>

                  {/* Content */}
                  <div style={{ paddingTop: "0.625rem" }}>
                    <h3 style={{
                      fontFamily: "var(--font-heading)",
                      fontWeight: 600,
                      fontSize: "1.125rem",
                      color: "var(--color-graphite)",
                      marginBottom: "0.5rem",
                    }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: "0.9375rem", color: "var(--color-mid-gray)", lineHeight: 1.65 }}>
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="show-mobile" style={{ marginTop: "2rem" }}>
              <a
                href={buildWhatsAppUrl("Olá, gostaria de iniciar uma consulta gratuita.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ width: "100%", justifyContent: "center" }}
              >
                Iniciar consulta gratuita
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .hide-mobile { display: block !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: block !important; }
          [style*="grid-template-columns: 1fr 2fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
