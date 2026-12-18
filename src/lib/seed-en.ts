import type { CasinoEn, PostEn, SettingsEn } from "./types";

/*
 * Английская версия по умолчанию.
 *
 * defaultSettingsEn - тексты главной для /en, пока в админке не заполнено своё.
 * seedCasinosEn / seedPostsEn - переводы демо-казино и демо-статей (по id).
 * Перевод поля подставляется, только если немецкий текст этого поля
 * не менялся с демо-версии (иначе перевод был бы о другом).
 */

export const defaultHomeSeoTextEn = `## Online casinos in Germany: what really matters
You don't recognise a good online casino by the biggest bonus, but by how quickly and reliably it pays out. That is exactly what we test: we deposit real money, play through the bonus and time the withdrawal.

## Licence and safety
In Germany, the Joint Gambling Authority of the German States (GGL) issues licences for virtual slot games. Licensed operators appear on the official GGL whitelist and are connected to the OASIS player exclusion system. There are also casinos with an EU licence, for example from Malta (MGA). We openly state the licence of every casino in our comparison.

## Reading bonus terms correctly
- **Wagering requirements**: how many times do you have to play through the bonus before you can withdraw it? Anything under 35x is fair.
- **Maximum bet**: during the bonus phase there is often a limit per spin, usually €5.
- **Validity**: many bonuses expire after 7 to 30 days.
- **Game weighting**: slots usually count 100%, live games often only 10%.

## Fast payouts
E-wallets like PayPal or Skrill and instant bank transfer via Trustly were the fastest in our tests. Bank transfers usually take one to three working days. Tip: verify your account right after signing up, so you don't wait for the check on your first withdrawal.

## Play responsibly
Gambling is entertainment, not a source of income. Set yourself a budget before you play and use deposit limits. Free and anonymous help is available from the BZgA on 0800 1 37 27 00.`;

export const defaultSettingsEn: Required<SettingsEn> = {
  tagline: "Online casinos tested with real money",
  heroTitle: "Online casinos that",
  heroAccent: "actually pay out",
  heroText:
    "We deposit real money at every casino, play through the bonus and time the payout. So you know the terms, the real withdrawal times and every catch before you sign up.",
  announcement: "",
  footerNote:
    "Advertising notice: we may receive a commission for sign-ups through our links. This does not affect our ratings. Gambling can be addictive. Only play with money you can afford to lose. 18+ only.",
  seoTitle: "Best Online Casinos Tested with Real Money: Bonuses & Payouts",
  seoDescription:
    "We test online casinos with real money and compare bonuses, licences, wagering requirements and payout times. Discover current casino bonuses and free spins.",
  homeSeoText: defaultHomeSeoTextEn,
  // Impressum и Datenschutz без перевода показываются на немецком
  impressum: "",
  privacy: "",
};

export const seedCasinosEn: Record<string, CasinoEn> = {
  c1: {
    bonusTitle: "200% up to €2,000 + 150 free spins",
    bonusDetails: "Spread over the first three deposits. Free spins on Gates of Olympus, 50 per day.",
    pros: [
      "Crypto withdrawal arrived after 7 minutes in our test",
      "Clear bonus terms with no hidden bet limits",
      "Rakeback from day one",
    ],
    cons: ["3% fee on card payments", "Live chat in English only"],
    review:
      "## Our verdict\nAureline is the casino we recommend to friends. We deposited **€200 in USDT**, cleared the welcome bonus over a weekend and withdrew €640. The money was in our wallet seven minutes after the request.\n\n## Bonus terms\nThe 200% bonus is spread over three deposits. Only the bonus has to be wagered, 30 times. That is below the market average. The maximum bet during the bonus phase is €5.\n\n- Minimum deposit: €20\n- Bonus valid for 14 days\n- Slots count 100%, live games 10%\n\n## Payment methods\nCrypto is the strength here: Bitcoin, Ethereum and USDT are credited instantly. Card payments work but cost 3%.",
  },
  c2: {
    bonusTitle: "100% up to €500 with no wagering",
    bonusDetails: "The bonus is credited as real money. Whatever you win, you keep.",
    pros: ["Welcome bonus with no wagering at all", "Huge live casino lobby", "Withdrawals via PayPal"],
    cons: ["No crypto", "Verification before the first withdrawal"],
    review:
      "## Our verdict\nVelvet Crown is one of the rare casinos where the bonus is **genuinely free money**: no wagering, no locked balance. Plus one of the best live casino lobbies we have tested.\n\n## Withdrawals\nOur account was verified before the first withdrawal, which took 40 minutes. After that, PayPal withdrawals arrived in under an hour.",
  },
  c3: {
    bonusTitle: "50 free spins, no deposit",
    bonusDetails: "Sign up, confirm your email and the free spins for Book of Dead are there instantly.",
    pros: ["Real free spins without a deposit", "Only €10 minimum deposit", "Friendly German-speaking support"],
    cons: ["Winnings from the free spins capped at €100"],
    review:
      "## Our verdict\nIdeal for trying out before you deposit money. The 50 no-deposit free spins are real and the terms are easy to understand.\n\n> Winnings from the no-deposit free spins are capped at €100. Read this before you start.",
  },
  c4: {
    bonusTitle: "25% cashback every week",
    bonusDetails: "Every Monday on your net losses from the previous week. The cashback is real money.",
    pros: ["Highest cashback in our comparison", "Casino and sports betting in one account"],
    cons: ["Welcome bonus only average", "Cluttered interface"],
    review:
      "## Our verdict\nEmberhall is made for regular players. Skip the welcome bonus and take the cashback: 25% back, every week, as real money.",
  },
  c5: {
    bonusTitle: "VIP bonus up to €10,000",
    bonusDetails: "From a first deposit of €1,000. Personal VIP manager from day one.",
    pros: ["High withdrawal limits", "Fast VIP payouts", "Low wagering for the bonus size"],
    cons: ["Only worth it for large deposits"],
    review:
      "## Our verdict\nBuilt for high rollers. The withdrawal limit starts at €50,000 per day, and our test withdrawal arrived after 22 minutes.",
  },
  c6: {
    bonusTitle: "50% reload bonus every Friday",
    bonusDetails: "Up to €300 every Friday, plus 30 free spins.",
    pros: ["German GGL licence and OASIS connection", "Reliable weekly bonus", "PayPal and Klarna"],
    cons: ["Withdrawals can take a day", "Legal bet limit of €1 per spin"],
    review:
      "## Our verdict\nSolid, licensed in Germany and a little slow. A good second account for the weekend reload bonus.\n\n## German licence\nOakwood Ace is on the GGL whitelist. That means German rules apply: a maximum bet of €1 per spin, 5 seconds per game round and a cross-operator deposit limit.",
  },
  c7: {
    bonusTitle: "200 free spins on your first deposit",
    bonusDetails: "20 free spins per day for ten days, on Sweet Bonanza.",
    pros: ["Wager-free free spins", "Modern, clean design"],
    cons: ["New brand with little track record so far"],
    review:
      "## Our verdict\nOn the market since 2024 and paying out on time so far. The 200 wager-free free spins are worth a look.",
  },
  c8: {
    bonusTitle: "100% up to €500 + 100 free spins",
    bonusDetails: "Bonus on the first deposit. Free spins on Big Bass Bonanza.",
    pros: ["Only €15 minimum deposit", "Large game selection"],
    cons: ["Bank transfers take a long time", "Higher wagering"],
    review:
      "## Our verdict\nFine for occasional play with small stakes. Don't expect same-day withdrawals to your bank account.",
  },
};

