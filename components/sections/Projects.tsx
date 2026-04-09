"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROJECTS } from "@/lib/constants";
import { MapPin, ArrowUpRight } from "lucide-react";

function ProjectCard({ project }: { project: (typeof PROJECTS)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        borderRadius: "20px",
        overflow: "hidden",
        aspectRatio: "16/10",
        backgroundColor: "#1a1714",
        boxShadow: hovered 
          ? "0 20px 40px -15px rgba(26,23,20,0.2)" 
          : "0 10px 30px -15px rgba(26,23,20,0.1)",
        cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
      }}
    >
      <Image
        src={project.image}
        alt={project.description}
        fill
        style={{
          objectFit: "cover",
          transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
          transform: hovered ? "scale(1.08)" : "scale(1)",
        }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Dynamic Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: hovered
            ? "linear-gradient(to top, rgba(26,35,49,0.95) 0%, rgba(26,35,49,0.4) 50%, rgba(26,35,49,0.1) 100%)"
            : "linear-gradient(to top, rgba(26,35,49,0.8) 0%, rgba(26,35,49,0.2) 60%, transparent 100%)",
          zIndex: 1,
          transition: "all 0.4s ease",
        }}
        aria-hidden="true"
      />

      {/* Premium Badge */}
      <div
        style={{
          position: "absolute",
          top: "1.25rem",
          left: "1.25rem",
          zIndex: 2,
          backgroundColor: "#ffffff",
          color: "#1a1714",
          fontSize: "0.65rem",
          fontWeight: 800,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          padding: "6px 12px",
          borderRadius: "100px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#e07b2a" }} />
        Vorher / Nachher
      </div>

      {/* Content Container */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 3,
          padding: "1.5rem",
          transform: hovered ? "translateY(-5px)" : "translateY(0)",
          transition: "transform 0.4s ease",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ flex: 1 }}>
            <p
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.7)",
                marginBottom: "0.5rem",
              }}
            >
              {project.type}
            </p>
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <MapPin size={16} strokeWidth={2.5} style={{ color: "#e07b2a" }} />
              {project.location}
            </h3>
          </div>
          
          <div 
            style={{ 
              width: "40px", 
              height: "40px", 
              borderRadius: "12px", 
              backgroundColor: "rgba(255,255,255,0.1)", 
              backdropFilter: "blur(10px)",
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center",
              color: "#ffffff",
              opacity: hovered ? 1 : 0,
              transform: hovered ? "scale(1)" : "scale(0.8)",
              transition: "all 0.3s ease",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".project-card",
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".project-grid",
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
      id="projekte"
      ref={ref}
      style={{
        backgroundColor: "#fcfaf8",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
        paddingBlock: "clamp(5rem, 10vw, 10rem)",
      }}
      aria-label="Referenzprojekte"
    >
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "clamp(3rem, 6vw, 5rem)", textAlign: "center" }}>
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
            Unsere Handwerkskunst
          </p>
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
            Ausgewählte <span style={{ color: "#1e4d8c" }}>Projekte</span>
          </h2>
          <div 
            style={{ 
              width: "60px", 
              height: "4px", 
              backgroundColor: "#e07b2a", 
              margin: "0 auto",
              borderRadius: "2px",
            }} 
          />
        </div>

        {/* Portfolio Grid */}
        <div
          className="project-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "2rem",
          }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Social Proof Link */}
        <div style={{ textAlign: "center", marginTop: "4rem" }}>
          <p style={{ color: "#4a4845", fontSize: "1rem" }}>
            Mehr Einblicke in unsere tägliche Arbeit auf Instagram & Facebook.
          </p>
        </div>
      </div>
    </section>
  );
}
