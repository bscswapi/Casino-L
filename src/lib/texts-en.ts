import type { Pair } from "./types";

/*
 * Английские тексты сайта по умолчанию (/en). Ключи те же, что в lib/texts.ts.
 * Меняются в админке → «Тексты» → English. Здесь только значения по умолчанию.
 */

const RESPONSIBLE_BODY_EN = `Gambling should be entertainment. As soon as it involves money you actually need for something else, it is time for a break. These rules help you stay in control.

## Five simple rules
- **Set a budget** before you play, and stick to it
- **Never chase losses**: money you have lost is the price of the entertainment
- **Set a time limit** and take regular breaks
- **Don't play** when you are stressed, sad or drunk
- **Gambling is not a source of income** and not a way out of debt

## Warning signs
- You play longer or with more money than planned
- You borrow money to keep playing
- You hide your gambling from family or friends
- You get irritable when you can't play

> If you recognise yourself in any of these points, talk to someone about it. Help is free, anonymous and it works.

## Limits and self-exclusion
Every reputable casino offers deposit, loss and time limits as well as breaks and self-exclusion. At operators licensed in Germany, a cross-operator deposit limit also applies, and you can exclude yourself from all licensed operators at once through the national exclusion system **OASIS**.

## Where to get help
- **BZgA phone counselling**: {phone} (free and anonymous, in German)
- **Online counselling and self-test**: [check-dein-spiel.de](https://www.check-dein-spiel.de)
- **Support services near you**: [spielen-mit-verantwortung.de](https://www.spielen-mit-verantwortung.de)
- **Whitelist of licensed operators**: [GGL](https://www.gluecksspiel-behoerde.de)
- **International help**: [GamCare](https://www.gamcare.org.uk) and [Gamblers Anonymous](https://www.gamblersanonymous.org)`;

