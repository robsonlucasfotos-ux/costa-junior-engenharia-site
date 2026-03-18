import Link from "next/link";
import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: "var(--color-graphite)", color: "rgba(255,255,255,0.85)" }}>
      {/* Main Footer */}
      <div className="container" style={{ paddingBlock: "4rem" }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "3rem",
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1rem" }}>
              <div style={{
                width: "36px",
                height: "36px",
                background: "var(--color-petrol)",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="2" y="14" width="4" height="4" fill="white" />
                  <rect x="8" y="8" width="4" height="10" fill="white" opacity="0.7" />
                  <rect x="14" y="2" width="4" height="16" fill="var(--color-gold)" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: "1.125rem", color: "white", lineHeight: 1 }}>Costa Engenharia</div>
                <div style={{ fontFamily: "var(--font-body)", fontWeight: 400, fontSize: "0.625rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.5)" }}>
                  Arquitetura & Engenharia Civil
                </div>
              </div>
            </div>
            <p style={{ fontSize: "0.875rem", lineHeight: "1.7", color: "rgba(255,255,255,0.6)", marginBottom: "1.5rem" }}>
              Excelência técnica e visual para seus projetos de arquitetura e engenharia civil. Do projeto à entrega, com precisão e confiança.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {[
                { href: "#", Icon: Instagram, label: "Instagram" },
                { href: "#", Icon: Facebook, label: "Facebook" },
                { href: "#", Icon: Linkedin, label: "LinkedIn" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(255,255,255,0.6)",
                    transition: "all 200ms ease",
                    cursor: "pointer",
                  }}
                  className="footer-social"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.875rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "white", marginBottom: "1.25rem" }}>
              Navegação
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {[
                { href: "/", label: "Home" },
                { href: "/quem-somos", label: "Quem Somos" },
                { href: "/servicos", label: "Serviços" },
                { href: "/projetos", label: "Portfólio" },
                { href: "/contato", label: "Contato" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.6)", transition: "color 200ms ease", cursor: "pointer" }} className="footer-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.875rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "white", marginBottom: "1.25rem" }}>
              Serviços
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {[
                "Projetos Arquitetônicos",
                "Modelos 3D",
                "Cálculo Estrutural",
                "Gestão de Obras",
                "Laudos Técnicos",
                "Projetos Hidrossanitários",
              ].map((s) => (
                <li key={s}>
                  <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.6)" }}>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "0.875rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "white", marginBottom: "1.25rem" }}>
              Contato
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
              {[
                { Icon: Phone, text: "+55 (00) 00000-0000", href: "tel:+5500000000000" },
                { Icon: Mail, text: "contato@costaengenharia.com.br", href: "mailto:contato@costaengenharia.com.br" },
                { Icon: MapPin, text: "Cidade, Estado — Brasil", href: "#" },
              ].map(({ Icon, text, href }) => (
                <a
                  key={text}
                  href={href}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.625rem",
                    fontSize: "0.875rem",
                    color: "rgba(255,255,255,0.6)",
                    transition: "color 200ms ease",
                    cursor: "pointer",
                  }}
                  className="footer-link"
                >
                  <Icon size={15} style={{ marginTop: "2px", flexShrink: 0, color: "var(--color-gold)" }} aria-hidden="true" />
                  {text}
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/5500000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta"
              style={{ marginTop: "1.5rem", fontSize: "0.875rem", padding: "0.75rem 1.25rem" }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.112 1.528 5.835L0 24l6.336-1.508A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.87 0-3.618-.503-5.123-1.38l-.369-.218-3.76.895.953-3.671-.24-.378A9.786 9.786 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z"/>
              </svg>
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", padding: "1.25rem 0" }}>
        <div className="container" style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "0.8125rem",
          color: "rgba(255,255,255,0.4)",
        }}>
          <span>© {year} Costa Engenharia. Todos os direitos reservados.</span>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
            <Link href="/politica-de-privacidade" style={{ color: "inherit", transition: "color 200ms ease", cursor: "pointer" }} className="footer-link">
              Política de Privacidade
            </Link>
            <Link href="/termos-de-uso" style={{ color: "inherit", transition: "color 200ms ease", cursor: "pointer" }} className="footer-link">
              Termos de Uso
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .footer-link:hover, .footer-social:hover { color: var(--color-gold) !important; border-color: var(--color-gold) !important; }
      `}</style>
    </footer>
  );
}
