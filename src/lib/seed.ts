import type { Casino, DB, Post, Settings } from "./types";
import { defaultFaq, defaultSteps } from "./texts";
import { defaultFaqEn, defaultStepsEn } from "./texts-en";

/*
 * Демо-контент на немецком. Все казино вымышленные — заказчик заменит их
 * своими через /admin. Ссылки ведут на example.com.
 * Английские переводы демо-контента - в seed-en.ts.
 */

export const defaultImpressum = `## Angaben gemäß § 5 DDG
[Vor- und Nachname / Firma]
[Straße Hausnummer]
[PLZ Ort]
[Land]

## Kontakt
E-Mail: [kontakt@deine-domain.de]

## Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
[Vor- und Nachname, Anschrift wie oben]

## Hinweis zu Partnerlinks
Diese Website enthält Affiliate-Links. Wenn du dich über einen solchen Link bei einem Anbieter registrierst, erhalten wir unter Umständen eine Provision. Für dich entstehen dadurch keine Kosten. Unsere Bewertungen bleiben davon unabhängig.

## Haftung für Links
Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.`;

export const defaultPrivacy = `## 1. Verantwortlicher
Verantwortlich für die Datenverarbeitung auf dieser Website ist die im [Impressum](/impressum) genannte Person bzw. Firma.

## 2. Hosting
Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf der Seiten werden technisch notwendige Daten (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browser) in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und stabilen Betrieb).

## 3. Keine Tracking-Cookies
Wir setzen keine Analyse- oder Werbe-Cookies. Deine Altersbestätigung speichern wir lokal in deinem Browser (Local Storage), damit das Fenster nicht bei jedem Besuch erscheint. Diese Information verlässt dein Gerät nicht.

## 4. Partnerlinks
Klickst du auf einen Bonus-Button, zählen wir den Klick anonym (ohne IP-Adresse oder Cookie) und leiten dich zum Anbieter weiter. Ab dann gilt die Datenschutzerklärung des jeweiligen Casinos.

## 5. Deine Rechte
Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde.

## 6. Kontakt
Fragen zum Datenschutz beantworten wir gern per E-Mail an die im Impressum genannte Adresse.`;

export const defaultHomeSeoText = `## Online Casinos in Deutschland: worauf es wirklich ankommt
Ein gutes Online Casino erkennst du nicht am größten Bonus, sondern daran, wie schnell und zuverlässig es auszahlt. Genau das testen wir: Wir zahlen echtes Geld ein, spielen den Bonus durch und messen die Zeit bis zur Auszahlung.

## Lizenz und Sicherheit
In Deutschland vergibt die Gemeinsame Glücksspielbehörde der Länder (GGL) Lizenzen für virtuelle Automatenspiele. Lizenzierte Anbieter stehen auf der offiziellen Whitelist der GGL und sind an das Spielersperrsystem OASIS angeschlossen. Daneben gibt es Casinos mit EU-Lizenz, zum Beispiel aus Malta (MGA). Bei jedem Casino in unserem Vergleich nennen wir die Lizenz offen.

## Bonusbedingungen richtig lesen
- **Umsatzbedingungen**: Wie oft musst du den Bonus einsetzen, bevor du ihn auszahlen kannst? Alles unter 35x ist fair.
- **Maximaler Einsatz**: Während der Bonusphase gilt oft ein Limit pro Spin, meist 5 €.
- **Gültigkeit**: Viele Boni verfallen nach 7 bis 30 Tagen.
- **Spielgewichtung**: Slots zählen meist zu 100 %, Live-Spiele oft nur zu 10 %.

## Schnelle Auszahlung
E-Wallets wie PayPal oder Skrill und Sofortüberweisung per Trustly sind in unseren Tests am schnellsten. Banküberweisungen dauern meist ein bis drei Werktage. Tipp: Verifiziere dein Konto direkt nach der Registrierung, dann wartest du bei der ersten Auszahlung nicht auf die Prüfung.

## Verantwortungsvoll spielen
Glücksspiel ist Unterhaltung, keine Einnahmequelle. Setze dir vor dem Spielen ein Budget und nutze Einzahlungslimits. Kostenlose und anonyme Hilfe bekommst du bei der BZgA unter 0800 1 37 27 00.`;

