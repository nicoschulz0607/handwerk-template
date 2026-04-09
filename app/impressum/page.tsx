import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: `Impressum | ${BUSINESS.name}`,
};

export default function ImpressumPage() {
  return (
    <div
      style={{
        maxWidth: "720px",
        margin: "0 auto",
        paddingInline: "clamp(1.5rem, 5vw, 3rem)",
        paddingBlock: "clamp(4rem, 8vw, 7rem)",
        color: "#1a1714",
      }}
    >
      <h1
        style={{
          fontSize: "clamp(2rem, 4vw, 3rem)",
          fontWeight: 700,
          letterSpacing: "-0.025em",
          marginBottom: "2.5rem",
        }}
      >
        Impressum
      </h1>

      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
            color: "#1a1714",
          }}
        >
          Angaben gemäß § 5 TMG
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          {BUSINESS.name}
          <br />
          Inhaber: {BUSINESS.owner}
          <br />
          {BUSINESS.address}
        </p>
      </section>

      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          Kontakt
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Telefon:{" "}
          <a href={`tel:${BUSINESS.phonePlain}`} style={{ color: "#1e4d8c" }}>
            {BUSINESS.phone}
          </a>
          <br />
          E-Mail:{" "}
          <a href={`mailto:${BUSINESS.email}`} style={{ color: "#1e4d8c" }}>
            {BUSINESS.email}
          </a>
        </p>
      </section>

      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          Berufsbezeichnung und berufsrechtliche Regelungen
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Berufsbezeichnung: Malermeister (verliehen in Deutschland)
          <br />
          Zuständige Handwerkskammer: [HANDWERKSKAMMER]
          <br />
          Handwerksrollennummer: [HWK-NR]
        </p>
      </section>

      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          Steuerliche Angaben
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [UST-ID]
          <br />
          oder: Kleinunternehmer gemäß § 19 UStG
        </p>
      </section>

      <section>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          Haftungsausschluss
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt
          erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der
          Inhalte übernehmen wir keine Gewähr. Als Diensteanbieter sind wir
          gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den
          allgemeinen Gesetzen verantwortlich.
        </p>
      </section>
    </div>
  );
}
