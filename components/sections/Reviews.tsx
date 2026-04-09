"use client";

import { useEffect, useRef } from "react";
import { REVIEWS } from "@/lib/constants";
import { Star, Quote, CheckCircle2 } from "lucide-react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      aria-label={`${rating} von 5 Sternen`}
      style={{ display: "flex", gap: "2px", marginBottom: "1rem" }}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < rating ? "#e07b2a" : "transparent"}
          style={{
            color: i < rating ? "#e07b2a" : "rgba(26,23,20,0.15)",
          }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".review-card",
          { autoAlpha: 0, scale: 0.95, y: 30 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: "back.out(1.2)",
            stagger: 0.15,
            scrollTrigger: {
              trigger: ".review-grid",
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
        overflow: "hidden",
      }}
      aria-label="Kundenbewertungen"
    >
      {/* Background Decor */}
      <div 
        style={{ 
          position: "absolute", 
          top: "-5%", 
          right: "-5%", 
          width: "40%", 
          height: "40%", 
          background: "radial-gradient(circle, rgba(30,77,140,0.03) 0%, transparent 70%)",
          zIndex: 0 
        }} 
      />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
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
            Kundenstimmen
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
            Was unsere <span style={{ color: "#1e4d8c" }}>Kunden sagen</span>
          </h2>
        </div>

        {/* Reviews Grid */}
        <div
          className="review-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2.5rem",
          }}
        >
          {REVIEWS.map((review, i) => (
            <article
              key={i}
              className="review-card"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "32px",
                padding: "3rem 2.5rem",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                border: "1px solid rgba(26,23,20,0.04)",
                boxShadow: "0 15px 35px -10px rgba(26,23,20,0.05)",
                marginTop: i % 2 === 1 ? "2rem" : "0", // Stagger effect
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                e.currentTarget.style.boxShadow = "0 30px 60px -15px rgba(26,23,20,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = i % 2 === 1 ? "translateY(2rem) scale(1)" : "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = "0 15px 35px -10px rgba(26,23,20,0.05)";
              }}
            >
              {/* Quote Icon */}
              <div 
                style={{ 
                  position: "absolute", 
                  top: "-20px", 
                  left: "40px", 
                  width: "48px", 
                  height: "48px", 
                  backgroundColor: "#e07b2a", 
                  borderRadius: "12px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  color: "#ffffff",
                  boxShadow: "0 10px 20px -5px rgba(224,123,42,0.4)",
                  zIndex: 2
                }}
              >
                <Quote size={20} fill="currentColor" />
              </div>

              <div style={{ position: "relative", zIndex: 1, paddingTop: "1rem" }}>
                <StarRating rating={review.rating} />

                <blockquote
                  style={{
                    color: "#1a1714",
                    lineHeight: 1.8,
                    fontSize: "1.1rem",
                    fontWeight: 500,
                    margin: "0 0 2.5rem 0",
                    padding: 0,
                    fontStyle: "italic",
                  }}
                >
                  &ldquo;{review.text}&rdquo;
                </blockquote>

                <footer style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: "1rem" }}>
                  <div 
                    style={{ 
                      width: "56px", 
                      height: "56px", 
                      borderRadius: "18px", 
                      backgroundColor: "rgba(30,77,140,0.05)", 
                      display: "flex", 
                      alignItems: "center", 
                      justifyContent: "center",
                      color: "#1e4d8c",
                      fontSize: "1.4rem",
                      fontWeight: 800,
                      border: "1px solid rgba(30,77,140,0.1)"
                    }}
                  >
                    {review.author[0]}
                  </div>
                  <div>
                    <p
                      style={{
                        fontWeight: 800,
                        fontSize: "1rem",
                        color: "#1a1714",
                        marginBottom: "0.25rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      {review.author}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                      <CheckCircle2 size={12} style={{ color: "#1e4d8c" }} />
                      <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#1e4d8c", textTransform: "uppercase", letterSpacing: "0.05em" }}>Verifizierter Kunde</span>
                    </div>
                  </div>
                </footer>
              </div>
            </article>
          ))}
        </div>

        {/* Trust Indicator */}
        <div style={{ marginTop: "4rem", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", backgroundColor: "#fcfaf8", padding: "0.75rem 1.5rem", borderRadius: "100px", border: "1px solid rgba(26,23,20,0.06)" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="#e07b2a" color="#e07b2a" />
              ))}
            </div>
            <span style={{ fontSize: "0.9rem", fontWeight: 700, color: "#1a1714" }}>
              4.9/5 basierend auf über 50 Google Bewertungen
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