export const defaultTextsEn: Record<string, string> = {
  // Общие
  "common.claim": "Claim Bonus",
  "common.review": "Review",
  "common.winner": "Top Pick",
  "common.bonus": "Bonus",
  "common.wager": "Wagering",
  "common.minDeposit": "Min. Deposit",
  "common.minDepositShort": "Min. Dep.",
  "common.payout": "Payout",
  "common.copy": "Copy",
  "common.copied": "Copied",
  "common.noCode": "No code needed",
  "common.offer1": "offer",
  "common.offerMany": "offers",
  "common.all": "All",
  "common.readMore": "Read more",
  "common.terms": "18+ · New customers only · T&Cs apply",
  "common.phone": "0800 1 37 27 00",

  // Шапка
  "header.nav1": "Casinos",
  "header.nav2": "Bonuses",
  "header.nav3": "Guides",
  "header.nav4": "How We Test",
  "header.top": "Top {year}",
  "header.mobileHelp": "Gambling can be addictive. Help: {phone}",

  // Главная
  "home.updated": "Updated {month} · {count} casinos",
  "home.ring": "TESTED WITH REAL MONEY ✦ PAYOUTS TIMED ✦ TERMS CHECKED ✦ RE-RATED MONTHLY ✦",
  "home.btnRanking": "See the Ranking",
  "home.btnBonuses": "View All Bonuses",
  "home.trust": "Independently tested\nLicence verified\n18+ · Play responsibly",
  "home.topEyebrow": "Casino of the Month",
  "home.topNo": "No. 01",
  "home.since": "since {year}",
  "home.readReview": "Read the {name} review",
  "home.stat1": "Casinos tested",
  "home.stat2": "Wager-free bonuses",
  "home.stat3": "With PayPal",
  "home.stat4Value": "Monthly",
  "home.stat4": "Re-tested",
  "home.rankEyebrow": "Casino Comparison",
  "home.rankTitle": "The Best Online Casinos *{year}*",
  "home.rankLead":
    "Ranked by how fast they paid us out, how fair the bonus really is and how they treat players after the deposit.",
  "home.rankBtn": "Full Ranking",
  "home.typesEyebrow": "Find your offer",
  "home.typesTitle": "Casino Bonuses by Type",
  "home.methodEyebrow": "Methodology",
  "home.methodTitle": "How We Test",
  "home.methodLead":
    "Every casino on this site goes through the same four steps. Anyone who fails one of them doesn't make the list.",
  "home.postsEyebrow": "Know before you play",
  "home.postsTitle": "Guides & Strategy",
  "home.postsBtn": "All Articles",
  "home.seoEyebrow": "Guide",
  "home.seoTitle": "Online Casino Guide",
  "home.faqEyebrow": "FAQ",
  "home.faqTitle": "Frequently Asked Questions",
  "home.rgTitle": "Play for fun, not for money",
  "home.rgText":
    "Set a budget before you play and never chase losses. If gambling stops being fun: the BZgA offers free and anonymous counselling on {phone}.",
  "home.rgBtn": "Help & Limits",

  // Рейтинг
  "ranking.sort": "Sort",
  "ranking.sortRank": "Our Ranking",
  "ranking.sortRating": "Rating",
  "ranking.sortPayout": "Fastest Payout",
  "ranking.empty": "There are no casinos for this filter yet.",
  "ranking.more": "Show all {count} casinos",
  "ranking.less": "Show less",

  // /casinos
  "casinos.seoTitle": "Online Casino Comparison {year}: All Operators Tested",
  "casinos.seoDescription":
    "All tested online casinos compared: bonus, wagering requirements, minimum deposit, licence and real payout times. Updated monthly.",
  "casinos.eyebrow": "Updated {month}",
  "casinos.title": "Online Casino *Comparison*",
  "casinos.lead": "{count} casinos, tested with real deposits and timed withdrawals. Filter by what matters to you.",
  "casinos.tableEyebrow": "At a glance",
  "casinos.tableTitle": "Comparison Table",
  "casinos.thCasino": "Casino",
  "casinos.thLicense": "Licence",
  "casinos.thRating": "Rating",

  // Обзор казино
  "casino.seoTitle": "{name} Review {year}: Bonus, Payouts & Experience",
  "casino.crumbHome": "Home",
  "casino.crumbList": "Casino Comparison",
  "casino.rank": "No. {rank} in our ranking",
  "casino.subtitle": "Review & Experience",
  "casino.ourScore": "Our rating",
  "casino.checked": "Checked on {date}",
  "casino.offer": "Exclusive Offer",
  "casino.code": "Bonus code",
  "casino.goTo": "Go to {name}",
  "casino.factType": "Bonus type",
  "casino.factMinDeposit": "Minimum deposit",
  "casino.factPayout": "Payout time",
  "casino.factLicense": "Licence",
  "casino.factFounded": "Founded",
  "casino.terms": "18+ · New customers only · T&Cs apply · Play responsibly",
  "casino.pros": "What we liked",
  "casino.cons": "What to watch out for",
  "casino.payments": "Payment Methods",
  "casino.similar": "More Top Casinos",

  // Бонусы
  "boni.seoTitle": "Casino Bonus Comparison {year}: All Offers Checked",
  "boni.seoDescription":
    "Welcome bonuses, free spins, no deposit bonuses and cashback compared. With real wagering requirements, minimum deposits and payout times.",
  "boni.eyebrow": "Checked offers · {month}",
  "boni.title": "Casino *Bonuses*",
  "boni.lead": "Every offer with the terms that really count: wagering, minimum deposit and how fast you get your money.",
  "boni.empty": "No offers right now. Check back soon.",
  "boni.typeEyebrow": "{count} {offers} · {month}",
  "boni.typeSeoTitle": "{title} {year}: The Best Offers Tested",
  "boni.typeEmpty": "No offers in the “{type}” category right now. Check back soon.",
  "boni.tabsLabel": "Bonus type",

  // Статьи
  "ratgeber.seoTitle": "Casino Guides: Bonuses, Payouts, Slots & Strategy",
  "ratgeber.seoDescription":
    "Clear guides to wagering requirements, payment methods, RTP and responsible gambling. Explained without the small print.",
  "ratgeber.eyebrow": "Know before you play",
  "ratgeber.title": "Casino *Guides*",
  "ratgeber.lead": "Bonus terms, payout times, RTP and responsible gambling, explained in plain language.",
  "ratgeber.empty": "No articles yet.",
  "ratgeber.byline": "{site} Editorial Team",
  "ratgeber.winner": "Our Top Pick",
  "ratgeber.more": "Read more",

  // Ответственная игра
  "responsible.seoTitle": "Responsible Gambling: Limits, Self-Test & Help",
  "responsible.seoDescription":
    "How to recognise problem gambling, how to set limits and where to get free and anonymous help in Germany.",
  "responsible.eyebrow": "Player protection · 18+",
  "responsible.title": "Responsible *Gambling*",
  "responsible.lead": "Limits, warning signs and help: everything you need to know to keep gambling entertaining.",
  "responsible.body": RESPONSIBLE_BODY_EN,
  "responsible.boxLabel": "Free counselling",
  "responsible.call": "Call now",

  // Футер
  "footer.col1": "Explore",
  "footer.linkCasinos": "Casino Comparison",
  "footer.linkBoni": "All Bonuses",
  "footer.linkRatgeber": "Guides",
  "footer.linkMethod": "How We Test",
  "footer.col2": "Bonuses",
  "footer.col3": "Legal",
  "footer.linkResponsible": "Responsible Gambling",
  "footer.linkImpressum": "Legal Notice",
  "footer.linkPrivacy": "Privacy Policy",
  "footer.help1Label": "BZgA ·",
  "footer.help1Text": "check-dein-spiel.de",
  "footer.help2Label": "Free counselling ·",
  "footer.help3Label": "GGL ·",
  "footer.help3Text": "Whitelist of licensed operators",
  "footer.agencyLabel": "Partner network ·",
  "footer.agencyText": "OLIMP Agency",

  // Правовые страницы
  "legal.eyebrow": "Legal",
  "legal.impressumTitle": "Legal Notice",
  "legal.impressumDescription": "Legal notice and provider identification pursuant to § 5 DDG.",
  "legal.privacyTitle": "Privacy",
  "legal.privacySeoTitle": "Privacy Policy",
  "legal.privacyDescription": "Information on the processing of personal data under the GDPR.",
  "legal.germanOnly": "The legally binding version of this page is the German original.",

  // 18+
  "age.title": "Are you at least 18 years old?",
  "age.text": "This website is about real-money gambling. You must be 18 or older to take part.",
  "age.denied": "This website is for adults aged 18 and over only. Help and information: check-dein-spiel.de",
  "age.no": "No",
  "age.yes": "Yes, I'm 18+",

  // 404
  "404.eyebrow": "Error 404",
  "404.title": "This page has *cashed out*",
  "404.text": "The page you are looking for does not exist or has been moved.",
  "404.btn": "To the casino ranking",

  // Переключатель языка
  "lang.label": "Language",
  "lang.untranslated": "This review is not yet available in English, so it is shown in German.",
};