export const defaultSettings: Settings = {
  siteName: "Aurum",
  tagline: "Online Casinos im Echtgeld-Test",
  heroTitle: "Online Casinos, die",
  heroAccent: "wirklich auszahlen",
  heroText:
    "Wir zahlen bei jedem Casino echtes Geld ein, spielen den Bonus durch und messen die Auszahlung. So kennst du die Bedingungen, die echten Auszahlungszeiten und alle Haken, bevor du dich anmeldest.",
  announcement: "Neu im November: 3 Casinos neu getestet, 1 Anbieter aus dem Ranking entfernt",
  streamUrl: "",
  discordUrl: "",
  telegramUrl: "",
  contactEmail: "kontakt@example.com",
  ageGate: true,
  footerNote:
    "Werbehinweis: Für Anmeldungen über unsere Links erhalten wir eventuell eine Provision. Das beeinflusst unsere Bewertungen nicht. Glücksspiel kann süchtig machen. Spiele nur mit Geld, dessen Verlust du dir leisten kannst. Teilnahme ab 18 Jahren.",
  seoTitle: "Beste Online Casinos 2026 im Test » Bonus & schnelle Auszahlung",
  seoDescription:
    "Online Casinos mit Echtgeld getestet: Wir vergleichen Bonusbedingungen, Lizenz und Auszahlungsdauer. Aktuelle Casino Boni, Freispiele und Bonus ohne Einzahlung.",
  googleVerification: "",
  homeSeoText: defaultHomeSeoText,
  impressum: defaultImpressum,
  privacy: defaultPrivacy,
};

const now = new Date().toISOString();

function casino(c: Partial<Casino> & Pick<Casino, "id" | "slug" | "name">): Casino {
  return { ...blankCasino, updatedAt: now, ...c };
}

export const blankCasino: Casino = {
  id: "",
  slug: "",
  name: "",
  logoUrl: "",
  coverUrl: "",
  accent: "#c8a15f",
  rating: 8,
  bonusTitle: "",
  bonusType: "welcome",
  bonusDetails: "",
  wager: "35x",
  minDeposit: "20 €",
  payoutSpeed: "< 24 Std.",
  promoCode: "",
  affiliateUrl: "https://example.com",
  license: "Malta (MGA)",
  founded: "",
  tags: [],
  payments: [],
  pros: [],
  cons: [],
  review: "",
  seoTitle: "",
  seoDescription: "",
  featured: false,
  published: true,
  order: 0,
  updatedAt: "",
};

export const blankPost: Post = {
  id: "",
  slug: "",
  title: "",
  excerpt: "",
  category: "Ratgeber",
  coverUrl: "",
  content: "",
  seoTitle: "",
  seoDescription: "",
  published: true,
  date: "",
};

