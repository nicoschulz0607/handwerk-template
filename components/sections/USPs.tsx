"use client";

import { useEffect, useRef } from "react";
import { USPS } from "@/lib/constants";
import { 
  CheckCircle2, 
  Calendar, 
  Sparkles, 
  MapPin 
} from "lucide-react";

const ICON_MAP: Record<number, any> = {
  0: CheckCircle2,
  1: Calendar,
  2: Sparkles,
  3: MapPin,
};

export default function USPs() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".usp-card",
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".usp-grid",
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
        backgroundColor: "#fcfaf8",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
        paddingBlock: "clamp(5rem, 10vw, 10rem)",
        position: "relative",
      }}
      aria-label="Warum uns wählen"
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "clamp(3rem, 6vw, 4.5rem)", textAlign: "center" }}>
          <p
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#e07b2a",
              marginBottom: "0.75rem",
            }}
          >
            Ihre Sicherheit
          </p>
          <h2
            style={{
              fontSize: "clamp(2.5rem, 4.5vw, 4rem)",
              fontWeight: 800,
              color: "#1a1714",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Das <span style={{ color: "#1e4d8c" }}>Handwerker-Versprechen</span>
          </h2>
        </div>

        {/* Improved Grid */}
        <div
          className="usp-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "1.5rem",
          }}
        >
          {USPS.map((usp, i) => {
            const Icon = ICON_MAP[i] || CheckCircle2;
            return (
              <div
                key={i}
                className="usp-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1.5rem",
                    backgroundColor: "#ffffff",
                    borderRadius: "20px",
                    padding: "2.5rem 2rem",
                    border: "1px solid rgba(26,23,20,0.06)",
                    boxShadow: "0 10px 40px -10px rgba(26,23,20,0.04)",
                    position: "relative",
                    overflow: "hidden",
                    height: "100%",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 20px 40px -10px rgba(26,23,20,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 10px 40px -10px rgba(26,23,20,0.04)";
                  }}
                >
                  {/* Decorative Icon Glow */}
                  <div style={{
                    position: "absolute",
                    top: "-10%",
                    left: "-10%",
                    width: "100px",
                    height: "100px",
                    backgroundColor: i % 2 === 0 ? "rgba(30,77,140,0.03)" : "rgba(224,123,42,0.03)",
                    borderRadius: "50%",
                    filter: "blur(20px)",
                    zIndex: 0
                  }} />

                {/* Accent Border */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  backgroundColor: i % 2 === 0 ? "#1e4d8c" : "#e07b2a",
                  opacity: 0.8,
                }} />

                {/* Icon Container */}
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    minWidth: "52px",
                    backgroundColor: i % 2 === 0 ? "rgba(30,77,140,0.08)" : "rgba(224,123,42,0.08)",
                    color: i % 2 === 0 ? "#1e4d8c" : "#e07b2a",
                    borderRadius: "14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                  aria-hidden="true"
                >
                  <Icon size={26} strokeWidth={2} />
                </div>

                <div>
                  <h3
                    style={{
                      fontSize: "1.15rem",
                      fontWeight: 700,
                      color: "#1a1714",
                      letterSpacing: "-0.01em",
                      marginBottom: "0.6rem",
                    }}
                  >
                    {usp.headline}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      color: "#4a4845",
                      lineHeight: 1.65,
                    }}
                  >
                    {usp.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      <style>{`
        @media (min-width: 768px) {
          .usp-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (min-width: 1100px) {
          .usp-grid {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}

