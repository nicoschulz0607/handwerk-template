"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PROCESS } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export default function Process() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".process-step",
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2,
            scrollTrigger: {
              trigger: ".process-grid",
              start: "top 85%",
              once: true,
            },
          }
        );
      }, ref);
    };

    animate();
    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: "#ffffff",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
        paddingBlock: "clamp(5rem, 10vw, 10rem)",
        position: "relative",
      }}
      aria-label="So läuft es ab"
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "clamp(4rem, 8vw, 6rem)", textAlign: "center" }}>
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#1e4d8c",
              marginBottom: "1rem",
            }}
          >
            Der Weg zu Ihrem Projekt
          </p>
          <h2
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 800,
              color: "#1a1714",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            In <span style={{ color: "#1e4d8c" }}>3 einfachen Schritten</span>
          </h2>
        </div>

        {/* Steps Grid */}
        <div
          className="process-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "clamp(3rem, 5vw, 4rem)",
            position: "relative",
          }}
        >
          {PROCESS.map((step, i) => (
            <div
              key={step.step}
              className="process-step"
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                position: "relative",
                zIndex: 2,
              }}
            >
              {/* Step Circle */}
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "16px",
                  backgroundColor: "#1e4d8c",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  marginBottom: "1.5rem",
                  position: "relative",
                  boxShadow: "0 10px 25px -10px rgba(30,77,140,0.4)",
                  zIndex: 2
                }}
                aria-hidden="true"
              >
                <span>{step.step}</span>
                
                {/* Visual Accent */}
                <div style={{
                  position: "absolute",
                  inset: "-4px",
                  border: "2px solid #1e4d8c",
                  borderRadius: "20px",
                  opacity: 0.2,
                }} />

                {/* Connector line (desktop) */}
                {i < PROCESS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="process-line"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "100%",
                      width: "calc(100% + clamp(3rem, 5vw, 4rem) - 64px)",
                      height: "2px",
                      background: "linear-gradient(90deg, #1e4d8c 0%, rgba(30,77,140,0.1) 100%)",
                      display: "none",
                      transform: "translateY(-50%)",
                      zIndex: -1
                    }}
                  />
                )}
              </div>

              <h3
                style={{
                  fontSize: "1.352rem",
                  fontWeight: 800,
                  color: "#1a1714",
                  letterSpacing: "-0.02em",
                  marginBottom: "0.75rem",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#4a4845",
                  lineHeight: 1.6,
                  maxWidth: "300px",
                }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Action Box */}
        <div
          style={{
            marginTop: "clamp(5rem, 8vw, 7rem)",
            backgroundColor: "#fcfaf8",
            borderRadius: "24px",
            padding: "3rem",
            textAlign: "center",
            border: "1px solid rgba(26,23,20,0.06)",
            boxShadow: "0 20px 40px -20px rgba(26,23,20,0.08)",
          }}
        >
          <p
            style={{
              fontSize: "1.1rem",
              fontWeight: 500,
              color: "#1a1714",
              marginBottom: "2rem",
            }}
          >
            Bereit für den ersten Schritt? Erhalten Sie heute noch Ihr Angebot.
          </p>
          <Link
            href="#kontakt"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              backgroundColor: "#1e4d8c",
              color: "#ffffff",
              fontSize: "1rem",
              fontWeight: 700,
              padding: "1.2rem 2.5rem",
              borderRadius: "12px",
              textDecoration: "none",
              boxShadow: "0 10px 20px -5px rgba(30,77,140,0.3)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "#2d6abf";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 15px 30px -10px rgba(30,77,140,0.4)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.backgroundColor = "#1e4d8c";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "0 10px 20px -5px rgba(30,77,140,0.3)";
            }}
          >
            Kostenloses Angebot anfragen <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .process-line { display: block !important; }
        }
      `}</style>
    </section>
  );
}