export const seedCasinos: Casino[] = [
  casino({
    id: "c1",
    slug: "aureline",
    name: "Aureline",
    accent: "#e0b35c",
    rating: 9.6,
    bonusTitle: "200 % bis 2.000 € + 150 Freispiele",
    bonusType: "welcome",
    bonusDetails: "Verteilt auf die ersten drei Einzahlungen. Freispiele für Gates of Olympus, 50 pro Tag.",
    wager: "30x",
    minDeposit: "20 €",
    payoutSpeed: "< 10 Min.",
    promoCode: "AURUM200",
    license: "Curaçao",
    founded: "2022",
    tags: ["Schnelle Auszahlung", "Krypto-Casino", "VIP-Programm"],
    payments: ["Visa", "Skrill", "Bitcoin", "Ethereum", "USDT"],
    pros: [
      "Krypto-Auszahlung war in unserem Test nach 7 Minuten da",
      "Klare Bonusbedingungen ohne versteckte Einsatzlimits",
      "Rakeback ab dem ersten Tag",
    ],
    cons: ["3 % Gebühr bei Kartenzahlung", "Live-Chat nur auf Englisch"],
    review:
      "## Unser Fazit\nAureline ist das Casino, das wir Freunden empfehlen. Wir haben **200 € in USDT** eingezahlt, den Willkommensbonus an einem Wochenende umgesetzt und 640 € ausgezahlt. Das Geld war sieben Minuten nach der Anfrage in unserer Wallet.\n\n## Bonusbedingungen\nDer 200-%-Bonus verteilt sich auf drei Einzahlungen. Umgesetzt wird nur der Bonus, und zwar 30-mal. Das liegt unter dem Marktdurchschnitt. Der maximale Einsatz während der Bonusphase beträgt 5 €.\n\n- Mindesteinzahlung: 20 €\n- Bonus 14 Tage gültig\n- Slots zählen zu 100 %, Live-Spiele zu 10 %\n\n## Zahlungsmethoden\nKrypto ist hier die Stärke: Bitcoin, Ethereum und USDT werden sofort gutgeschrieben. Kartenzahlungen funktionieren, kosten aber 3 %.",
    featured: true,
    order: 1,
  }),
  casino({
    id: "c2",
    slug: "velvet-crown",
    name: "Velvet Crown",
    accent: "#b4415a",
    rating: 9.3,
    bonusTitle: "100 % bis 500 € ohne Umsatzbedingungen",
    bonusType: "welcome",
    bonusDetails: "Der Bonus wird als Echtgeld gutgeschrieben. Was du gewinnst, darfst du behalten.",
    wager: "Ohne Umsatz",
    minDeposit: "25 €",
    payoutSpeed: "< 1 Std.",
    license: "Malta (MGA)",
    founded: "2019",
    tags: ["Ohne Umsatz", "Live Casino", "Casino-App"],
    payments: ["PayPal", "Visa", "Mastercard", "Trustly", "SEPA"],
    pros: ["Willkommensbonus ganz ohne Umsatz", "Riesige Live-Casino-Lobby", "Auszahlung per PayPal"],
    cons: ["Kein Krypto", "Verifizierung vor der ersten Auszahlung"],
    review:
      "## Unser Fazit\nVelvet Crown gehört zu den seltenen Casinos, bei denen der Bonus **wirklich geschenktes Geld** ist: kein Umsatz, kein gesperrtes Guthaben. Dazu eine der besten Live-Casino-Lobbys, die wir getestet haben.\n\n## Auszahlung\nVor der ersten Auszahlung wurde unser Konto verifiziert, das hat 40 Minuten gedauert. Danach kamen PayPal-Auszahlungen in unter einer Stunde an.",
    featured: true,
    order: 2,
  }),
  casino({
    id: "c3",
    slug: "nordlys-spins",
    name: "Nordlys Spins",
    accent: "#4fb6b0",
    rating: 9.0,
    bonusTitle: "50 Freispiele ohne Einzahlung",
    bonusType: "no-deposit",
    bonusDetails: "Registrieren, E-Mail bestätigen, und die Freispiele für Book of Dead sind sofort da.",
    wager: "40x",
    minDeposit: "10 €",
    payoutSpeed: "< 6 Std.",
    promoCode: "NORD50",
    license: "Malta (MGA)",
    founded: "2023",
    tags: ["Kleine Einzahlung", "Neu", "Live Casino"],
    payments: ["Paysafecard", "Skrill", "Trustly", "Visa"],
    pros: ["Echte Freispiele ohne Einzahlung", "Nur 10 € Mindesteinzahlung", "Freundlicher deutscher Support"],
    cons: ["Gewinne aus den Freispielen auf 100 € begrenzt"],
    review:
      "## Unser Fazit\nIdeal zum Ausprobieren, bevor du Geld einzahlst. Die 50 Freispiele ohne Einzahlung sind echt und die Bedingungen verständlich.\n\n> Gewinne aus den Freispielen ohne Einzahlung sind auf 100 € begrenzt. Lies das, bevor du startest.",
    order: 3,
  }),
  casino({
    id: "c4",
    slug: "emberhall",
    name: "Emberhall",
    accent: "#e2703a",
    rating: 8.8,
    bonusTitle: "25 % Cashback jede Woche",
    bonusType: "cashback",
    bonusDetails: "Jeden Montag auf deine Nettoverluste der Vorwoche. Das Cashback ist Echtgeld.",
    wager: "1x",
    minDeposit: "20 €",
    payoutSpeed: "< 2 Std.",
    promoCode: "EMBER25",
    license: "Curaçao",
    founded: "2021",
    tags: ["Schnelle Auszahlung", "Sportwetten", "Krypto-Casino"],
    payments: ["Visa", "Apple Pay", "Bitcoin", "Ethereum", "USDT"],
    pros: ["Höchstes Cashback in unserem Vergleich", "Casino und Sportwetten in einem Konto"],
    cons: ["Willkommensbonus nur durchschnittlich", "Unübersichtliche Oberfläche"],
    review:
      "## Unser Fazit\nEmberhall ist für Stammspieler gemacht. Lass den Willkommensbonus links liegen und nimm das Cashback: 25 % zurück, jede Woche, als Echtgeld.",
    order: 4,
  }),
  casino({
    id: "c5",
    slug: "monarch-reels",
    name: "Monarch Reels",
    accent: "#8a6bd8",
    rating: 8.6,
    bonusTitle: "VIP-Bonus bis 10.000 €",
    bonusType: "high-roller",
    bonusDetails: "Ab einer ersten Einzahlung von 1.000 €. Persönlicher VIP-Manager ab dem ersten Tag.",
    wager: "25x",
    minDeposit: "1.000 €",
    payoutSpeed: "< 1 Std.",
    license: "Curaçao",
    founded: "2020",
    tags: ["VIP-Programm", "Schnelle Auszahlung", "Krypto-Casino"],
    payments: ["Bitcoin", "Ethereum", "USDT", "SEPA"],
    pros: ["Hohe Auszahlungslimits", "Schnelle VIP-Auszahlungen", "Niedriger Umsatz für die Bonushöhe"],
    cons: ["Nur bei hohen Einzahlungen sinnvoll"],
    review:
      "## Unser Fazit\nFür High Roller gebaut. Das Auszahlungslimit beginnt bei 50.000 € pro Tag, unsere Testauszahlung war nach 22 Minuten da.",
    order: 5,
  }),
  casino({
    id: "c6",
    slug: "oakwood-ace",
    name: "Oakwood Ace",
    accent: "#6f9a5a",
    rating: 8.3,
    bonusTitle: "50 % Reload-Bonus jeden Freitag",
    bonusType: "reload",
    bonusDetails: "Bis zu 300 € jeden Freitag, dazu 30 Freispiele.",
    wager: "35x",
    minDeposit: "20 €",
    payoutSpeed: "< 24 Std.",
    promoCode: "FREITAG50",
    license: "GGL (Deutschland)",
    founded: "2018",
    tags: ["GGL-Lizenz", "Casino-App"],
    payments: ["PayPal", "Visa", "Mastercard", "Klarna", "Paysafecard"],
    pros: ["Deutsche GGL-Lizenz und OASIS-Anbindung", "Zuverlässiger Wochenbonus", "PayPal und Klarna"],
    cons: ["Auszahlung kann einen Tag dauern", "Gesetzliches Einsatzlimit von 1 € pro Spin"],
    review:
      "## Unser Fazit\nSolide, in Deutschland lizenziert und etwas langsam. Ein gutes Zweitkonto für den Reload-Bonus am Wochenende.\n\n## Deutsche Lizenz\nOakwood Ace steht auf der Whitelist der GGL. Damit gelten die deutschen Regeln: 1 € maximaler Einsatz pro Spin, 5 Sekunden pro Spielrunde und ein anbieterübergreifendes Einzahlungslimit.",
    order: 6,
  }),
  casino({
    id: "c7",
    slug: "lunaro",
    name: "Lunaro",
    accent: "#5b7fd6",
    rating: 8.1,
    bonusTitle: "200 Freispiele auf die erste Einzahlung",
    bonusType: "free-spins",
    bonusDetails: "20 Freispiele pro Tag, zehn Tage lang, für Sweet Bonanza.",
    wager: "Ohne Umsatz",
    minDeposit: "20 €",
    payoutSpeed: "< 12 Std.",
    promoCode: "MOND200",
    license: "Curaçao",
    founded: "2024",
    tags: ["Ohne Umsatz", "Neu", "Krypto-Casino"],
    payments: ["Visa", "Skrill", "Bitcoin", "USDT"],
    pros: ["Umsatzfreie Freispiele", "Modernes, übersichtliches Design"],
    cons: ["Neue Marke, noch kurze Erfahrungswerte"],
    review:
      "## Unser Fazit\nSeit 2024 am Markt und zahlt bisher pünktlich aus. Die 200 umsatzfreien Freispiele sind einen Blick wert.",
    order: 7,
  }),
  casino({
    id: "c8",
    slug: "silverfjord",
    name: "Silverfjord",
    accent: "#9aa7b4",
    rating: 7.8,
    bonusTitle: "100 % bis 500 € + 100 Freispiele",
    bonusType: "welcome",
    bonusDetails: "Bonus auf die erste Einzahlung. Freispiele für Big Bass Bonanza.",
    wager: "40x",
    minDeposit: "15 €",
    payoutSpeed: "1–3 Tage",
    license: "Malta (MGA)",
    founded: "2020",
    tags: ["Kleine Einzahlung", "Sportwetten"],
    payments: ["Visa", "Mastercard", "Skrill", "Paysafecard", "SEPA"],
    pros: ["Nur 15 € Mindesteinzahlung", "Große Spielauswahl"],
    cons: ["Banküberweisungen dauern lange", "Höherer Umsatz"],
    review:
      "## Unser Fazit\nIn Ordnung für gelegentliches Spielen mit kleinen Einsätzen. Auszahlungen aufs Bankkonto am selben Tag solltest du nicht erwarten.",
    order: 8,
  }),
];

