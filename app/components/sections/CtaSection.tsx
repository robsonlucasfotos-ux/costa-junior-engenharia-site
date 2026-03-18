"use client";

import { motion } from "framer-motion";

export default function CtaSection() {
  return (
    <section
      aria-label="Solicitar orçamento"
      style={{
        paddingBlock: "5rem",
        background: "linear-gradient(135deg, #0D4A5C 0%, #091E2B 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-80px",
          right: "-80px",
          width: "400px",
          height: "400px",
          border: "1px solid rgba(184,152,43,0.15)",
          borderRadius: "50%",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-100px",
          left: "-100px",
          width: "350px",
          height: "350px",
          border: "1px solid rgba(184,152,43,0.1)",
          borderRadius: "50%",
        }}
      />

      <div className="container" style={{ position: "relative", textAlign: "center", maxWidth: "680px" }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-label" 
          style={{ color: "var(--color-gold)", justifyContent: "center" }}
        >
          Pronto para começar?
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(1.875rem, 5vw, 3rem)",
            fontWeight: 700,
            color: "white",
            marginBottom: "1.25rem",
            lineHeight: 1.15,
          }}
        >
          Solicite seu orçamento{" "}
          <span style={{ color: "var(--color-gold-light)", fontStyle: "italic" }}>gratuito</span>{" "}
          agora mesmo.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            fontSize: "1.0625rem",
            color: "rgba(255,255,255,0.7)",
            marginBottom: "2.5rem",
            lineHeight: 1.7,
          }}
        >
          Entre em contato pelo WhatsApp ou preencha nosso formulário. Nossa equipe retorna em até 24 horas úteis.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}
        >
          <a
            href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
            style={{ fontSize: "1rem", padding: "1rem 2rem" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.112 1.528 5.835L0 24l6.336-1.508A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.87 0-3.618-.503-5.123-1.38l-.369-.218-3.76.895.953-3.671-.24-.378A9.786 9.786 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
            </svg>
            Falar pelo WhatsApp
          </a>
          <a
            href="/contato"
            className="btn-outline"
            style={{ fontSize: "1rem", padding: "1rem 2rem" }}
          >
            Preencher formulário
          </a>
        </motion.div>

        {/* Fine print */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontSize: "0.8125rem",
            color: "rgba(255,255,255,0.35)",
            marginTop: "2rem",
            lineHeight: 1.6,
          }}
        >
          Sem compromisso. O orçamento é gratuito e não implica obrigação contratual.
        </motion.p>
      </div>
    </section>
  );
}
