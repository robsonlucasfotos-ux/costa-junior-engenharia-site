"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import type { Metadata } from "next";

type FormData = {
  nome: string;
  email: string;
  telefone: string;
  servico: string;
  mensagem: string;
};

export default function ContatoPage() {
  const [form, setForm] = useState<FormData>({
    nome: "",
    email: "",
    telefone: "",
    servico: "",
    mensagem: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulated delay (replace with actual email/CRM integration)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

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
          <div className="section-label" style={{ color: "var(--color-gold)" }}>Entre em Contato</div>
          <h1 style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2rem, 5vw, 3.25rem)",
            fontWeight: 700,
            color: "white",
            maxWidth: "600px",
            marginBottom: "1.25rem",
            lineHeight: 1.15,
          }}>
            Vamos conversar sobre o seu projeto.
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "1.0625rem", maxWidth: "520px", lineHeight: 1.7 }}>
            Preencha o formulário ou fale conosco diretamente pelo WhatsApp. O orçamento é gratuito.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section style={{ paddingBlock: "5rem", background: "var(--color-off-white)" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: "4rem",
            alignItems: "start",
          }} className="contact-grid">
            {/* Info */}
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.5rem", color: "var(--color-graphite)", marginBottom: "2rem" }}>
                Informações de Contato
              </h2>

              {[
                { Icon: Phone, label: "Telefone / WhatsApp", value: "+55 (00) 00000-0000", href: "tel:+5500000000000" },
                { Icon: Mail, label: "E-mail", value: "contato@costaengenharia.com.br", href: "mailto:contato@costaengenharia.com.br" },
                { Icon: MapPin, label: "Localização", value: "Cidade, Estado — Brasil", href: "#" },
              ].map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  style={{
                    display: "flex",
                    gap: "1rem",
                    alignItems: "flex-start",
                    padding: "1.25rem",
                    background: "white",
                    borderRadius: "8px",
                    marginBottom: "0.875rem",
                    border: "1px solid var(--color-border)",
                    transition: "all 200ms ease",
                    cursor: "pointer",
                    textDecoration: "none",
                  }}
                  className="contact-info-item"
                >
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "8px",
                    background: "var(--color-petrol-pale)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--color-petrol)",
                  }}>
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-mid-gray)", marginBottom: "0.25rem" }}>
                      {label}
                    </div>
                    <div style={{ fontSize: "0.9375rem", color: "var(--color-graphite)", fontWeight: 500 }}>
                      {value}
                    </div>
                  </div>
                </a>
              ))}

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
                style={{ width: "100%", justifyContent: "center", marginTop: "1.5rem" }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.112 1.528 5.835L0 24l6.336-1.508A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.87 0-3.618-.503-5.123-1.38l-.369-.218-3.76.895.953-3.671-.24-.378A9.786 9.786 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
                </svg>
                Resposta imediata pelo WhatsApp
              </a>
            </div>

            {/* Form */}
            <div style={{ background: "white", borderRadius: "12px", padding: "2.5rem", boxShadow: "var(--shadow-md)", border: "1px solid var(--color-border)" }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                  <div style={{
                    width: "64px",
                    height: "64px",
                    background: "var(--color-petrol-pale)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.5rem",
                  }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-petrol)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.375rem", color: "var(--color-graphite)", marginBottom: "0.75rem" }}>
                    Mensagem recebida!
                  </h3>
                  <p style={{ color: "var(--color-mid-gray)", fontSize: "0.9375rem", lineHeight: 1.65 }}>
                    Obrigado pelo contato. Nossa equipe retornará em até 24 horas úteis.
                  </p>
                </div>
              ) : (
                <>
                  <h2 style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: "1.5rem", color: "var(--color-graphite)", marginBottom: "0.5rem" }}>
                    Solicitar Orçamento
                  </h2>
                  <p style={{ fontSize: "0.875rem", color: "var(--color-mid-gray)", marginBottom: "2rem" }}>
                    Preencha o formulário e retornaremos em até 24 horas úteis.
                  </p>

                  <form onSubmit={handleSubmit} noValidate>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                      <div>
                        <label htmlFor="nome" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-dark-gray)", marginBottom: "0.375rem" }}>
                          Nome completo *
                        </label>
                        <input
                          id="nome"
                          name="nome"
                          type="text"
                          required
                          value={form.nome}
                          onChange={handleChange}
                          placeholder="Seu nome"
                          className="form-input"
                          aria-required="true"
                        />
                      </div>
                      <div>
                        <label htmlFor="telefone" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-dark-gray)", marginBottom: "0.375rem" }}>
                          Telefone / WhatsApp *
                        </label>
                        <input
                          id="telefone"
                          name="telefone"
                          type="tel"
                          required
                          value={form.telefone}
                          onChange={handleChange}
                          placeholder="(00) 00000-0000"
                          className="form-input"
                          aria-required="true"
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                      <label htmlFor="email" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-dark-gray)", marginBottom: "0.375rem" }}>
                        E-mail *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="seu@email.com.br"
                        className="form-input"
                        aria-required="true"
                      />
                    </div>

                    <div style={{ marginBottom: "1rem" }}>
                      <label htmlFor="servico" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-dark-gray)", marginBottom: "0.375rem" }}>
                        Serviço de interesse
                      </label>
                      <select
                        id="servico"
                        name="servico"
                        value={form.servico}
                        onChange={handleChange}
                        className="form-input"
                        style={{ cursor: "pointer" }}
                      >
                        <option value="">Selecione um serviço</option>
                        <optgroup label="Arquitetura">
                          <option value="projeto-arquitetonico">Projeto Arquitetônico</option>
                          <option value="modelo-3d">Modelo 3D</option>
                          <option value="viabilidade">Estudo de Viabilidade</option>
                          <option value="acompanhamento">Acompanhamento de Obra</option>
                          <option value="laudo">Vistoria / Laudo Técnico</option>
                          <option value="consultoria">Consultoria / Reforma</option>
                        </optgroup>
                        <optgroup label="Engenharia Civil">
                          <option value="calculo-estrutural">Cálculo Estrutural</option>
                          <option value="fundacoes">Projeto de Fundações</option>
                          <option value="hidrossanitario">Projeto Hidrossanitário</option>
                          <option value="supervisao">Supervisão Técnica</option>
                          <option value="gestao-obra">Gestão de Obras</option>
                          <option value="terraplanagem">Terraplanagem / Drenagem</option>
                        </optgroup>
                      </select>
                    </div>

                    <div style={{ marginBottom: "1.5rem" }}>
                      <label htmlFor="mensagem" style={{ display: "block", fontSize: "0.8125rem", fontWeight: 600, color: "var(--color-dark-gray)", marginBottom: "0.375rem" }}>
                        Descreva seu projeto
                      </label>
                      <textarea
                        id="mensagem"
                        name="mensagem"
                        rows={4}
                        value={form.mensagem}
                        onChange={handleChange}
                        placeholder="Descreva brevemente o que você precisa..."
                        className="form-input"
                        style={{ resize: "vertical" }}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary"
                      style={{ width: "100%", justifyContent: "center", opacity: loading ? 0.75 : 1 }}
                    >
                      {loading ? "Enviando..." : (
                        <>
                          <Send size={17} aria-hidden="true" />
                          Enviar solicitação
                        </>
                      )}
                    </button>

                    <p style={{ fontSize: "0.75rem", color: "var(--color-mid-gray)", marginTop: "1rem", textAlign: "center", lineHeight: 1.6 }}>
                      Ao enviar, você concorda com nossa{" "}
                      <a href="/politica-de-privacidade" style={{ color: "var(--color-petrol)", textDecoration: "underline" }}>
                        Política de Privacidade
                      </a>.
                      Não há compromisso de contratação.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .contact-info-item:hover { border-color: var(--color-petrol) !important; box-shadow: var(--shadow-sm); }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .contact-grid > div:last-child { padding: 1.5rem !important; }
          .contact-grid [style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