function post(p: Partial<Post> & Pick<Post, "id" | "slug" | "title">): Post {
  return { ...blankPost, ...p };
}

export const seedPosts: Post[] = [
  post({
    id: "p1",
    slug: "umsatzbedingungen-erklaert",
    title: "Umsatzbedingungen einfach erklärt",
    excerpt: "Was 35x wirklich bedeutet, wie du es in zehn Sekunden ausrechnest und welche drei Klauseln einen Bonus wertlos machen.",
    category: "Ratgeber",
    date: "2026-11-10",
    content:
      "Die Umsatzbedingung sagt dir, wie oft du Bonusgeld einsetzen musst, bevor du es auszahlen kannst. Ein Bonus von 100 € mit 35x Umsatz bedeutet **3.500 € Einsätze**.\n\n## Der Zehn-Sekunden-Check\nMultipliziere den Bonus mit dem Umsatzfaktor. Frag dich dann, ob du so viel ohnehin setzen würdest. Wenn nicht, ist der Bonus nichts für dich.\n\n## Darauf musst du achten\n- **Maximaler Einsatz** während der Bonusphase, oft 5 €\n- **Spielgewichtung**: Live-Spiele und Blackjack zählen oft nur 10 % oder weniger\n- **Gewinnlimit** bei Boni ohne Einzahlung\n\n## Wann du auf den Bonus verzichten solltest\nWenn du vor allem an Live-Tischen spielst, ist ein umsatzfreies Cashback fast immer mehr wert als ein großer Einzahlungsbonus.",
  }),
  post({
    id: "p2",
    slug: "schnelle-auszahlung-zahlungsmethoden",
    title: "Schnelle Auszahlung: welche Zahlungsmethode gewinnt",
    excerpt: "Wir haben 120 Auszahlungen in 27 Casinos gestoppt. Das kam zuerst an.",
    category: "Zahlungen",
    date: "2026-11-03",
    content:
      "Bei 120 gestoppten Auszahlungen lagen E-Wallets und Krypto klar vorn. PayPal brauchte im Mittel **38 Minuten**, Trustly 52 Minuten. Kreditkarten-Auszahlungen dauerten im Schnitt 2,4 Tage.\n\n## PayPal, Trustly oder Krypto?\nPayPal ist in Deutschland die bequemste Wahl und vor allem bei GGL-lizenzierten Casinos verbreitet. Krypto war am schnellsten, wird aber nur von Casinos mit Auslandslizenz angeboten.\n\n## Der Faktor Verifizierung\nDie größte Verzögerung war nie die Zahlungsmethode, sondern die erste Identitätsprüfung. Verifiziere dein Konto, bevor du dein Geld brauchst.",
  }),
  post({
    id: "p3",
    slug: "rtp-und-volatilitaet",
    title: "RTP und Volatilität: der passende Slot für dein Budget",
    excerpt: "Zwei Slots mit gleichem RTP können sich völlig unterschiedlich anfühlen. Die Volatilität ist der Grund.",
    category: "Strategie",
    date: "2026-10-27",
    content:
      "Der RTP (Return to Player) ist der Anteil der Einsätze, den ein Slot langfristig zurückzahlt. Ein Slot mit 96 % RTP zahlt pro 100 € Einsatz 96 € zurück, und zwar **über Millionen von Spins**, nicht in deiner Session.\n\n## Volatilität\nHoch volatile Slots zahlen selten, dafür viel. Niedrig volatile Slots zahlen oft und wenig. Mit kleinem Budget hält dich niedrige Volatilität länger im Spiel.\n\n## RTP im Spiel prüfen\nViele Slots gibt es in mehreren RTP-Versionen. Öffne die Spielinfo und prüfe, welche Version dein Casino anbietet.",
  }),
  post({
    id: "p4",
    slug: "limits-setzen",
    title: "Limits setzen, bevor du spielst",
    excerpt: "Einzahlungslimits, Pausen und Selbstsperre: Diese Werkzeuge muss dir jedes seriöse Casino anbieten.",
    category: "Verantwortungsvoll spielen",
    date: "2026-10-20",
    content:
      "Glücksspiel soll Unterhaltung sein, nie eine Möglichkeit, Geld zu verdienen. Jedes Casino in unserem Vergleich bietet Werkzeuge, damit das so bleibt.\n\n- **Einzahlungslimits**: täglich, wöchentlich oder monatlich\n- **Reality Check**: eine Erinnerung, wie lange du schon spielst\n- **Pause und Selbstsperre**: von 24 Stunden bis dauerhaft, in Deutschland auch über das Sperrsystem OASIS\n\nWenn Glücksspiel keinen Spaß mehr macht, sprich mit jemandem. Kostenlose und anonyme Hilfe bekommst du bei der BZgA unter 0800 1 37 27 00 und auf [check-dein-spiel.de](https://www.check-dein-spiel.de).",
  }),
];

export function seedDB(): DB {
  return structuredClone({
    settings: defaultSettings,
    casinos: seedCasinos,
    posts: seedPosts,
    texts: {},
    faq: defaultFaq,
    steps: defaultSteps,
    settingsEn: {},
    textsEn: {},
    faqEn: defaultFaqEn,
    stepsEn: defaultStepsEn,
  });
}
