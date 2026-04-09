"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICE_OPTIONS, AREA_OPTIONS, BUSINESS } from "@/lib/constants";
import { 
  Check, 
  Paintbrush, 
  Home, 
  Layers, 
  Construction, 
  Thermometer, 
  Hammer, 
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send
} from "lucide-react";

type FormData = {
  service: string;
  area: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  message: string;
};

const INITIAL: FormData = {
  service: "",
  area: "",
  name: "",
  email: "",
  phone: "",
  date: "",
  message: "",
};

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    const animate = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".contact-inner",
          { autoAlpha: 0, y: 25 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".contact-inner",
              start: "top 82%",
              once: true,
            },
          }
        );
      }, ref);
    };

    animate();
    return () => ctx?.revert();
  }, []);

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Fehler beim Senden");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.8rem 1rem",
    border: "1px solid rgba(26,23,20,0.15)",
    borderRadius: "6px",
    fontSize: "0.9rem",
    color: "#1a1714",
    backgroundColor: "#ffffff",
    outline: "none",
    transition: "border-color 0.15s ease",
    minHeight: "44px",
    fontFamily: "inherit",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.8rem",
    fontWeight: 600,
    color: "#1a1714",
    marginBottom: "0.4rem",
  };

  return (
    <section
      id="kontakt"
      ref={ref}
      style={{
        backgroundColor: "#ffffff",
        paddingInline: "clamp(1.5rem, 7vw, 8rem)",
        paddingBlock: "clamp(5rem, 10vw, 10rem)",
        position: "relative",
        overflow: "hidden"
      }}
      aria-label="Angebotsanfrage"
    >
      {/* Decorative Background Elements */}
      <div 
        style={{
          position: "absolute",
          top: "10%",
          right: "-5%",
          width: "400px",
          height: "400px",
          backgroundColor: "rgba(30,77,140,0.02)",
          borderRadius: "50%",
          filter: "blur(60px)",
          zIndex: 0
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "1fr 1.2fr", 
          gap: "clamp(3rem, 6vw, 5rem)",
          alignItems: "start"
        }}>
          
          {/* Left Column: Info & Trust */}
          <div className="contact-info-col">
            <div style={{ marginBottom: "2.5rem" }}>
              <p
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#1e4d8c",
                  marginBottom: "1rem",
                  display: "inline-block",
                  padding: "0.4rem 0.8rem",
                  backgroundColor: "rgba(30,77,140,0.06)",
                  borderRadius: "4px"
                }}
              >
                Kontakt
              </p>
              <h2
                style={{
                  fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                  fontWeight: 700,
                  color: "#1a1714",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  marginBottom: "1.5rem",
                }}
              >
                Lassen Sie uns über Ihr <span style={{ color: "#1e4d8c" }}>Projekt</span> sprechen
              </h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "#4a4845",
                  lineHeight: 1.6,
                  maxWidth: "460px"
                }}
              >
                Egal ob ein einzelnes Zimmer oder die komplette Fassade — wir beraten Sie ehrlich, fachgerecht und erstellen Ihnen ein transparentes Festpreisangebot.
              </p>
            </div>

            <div style={{ display: "grid", gap: "1.5rem", marginBottom: "3rem" }}>
              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ 
                  width: "48px", 
                  height: "48px", 
                  backgroundColor: "#f8f6f3", 
                  borderRadius: "12px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  color: "#1e4d8c",
                  flexShrink: 0,
                  border: "1px solid rgba(26,23,20,0.05)"
                }}>
                  <Phone size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(26,23,20,0.5)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>Rufen Sie uns an</p>
                  <a href={`tel:${BUSINESS.phonePlain}`} style={{ fontSize: "1.1rem", fontWeight: 600, color: "#1a1714", textDecoration: "none", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "#1e4d8c"} onMouseLeave={(e) => e.currentTarget.style.color = "#1a1714"}>{BUSINESS.phone}</a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ 
                  width: "48px", 
                  height: "48px", 
                  backgroundColor: "#f8f6f3", 
                  borderRadius: "12px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  color: "#1e4d8c",
                  flexShrink: 0,
                  border: "1px solid rgba(26,23,20,0.05)"
                }}>
                  <Mail size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(26,23,20,0.5)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>Schreiben Sie uns</p>
                  <a href={`mailto:${BUSINESS.email}`} style={{ fontSize: "1.1rem", fontWeight: 600, color: "#1a1714", textDecoration: "none", transition: "color 0.2s ease" }} onMouseEnter={(e) => e.currentTarget.style.color = "#1e4d8c"} onMouseLeave={(e) => e.currentTarget.style.color = "#1a1714"}>{BUSINESS.email}</a>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start" }}>
                <div style={{ 
                  width: "48px", 
                  height: "48px", 
                  backgroundColor: "#f8f6f3", 
                  borderRadius: "12px", 
                  display: "flex", 
                  alignItems: "center", 
                  justifyContent: "center",
                  color: "#1e4d8c",
                  flexShrink: 0,
                  border: "1px solid rgba(26,23,20,0.05)"
                }}>
                  <Clock size={22} strokeWidth={1.5} />
                </div>
                <div>
                  <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "rgba(26,23,20,0.5)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" }}>Öffnungszeiten</p>
                  <p style={{ fontSize: "1.1rem", fontWeight: 600, color: "#1a1714" }}>{BUSINESS.hours}</p>
                </div>
              </div>
            </div>

            <div style={{ 
              padding: "1.5rem", 
              backgroundColor: "#f8f6f3", 
              borderRadius: "16px", 
              border: "1px solid rgba(26,23,20,0.05)",
              display: "flex",
              alignItems: "center",
              gap: "1rem"
            }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: "2px", marginBottom: "0.25rem" }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: "#e07b2a", fontSize: "1rem" }}>★</span>
                  ))}
                </div>
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#1a1714" }}>
                  {BUSINESS.rating} / 5 Sterne <span style={{ fontWeight: 400, color: "rgba(26,23,20,0.5)", marginLeft: "0.25rem" }}>({BUSINESS.reviewCount} Google Rezensionen)</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div style={{ position: "relative" }}>
            <div
              className="contact-inner"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "24px",
                border: "1px solid rgba(26,23,20,0.08)",
                padding: "clamp(2rem, 4vw, 3rem)",
                boxShadow: "0 20px 50px rgba(26,23,20,0.08)",
              }}
            >
          {status === "success" ? (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
              <h3
                style={{
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#1a1714",
                  marginBottom: "0.6rem",
                }}
              >
                Anfrage erhalten!
              </h3>
              <p style={{ color: "#4a4845", fontSize: "0.95rem", lineHeight: 1.7 }}>
                Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                <br />
                Eine Bestätigung wurde an Ihre E-Mail-Adresse gesendet.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {/* Progress Indicator */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "2.5rem",
                  paddingBottom: "1.5rem",
                  borderBottom: "1px solid rgba(26,23,20,0.06)",
                  position: "relative"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flex: 1 }}>
                  {[1, 2].map((s) => (
                    <div
                      key={s}
                      style={{ display: "flex", alignItems: "center", gap: "0.75rem", flex: s === 1 ? 1 : "initial" }}
                    >
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "10px",
                          backgroundColor: step >= s ? "#1e4d8c" : "rgba(26,23,20,0.08)",
                          color: step >= s ? "#ffffff" : "rgba(26,23,20,0.4)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          transition: "all 0.3s ease",
                          flexShrink: 0,
                          boxShadow: step === s ? "0 4px 12px rgba(30,77,140,0.2)" : "none"
                        }}
                      >
                        {step > s ? <Check size={16} strokeWidth={3} /> : s}
                      </div>
                      <span
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: step >= s ? 600 : 500,
                          color: step >= s ? "#1a1714" : "rgba(26,23,20,0.4)",
                          transition: "color 0.3s ease",
                          whiteSpace: "nowrap"
                        }}
                      >
                        {s === 1 ? "Leistung wählen" : "Kontaktdaten"}
                      </span>
                      {s === 1 && (
                        <div
                          style={{
                            height: "2px",
                            flex: 1,
                            backgroundColor: step > s ? "#1e4d8c" : "rgba(26,23,20,0.08)",
                            marginInline: "0.5rem",
                            borderRadius: "1px",
                            transition: "background-color 0.3s ease",
                          }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "rgba(26,23,20,0.4)",
                    marginLeft: "1rem",
                    letterSpacing: "0.02em"
                  }}
                >
                  {step}/2
                </div>
              </div>

              {/* Step 1 */}
              {step === 1 && (
                <div>
                  {/* Service Selection */}
                  <div style={{ marginBottom: "2rem" }}>
                    <p style={{ ...labelStyle, marginBottom: "0.75rem" }}>Was können wir für Sie tun?</p>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "0.75rem",
                      }}
                    >
                      {SERVICE_OPTIONS.map((opt) => {
                        const selected = form.service === opt.value;
                        
                        // Map icons
                        const IconComponent = {
                          "innenraum": Paintbrush,
                          "aussenanstrich": Home,
                          "bodenbelag": Layers,
                          "putz": Hammer,
                          "waermedaemmung": Thermometer,
                          "trockenbau": Construction,
                          "sonstiges": MessageSquare
                        }[opt.value] || MessageSquare;

                        return (
                          <label
                            key={opt.value}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "1rem",
                              padding: "1rem",
                              borderRadius: "14px",
                              border: selected
                                ? "2px solid #1e4d8c"
                                : "2px solid rgba(26,23,20,0.06)",
                              backgroundColor: selected
                                ? "rgba(30,77,140,0.03)"
                                : "transparent",
                              cursor: "pointer",
                              transition: "all 0.2s ease",
                              fontSize: "0.9rem",
                              fontWeight: selected ? 600 : 500,
                              color: selected ? "#1e4d8c" : "#1a1714",
                              userSelect: "none",
                              position: "relative"
                            }}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={opt.value}
                              checked={selected}
                              onChange={() => update("service", opt.value)}
                              style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
                            />
                            <div style={{
                              width: "36px",
                              height: "36px",
                              backgroundColor: selected ? "#1e4d8c" : "#f8f6f3",
                              borderRadius: "8px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: selected ? "#ffffff" : "rgba(26,23,20,0.4)",
                              transition: "all 0.2s ease"
                            }}>
                              <IconComponent size={18} strokeWidth={selected ? 2.5 : 2} />
                            </div>
                            {opt.label}
                            {selected && (
                              <div style={{
                                marginLeft: "auto",
                                width: "18px",
                                height: "18px",
                                borderRadius: "50%",
                                backgroundColor: "#1e4d8c",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              }}>
                                <Check size={12} color="#fff" strokeWidth={4} />
                              </div>
                            )}
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Area */}
                  <div style={{ marginBottom: "2rem" }}>
                    <label htmlFor="area" style={labelStyle}>
                      Ungefähre Fläche
                    </label>
                    <select
                      id="area"
                      value={form.area}
                      onChange={(e) => update("area", e.target.value)}
                      style={{
                        ...inputStyle,
                        backgroundColor: "#ffffff",
                        cursor: "pointer",
                      }}
                    >
                      <option value="">Bitte wählen…</option>
                      {AREA_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={!form.service}
                    style={{
                      width: "100%",
                      backgroundColor: form.service ? "#e07b2a" : "rgba(26,23,20,0.1)",
                      color: form.service ? "#ffffff" : "rgba(26,23,20,0.3)",
                      fontSize: "1rem",
                      fontWeight: 700,
                      letterSpacing: "0.02em",
                      padding: "1.1rem",
                      borderRadius: "14px",
                      border: "none",
                      cursor: form.service ? "pointer" : "not-allowed",
                      transition: "all 0.2s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.75rem",
                      boxShadow: form.service ? "0 10px 25px rgba(224,123,42,0.2)" : "none"
                    }}
                    onMouseEnter={(e) => {
                      if(form.service) e.currentTarget.style.backgroundColor = "#c86a1f";
                    }}
                    onMouseLeave={(e) => {
                      if(form.service) e.currentTarget.style.backgroundColor = "#e07b2a";
                    }}
                  >
                    Weiter zur persönlichen Beratung
                    <Send size={18} strokeWidth={2.5} />
                  </button>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "1rem",
                      marginBottom: "1rem",
                    }}
                  >
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label htmlFor="name" style={labelStyle}>
                        Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Max Mustermann"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        style={inputStyle}
                        onFocus={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor = "#1e4d8c")
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor =
                            "rgba(26,23,20,0.15)")
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="email" style={labelStyle}>
                        E-Mail *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="max@beispiel.de"
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        style={inputStyle}
                        onFocus={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor = "#1e4d8c")
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor =
                            "rgba(26,23,20,0.15)")
                        }
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" style={labelStyle}>
                        Telefon
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+49 170 1234567"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        style={inputStyle}
                        onFocus={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor = "#1e4d8c")
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor =
                            "rgba(26,23,20,0.15)")
                        }
                      />
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label htmlFor="date" style={labelStyle}>
                        Wunschtermin
                      </label>
                      <input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        style={inputStyle}
                        onFocus={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor = "#1e4d8c")
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLInputElement).style.borderColor =
                            "rgba(26,23,20,0.15)")
                        }
                      />
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label htmlFor="message" style={labelStyle}>
                        Nachricht
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Beschreiben Sie kurz Ihr Projekt…"
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        style={{
                          ...inputStyle,
                          resize: "vertical",
                          minHeight: "100px",
                        }}
                        onFocus={(e) =>
                          ((e.target as HTMLTextAreaElement).style.borderColor =
                            "#1e4d8c")
                        }
                        onBlur={(e) =>
                          ((e.target as HTMLTextAreaElement).style.borderColor =
                            "rgba(26,23,20,0.15)")
                        }
                      />
                    </div>
                  </div>

                  <div
                    style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}
                  >
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      style={{
                        flex: 1,
                        backgroundColor: "transparent",
                        color: "#4a4845",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        padding: "0.9rem",
                        borderRadius: "6px",
                        border: "1.5px solid rgba(26,23,20,0.2)",
                        cursor: "pointer",
                        minHeight: "48px",
                      }}
                    >
                      ← Zurück
                    </button>
                    <button
                      type="submit"
                      disabled={!form.name || !form.email || status === "sending"}
                      style={{
                        flex: 2,
                        backgroundColor:
                          !form.name || !form.email || status === "sending"
                            ? "rgba(26,23,20,0.1)"
                            : "#e07b2a",
                        color:
                          !form.name || !form.email || status === "sending"
                            ? "rgba(26,23,20,0.3)"
                            : "#ffffff",
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        letterSpacing: "0.02em",
                        padding: "1rem",
                        borderRadius: "12px",
                        border: "none",
                        cursor:
                          !form.name || !form.email || status === "sending"
                            ? "not-allowed"
                            : "pointer",
                        transition: "all 0.2s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.75rem",
                        boxShadow: (!form.name || !form.email || status === "sending") ? "none" : "0 10px 25px rgba(224,123,42,0.2)"
                      }}
                      onMouseEnter={(e) => {
                        if(form.name && form.email && status !== "sending") e.currentTarget.style.backgroundColor = "#c86a1f";
                      }}
                      onMouseLeave={(e) => {
                        if(form.name && form.email && status !== "sending") e.currentTarget.style.backgroundColor = "#e07b2a";
                      }}
                    >
                      {status === "sending" ? "Wird gesendet…" : "Jetzt Angebot anfragen"}
                      <Send size={18} strokeWidth={2.5} />
                    </button>
                  </div>

                  {status === "error" && (
                    <p
                      style={{
                        color: "#c0392b",
                        fontSize: "0.85rem",
                        textAlign: "center",
                        marginBottom: "0.75rem",
                      }}
                    >
                      Fehler beim Senden. Bitte rufen Sie uns direkt an:{" "}
                      <a
                        href={`tel:${BUSINESS.phonePlain}`}
                        style={{ color: "#1e4d8c" }}
                      >
                        {BUSINESS.phone}
                      </a>
                    </p>
                  )}
                </div>
              )}

              {/* Trust Footer */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1.5rem",
                  marginTop: "2rem",
                  paddingTop: "1.5rem",
                  borderTop: "1px solid rgba(26,23,20,0.06)"
                }}
              >
                {[
                  { label: "Kostenlos", icon: Check },
                  { label: "Unverbindlich", icon: Check },
                  { label: "Antwort in 24h", icon: Check }
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <div style={{ color: "#1e4d8c" }}><item.icon size={14} strokeWidth={3} /></div>
                    <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(26,23,20,0.5)" }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  </div>
</section>
  );
}
