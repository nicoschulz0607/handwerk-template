"use client";

import { useEffect, useRef } from "react";
import { TRUST_ITEMS } from "@/lib/constants";

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".trust-item",
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ".trust-item",
              start: "top 88%",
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
      aria-label="Vertrauen & Zahlen"
      style={{
        backgroundColor: "#ffffff",
        borderTop: "1px solid rgba(26,23,20,0.08)",
        borderBottom: "1px solid rgba(26,23,20,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(1.75rem, 3.5vw, 2.5rem) clamp(1.5rem, 7vw, 8rem)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "clamp(1.5rem, 3vw, 3rem)",
          alignItems: "center",
        }}
      >
        {TRUST_ITEMS.map((item, i) => (
          <div
            key={i}
            className="trust-item"
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "0.3rem",
              padding: "0.5rem",
            }}
          >
            <span style={{ fontSize: "1.6rem" }} aria-hidden="true">
              {item.icon}
            </span>
            <span
              style={{
                fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)",
                fontWeight: 700,
                color: "#e07b2a",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
              }}
            >
              {item.value}
            </span>
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 500,
                color: "#4a4845",
                lineHeight: 1.4,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
