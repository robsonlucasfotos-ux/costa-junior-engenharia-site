import type { Metadata } from "next";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CtaSection from "@/components/sections/CtaSection";
import { siteBrand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Projetos | ${siteBrand.shortName}`,
  description: `Portfólio de projetos da ${siteBrand.name}: residências, edifícios comerciais, condomínios e infraestrutura urbana.`,
};

export default function ProjetosPage() {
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
          <div className="section-label" style={{ color: "var(--color-gold)" }}>Portfólio</div>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 700,
            color: "white",
            maxWidth: "640px",
            marginBottom: "1.25rem",
            lineHeight: 1.15,
          }}>
            Projetos que falam por si mesmos.
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.0625rem", maxWidth: "520px", lineHeight: 1.7 }}>
            Conheça alguns dos trabalhos que realizamos. Cada projeto é único e desenvolvido com dedicação total à qualidade técnica e ao resultado visual.
          </p>
        </div>
      </section>

      <ProjectsSection />
      <CtaSection />
    </>
  );
}
