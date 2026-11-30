/*
 * Типы бонусов. id хранится в базе (не менять), slug — немецкий адрес
 * посадочной страницы /boni/<slug>, остальное — тексты для сайта.
 */
export const BONUS_TYPES = [
  {
    id: "welcome",
    slug: "willkommensbonus",
    label: "Willkommensbonus",
    short: "Willkommen",
    title: "Casino Willkommensbonus",
    intro:
      "Der Willkommensbonus verdoppelt oder verdreifacht deine erste Einzahlung. Entscheidend ist nicht die Höhe, sondern der Umsatz: Wir zeigen dir, welche Angebote sich wirklich auszahlen lassen.",
  },
  {
    id: "no-deposit",
    slug: "ohne-einzahlung",
    label: "Bonus ohne Einzahlung",
    short: "Ohne Einzahlung",
    title: "Casino Bonus ohne Einzahlung",
    intro:
      "Echtgeld oder Freispiele direkt nach der Registrierung, ganz ohne Einzahlung. Ideal, um ein Casino kennenzulernen. Achte auf das Gewinnlimit, das fast immer gilt.",
  },
  {
    id: "free-spins",
    slug: "freispiele",
    label: "Freispiele",
    short: "Freispiele",
    title: "Casino Freispiele",
    intro:
      "Free Spins für beliebte Slots wie Book of Dead oder Sweet Bonanza. Wir listen nur Angebote, bei denen die Gewinne fair umgesetzt werden können oder ganz umsatzfrei sind.",
  },
  {
    id: "cashback",
    slug: "cashback",
    label: "Cashback",
    short: "Cashback",
    title: "Casino Cashback Bonus",
    intro:
      "Ein Teil deiner Verluste kommt zurück, oft wöchentlich und als Echtgeld. Für Stammspieler meist mehr wert als jeder große Willkommensbonus.",
  },
  {
    id: "reload",
    slug: "reload-bonus",
    label: "Reload-Bonus",
    short: "Reload",
    title: "Casino Reload-Bonus",
    intro: "Bonusguthaben auf weitere Einzahlungen, etwa jeden Freitag. Lohnt sich für alle, die regelmäßig spielen.",
  },
  {
    id: "high-roller",
    slug: "high-roller",
    label: "High-Roller-Bonus",
    short: "High Roller",
    title: "High-Roller-Bonus",
    intro:
      "Für hohe Einzahlungen: große Bonusbeträge, höhere Auszahlungslimits und ein persönlicher VIP-Manager. Nur sinnvoll, wenn das Budget wirklich passt.",
  },
] as const;

export type BonusType = (typeof BONUS_TYPES)[number]["id"];

export const PRESET_TAGS = [
  "Schnelle Auszahlung",
  "Ohne Umsatz",
  "Krypto-Casino",
  "GGL-Lizenz",
  "Live Casino",
  "Sportwetten",
  "VIP-Programm",
  "Casino-App",
  "Neu",
  "Kleine Einzahlung",
];

export const PRESET_PAYMENTS = [
  "PayPal",
  "Visa",
  "Mastercard",
  "Klarna",
  "Trustly",
  "SEPA",
  "Paysafecard",
  "Skrill",
  "Neteller",
  "Apple Pay",
  "Bitcoin",
  "Ethereum",
  "USDT",
];

export const POST_CATEGORIES = ["Ratgeber", "Strategie", "News", "Zahlungen", "Verantwortungsvoll spielen"];

export type Casino = {
  id: string;
  slug: string;
  name: string;
  logoUrl: string;
  coverUrl: string;
  accent: string;
  rating: number;
  bonusTitle: string;
  bonusType: BonusType;
  bonusDetails: string;
  wager: string;
  minDeposit: string;
  payoutSpeed: string;
  promoCode: string;
  affiliateUrl: string;
  license: string;
  founded: string;
  tags: string[];
  payments: string[];
  pros: string[];
  cons: string[];
  review: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
  published: boolean;
  order: number;
  updatedAt: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverUrl: string;
  content: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
  date: string;
};

export type Settings = {
  siteName: string;
  tagline: string;
  heroTitle: string;
  heroAccent: string;
  heroText: string;
  announcement: string;
  streamUrl: string;
  discordUrl: string;
  telegramUrl: string;
  contactEmail: string;
  ageGate: boolean;
  footerNote: string;
  seoTitle: string;
  seoDescription: string;
  googleVerification: string;
  homeSeoText: string;
  impressum: string;
  privacy: string;
};

export type Pair = { title: string; text: string };

export type DB = {
  settings: Settings;
  casinos: Casino[];
  posts: Post[];
  /** Изменённые тексты сайта (ключи из lib/texts.ts). Нет ключа — текст по умолчанию */
  texts: Record<string, string>;
  faq: Pair[];
  steps: Pair[];
};

export type StorageMode = "redis" | "file" | "readonly";
