// ============================================================
// WEBSIGHT — MALER-DEMO CONSTANTS
// Alle Inhalte sind Platzhalter — mit echten Kundendaten ersetzen
// ============================================================

export const BUSINESS = {
  name: "[FIRMENNAME] Malerbetrieb",
  shortName: "[FIRMENNAME]",
  tagline: "Qualität, die man sieht.",
  claim: "Handwerk aus der Region — für die Region.",
  phone: "[TEL]",
  phonePlain: "[TEL_OHNE_LEERZEICHEN]",
  email: "[EMAIL]",
  address: "[STRASSE], [PLZ] [ORT]",
  street: "[STRASSE]",
  zip: "[PLZ]",
  city: "[ORT]",
  since: "[JAHR]",
  rating: "[BEWERTUNG]",
  reviewCount: "[ANZAHL]",
  projectCount: "[ANZAHL_PROJEKTE]+",
  owner: "[NAME], Malermeister",
  hours: "Mo–Fr 7–17 Uhr",
  googleMapsUrl: "[GOOGLE_MAPS_LINK]",
  whatsapp: "[TEL_OHNE_LEERZEICHEN]",
};

// ============================================================
// IMAGES — Unsplash-Platzhalter, durch echte Kundenfotos ersetzen
// ============================================================
export const IMAGES = {
  hero: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?auto=format&fit=crop&w=1920&q=80",
  project1:
    "https://images.unsplash.com/photo-1581244534578-9b97d90a54ef?auto=format&fit=crop&w=800&q=80",
  project2:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  project3:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  about:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
};

// ============================================================
// SERVICES — 6 Leistungen
// ============================================================
export const SERVICES = [
  {
    id: "innenraum",
    icon: "🖌️",
    category: "Innen",
    name: "Innenraumgestaltung",
    description:
      "Professionelles Streichen und Tapezieren für Wohn- und Gewerberäume. Von der Farbberatung bis zur fertigen Wand.",
    tags: ["Streichen", "Tapezieren", "Farbberatung"],
  },
  {
    id: "aussenanstrich",
    icon: "🏠",
    category: "Außen",
    name: "Außenanstrich",
    description:
      "Langlebiger Fassadenanstrich und Schutz für Fensterrahmen, Holzwerk und Außenwände.",
    tags: ["Fassade", "Fensterrahmen", "Wetterschutz"],
  },
  {
    id: "bodenbelag",
    icon: "🪵",
    category: "Boden",
    name: "Bodenbelagsarbeiten",
    description:
      "Verlegung von Laminat, Parkett, Vinylboden und Teppich — sauber, präzise und termingerecht.",
    tags: ["Laminat", "Parkett", "Vinyl"],
  },
  {
    id: "putz",
    icon: "🔧",
    category: "Putz",
    name: "Putzarbeiten",
    description:
      "Innen- und Außenputz, Glättputz und Renovierungsputz. Für glatte Wände und langlebige Oberflächen.",
    tags: ["Innenputz", "Außenputz", "Renovierung"],
  },
  {
    id: "waermedaemmung",
    icon: "🌡️",
    category: "WDVS",
    name: "Wärmedämmung",
    description:
      "Energieeffiziente Fassadendämmung (WDVS) — spart Heizkosten und wertet Ihre Immobilie auf.",
    tags: ["WDVS", "Energiesparen", "KfW-fähig"],
  },
  {
    id: "trockenbau",
    icon: "🏗️",
    category: "Ausbau",
    name: "Trockenbau",
    description:
      "Wände, Decken und Raumteiler aus Gipskarton — schnell, sauber und flexibel gestaltbar.",
    tags: ["Gipskarton", "Akustik", "Raumteiler"],
  },
];

// ============================================================
// USPs — Warum wir
// ============================================================
export const USPS = [
  {
    icon: "✅",
    headline: "Festpreisangebot",
    description:
      "Kein böses Erwachen: Sie erhalten vor Beginn ein verbindliches Festpreisangebot — keine versteckten Kosten.",
  },
  {
    icon: "📅",
    headline: "Terminzuverlässigkeit",
    description:
      "Wir erscheinen pünktlich und halten Fristen ein. Ihr Projekt wird termingerecht abgeschlossen.",
  },
  {
    icon: "🧹",
    headline: "Sauber & ordentlich",
    description:
      "Wir schützen Ihre Möbel und hinterlassen die Baustelle täglich besenrein.",
  },
  {
    icon: "📍",
    headline: "Regional & persönlich",
    description:
      "Als lokaler Betrieb kennen wir die Region und sind schnell für Sie da — kein anonymes Großunternehmen.",
  },
];

