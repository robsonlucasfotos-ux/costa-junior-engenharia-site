"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      aria-label="Destaque principal"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, #0D4A5C 0%, #091E2B 50%, #111318 100%)",
          zIndex: 0,
        }}
      />

      {/* Architectural grid overlay */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(184,152,43,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(184,152,43,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          zIndex: 1,
        }}
      />

      {/* Geometric accent */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-10%",
          top: "10%",
          width: "600px",
          height: "600px",
          border: "1px solid rgba(184,152,43,0.12)",
          borderRadius: "50%",
          zIndex: 1,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "-5%",
          top: "15%",
          width: "400px",
          height: "400px",
          border: "1px solid rgba(184,152,43,0.08)",
          borderRadius: "50%",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 2, paddingTop: "6rem", paddingBottom: "4rem" }}>
        <div style={{ maxWidth: "720px" }}>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-label" 
            style={{ color: "var(--color-gold)", marginBottom: "1.5rem" }}
          >
            Arquitetura & Engenharia Civil
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              lineHeight: 1.12,
              color: "white",
              marginBottom: "1.5rem",
            }}
          >
            Do projeto à obra,{" "}
            <span style={{ color: "var(--color-gold-light)", fontStyle: "italic" }}>
              com precisão
            </span>
            {" "}e excelência técnica.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
              color: "rgba(255,255,255,0.75)",
              marginBottom: "2.5rem",
              lineHeight: 1.7,
              maxWidth: "560px",
            }}
          >
            Projetos arquitetônicos e de engenharia civil desenvolvidos com alto padrão técnico, visualização 3D e gestão completa da obra. Solicite um orçamento gratuito.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "3rem" }}
          >
            <a
              href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta"
              style={{ fontSize: "1rem", padding: "1rem 2rem" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.112 1.528 5.835L0 24l6.336-1.508A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.87 0-3.618-.503-5.123-1.38l-.369-.218-3.76.895.953-3.671-.24-.378A9.786 9.786 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
              </svg>
              Pedir Orçamento pelo WhatsApp
            </a>
            <Link href="/projetos" className="btn-outline" style={{ fontSize: "1rem", padding: "1rem 2rem" }}>
              Ver Projetos
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(255,255,255,0.12)",
          }}>
            {[
              { value: "10+", label: "Anos de experiência" },
              { value: "200+", label: "Projetos entregues" },
              { value: "CREA", label: "Registro ativo" },
            ].map((item, i) => (
              <motion.div 
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + (i * 0.1) }}
              >
                <div style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "1.75rem",
                  color: "var(--color-gold-light)",
                  lineHeight: 1,
                }}>
                  {item.value}
                </div>
                <div style={{
                  fontSize: "0.8125rem",
                  color: "rgba(255,255,255,0.55)",
                  marginTop: "0.25rem",
                  letterSpacing: "0.04em",
                }}>
                  {item.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.35))" }} />
        <span style={{ fontSize: "0.6875rem", letterSpacing: "0.14em", textTransform: "uppercase" }}>Role para baixo</span>
      </motion.div>
    </section>
  );
}