export const defaultFaqEn: Pair[] = [
  {
    title: "How is your casino ranking created?",
    text: "Every casino gets a rating from 0 to 10 across five areas: payout speed, bonus fairness, game selection, support and licence. Payouts count the most because they matter most to players.",
  },
  {
    title: "Are online casinos legal in Germany?",
    text: "Since the 2021 Interstate Treaty on Gambling, operators holding a German GGL licence may offer virtual slot games. You can see which operators are licensed on the official GGL whitelist. We state the licence for every casino in our comparison.",
  },
  {
    title: "What is a bonus without wagering requirements?",
    text: "A bonus you don't have to play through several times first. You can withdraw winnings from it straight away. That is why it is usually worth more than a bigger bonus with 35x wagering.",
  },
  {
    title: "Which payment method gives the fastest withdrawal?",
    text: "In our tests PayPal, Trustly and cryptocurrencies were the fastest, often under an hour. Credit cards and bank transfers usually take one to three working days.",
  },
  {
    title: "Do casinos pay for a good spot in the ranking?",
    text: "No. We earn a commission when you sign up through our links, but a better placement cannot be bought. Casinos that don't pay players get removed, no matter what they pay us.",
  },
];

export const defaultStepsEn: Pair[] = [
  { title: "Real deposit", text: "We sign up like regular players and deposit our own money. No press accounts, no special treatment." },
  { title: "Bonus stress test", text: "We play through the welcome bonus and check every clause: max bet, game weighting, validity, win cap." },
  { title: "Payout with a stopwatch", text: "We request a withdrawal and time it. Verification delays and hidden fees go straight into the rating." },
  { title: "Monthly re-test", text: "Casinos change. We re-test every operator regularly and remove anyone who no longer pays out on time." },
];
