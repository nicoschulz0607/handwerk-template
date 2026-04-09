import { Resend } from "resend";
import { BUSINESS } from "@/lib/constants";

const FROM = "noreply@websight-design.de";

export async function POST(req: Request) {
  // Initialize inside handler so build-time env absence doesn't throw
  const resend = new Resend(process.env.RESEND_API_KEY ?? "");
  const STUDIO_EMAIL = process.env.STUDIO_EMAIL ?? BUSINESS.email;

  try {
    const body = await req.json() as {
      service: string;
      area: string;
      name: string;
      email: string;
      phone: string;
      date: string;
      message: string;
    };

    const { service, area, name, email, phone, date, message } = body;

    if (!name || !email) {
      return Response.json(
        { error: "Name und E-Mail sind erforderlich." },
        { status: 400 }
      );
    }

    // Mail 1: Benachrichtigung an das Studio
    await resend.emails.send({
      from: FROM,
      to: STUDIO_EMAIL,
      subject: `Neue Angebotsanfrage von ${name}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1714;">
          <div style="background: #0f1f3d; color: #f8f6f3; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 1.4rem;">Neue Anfrage</h1>
            <p style="margin: 4px 0 0; opacity: 0.7; font-size: 0.85rem;">${BUSINESS.name}</p>
          </div>
          <div style="background: #f8f6f3; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid rgba(0,0,0,0.08); border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845; width: 40%;">Leistung</td>
                <td style="padding: 10px 0; font-size: 0.9rem;">${service || "–"}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845;">Fläche</td>
                <td style="padding: 10px 0; font-size: 0.9rem;">${area || "–"}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845;">Name</td>
                <td style="padding: 10px 0; font-size: 0.9rem;">${name}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845;">E-Mail</td>
                <td style="padding: 10px 0; font-size: 0.9rem;"><a href="mailto:${email}" style="color: #1e4d8c;">${email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845;">Telefon</td>
                <td style="padding: 10px 0; font-size: 0.9rem;">${phone ? `<a href="tel:${phone}" style="color: #1e4d8c;">${phone}</a>` : "–"}</td>
              </tr>
              <tr style="border-bottom: 1px solid rgba(0,0,0,0.08);">
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845;">Wunschtermin</td>
                <td style="padding: 10px 0; font-size: 0.9rem;">${date || "–"}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: 600; font-size: 0.85rem; color: #4a4845; vertical-align: top;">Nachricht</td>
                <td style="padding: 10px 0; font-size: 0.9rem; line-height: 1.6;">${message || "–"}</td>
              </tr>
            </table>
          </div>
        </div>
      `,
    });

    // Mail 2: Bestätigung an Kunden
    await resend.emails.send({
      from: FROM,
      to: email,
      subject: `Ihre Anfrage bei ${BUSINESS.shortName} ist eingegangen`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #1a1714;">
          <div style="background: #0f1f3d; color: #f8f6f3; padding: 24px 32px; border-radius: 8px 8px 0 0;">
            <h1 style="margin: 0; font-size: 1.4rem;">Anfrage erhalten! ✓</h1>
            <p style="margin: 4px 0 0; opacity: 0.7; font-size: 0.85rem;">${BUSINESS.name}</p>
          </div>
          <div style="background: #f8f6f3; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid rgba(0,0,0,0.08); border-top: none;">
            <p style="margin: 0 0 1rem; font-size: 1rem; line-height: 1.7;">
              Hallo ${name},
            </p>
            <p style="margin: 0 0 1rem; font-size: 0.95rem; color: #4a4845; line-height: 1.7;">
              vielen Dank für Ihre Anfrage! Wir haben alle Details erhalten und
              melden uns <strong style="color: #1a1714;">innerhalb von 24 Stunden</strong> bei Ihnen zurück.
            </p>
            <div style="background: #ffffff; border: 1px solid rgba(0,0,0,0.08); border-radius: 8px; padding: 20px 24px; margin: 1.5rem 0;">
              <p style="margin: 0 0 0.5rem; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: #4a4845;">Ihre Anfrage</p>
              <p style="margin: 0; font-size: 0.9rem; line-height: 1.7;">
                <strong>Leistung:</strong> ${service || "–"}<br>
                <strong>Fläche:</strong> ${area || "–"}<br>
                ${date ? `<strong>Wunschtermin:</strong> ${date}<br>` : ""}
              </p>
            </div>
            <p style="margin: 0 0 0.5rem; font-size: 0.95rem; color: #4a4845; line-height: 1.7;">
              Bei Fragen erreichen Sie uns direkt unter:<br>
              📞 <a href="tel:${BUSINESS.phonePlain}" style="color: #1e4d8c;">${BUSINESS.phone}</a><br>
              ✉️ <a href="mailto:${BUSINESS.email}" style="color: #1e4d8c;">${BUSINESS.email}</a>
            </p>
            <p style="margin: 1.5rem 0 0; font-size: 0.9rem; color: #4a4845;">
              Mit freundlichen Grüßen<br>
              <strong style="color: #1a1714;">${BUSINESS.owner}</strong><br>
              ${BUSINESS.name}
            </p>
          </div>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Resend error:", error);
    return Response.json(
      { error: "E-Mail konnte nicht gesendet werden." },
      { status: 500 }
    );
  }
}
