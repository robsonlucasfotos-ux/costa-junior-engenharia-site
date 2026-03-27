import type { Metadata } from "next";
import ServicesSection from "@/components/sections/ServicesSection";
import CtaSection from "@/components/sections/CtaSection";
import { siteBrand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Serviços | ${siteBrand.shortName}`,
  description: `Conheça os serviços da ${siteBrand.name}: projetos arquitetônicos, cálculo estrutural, gestão de obras, laudos técnicos e muito mais.`,
};

export default function ServicosPage() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg, #0D4A5C 0%, #091E2B 100%)",
          paddingTop: "9rem",
          paddingBottom: "5rem",
        }}
      >
        <div className="container">
          <div className="section-label" style={{ color: "var(--color-gold)" }}>O Que Oferecemos</div>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 700,
            color: "white",
            maxWidth: "640px",
            marginBottom: "1.25rem",
            lineHeight: 1.15,
          }}>
            Soluções completas em Arquitetura e Engenharia Civil.
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.0625rem", maxWidth: "520px", lineHeight: 1.7 }}>
            Da concepção ao acabamento, oferecemos cobertura técnica em todas as etapas do seu projeto ou empreendimento.
          </p>
        </div>
      </section>

      <ServicesSection />
      <CtaSection />
    </>
  );
}