export const seedPostsEn: Record<string, PostEn> = {
  p1: {
    slug: "wagering-requirements-explained",
    title: "Wagering Requirements Explained Simply",
    excerpt: "What 35x really means, how to work it out in ten seconds and which three clauses make a bonus worthless.",
    content:
      "The wagering requirement tells you how many times you have to bet bonus money before you can withdraw it. A €100 bonus with 35x wagering means **€3,500 in bets**.\n\n## The ten-second check\nMultiply the bonus by the wagering factor. Then ask yourself whether you would bet that much anyway. If not, the bonus is not for you.\n\n## What to watch out for\n- **Maximum bet** during the bonus phase, often €5\n- **Game weighting**: live games and blackjack often count only 10% or less\n- **Win cap** on no deposit bonuses\n\n## When to skip the bonus\nIf you mostly play at live tables, wager-free cashback is almost always worth more than a big deposit bonus.",
  },
  p2: {
    slug: "fast-payout-payment-methods",
    title: "Fast Payouts: Which Payment Method Wins",
    excerpt: "We timed 120 withdrawals at 27 casinos. This is what arrived first.",
    content:
      "Across 120 timed withdrawals, e-wallets and crypto were clearly ahead. PayPal took **38 minutes** on average, Trustly 52 minutes. Credit card withdrawals took 2.4 days on average.\n\n## PayPal, Trustly or crypto?\nPayPal is the most convenient choice in Germany and is especially common at GGL-licensed casinos. Crypto was the fastest, but is only offered by casinos with a foreign licence.\n\n## The verification factor\nThe biggest delay was never the payment method but the first identity check. Verify your account before you need your money.",
  },
  p3: {
    slug: "rtp-and-volatility",
    title: "RTP and Volatility: The Right Slot for Your Budget",
    excerpt: "Two slots with the same RTP can feel completely different. Volatility is the reason.",
    content:
      "RTP (Return to Player) is the share of bets a slot pays back over the long run. A slot with 96% RTP pays back €96 for every €100 wagered, and that is **over millions of spins**, not in your session.\n\n## Volatility\nHigh-volatility slots pay rarely but big. Low-volatility slots pay often but small. With a small budget, low volatility keeps you in the game longer.\n\n## Check the RTP in the game\nMany slots come in several RTP versions. Open the game info and check which version your casino offers.",
  },
  p4: {
    slug: "set-limits",
    title: "Set Limits Before You Play",
    excerpt: "Deposit limits, breaks and self-exclusion: every reputable casino has to offer you these tools.",
    content:
      "Gambling should be entertainment, never a way to make money. Every casino in our comparison offers tools to keep it that way.\n\n- **Deposit limits**: daily, weekly or monthly\n- **Reality check**: a reminder of how long you have been playing\n- **Break and self-exclusion**: from 24 hours to permanent, in Germany also via the OASIS exclusion system\n\nIf gambling stops being fun, talk to someone. Free and anonymous help is available from the BZgA on 0800 1 37 27 00 and at [check-dein-spiel.de](https://www.check-dein-spiel.de).",
  },
};
