"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const architectureServices = [
  {
    title: "Projetos Arquitetônicos",
    desc: "Elaboração de projetos completos com plantas, layouts e modelos 3D de alta fidelidade.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M3 9h18M9 21V9"/>
      </svg>
    ),
  },
  {
    title: "Planejamento de Espaços",
    desc: "Otimização inteligente de ambientes internos e externos com foco em funcionalidade e estética.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
  },
  {
    title: "Estudos de Viabilidade",
    desc: "Análise técnica, ambiental e de impacto para embasar decisões de investimento com segurança.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8"/>
        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
  },
  {
    title: "Acompanhamento de Obras",
    desc: "Gestão e fiscalização presencial para garantir fidelidade ao projeto e qualidade na execução.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 11.08V12a10 10 0 11-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
  },
  {
    title: "Vistorias e Laudos Técnicos",
    desc: "Perícias, avaliações e laudos com respaldo técnico e legal para uso imobiliário ou judicial.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },
  {
    title: "Consultoria e Reforma",
    desc: "Orientação especializada para reformas, paisagismo e projetos de design de interiores.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M4.93 19.07l1.41-1.41M19.07 19.07l-1.41-1.41M12 2v2M12 20v2M2 12h2M20 12h2"/>
      </svg>
    ),
  },
];

const engineeringServices = [
  {
    title: "Cálculo Estrutural",
    desc: "Dimensionamento preciso de estruturas — fundações, pilares, vigas e lajes conforme normas ABNT.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10"/>
        <line x1="12" y1="20" x2="12" y2="4"/>
        <line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
  {
    title: "Projetos Hidrossanitários",
    desc: "Projetos hidráulicos, elétricos e sanitários integrados ao projeto arquitetônico.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>
      </svg>
    ),
  },
  {
    title: "Supervisão Técnica",
    desc: "Acompanhamento especializado das etapas de obra para garantir conformidade técnica plena.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
  },
  {
    title: "Gestão de Obras",
    desc: "Controle de cronogramas, orçamentos e suprimentos para obras dentro do prazo e custo.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  {
    title: "Terraplanagem e Drenagem",
    desc: "Projetos de infraestrutura, movimentação de terra e sistemas de drenagem superficial e pluvial.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    title: "Assistência Técnica",
    desc: "Perícias, diagnósticos patológicos e projetos complementares para edificações existentes.",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
  },
];

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-label="Nossos serviços"
      style={{ paddingBlock: "5rem", background: "var(--color-off-white)" }}
    >
      <div className="container">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div className="section-label" style={{ justifyContent: "center" }}>Soluções Completas</div>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.75rem, 4vw, 2.75rem)", fontWeight: 700, color: "var(--color-graphite)", marginBottom: "1rem" }}>
            Arquitetura e Engenharia Civil
          </h2>
          <p style={{ fontSize: "1.0625rem", color: "var(--color-mid-gray)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Atendemos do projeto de residências a grandes empreendimentos, com equipe técnica especializada e foco em resultado.
          </p>
        </motion.div>

        {/* Architecture block */}
        <div style={{ marginBottom: "3.5rem" }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.75rem",
            paddingBottom: "1rem",
            borderBottom: "2px solid var(--color-petrol-pale)",
          }}>
            <div style={{
              width: "40px",
              height: "40px",
              background: "var(--color-petrol)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              </svg>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)" }}>Arquitetura</h3>
              <p style={{ fontSize: "0.875rem", color: "var(--color-mid-gray)" }}>Design, planejamento e acompanhamento</p>
            </div>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}>
            {architectureServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card"
                style={{ padding: "1.5rem", borderLeft: "3px solid var(--color-petrol)", cursor: "default" }}
              >
                <div style={{ color: "var(--color-petrol)", marginBottom: "0.875rem" }}>{service.icon}</div>
                <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.0625rem", color: "var(--color-graphite)", marginBottom: "0.5rem" }}>{service.title}</h4>
                <p style={{ fontSize: "0.875rem", color: "var(--color-mid-gray)", lineHeight: 1.6 }}>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engineering block */}
        <div>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.75rem",
            paddingBottom: "1rem",
            borderBottom: "2px solid rgba(184,152,43,0.15)",
          }}>
            <div style={{
              width: "40px",
              height: "40px",
              background: "var(--color-gold)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
              </svg>
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)" }}>Engenharia Civil</h3>
              <p style={{ fontSize: "0.875rem", color: "var(--color-mid-gray)" }}>Estrutura, infraestrutura e gestão técnica</p>
            </div>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.25rem",
          }}>
            {engineeringServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card"
                style={{ padding: "1.5rem", borderLeft: "3px solid var(--color-gold)", cursor: "default" }}
              >
                <div style={{ color: "var(--color-gold)", marginBottom: "0.875rem" }}>{service.icon}</div>
                <h4 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.0625rem", color: "var(--color-graphite)", marginBottom: "0.5rem" }}>{service.title}</h4>
                <p style={{ fontSize: "0.875rem", color: "var(--color-mid-gray)", lineHeight: 1.6 }}>{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <Link href="/servicos" className="btn-outline-dark">
            Ver todos os serviços
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
