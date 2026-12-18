/*
 * Типы бонусов. id хранится в базе (не менять), slug - немецкий адрес
 * посадочной страницы /boni/<slug>, остальное - тексты для сайта.
 * en - то же для английской версии (/en/bonuses/<en.slug>).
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
    en: {
      slug: "welcome-bonus",
      label: "Welcome Bonus",
      short: "Welcome",
      title: "Casino Welcome Bonus",
      intro:
        "A welcome bonus doubles or triples your first deposit. What matters is not the size but the wagering: we show you which offers you can actually cash out.",
    },
  },
  {
    id: "no-deposit",
    slug: "ohne-einzahlung",
    label: "Bonus ohne Einzahlung",
    short: "Ohne Einzahlung",
    title: "Casino Bonus ohne Einzahlung",
    intro:
      "Echtgeld oder Freispiele direkt nach der Registrierung, ganz ohne Einzahlung. Ideal, um ein Casino kennenzulernen. Achte auf das Gewinnlimit, das fast immer gilt.",
    en: {
      slug: "no-deposit-bonus",
      label: "No Deposit Bonus",
      short: "No Deposit",
      title: "Casino No Deposit Bonus",
      intro:
        "Real money or free spins straight after sign-up, no deposit needed. Ideal for getting to know a casino. Watch out for the win cap, which almost always applies.",
    },
  },
  {
    id: "free-spins",
    slug: "freispiele",
    label: "Freispiele",
    short: "Freispiele",
    title: "Casino Freispiele",
    intro:
      "Free Spins für beliebte Slots wie Book of Dead oder Sweet Bonanza. Wir listen nur Angebote, bei denen die Gewinne fair umgesetzt werden können oder ganz umsatzfrei sind.",
    en: {
      slug: "free-spins",
      label: "Free Spins",
      short: "Free Spins",
      title: "Casino Free Spins",
      intro:
        "Free spins on popular slots like Book of Dead or Sweet Bonanza. We only list offers where winnings can be wagered fairly or are completely wager-free.",
    },
  },
  {
    id: "cashback",
    slug: "cashback",
    label: "Cashback",
    short: "Cashback",
    title: "Casino Cashback Bonus",
    intro:
      "Ein Teil deiner Verluste kommt zurück, oft wöchentlich und als Echtgeld. Für Stammspieler meist mehr wert als jeder große Willkommensbonus.",
    en: {
      slug: "cashback",
      label: "Cashback",
      short: "Cashback",
      title: "Casino Cashback Bonus",
      intro:
        "Part of your losses comes back, often weekly and as real money. For regular players usually worth more than any big welcome bonus.",
    },
  },
  {
    id: "reload",
    slug: "reload-bonus",
    label: "Reload-Bonus",
    short: "Reload",
    title: "Casino Reload-Bonus",
    intro: "Bonusguthaben auf weitere Einzahlungen, etwa jeden Freitag. Lohnt sich für alle, die regelmäßig spielen.",
    en: {
      slug: "reload-bonus",
      label: "Reload Bonus",
      short: "Reload",
      title: "Casino Reload Bonus",
      intro:
        "Bonus funds on further deposits, for example every Friday. Worth it for anyone who plays regularly.",
    },
  },
  {
    id: "high-roller",
    slug: "high-roller",
    label: "High-Roller-Bonus",
    short: "High Roller",
    title: "High-Roller-Bonus",
    intro:
      "Für hohe Einzahlungen: große Bonusbeträge, höhere Auszahlungslimits und ein persönlicher VIP-Manager. Nur sinnvoll, wenn das Budget wirklich passt.",
    en: {
      slug: "high-roller",
      label: "High Roller Bonus",
      short: "High Roller",
      title: "High Roller Bonus",
      intro:
        "For big deposits: large bonus amounts, higher withdrawal limits and a personal VIP manager. Only makes sense if your budget really fits.",
    },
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

/** Готовые переводы тегов и рубрик для английской версии. Свои теги показываются как есть. */
export const TAG_EN: Record<string, string> = {
  "Schnelle Auszahlung": "Fast Payout",
  "Ohne Umsatz": "No Wagering",
  "Krypto-Casino": "Crypto Casino",
  "GGL-Lizenz": "GGL Licence",
  "Live Casino": "Live Casino",
  Sportwetten: "Sports Betting",
  "VIP-Programm": "VIP Programme",
  "Casino-App": "Casino App",
  Neu: "New",
  "Kleine Einzahlung": "Low Deposit",
};

export const CATEGORY_EN: Record<string, string> = {
  Ratgeber: "Guide",
  Strategie: "Strategy",
  News: "News",
  Zahlungen: "Payments",
  "Verantwortungsvoll spielen": "Responsible Gambling",
};

/** Поля казино, у которых есть английская версия */
export const CASINO_EN_FIELDS = [
  "bonusTitle",
  "bonusDetails",
  "wager",
  "minDeposit",
  "payoutSpeed",
  "license",
  "review",
  "seoTitle",
  "seoDescription",
] as const;
export type CasinoEn = Partial<Record<(typeof CASINO_EN_FIELDS)[number], string> & { pros: string[]; cons: string[] }>;

/** Поля статьи, у которых есть английская версия */
export const POST_EN_FIELDS = ["slug", "title", "excerpt", "category", "content", "seoTitle", "seoDescription"] as const;
export type PostEn = Partial<Record<(typeof POST_EN_FIELDS)[number], string>>;

/** Настройки, которые переводятся. Остальные (название, контакты, 18+) общие для обоих языков */
export const SETTINGS_EN_FIELDS = [
  "tagline",
  "heroTitle",
  "heroAccent",
  "heroText",
  "announcement",
  "footerNote",
  "seoTitle",
  "seoDescription",
  "homeSeoText",
  "impressum",
  "privacy",
] as const;
export type SettingsEn = Partial<Record<(typeof SETTINGS_EN_FIELDS)[number], string>>;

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
  /** Английская версия. Пустое поле - берётся немецкое (или автоперевод коротких полей) */
  en?: CasinoEn;
  /** Только при показе на /en: обзор ещё не переведён (страница закрыта от индексации) */
  untranslated?: boolean;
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
  /** Английская версия. Статья есть на /en, только если заполнены заголовок и текст */
  en?: PostEn;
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
  /* Английская версия: то же самое для /en */
  settingsEn: SettingsEn;
  textsEn: Record<string, string>;
  faqEn: Pair[];
  stepsEn: Pair[];
};

export type StorageMode = "redis" | "file" | "readonly";
