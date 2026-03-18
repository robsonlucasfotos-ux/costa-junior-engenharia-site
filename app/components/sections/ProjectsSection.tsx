"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "Residência Alto Padrão",
    category: "Arquitetura Residencial",
    area: "320 m²",
    year: "2024",
    tags: ["Projeto Arquitetônico", "Modelo 3D", "Aprovação Prefeitura"],
    bg: "linear-gradient(135deg, #0D4A5C, #1a6b82)",
  },
  {
    id: 2,
    title: "Edifício Comercial",
    category: "Engenharia Civil",
    area: "1.800 m²",
    year: "2023",
    tags: ["Cálculo Estrutural", "Projeto Hidráulico", "Gestão de Obra"],
    bg: "linear-gradient(135deg, #1E2228, #3a3f47)",
  },
  {
    id: 3,
    title: "Condomínio Residencial",
    category: "Arquitetura + Engenharia",
    area: "5.200 m²",
    year: "2023",
    tags: ["Viabilidade", "Projeto Completo", "Supervisão"],
    bg: "linear-gradient(135deg, #B8982B, #8a6e1e)",
  },
  {
    id: 4,
    title: "Galpão Industrial",
    category: "Engenharia Civil",
    area: "2.400 m²",
    year: "2022",
    tags: ["Estrutura Metálica", "Fundação", "Drenagem"],
    bg: "linear-gradient(135deg, #0f3444, #0D4A5C)",
  },
  {
    id: 5,
    title: "Reforma e Ampliação",
    category: "Arquitetura Residencial",
    area: "240 m²",
    year: "2024",
    tags: ["Laudo Técnico", "Projeto de Reforma", "Design Interior"],
    bg: "linear-gradient(135deg, #2d3748, #1a202c)",
  },
  {
    id: 6,
    title: "Loteamento Urbano",
    category: "Infraestrutura",
    area: "12.000 m²",
    year: "2022",
    tags: ["Terraplanagem", "Drenagem", "Infraestrutura"],
    bg: "linear-gradient(135deg, #4a5568, #2d3748)",
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projetos"
      aria-label="Projetos em destaque"
      style={{ paddingBlock: "5rem", background: "var(--color-off-white)" }}
    >
      <div className="container">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "3rem" }}
        >
          <div>
            <div className="section-label">Portfólio</div>
            <h2 style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
              fontWeight: 700,
              color: "var(--color-graphite)",
            }}>
              Projetos em Destaque
            </h2>
          </div>
          <Link
            href="/projetos"
            className="btn-outline-dark"
            style={{ whiteSpace: "nowrap" }}
          >
            Ver portfólio completo
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
          gap: "1.5rem",
        }}>
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card project-card"
              style={{ overflow: "hidden", cursor: "pointer" }}
            >
              {/* Visual block */}
              <div
                style={{
                  height: "200px",
                  background: project.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Architectural illustration */}
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ opacity: 0.25 }}>
                  <rect x="10" y="50" width="15" height="20" fill="white" />
                  <rect x="30" y="35" width="15" height="35" fill="white" />
                  <rect x="50" y="20" width="20" height="50" fill="white" />
                  <line x1="5" y1="70" x2="75" y2="70" stroke="white" strokeWidth="2" />
                </svg>
                <div style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  background: "rgba(255,255,255,0.15)",
                  backdropFilter: "blur(4px)",
                  borderRadius: "4px",
                  padding: "0.25rem 0.75rem",
                  fontSize: "0.75rem",
                  color: "white",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                }}>
                  {project.category}
                </div>
                <div style={{
                  position: "absolute",
                  bottom: "1rem",
                  right: "1rem",
                  fontSize: "0.75rem",
                  color: "rgba(255,255,255,0.7)",
                  fontFamily: "var(--font-heading)",
                }}>
                  {project.year} • {project.area}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: "1.25rem 1.5rem" }}>
                <h3 style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "1.125rem",
                  color: "var(--color-graphite)",
                  marginBottom: "0.875rem",
                }}>
                  {project.title}
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "var(--color-light-gray)",
                        color: "var(--color-dark-gray)",
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        padding: "0.25rem 0.625rem",
                        borderRadius: "3px",
                        letterSpacing: "0.02em",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        .project-card:hover .project-thumb { transform: scale(1.03); }
      `}</style>
    </section>
  );
}
