import { BUSINESS } from "@/lib/constants";

export const metadata = {
  title: `Datenschutz | ${BUSINESS.name}`,
};

export default function DatenschutzPage() {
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
        Datenschutzerklärung
      </h1>

      <section style={{ marginBottom: "2rem" }}>
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.75rem",
          }}
        >
          1. Datenschutz auf einen Blick
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Die folgenden Hinweise geben einen einfachen Überblick darüber, was
          mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website
          besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie
          persönlich identifiziert werden können.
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
          2. Verantwortlicher
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          <br />
          <br />
          {BUSINESS.name}
          <br />
          {BUSINESS.owner}
          <br />
          {BUSINESS.address}
          <br />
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
          3. Datenerfassung auf dieser Website
        </h2>
        <h3
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            marginBottom: "0.5rem",
            marginTop: "1rem",
          }}
        >
          Kontaktformular
        </h3>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre
          Angaben aus dem Anfrageformular inklusive der von Ihnen dort
          angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den
          Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir
          nicht ohne Ihre Einwilligung weiter. Die Verarbeitung dieser Daten
          erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO.
        </p>
        <h3
          style={{
            fontSize: "0.95rem",
            fontWeight: 600,
            marginBottom: "0.5rem",
            marginTop: "1rem",
          }}
        >
          Server-Log-Dateien
        </h3>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Der Provider dieser Website erhebt und speichert automatisch
          Informationen in sogenannten Server-Log-Dateien, die Ihr Browser
          automatisch an uns übermittelt. Dies sind: Browsertyp und
          Browserversion, verwendetes Betriebssystem, Referrer URL, Hostname
          des zugreifenden Rechners, Uhrzeit der Serveranfrage, IP-Adresse.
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
          4. Ihre Rechte
        </h2>
        <p style={{ lineHeight: 1.8, color: "#4a4845", fontSize: "0.95rem" }}>
          Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre
          gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger
          und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung,
          Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen
          zum Thema Datenschutz können Sie sich jederzeit unter der im Impressum
          angegebenen Adresse an uns wenden.
        </p>
      </section>

      <p
        style={{
          fontSize: "0.8rem",
          color: "rgba(26,23,20,0.45)",
          marginTop: "3rem",
        }}
      >
        Stand: [DATUM] · Diese Datenschutzerklärung ist ein Platzhalter und muss
        vor Inbetriebnahme durch eine rechtlich geprüfte Version ersetzt werden.
      </p>
    </div>
  );
}
