"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { siteBrand } from "@/lib/brand";
import { buildWhatsAppUrl } from "@/lib/contact";

const faqs = [
  {
    q: "Quanto tempo leva para desenvolver um projeto arquitetônico?",
    a: "O prazo varia de acordo com a complexidade e o tamanho da obra. Em média, um projeto residencial completo leva de 30 a 60 dias. Projetos comerciais ou de grande porte podem requerer de 60 a 120 dias.",
  },
  {
    q: "Vocês atendem em qual região?",
    a: "Atendemos em toda a região. Para projetos de fiscalização e acompanhamento de obras, verificamos viabilidade de deslocamento. Projetos técnicos podem ser desenvolvidos remotamente.",
  },
  {
    q: "Como funciona a solicitação de orçamento?",
    a: "O processo é simples: você nos contata pelo WhatsApp ou formulário, descreve brevemente o que precisa e marcamos uma reunião de diagnóstico sem custo. Em seguida, enviamos uma proposta técnica detalhada.",
  },
  {
    q: "Os projetos são registrados no CREA?",
    a: "Sim. Todos os projetos são assinados por profissionais habilitados e registrados no CREA, com ART (Anotação de Responsabilidade Técnica) emitida conforme a legislação vigente.",
  },
  {
    q: "Vocês elaboram projetos para aprovação na prefeitura?",
    a: "Sim. Desenvolvemos projetos completos para aprovação junto aos órgãos municipais, incluindo análise de legislação local, zoneamento e exigências específicas de cada município.",
  },
  {
    q: "É possível contratar somente a supervisão de obra?",
    a: "Sim. Oferecemos supervisão técnica independente, mesmo que o projeto tenha sido elaborado por outro profissional. É uma forma de garantir a qualidade da execução.",
  },
  {
    q: "Qual a diferença entre laudo técnico e vistoria?",
    a: "A vistoria é a avaliação presencial do imóvel para levantar condições técnicas. O laudo é o documento formal resultante desse processo, com validade legal e técnica para fins de transação, seguro ou judicial.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-label="Perguntas frequentes"
      style={{ paddingBlock: "5rem", background: "white" }}
    >
      <div className="container" style={{ maxWidth: "800px" }}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <div className="section-label" style={{ justifyContent: "center" }}>Dúvidas</div>
          <h2 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            fontWeight: 700,
            color: "var(--color-graphite)",
            marginBottom: "1rem",
          }}>
            Perguntas Frequentes
          </h2>
          <p style={{ color: "var(--color-mid-gray)", fontSize: "1.0625rem", lineHeight: 1.7 }}>
            Tire suas dúvidas sobre nossos processos e serviços.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              style={{
                borderBottom: "1px solid var(--color-border)",
              }}
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                aria-expanded={open === index}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1rem",
                  padding: "1.375rem 0",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <span style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "1.0625rem",
                  color: open === index ? "var(--color-petrol)" : "var(--color-graphite)",
                  transition: "color 200ms ease",
                  lineHeight: 1.4,
                }}>
                  {faq.q}
                </span>
                <span
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: open === index ? "var(--color-petrol)" : "var(--color-light-gray)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    transition: "all 200ms ease",
                    color: open === index ? "white" : "var(--color-mid-gray)",
                  }}
                  aria-hidden="true"
                >
                  {open === index ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              <AnimatePresence>
                {open === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: "hidden" }}
                  >
                    <div style={{
                      paddingBottom: "1.375rem",
                      fontSize: "0.9375rem",
                      color: "var(--color-mid-gray)",
                      lineHeight: 1.7,
                    }}>
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <p style={{ color: "var(--color-mid-gray)", marginBottom: "1rem", fontSize: "0.9375rem" }}>
            Tem outras dúvidas? Fale conosco diretamente.
          </p>
          <a
            href={buildWhatsAppUrl(`Olá, tenho uma dúvida sobre os serviços da ${siteBrand.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Enviar mensagem pelo WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