// ============================================================
// PROJECTS — 3 Referenzprojekte
// ============================================================
export const PROJECTS = [
  {
    id: "projekt-1",
    image: IMAGES.project1,
    type: "Innenraumgestaltung",
    location: "[ORT]",
    description: "Komplette Neugestaltung eines Wohnzimmers — Wandfarbe, Decke und Sockelleisten.",
  },
  {
    id: "projekt-2",
    image: IMAGES.project2,
    type: "Außenanstrich",
    location: "[ORT]",
    description: "Fassadensanierung und neuer Außenanstrich für ein Einfamilienhaus.",
  },
  {
    id: "projekt-3",
    image: IMAGES.project3,
    type: "Wärmedämmung & Putz",
    location: "[ORT]",
    description: "WDVS-Dämmung mit Silikonharzputz — energieeffizient und optisch wertvoll.",
  },
];

// ============================================================
// PROCESS — 3 Schritte
// ============================================================
export const PROCESS = [
  {
    step: 1,
    title: "Anfrage stellen",
    description:
      "Füllen Sie unser kurzes Formular aus oder rufen Sie direkt an. Wir melden uns innerhalb von 24 Stunden.",
  },
  {
    step: 2,
    title: "Angebot erhalten",
    description:
      "Nach einem kurzen Vor-Ort-Termin erhalten Sie ein kostenloses Festpreisangebot — transparent und verbindlich.",
  },
  {
    step: 3,
    title: "Fertig & zufrieden",
    description:
      "Unser Team erledigt die Arbeit sauber und pünktlich. Am Ende nehmen wir gemeinsam ab.",
  },
];

// ============================================================
// REVIEWS — 3 Google-Bewertungen
// ============================================================
export const REVIEWS = [
  {
    text: "Absolut top! Das Team war pünktlich, sauber und das Ergebnis hat unsere Erwartungen übertroffen. Unser Wohnzimmer sieht aus wie neu. Sehr empfehlenswert!",
    author: "Sabine M.",
    location: "[ORT]",
    rating: 5,
    date: "März 2025",
    service: "Innenraumgestaltung",
  },
  {
    text: "Wir haben unsere Fassade neu streichen lassen — professionelle Arbeit, faires Festpreisangebot und keine unangenehmen Überraschungen. Gerne wieder!",
    author: "Thomas K.",
    location: "[ORT]",
    rating: 5,
    date: "Januar 2025",
    service: "Außenanstrich",
  },
  {
    text: "Schnelle Reaktionszeit, saubere Arbeit und der Termin wurde exakt eingehalten. Genau so stellt man sich einen zuverlässigen Handwerksbetrieb vor.",
    author: "Maria und Peter S.",
    location: "[ORT]",
    rating: 5,
    date: "November 2024",
    service: "Trockenbau",
  },
];

// ============================================================
// TRUST BAR — 4 Trust-Items
// ============================================================
export const TRUST_ITEMS = [
  {
    icon: "⭐",
    value: `${BUSINESS.rating}`,
    label: "Google Bewertung",
  },
  {
    icon: "🏗️",
    value: BUSINESS.projectCount,
    label: "abgeschlossene Projekte",
  },
  {
    icon: "📅",
    value: `Seit ${BUSINESS.since}`,
    label: "in der Region",
  },
  {
    icon: "🏅",
    value: "Meisterbetrieb",
    label: "zertifiziert",
  },
];

// ============================================================
// FORM — Leistungsoptionen für Schritt 1
// ============================================================
export const SERVICE_OPTIONS = [
  { value: "innenraum", label: "Innenraum", icon: "🖌️" },
  { value: "aussenanstrich", label: "Außenanstrich", icon: "🏠" },
  { value: "bodenbelag", label: "Bodenbelag", icon: "🪵" },
  { value: "putz", label: "Putz", icon: "🔧" },
  { value: "waermedaemmung", label: "Wärmedämmung", icon: "🌡️" },
  { value: "trockenbau", label: "Trockenbau", icon: "🏗️" },
  { value: "sonstiges", label: "Sonstiges", icon: "💬" },
];

export const AREA_OPTIONS = [
  { value: "unter-20", label: "bis 20 m²" },
  { value: "20-50", label: "20 – 50 m²" },
  { value: "50-100", label: "50 – 100 m²" },
  { value: "100-200", label: "100 – 200 m²" },
  { value: "ueber-200", label: "über 200 m²" },
  { value: "unbekannt", label: "Noch nicht sicher" },
];

// ============================================================
// FOOTER NAV — Leistungslinks
// ============================================================
export const FOOTER_SERVICES = [
  "Innenraumgestaltung",
  "Außenanstrich",
  "Bodenbelagsarbeiten",
  "Putzarbeiten",
  "Wärmedämmung",
  "Trockenbau",
];
