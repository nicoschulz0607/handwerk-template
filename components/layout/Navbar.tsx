"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

const NAV_LINKS = [
  { href: "#leistungen", label: "Leistungen" },
  { href: "#projekte", label: "Projekte" },
  { href: "#ueber-uns", label: "Über uns" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: scrolled ? "#ffffff" : "#f8f6f3",
        borderBottom: "1px solid rgba(26,23,20,0.08)",
        boxShadow: scrolled
          ? "0 1px 12px rgba(26,23,20,0.08)"
          : "none",
        transition: "background-color 0.25s ease, box-shadow 0.25s ease",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingInline: "clamp(1.5rem, 5vw, 6rem)",
          height: "68px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
        aria-label="Hauptnavigation"
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontWeight: 700,
            fontSize: "clamp(1.05rem, 2vw, 1.25rem)",
            color: "#1a1714",
            textDecoration: "none",
            letterSpacing: "-0.02em",
            flexShrink: 0,
          }}
        >
          {BUSINESS.shortName}
        </Link>

        {/* Desktop Nav */}
        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#4a4845",
                  textDecoration: "none",
                  transition: "color 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#1e4d8c")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#4a4845")
                }
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link
            href="#kontakt"
            style={{
              backgroundColor: "#1e4d8c",
              color: "#ffffff",
              fontSize: "0.875rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              padding: "0.65rem 1.4rem",
              borderRadius: "6px",
              textDecoration: "none",
              boxShadow: "0 2px 8px rgba(30,77,140,0.25)",
              transition: "background-color 0.15s ease, box-shadow 0.15s ease",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "#2d6abf";
              el.style.boxShadow = "0 4px 14px rgba(30,77,140,0.35)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "#1e4d8c";
              el.style.boxShadow = "0 2px 8px rgba(30,77,140,0.25)";
            }}
          >
            Angebot anfragen
          </Link>

          {/* Hamburger — mobile only */}
          <button
            aria-label={menuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "5px",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              minWidth: "44px",
              minHeight: "44px",
              alignItems: "center",
              justifyContent: "center",
            }}
            className="md:hidden"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: "22px",
                  height: "2px",
                  backgroundColor: "#1a1714",
                  borderRadius: "2px",
                  transition: "transform 0.2s ease, opacity 0.2s ease",
                  transform:
                    menuOpen && i === 0
                      ? "translateY(7px) rotate(45deg)"
                      : menuOpen && i === 2
                        ? "translateY(-7px) rotate(-45deg)"
                        : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "#ffffff",
            borderTop: "1px solid rgba(26,23,20,0.08)",
            padding: "1.5rem clamp(1.5rem, 5vw, 6rem)",
          }}
          className="md:hidden"
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {NAV_LINKS.map((link) => (
              <li key={link.href} style={{ borderBottom: "1px solid rgba(26,23,20,0.06)" }}>
                <Link
                  href={link.href}
                  onClick={handleLinkClick}
                  style={{
                    display: "block",
                    padding: "0.9rem 0",
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#1a1714",
                    textDecoration: "none",
                  }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li style={{ paddingTop: "1rem" }}>
              <Link
                href="#kontakt"
                onClick={handleLinkClick}
                style={{
                  display: "block",
                  backgroundColor: "#1e4d8c",
                  color: "#ffffff",
                  textAlign: "center",
                  padding: "0.85rem",
                  borderRadius: "6px",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                Angebot anfragen
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
