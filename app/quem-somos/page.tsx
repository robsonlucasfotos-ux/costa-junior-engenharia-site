import type { Metadata } from "next";
import { siteBrand } from "@/lib/brand";
import { buildWhatsAppUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: `Quem Somos | ${siteBrand.shortName}`,
  description: `Conheça a ${siteBrand.name} — equipe comprometida com excelência técnica, clareza no atendimento e qualidade de entrega.`,
};

const values = [
  {
    title: "Excelência Técnica",
    desc: "Rigor em cada processo, do dimensionamento à entrega final. Trabalhamos com normas ABNT e melhores práticas do setor.",
  },
  {
    title: "Transparência",
    desc: "Propostas detalhadas, comunicação clara e cronogramas realistas. O cliente sabe exatamente o que está contratando.",
  },
  {
    title: "Inovação",
    desc: "Utilizamos ferramentas modernas de BIM, modelagem 3D e gestão digital para entregas mais precisas e eficientes.",
  },
  {
    title: "Compromisso",
    desc: "Nosso sucesso é medido pelo resultado do cliente. Acompanhamos cada etapa com dedicação e responsabilidade técnica.",
  },
];

export default function QuemSomosPage() {
  return (
    <>
      {/* Page hero */}
      <section
        aria-label="Quem somos"
        style={{
          background: "var(--bg-petrol-gradient, linear-gradient(135deg, #0D4A5C 0%, #091E2B 100%))",
          paddingTop: "9rem",
          paddingBottom: "5rem",
        }}
      >
        <div className="container">
          <div className="section-label" style={{ color: "var(--color-gold)" }}>Nossa Empresa</div>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 700,
            color: "white",
            maxWidth: "600px",
            marginBottom: "1.25rem",
            lineHeight: 1.15,
          }}>
            Construindo com precisão e propósito desde o início.
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.0625rem", maxWidth: "560px", lineHeight: 1.7 }}>
            A {siteBrand.name} atua com soluções completas para projetos residenciais, comerciais e industriais, unindo visão arquitetônica, engenharia civil e acompanhamento técnico.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section style={{ paddingBlock: "5rem", background: "white" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "center",
          }}>
            <div>
              <div className="section-label">Nossa Missão</div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 700, color: "var(--color-graphite)", marginBottom: "1.25rem" }}>
                Do conceito à entrega, com responsabilidade técnica.
              </h2>
              <p style={{ fontSize: "1rem", color: "var(--color-mid-gray)", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                Nossa missão é oferecer soluções em arquitetura e engenharia civil que superem as expectativas dos nossos clientes, combinando técnica apurada, visão estética e gestão eficiente.
              </p>
              <p style={{ fontSize: "1rem", color: "var(--color-mid-gray)", lineHeight: 1.75 }}>
                Atuamos como parceiros estratégicos em cada projeto — desde a concepção até a conclusão da obra — garantindo conformidade legal, qualidade construtiva e prazo cumprido.
              </p>
            </div>
            <div style={{
              background: "var(--color-off-white)",
              borderRadius: "12px",
              padding: "2.5rem",
              borderLeft: "4px solid var(--color-petrol)",
            }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.25rem", color: "var(--color-graphite)", marginBottom: "1.5rem" }}>
                Habilitações e Registro
              </h3>
              {[
                { label: "CREA", value: "Registro ativo e regular" },
                { label: "Especialidade", value: "Arquitetura & Engenharia Civil" },
                { label: "ART", value: "Emitida para todos os projetos" },
                { label: "RRT", value: "Arquitetos registrados no CAU" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.875rem 0",
                    borderBottom: "1px solid var(--color-border)",
                    gap: "1rem",
                  }}
                >
                  <span style={{ fontSize: "0.875rem", fontWeight: 600, color: "var(--color-petrol)", letterSpacing: "0.04em" }}>{item.label}</span>
                  <span style={{ fontSize: "0.875rem", color: "var(--color-mid-gray)", textAlign: "right" }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ paddingBlock: "5rem", background: "var(--color-off-white)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="section-label" style={{ justifyContent: "center" }}>O Que Nos Guia</div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 700, color: "var(--color-graphite)" }}>
              Nossos Valores
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}>
            {values.map((v, i) => (
              <div
                key={v.title}
                className="card"
                style={{ padding: "2rem", cursor: "default" }}
              >
                <div style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "8px",
                  background: i % 2 === 0 ? "var(--color-petrol)" : "var(--color-gold)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "1.25rem",
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.125rem", color: "var(--color-graphite)", marginBottom: "0.625rem" }}>{v.title}</h3>
                <p style={{ fontSize: "0.9375rem", color: "var(--color-mid-gray)", lineHeight: 1.65 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ paddingBlock: "4rem", background: "var(--color-graphite)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.75rem", fontWeight: 600, color: "white", marginBottom: "1rem" }}>
            Vamos conversar sobre seu projeto?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", marginBottom: "2rem" }}>
            Entre em contato e receba um orçamento gratuito e sem compromisso.
          </p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
          >
            Solicitar Orçamento pelo WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
