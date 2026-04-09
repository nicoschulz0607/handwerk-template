"use client";

import Link from "next/link";
import { BUSINESS, FOOTER_SERVICES } from "@/lib/constants";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0f1f3d",
        color: "#f8f6f3",
        paddingBlock: "clamp(3.5rem, 7vw, 6rem)",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "3rem",
        }}
      >
        {/* Brand Column */}
        <div>
          <div
            style={{
              fontWeight: 700,
              fontSize: "1.35rem",
              letterSpacing: "-0.02em",
              marginBottom: "0.75rem",
            }}
          >
            {BUSINESS.shortName}
          </div>
          <p
            style={{
              color: "rgba(248,246,243,0.6)",
              fontSize: "0.9rem",
              lineHeight: 1.7,
              marginBottom: "1.5rem",
            }}
          >
            {BUSINESS.claim}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            <a
              href={`tel:${BUSINESS.phonePlain}`}
              style={{
                color: "rgba(248,246,243,0.8)",
                fontSize: "0.875rem",
                textDecoration: "none",
                transition: "color 0.15s ease",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLAnchorElement).style.color = "#f8f6f3")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLAnchorElement).style.color = "rgba(248,246,243,0.8)")
              }
            >
              📞 {BUSINESS.phone}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              style={{
                color: "rgba(248,246,243,0.8)",
                fontSize: "0.875rem",
                textDecoration: "none",
                transition: "color 0.15s ease",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLAnchorElement).style.color = "#f8f6f3")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLAnchorElement).style.color = "rgba(248,246,243,0.8)")
              }
            >
              ✉️ {BUSINESS.email}
            </a>
            <p style={{ color: "rgba(248,246,243,0.6)", fontSize: "0.875rem" }}>
              📍 {BUSINESS.address}
            </p>
            <p style={{ color: "rgba(248,246,243,0.5)", fontSize: "0.8rem", marginTop: "0.25rem" }}>
              {BUSINESS.hours}
            </p>
          </div>
        </div>

        {/* Services Column */}
        <div>
          <h3
            style={{
              fontSize: "0.65rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(248,246,243,0.5)",
              marginBottom: "1.25rem",
            }}
          >
            Leistungen
          </h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {FOOTER_SERVICES.map((service) => (
              <li key={service}>
                <Link
                  href="#leistungen"
                  style={{
                    color: "rgba(248,246,243,0.7)",
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    transition: "color 0.15s ease",
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLAnchorElement).style.color = "#f8f6f3")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLAnchorElement).style.color = "rgba(248,246,243,0.7)")
                  }
                >
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal Column */}
        <div>
          <h3
            style={{
              fontSize: "0.65rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(248,246,243,0.5)",
              marginBottom: "1.25rem",
            }}
          >
            Rechtliches
          </h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <li>
              <Link
                href="/impressum"
                style={{
                  color: "rgba(248,246,243,0.7)",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  transition: "color 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#f8f6f3")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "rgba(248,246,243,0.7)")
                }
              >
                Impressum
              </Link>
            </li>
            <li>
              <Link
                href="/datenschutz"
                style={{
                  color: "rgba(248,246,243,0.7)",
                  fontSize: "0.875rem",
                  textDecoration: "none",
                  transition: "color 0.15s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "#f8f6f3")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLAnchorElement).style.color = "rgba(248,246,243,0.7)")
                }
              >
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "3rem auto 0",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(248,246,243,0.1)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "0.5rem",
        }}
      >
        <p style={{ color: "rgba(248,246,243,0.4)", fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} {BUSINESS.name}. Alle Rechte vorbehalten.
        </p>
        <p style={{ color: "rgba(248,246,243,0.3)", fontSize: "0.8rem" }}>
          Website by{" "}
          <a
            href="https://websight-design.de"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "rgba(248,246,243,0.4)",
              textDecoration: "underline",
              textDecorationColor: "rgba(248,246,243,0.2)",
            }}
          >
            Websight
          </a>
        </p>
      </div>
    </footer>
  );
}
