"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { siteBrand } from "@/lib/brand";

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
        <Link href="/" aria-label={siteBrand.name} style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
          <div style={{
            position: "relative",
            width: "132px",
            height: "56px",
            borderRadius: "18px",
            background: scrolled ? "rgba(255,255,255,0.98)" : "rgba(255,255,255,0.88)",
            border: scrolled ? "1px solid rgba(13,74,92,0.08)" : "1px solid rgba(255,255,255,0.22)",
            boxShadow: scrolled ? "0 12px 24px rgba(9,30,43,0.08)" : "0 14px 28px rgba(9,30,43,0.22)",
            backdropFilter: "blur(12px)",
            overflow: "hidden",
          }}>
            <Image
              src={siteBrand.logoSrc}
              alt={siteBrand.name}
              fill
              priority
              sizes="132px"
              style={{ objectFit: "contain", padding: "0.4rem 0.5rem" }}
            />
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
