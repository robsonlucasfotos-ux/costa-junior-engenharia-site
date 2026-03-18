"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/quem-somos", label: "Quem Somos" },
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 300ms ease",
        background: scrolled
          ? "rgba(255,255,255,0.97)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--color-border)" : "none",
        boxShadow: scrolled ? "var(--shadow-sm)" : "none",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none" }}>
          <div style={{
            width: "36px",
            height: "36px",
            background: "var(--color-petrol)",
            borderRadius: "4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="2" y="14" width="4" height="4" fill="white" />
              <rect x="8" y="8" width="4" height="10" fill="white" opacity="0.7" />
              <rect x="14" y="2" width="4" height="16" fill="var(--color-gold)" />
            </svg>
          </div>
          <div>
            <div style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 700,
              fontSize: "1.125rem",
              color: scrolled ? "var(--color-graphite)" : "white",
              lineHeight: 1,
              transition: "color 300ms ease",
            }}>
              Costa
            </div>
            <div style={{
              fontFamily: "var(--font-body)",
              fontWeight: 400,
              fontSize: "0.625rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: scrolled ? "var(--color-mid-gray)" : "rgba(255,255,255,0.7)",
              transition: "color 300ms ease",
            }}>
              Engenharia
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Menu principal" style={{ display: "flex", alignItems: "center", gap: "0.25rem" }} className="hidden-mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                padding: "0.5rem 0.875rem",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "0.875rem",
                letterSpacing: "0.02em",
                color: scrolled ? "var(--color-dark-gray)" : "rgba(255,255,255,0.88)",
                borderRadius: "4px",
                transition: "all 200ms ease",
                cursor: "pointer",
              }}
              className="nav-link"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contato"
            className="btn-cta"
            style={{ marginLeft: "0.75rem", padding: "0.625rem 1.25rem", fontSize: "0.875rem" }}
          >
            <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
            Solicitar Orçamento
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            padding: "0.5rem",
            color: scrolled ? "var(--color-graphite)" : "white",
            background: "none",
            border: "none",
            cursor: "pointer",
            borderRadius: "4px",
            transition: "color 300ms ease",
          }}
          className="show-mobile"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{
          background: "white",
          borderTop: "1px solid var(--color-border)",
          padding: "1rem 1.5rem 1.5rem",
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "0.75rem 0",
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: "1rem",
                color: "var(--color-dark-gray)",
                borderBottom: "1px solid var(--color-light-gray)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contato"
            className="btn-cta"
            onClick={() => setOpen(false)}
            style={{ marginTop: "1rem", width: "100%", justifyContent: "center" }}
          >
            <Phone size={16} aria-hidden="true" />
            Solicitar Orçamento
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        .nav-link:hover {
          background: ${scrolled ? "var(--color-light-gray)" : "rgba(255,255,255,0.12)"} !important;
          color: ${scrolled ? "var(--color-petrol)" : "white"} !important;
        }
      `}</style>
    </header>
  );
}
