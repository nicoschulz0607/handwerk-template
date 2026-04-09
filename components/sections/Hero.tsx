"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS, IMAGES } from "@/lib/constants";

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      ctx = gsap.context(() => {
        gsap.from(".hero-content", {
          autoAlpha: 0,
          y: 20,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.2,
        });
        gsap.from(".hero-badge", {
          autoAlpha: 0,
          y: 10,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.7,
          stagger: 0.1,
        });
      }, contentRef);
    };

    animate();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "calc(100svh - 68px)",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#0f1f3d",
      }}
      aria-label="Hero"
    >
      {/* Background Image */}
      <Image
        src={IMAGES.hero}
        alt="Professionelle Malerarbeiten"
        fill
        priority
        style={{ objectFit: "cover", objectPosition: "center" }}
        sizes="100vw"
      />

      {/* Gradient Overlay: dark left → transparent right */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to right, rgba(15,31,61,0.92) 0%, rgba(15,31,61,0.65) 50%, rgba(15,31,61,0.2) 100%)",
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        ref={contentRef}
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          paddingInline: "clamp(1.5rem, 7vw, 8rem)",
          paddingBlock: "clamp(4rem, 8vw, 8rem)",
          maxWidth: "900px",
        }}
      >
        <div className="hero-content">
          {/* Overline */}
          <p
            style={{
              fontSize: "0.65rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#e07b2a",
              marginBottom: "1rem",
            }}
          >
            Meisterbetrieb · {BUSINESS.city}
          </p>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              fontWeight: 700,
              color: "#f8f6f3",
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              marginBottom: "1.25rem",
              maxWidth: "780px",
            }}
          >
            Handwerk,<br />
            das man{" "}
            <span style={{ color: "#e07b2a" }}>sieht.</span>
          </h1>

          {/* Tagline */}
          <p
            style={{
              fontSize: "clamp(1rem, 1.6vw, 1.2rem)",
              color: "rgba(248,246,243,0.78)",
              lineHeight: 1.7,
              marginBottom: "2.25rem",
              maxWidth: "520px",
            }}
          >
            Professionelle Malerarbeiten für Privat und Gewerbe.
            Festpreisangebot, pünktliche Ausführung — {BUSINESS.claim}
          </p>

          {/* CTAs */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1rem",
              marginBottom: "3rem",
            }}
          >
            <Link
              href="#kontakt"
              style={{
                backgroundColor: "#1e4d8c",
                color: "#ffffff",
                fontSize: "0.9rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: "0.95rem 2.2rem",
                borderRadius: "6px",
                textDecoration: "none",
                boxShadow: "0 2px 12px rgba(30,77,140,0.4)",
                transition: "background-color 0.15s ease, box-shadow 0.15s ease",
                minHeight: "48px",
                display: "flex",
                alignItems: "center",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "#2d6abf";
                el.style.boxShadow = "0 4px 18px rgba(30,77,140,0.5)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.backgroundColor = "#1e4d8c";
                el.style.boxShadow = "0 2px 12px rgba(30,77,140,0.4)";
              }}
            >
              Kostenloses Angebot
            </Link>
            <Link
              href="#projekte"
              style={{
                backgroundColor: "transparent",
                color: "#f8f6f3",
                fontSize: "0.9rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: "0.95rem 2.2rem",
                borderRadius: "6px",
                textDecoration: "none",
                border: "1.5px solid rgba(248,246,243,0.4)",
                transition: "border-color 0.15s ease, background-color 0.15s ease",
                minHeight: "48px",
                display: "flex",
                alignItems: "center",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(248,246,243,0.8)";
                el.style.backgroundColor = "rgba(248,246,243,0.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "rgba(248,246,243,0.4)";
                el.style.backgroundColor = "transparent";
              }}
            >
              Projekte ansehen
            </Link>
          </div>
        </div>

        {/* Trust Badges */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1.25rem",
          }}
        >
          {[
            "✓ Festpreisangebot",
            "✓ Meisterbetrieb",
            `✓ Seit ${BUSINESS.since}`,
          ].map((badge) => (
            <div
              key={badge}
              className="hero-badge"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                color: "rgba(248,246,243,0.85)",
                fontSize: "0.83rem",
                fontWeight: 500,
              }}
            >
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
