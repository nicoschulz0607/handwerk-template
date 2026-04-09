"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/lib/constants";
import { 
  Paintbrush, 
  Home, 
  Layers, 
  Hammer, 
  Thermometer, 
  Box,
  ChevronRight
} from "lucide-react";

const ICON_MAP: Record<string, any> = {
  "innenraum": Paintbrush,
  "aussenanstrich": Home,
  "bodenbelag": Layers,
  "putz": Hammer,
  "waermedaemmung": Thermometer,
  "trockenbau": Box,
};

function ServiceCard({
  service,
}: {
  service: (typeof SERVICES)[0];
}) {
  const [hovered, setHovered] = useState(false);
  const Icon = ICON_MAP[service.id] || Paintbrush;

  return (
    <div
      className="service-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        border: hovered ? "1px solid rgba(30,77,140,0.2)" : "1px solid rgba(26,23,20,0.08)",
        boxShadow: hovered
          ? "0 20px 40px -15px rgba(26,23,20,0.12)"
          : "0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)",
        padding: "clamp(1.5rem, 3vw, 2.25rem)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hovered ? "translateY(-6px)" : "translateY(0)",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Icon Container */}
      <div
        style={{
          width: "56px",
          height: "56px",
          backgroundColor: hovered ? "#1e4d8c" : "rgba(30,77,140,0.06)",
          borderRadius: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          transition: "all 0.3s ease",
          color: hovered ? "#ffffff" : "#1e4d8c",
        }}
        aria-hidden="true"
      >
        <Icon size={28} strokeWidth={1.5} />
      </div>

      {/* Content */}
      <div style={{ flexGrow: 1 }}>
        <p
          style={{
            fontSize: "0.65rem",
            fontWeight: 700,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: hovered ? "#e07b2a" : "#1e4d8c",
            marginBottom: "0.5rem",
            transition: "color 0.3s ease",
          }}
        >
          {service.category}
        </p>

        <h3
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "#1a1714",
            letterSpacing: "-0.01em",
            lineHeight: 1.25,
            marginBottom: "0.75rem",
          }}
        >
          {service.name}
        </h3>

        <p
          style={{
            fontSize: "0.9375rem",
            color: "#4a4845",
            lineHeight: 1.6,
            marginBottom: "1.5rem",
          }}
        >
          {service.description}
        </p>
      </div>

      {/* Tags & Footer */}
      <div style={{ marginTop: "auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }}>
          {service.tags.map((tag) => (
            <span
              key={tag}
              style={{
                backgroundColor: "#f1ede7",
                color: "#4a4845",
                fontSize: "0.7rem",
                fontWeight: 600,
                padding: "4px 12px",
                borderRadius: "6px",
                textTransform: "uppercase",
                letterSpacing: "0.02em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "0.5rem",
          color: "#1e4d8c",
          fontSize: "0.875rem",
          fontWeight: 600,
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(-10px)",
          transition: "all 0.3s ease"
        }}>
          Details ansehen <ChevronRight size={16} />
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".service-card",
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".services-grid",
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
      id="leistungen"
      ref={ref}
      style={{
        backgroundColor: "#ffffff",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
        paddingBlock: "clamp(5rem, 10vw, 10rem)",
        position: "relative",
        overflow: "hidden",
      }}
      aria-label="Unsere Leistungen"
    >
      {/* Subtle Background Pattern */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(30,77,140,0.1), transparent)",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)", textAlign: "center" }}>
          <div style={{ 
            display: "inline-block",
            padding: "4px 12px",
            backgroundColor: "rgba(30,77,140,0.06)",
            borderRadius: "6px",
            marginBottom: "1rem"
          }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "#1e4d8c",
              }}
            >
              Meisterliche Qualität
            </p>
          </div>
          <h2
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              fontWeight: 800,
              color: "#1a1714",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              marginBottom: "1.5rem",
            }}
          >
            Unsere <span style={{ color: "#1e4d8c" }}>Leistungen</span>
          </h2>
          <p
            style={{
              fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)",
              color: "#4a4845",
              lineHeight: 1.6,
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Von der kreativen Innengestaltung bis hin zum energetischen Fassadenschutz — wir bringen Farbe in Ihr Leben.
          </p>
        </div>

        {/* Grid */}
        <div
          className="services-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "2rem",
          }}
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

