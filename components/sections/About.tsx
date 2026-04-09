"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { BUSINESS, IMAGES } from "@/lib/constants";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".about-image",
          { autoAlpha: 0, x: -40 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-image",
              start: "top 85%",
              once: true,
            },
          }
        );
        gsap.fromTo(
          ".about-text",
          { autoAlpha: 0, x: 40 },
          {
            autoAlpha: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-text",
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
      id="ueber-uns"
      ref={ref}
      style={{
        backgroundColor: "#ffffff",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
        paddingBlock: "clamp(5rem, 10vw, 10rem)",
        position: "relative",
        overflow: "hidden",
      }}
      aria-label="Über uns"
    >
      {/* Background Accent */}
      <div 
        style={{ 
          position: "absolute", 
          bottom: "-10%", 
          left: "-10%", 
          width: "50%", 
          height: "50%", 
          background: "radial-gradient(circle, rgba(224,123,42,0.03) 0%, transparent 70%)",
          zIndex: 0 
        }} 
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "clamp(4rem, 8vw, 8rem)",
          alignItems: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Image Side */}
        <div className="about-image" style={{ position: "relative" }}>
          {/* Decorative Frame */}
          <div 
            style={{ 
              position: "absolute", 
              inset: "-20px", 
              border: "2px solid #fcfaf8", 
              borderRadius: "32px",
              zIndex: -1 
            }} 
          />
          <div 
            style={{ 
              position: "absolute", 
              top: "-40px", 
              left: "-40px", 
              width: "120px", 
              height: "120px", 
              background: "url('https://www.transparenttextures.com/patterns/cubes.png')", 
              opacity: 0.1,
              zIndex: -1 
            }} 
          />

          <div
            style={{
              position: "relative",
              borderRadius: "24px",
              overflow: "hidden",
              aspectRatio: "4/5",
              boxShadow: "0 40px 80px -20px rgba(26,23,20,0.15)",
            }}
          >
            <Image
              src={IMAGES.about}
              alt={`${BUSINESS.owner} — Inhaber ${BUSINESS.shortName}`}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>

          {/* Floating Stats */}
          <div 
            style={{ 
              position: "absolute", 
              bottom: "40px", 
              right: "-20px", 
              backgroundColor: "#1e4d8c", 
              color: "#ffffff", 
              padding: "1.5rem", 
              borderRadius: "20px",
              boxShadow: "0 20px 40px rgba(30,77,140,0.3)",
              zIndex: 2 
            }}
          >
            <p style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1, marginBottom: "0.25rem" }}>
              {new Date().getFullYear() - parseInt(BUSINESS.since.split(' ')[0])}+
            </p>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.8 }}>
              Jahre Erfahrung
            </p>
          </div>
        </div>

        {/* Text Side */}
        <div className="about-text">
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
            Echte Handwerkskunst
          </p>
          <h2
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 800,
              color: "#1a1714",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: "2rem",
            }}
          >
            Ein Familienbetrieb<br />
            mit <span style={{ color: "#1e4d8c" }}>Leidenschaft.</span>
          </h2>
          
          <div style={{ display: "flex", gap: "1.5rem", marginBottom: "2rem" }}>
            <div style={{ width: "4px", backgroundColor: "#e07b2a", borderRadius: "2px" }} />
            <p
              style={{
                fontSize: "1.1rem",
                color: "#1a1714",
                fontWeight: 600,
                lineHeight: 1.6,
              }}
            >
              Hallo, ich bin {BUSINESS.owner}. Seit {BUSINESS.since} stehen wir in {BUSINESS.city} für Qualität, die man sieht und spürt.
            </p>
          </div>

          <p
            style={{
              fontSize: "1.05rem",
              color: "#4a4845",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
            }}
          >
            Wir sind kein anonymer Großbetrieb. Jedes Projekt, ob klein oder groß, bekommt meine persönliche Aufmerksamkeit. Transparente Festpreise, pünktliche Ausführung und ein absolut sauberer Arbeitsplatz sind für uns die Basis jeder Zusammenarbeit.
          </p>

          {/* Meisterbetrieb Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              padding: "1rem 1.5rem",
              backgroundColor: "#fcfaf8",
              borderRadius: "16px",
              border: "1px solid rgba(26,23,20,0.06)",
              marginBottom: "3rem",
            }}
          >
            <div style={{ 
              width: "48px", 
              height: "48px", 
              borderRadius: "12px", 
              backgroundColor: "rgba(30,77,140,0.1)", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              color: "#1e4d8c"
            }}>
              <ShieldCheck size={28} />
            </div>
            <div>
              <p style={{ fontSize: "0.95rem", fontWeight: 800, color: "#1a1714" }}>
                Meistergeführter Innungsbetrieb
              </p>
              <p style={{ fontSize: "0.8rem", color: "#4a4845" }}>
                Garantierte Qualität & Sicherheit
              </p>
            </div>
          </div>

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
            Jetzt kennenlernen <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}

