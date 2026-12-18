import type { Lang } from "./i18n";
import { defaultFaqEn, defaultStepsEn, defaultTextsEn } from "./texts-en";
import { BONUS_TYPES, type BonusType, type Pair } from "./types";

export type { Pair };

/*
 * Все тексты сайта, которые редактируются в админке → «Тексты».
 * key — ключ в базе (не менять), label — подпись в админке, def — текст по умолчанию.
 * Английские тексты по умолчанию - в lib/texts-en.ts (те же ключи).
 *
 * В текстах можно писать подстановки: {year} {month} {site} {phone}
 * (и те, что указаны в hint у конкретного поля).
 * *Звёздочки* в заголовках делают слово золотым.
 */

type FieldDef = { key: string; label: string; def: string; rows?: number; hint?: string; md?: boolean };
type GroupDef = { id: string; title: string; hint?: string; fields: readonly FieldDef[] };

const RESPONSIBLE_BODY = `Glücksspiel soll unterhalten. Sobald es um Geld geht, das du eigentlich für etwas anderes brauchst, ist es Zeit für eine Pause. Diese Regeln helfen dir, die Kontrolle zu behalten.

## Fünf einfache Regeln
- **Budget festlegen**, bevor du spielst, und dich daran halten
- **Nie Verlusten hinterherjagen**: Verlorenes Geld ist der Preis für die Unterhaltung
- **Zeitlimit setzen** und regelmäßig Pausen machen
- **Nicht spielen**, wenn du gestresst, traurig oder alkoholisiert bist
- **Glücksspiel ist keine Einnahmequelle** und kein Weg aus Schulden

## Warnsignale
- Du spielst länger oder mit mehr Geld als geplant
- Du leihst dir Geld, um weiterzuspielen
- Du verheimlichst dein Spielen vor Familie oder Freunden
- Du bist gereizt, wenn du nicht spielen kannst

> Wenn du dich in einem dieser Punkte wiedererkennst, sprich mit jemandem darüber. Hilfe ist kostenlos, anonym und wirkt.

## Limits und Selbstsperre
Jedes seriöse Casino bietet Einzahlungs-, Verlust- und Zeitlimits sowie Pausen und Selbstsperren an. Bei Anbietern mit deutscher Lizenz gilt zusätzlich ein anbieterübergreifendes Einzahlungslimit, und du kannst dich über das bundesweite Sperrsystem **OASIS** für alle lizenzierten Anbieter gleichzeitig sperren lassen.

## Hier bekommst du Hilfe
- **BZgA-Telefonberatung**: {phone} (kostenlos und anonym)
- **Online-Beratung und Selbsttest**: [check-dein-spiel.de](https://www.check-dein-spiel.de)
- **Beratungsstellen in deiner Nähe**: [spielen-mit-verantwortung.de](https://www.spielen-mit-verantwortung.de)
- **Whitelist lizenzierter Anbieter**: [GGL](https://www.gluecksspiel-behoerde.de)`;

const BASE_GROUPS = [
  {
    id: "common",
    title: "Общие: кнопки и подписи",
    hint: "Повторяются по всему сайту: строки рейтинга, карточки бонусов, страница казино",
    fields: [
      { key: "common.claim", label: "Кнопка перехода в казино", def: "Bonus sichern" },
      { key: "common.review", label: "Ссылка на обзор", def: "Testbericht" },
      { key: "common.winner", label: "Подпись у №1", def: "Testsieger" },
      { key: "common.bonus", label: "Подпись «Бонус»", def: "Bonus" },
      { key: "common.wager", label: "Подпись «Вейджер»", def: "Umsatz" },
      { key: "common.minDeposit", label: "Подпись «Мин. депозит»", def: "Min. Einzahlung" },
      { key: "common.minDepositShort", label: "Подпись «Мин. депозит» (коротко)", def: "Min. Einz." },
      { key: "common.payout", label: "Подпись «Выплата»", def: "Auszahlung" },
      { key: "common.copy", label: "Кнопка копирования промокода", def: "Kopieren" },
      { key: "common.copied", label: "После копирования", def: "Kopiert" },
      { key: "common.noCode", label: "Если промокода нет", def: "Kein Code nötig" },
      { key: "common.offer1", label: "«предложение» (1)", def: "Angebot" },
      { key: "common.offerMany", label: "«предложения» (много)", def: "Angebote" },
      { key: "common.all", label: "Фильтр «Все»", def: "Alle" },
      { key: "common.readMore", label: "Ссылка «Читать дальше»", def: "Weiterlesen" },
      { key: "common.terms", label: "Мелкий текст под бонусом", def: "18+ · Nur für Neukunden · Es gelten die AGB" },
      {
        key: "common.phone",
        label: "Телефон помощи при зависимости",
        def: "0800 1 37 27 00",
        hint: "Подставляется везде вместо {phone}, в т.ч. в ссылку «позвонить»",
      },
    ],
  },
  {
    id: "header",
    title: "Шапка и меню",
    fields: [
      { key: "header.nav1", label: "Меню: казино", def: "Casinos" },
      { key: "header.nav2", label: "Меню: бонусы", def: "Boni" },
      { key: "header.nav3", label: "Меню: статьи", def: "Ratgeber" },
      { key: "header.nav4", label: "Меню: методика", def: "So testen wir" },
      { key: "header.top", label: "Кнопка справа", def: "Top {year}" },
      { key: "header.mobileHelp", label: "Текст внизу мобильного меню", def: "Glücksspiel kann süchtig machen. Hilfe: {phone}" },
    ],
  },
  {
    id: "home",
    title: "Главная",
    hint: "Заголовок первого экрана и SEO главной — в «Настройках»",
    fields: [
      { key: "home.updated", label: "Надпись над заголовком", def: "Aktualisiert {month} · {count} Casinos", hint: "{count} — число казино" },
      { key: "home.ring", label: "Текст по кругу (фон)", def: "MIT ECHTGELD GETESTET ✦ AUSZAHLUNG GESTOPPT ✦ BEDINGUNGEN GEPRÜFT ✦ MONATLICH NEU BEWERTET ✦" },
      { key: "home.btnRanking", label: "Кнопка 1", def: "Zum Ranking" },
      { key: "home.btnBonuses", label: "Кнопка 2", def: "Alle Boni ansehen" },
      { key: "home.trust", label: "Галочки под кнопками", def: "Unabhängig getestet\nLizenz geprüft\nAb 18 · Spiele verantwortungsvoll", rows: 3, hint: "Каждая строка — отдельный пункт" },
      { key: "home.topEyebrow", label: "Карточка справа: надпись", def: "Casino des Monats" },
      { key: "home.topNo", label: "Карточка справа: номер", def: "Nr. 01" },
      { key: "home.since", label: "Карточка: «с … года»", def: "seit {year}", hint: "{year} — год основания казино" },
      { key: "home.readReview", label: "Карточка: ссылка на обзор", def: "{name} Testbericht lesen", hint: "{name} — название казино" },
      { key: "home.stat1", label: "Цифры: 1", def: "Casinos getestet" },
      { key: "home.stat2", label: "Цифры: 2", def: "Boni ohne Umsatz" },
      { key: "home.stat3", label: "Цифры: 3", def: "Mit PayPal" },
      { key: "home.stat4Value", label: "Цифры: 4 — значение", def: "Monatlich" },
      { key: "home.stat4", label: "Цифры: 4 — подпись", def: "Neu getestet" },
      { key: "home.rankEyebrow", label: "Рейтинг: надпись", def: "Casino-Vergleich" },
      { key: "home.rankTitle", label: "Рейтинг: заголовок", def: "Die besten Online Casinos *{year}*" },
      {
        key: "home.rankLead",
        label: "Рейтинг: текст",
        def: "Sortiert danach, wie schnell sie uns ausgezahlt haben, wie fair der Bonus wirklich ist und wie sie Spieler nach der Einzahlung behandeln.",
        rows: 2,
      },
      { key: "home.rankBtn", label: "Рейтинг: кнопка", def: "Ganzes Ranking" },
      { key: "home.typesEyebrow", label: "Типы бонусов: надпись", def: "Finde dein Angebot" },
      { key: "home.typesTitle", label: "Типы бонусов: заголовок", def: "Casino Boni nach Art" },
      { key: "home.methodEyebrow", label: "Методика: надпись", def: "Methodik" },
      { key: "home.methodTitle", label: "Методика: заголовок", def: "So testen wir" },
      {
        key: "home.methodLead",
        label: "Методика: текст",
        def: "Jedes Casino auf dieser Seite durchläuft dieselben vier Schritte. Wer bei einem davon durchfällt, kommt nicht auf die Liste.",
        rows: 2,
        hint: "Сами шаги — ниже, в блоке «Шаги методики»",
      },
      { key: "home.postsEyebrow", label: "Статьи: надпись", def: "Wissen vor dem Spielen" },
      { key: "home.postsTitle", label: "Статьи: заголовок", def: "Ratgeber & Strategie" },
      { key: "home.postsBtn", label: "Статьи: кнопка", def: "Alle Artikel" },
      { key: "home.seoEyebrow", label: "SEO-текст: надпись", def: "Ratgeber" },
      { key: "home.seoTitle", label: "SEO-текст: заголовок", def: "Online Casino Guide", hint: "Сам текст — в «Настройках»" },
      { key: "home.faqEyebrow", label: "FAQ: надпись", def: "FAQ" },
      { key: "home.faqTitle", label: "FAQ: заголовок", def: "Häufige Fragen", hint: "Вопросы — ниже, в блоке «FAQ»" },
      { key: "home.rgTitle", label: "Блок 18+: заголовок", def: "Spiel zum Spaß, nicht fürs Geld" },
      {
        key: "home.rgText",
        label: "Блок 18+: текст",
        def: "Lege vor dem Spielen ein Budget fest und jage nie Verlusten hinterher. Wenn Glücksspiel keinen Spaß mehr macht: Die BZgA berät kostenlos und anonym unter {phone}.",
        rows: 3,
      },
      { key: "home.rgBtn", label: "Блок 18+: кнопка", def: "Hilfe & Limits" },
    ],
  },
  {
    id: "ranking",
    title: "Рейтинг: фильтры и сортировка",
    fields: [
      { key: "ranking.sort", label: "Подпись сортировки", def: "Sortieren" },
      { key: "ranking.sortRank", label: "Сортировка: наш рейтинг", def: "Unser Ranking" },
      { key: "ranking.sortRating", label: "Сортировка: по оценке", def: "Bewertung" },
      { key: "ranking.sortPayout", label: "Сортировка: по выплате", def: "Schnellste Auszahlung" },
      { key: "ranking.empty", label: "Если по фильтру пусто", def: "Für diesen Filter gibt es noch keine Casinos." },
      { key: "ranking.more", label: "Кнопка «показать все»", def: "Alle {count} Casinos anzeigen", hint: "{count} — число казино" },
      { key: "ranking.less", label: "Кнопка «свернуть»", def: "Weniger anzeigen" },
    ],
  },
  {
    id: "casinos",
    title: "Страница «Все казино» (/casinos)",
    fields: [
      { key: "casinos.seoTitle", label: "SEO Title", def: "Online Casino Vergleich {year}: alle Anbieter im Test" },
      {
        key: "casinos.seoDescription",
        label: "SEO Description",
        def: "Alle getesteten Online Casinos im Vergleich: Bonus, Umsatzbedingungen, Mindesteinzahlung, Lizenz und echte Auszahlungsdauer. Monatlich aktualisiert.",
        rows: 2,
      },
      { key: "casinos.eyebrow", label: "Надпись над заголовком", def: "Aktualisiert {month}" },
      { key: "casinos.title", label: "Заголовок", def: "Online Casino *Vergleich*" },
      {
        key: "casinos.lead",
        label: "Текст под заголовком",
        def: "{count} Casinos, getestet mit echten Einzahlungen und gestoppten Auszahlungen. Filtere nach dem, was dir wichtig ist.",
        rows: 2,
        hint: "{count} — число казино",
      },
      { key: "casinos.tableEyebrow", label: "Таблица: надпись", def: "Auf einen Blick" },
      { key: "casinos.tableTitle", label: "Таблица: заголовок", def: "Vergleichstabelle" },
      { key: "casinos.thCasino", label: "Таблица: колонка «Казино»", def: "Casino" },
      { key: "casinos.thLicense", label: "Таблица: колонка «Лицензия»", def: "Lizenz" },
      { key: "casinos.thRating", label: "Таблица: колонка «Оценка»", def: "Note" },
    ],
  },
  {
    id: "casino",
    title: "Страница обзора казино",
    hint: "Подстановка {name} — название казино",
    fields: [
      { key: "casino.seoTitle", label: "SEO Title по умолчанию", def: "{name} Test {year}: Bonus, Auszahlung & Erfahrungen", hint: "Если у казино не заполнен свой" },
      { key: "casino.crumbHome", label: "Хлебные крошки: главная", def: "Start" },
      { key: "casino.crumbList", label: "Хлебные крошки: рейтинг", def: "Casino-Vergleich" },
      { key: "casino.rank", label: "Место в рейтинге", def: "Platz {rank} im Ranking", hint: "{rank} — место" },
      { key: "casino.subtitle", label: "Подзаголовок", def: "Test & Erfahrungen" },
      { key: "casino.ourScore", label: "Подпись к оценке", def: "Unsere Note" },
      { key: "casino.checked", label: "Дата проверки", def: "Geprüft am {date}", hint: "{date} — дата сохранения" },
      { key: "casino.offer", label: "Блок бонуса: надпись", def: "Exklusives Angebot" },
      { key: "casino.code", label: "Подпись промокода", def: "Bonuscode" },
      { key: "casino.goTo", label: "Кнопка перехода", def: "Zu {name}" },
      { key: "casino.factType", label: "Факт: тип бонуса", def: "Bonusart" },
      { key: "casino.factMinDeposit", label: "Факт: мин. депозит", def: "Mindesteinzahlung" },
      { key: "casino.factPayout", label: "Факт: скорость выплаты", def: "Auszahlungsdauer" },
      { key: "casino.factLicense", label: "Факт: лицензия", def: "Lizenz" },
      { key: "casino.factFounded", label: "Факт: основано", def: "Gegründet" },
      { key: "casino.terms", label: "Мелкий текст под бонусом", def: "18+ · Nur für Neukunden · Es gelten die AGB · Spiele verantwortungsvoll" },
      { key: "casino.pros", label: "Заголовок плюсов", def: "Das hat uns gefallen" },
      { key: "casino.cons", label: "Заголовок минусов", def: "Darauf solltest du achten" },
      { key: "casino.payments", label: "Заголовок способов оплаты", def: "Zahlungsmethoden" },
      { key: "casino.similar", label: "Заголовок «Другие казино»", def: "Weitere Top Casinos" },
    ],
  },
  {
    id: "boni",
    title: "Страницы бонусов (/boni)",
    fields: [
      { key: "boni.seoTitle", label: "SEO Title", def: "Casino Bonus Vergleich {year}: alle Angebote geprüft" },
      {
        key: "boni.seoDescription",
        label: "SEO Description",
        def: "Willkommensbonus, Freispiele, Bonus ohne Einzahlung und Cashback im Vergleich. Mit echten Umsatzbedingungen, Mindesteinzahlung und Auszahlungsdauer.",
        rows: 2,
      },
      { key: "boni.eyebrow", label: "Надпись над заголовком", def: "Geprüfte Angebote · {month}" },
      { key: "boni.title", label: "Заголовок", def: "Casino *Boni*" },
      {
        key: "boni.lead",
        label: "Текст под заголовком",
        def: "Jedes Angebot mit den Bedingungen, die wirklich zählen: Umsatz, Mindesteinzahlung und wie schnell du dein Geld bekommst.",
        rows: 2,
      },
      { key: "boni.empty", label: "Если бонусов нет", def: "Aktuell keine Angebote. Schau bald wieder vorbei." },
      {
        key: "boni.typeEyebrow",
        label: "Надпись на странице типа",
        def: "{count} {offers} · {month}",
        hint: "{count} — число, {offers} — «Angebot/Angebote»",
      },
      { key: "boni.typeSeoTitle", label: "SEO Title страницы типа", def: "{title} {year}: die besten Angebote im Test", hint: "{title} — заголовок типа бонуса" },
      { key: "boni.typeEmpty", label: "Если в типе пусто", def: "Aktuell kein Angebot in der Kategorie „{type}“. Schau bald wieder vorbei.", hint: "{type} — название типа" },
      { key: "boni.tabsLabel", label: "Подпись вкладок (для незрячих)", def: "Bonusart" },
    ],
  },
  {
    id: "ratgeber",
    title: "Статьи (/ratgeber)",
    fields: [
      { key: "ratgeber.seoTitle", label: "SEO Title", def: "Casino Ratgeber: Bonus, Auszahlung, Slots & Strategie" },
      {
        key: "ratgeber.seoDescription",
        label: "SEO Description",
        def: "Verständliche Ratgeber zu Umsatzbedingungen, Zahlungsmethoden, RTP und verantwortungsvollem Spielen. Ohne Kleingedrucktes erklärt.",
        rows: 2,
      },
      { key: "ratgeber.eyebrow", label: "Надпись над заголовком", def: "Wissen vor dem Spielen" },
      { key: "ratgeber.title", label: "Заголовок", def: "Casino *Ratgeber*" },
      { key: "ratgeber.lead", label: "Текст под заголовком", def: "Bonusbedingungen, Auszahlungszeiten, RTP und verantwortungsvolles Spielen, verständlich erklärt.", rows: 2 },
      { key: "ratgeber.empty", label: "Если статей нет", def: "Noch keine Artikel." },
      { key: "ratgeber.byline", label: "Автор статьи", def: "{site} Redaktion" },
      { key: "ratgeber.winner", label: "Над казино под статьёй", def: "Unser Testsieger" },
      { key: "ratgeber.more", label: "Заголовок «Читайте также»", def: "Weiterlesen" },
    ],
  },
  {
    id: "responsible",
    title: "Ответственная игра (/verantwortungsvoll-spielen)",
    fields: [
      { key: "responsible.seoTitle", label: "SEO Title", def: "Verantwortungsvoll spielen: Limits, Selbsttest & Hilfe" },
      {
        key: "responsible.seoDescription",
        label: "SEO Description",
        def: "Woran du problematisches Spielverhalten erkennst, wie du Limits setzt und wo du in Deutschland kostenlose und anonyme Hilfe bekommst.",
        rows: 2,
      },
      { key: "responsible.eyebrow", label: "Надпись над заголовком", def: "Spielerschutz · 18+" },
      { key: "responsible.title", label: "Заголовок", def: "Verantwortungsvoll *spielen*" },
      { key: "responsible.lead", label: "Текст под заголовком", def: "Limits, Warnsignale und Hilfe: alles, was du wissen musst, damit Glücksspiel Unterhaltung bleibt.", rows: 2 },
      { key: "responsible.body", label: "Текст страницы", def: RESPONSIBLE_BODY, rows: 18, md: true },
      { key: "responsible.boxLabel", label: "Блок с телефоном: надпись", def: "Kostenlose Beratung" },
      { key: "responsible.call", label: "Блок с телефоном: кнопка", def: "Jetzt anrufen" },
    ],
  },
  {
    id: "footer",
    title: "Футер",
    hint: "Дисклеймер, email и соцсети — в «Настройках»",
    fields: [
      { key: "footer.col1", label: "Колонка 1: заголовок", def: "Entdecken" },
      { key: "footer.linkCasinos", label: "Колонка 1: рейтинг", def: "Casino-Vergleich" },
      { key: "footer.linkBoni", label: "Колонка 1: бонусы", def: "Alle Boni" },
      { key: "footer.linkRatgeber", label: "Колонка 1: статьи", def: "Ratgeber" },
      { key: "footer.linkMethod", label: "Колонка 1: методика", def: "So testen wir" },
      { key: "footer.col2", label: "Колонка 2: заголовок", def: "Boni", hint: "Ссылки — названия типов бонусов" },
      { key: "footer.col3", label: "Колонка 3: заголовок", def: "Rechtliches" },
      { key: "footer.linkResponsible", label: "Колонка 3: ответственная игра", def: "Verantwortungsvoll spielen" },
      { key: "footer.linkImpressum", label: "Колонка 3: Impressum", def: "Impressum" },
      { key: "footer.linkPrivacy", label: "Колонка 3: Datenschutz", def: "Datenschutz" },
      { key: "footer.help1Label", label: "Помощь 1: подпись", def: "BZgA ·" },
      { key: "footer.help1Text", label: "Помощь 1: текст", def: "check-dein-spiel.de" },
      { key: "footer.help2Label", label: "Помощь 2: подпись", def: "Kostenlose Beratung ·" },
      { key: "footer.help3Label", label: "Помощь 3: подпись", def: "GGL ·" },
      { key: "footer.help3Text", label: "Помощь 3: текст", def: "Whitelist lizenzierter Anbieter" },
      { key: "footer.agencyLabel", label: "Ссылка на OLIMP Agency: подпись", def: "Partnernetzwerk ·" },
      { key: "footer.agencyText", label: "Ссылка на OLIMP Agency: текст", def: "OLIMP Agency", hint: "Ведёт на olimpagency.com/en. Пусто - ссылка скрыта" },
    ],
  },
  {
    id: "legal",
    title: "Impressum и Datenschutz",
    hint: "Сами тексты страниц — в «Настройках»",
    fields: [
      { key: "legal.eyebrow", label: "Надпись над заголовком", def: "Rechtliches" },
      { key: "legal.impressumTitle", label: "Impressum: заголовок", def: "Impressum" },
      { key: "legal.impressumDescription", label: "Impressum: SEO Description", def: "Impressum und Anbieterkennzeichnung gemäß § 5 DDG." },
      { key: "legal.privacyTitle", label: "Datenschutz: заголовок", def: "Datenschutz" },
      { key: "legal.privacySeoTitle", label: "Datenschutz: SEO Title", def: "Datenschutzerklärung" },
      { key: "legal.privacyDescription", label: "Datenschutz: SEO Description", def: "Informationen zur Verarbeitung personenbezogener Daten nach DSGVO." },
      {
        key: "legal.germanOnly",
        label: "Пометка «юридически важен немецкий оригинал»",
        def: "",
        hint: "Нужна в английской версии, когда Impressum/Datenschutz не переведены. В немецкой оставьте пустым",
      },
    ],
  },
  {
    id: "age",
    title: "Окно «Вам есть 18?»",
    hint: "Включается/выключается в «Настройках»",
    fields: [
      { key: "age.title", label: "Вопрос", def: "Bist du mindestens 18 Jahre alt?" },
      { key: "age.text", label: "Текст", def: "Auf dieser Website geht es um Glücksspiel mit Echtgeld. Die Teilnahme ist erst ab 18 Jahren erlaubt.", rows: 2 },
      {
        key: "age.denied",
        label: "Текст после «Нет»",
        def: "Diese Website ist nur für Erwachsene ab 18 Jahren. Hilfe und Informationen findest du bei der BZgA: check-dein-spiel.de",
        rows: 2,
      },
      { key: "age.no", label: "Кнопка «Нет»", def: "Nein" },
      { key: "age.yes", label: "Кнопка «Да»", def: "Ja, ich bin 18+" },
    ],
  },
  {
    id: "lang",
    title: "Переключатель языка",
    fields: [
      { key: "lang.label", label: "Подпись переключателя (для незрячих)", def: "Sprache" },
      {
        key: "lang.untranslated",
        label: "Плашка «обзор ещё не переведён»",
        def: "",
        hint: "Показывается на английской странице казино, пока у него нет английского обзора. В немецкой не нужна",
      },
    ],
  },
  {
    id: "notFound",
    title: "Страница 404",
    fields: [
      { key: "404.eyebrow", label: "Надпись", def: "Fehler 404" },
      { key: "404.title", label: "Заголовок", def: "Diese Seite hat *ausgezahlt*" },
      { key: "404.text", label: "Текст", def: "Die gesuchte Seite gibt es nicht oder sie wurde verschoben." },
      { key: "404.btn", label: "Кнопка", def: "Zum Casino-Ranking" },
    ],
  },
] as const satisfies readonly GroupDef[];

type BonusField = "label" | "short" | "title" | "intro";
type BonusKey = `bonus.${BonusType}.${BonusField}`;

/** Заголовок посадочной: последнее слово — золотое, как было в дизайне */
const starLast = (title: string) => title.replace(/(\S+)$/, "*$1*");

const BONUS_GROUP: GroupDef = {
  id: "bonusTypes",
  title: "Типы бонусов",
  hint: "Названия во вкладках, в футере, на главной и тексты посадочных /boni/…",
  fields: BONUS_TYPES.flatMap((b) => [
    { key: `bonus.${b.id}.label`, label: `${b.label}: название`, def: b.label },
    { key: `bonus.${b.id}.short`, label: `${b.label}: коротко (вкладка)`, def: b.short },
    { key: `bonus.${b.id}.title`, label: `${b.label}: заголовок страницы`, def: starLast(b.title) },
    { key: `bonus.${b.id}.intro`, label: `${b.label}: текст страницы`, def: b.intro, rows: 3 },
  ]),
};

export type TextKey = (typeof BASE_GROUPS)[number]["fields"][number]["key"] | BonusKey;

const [common, header, ...rest] = BASE_GROUPS;
/** Порядок групп в админке */
export const TEXT_GROUPS: readonly GroupDef[] = [common, header, ...rest.slice(0, 5), BONUS_GROUP, ...rest.slice(5)];

export const defaultTexts: Record<string, string> = Object.fromEntries(
  TEXT_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.def])),
);

/** Английские типы бонусов по умолчанию - из BONUS_TYPES[].en */
const bonusEn: Record<string, string> = Object.fromEntries(
  BONUS_TYPES.flatMap((b) => [
    [`bonus.${b.id}.label`, b.en.label],
    [`bonus.${b.id}.short`, b.en.short],
    [`bonus.${b.id}.title`, starLast(b.en.title)],
    [`bonus.${b.id}.intro`, b.en.intro],
  ]),
);

/** Тексты по умолчанию для языка. Нет английского - берём немецкий. */
export const DEFAULT_TEXTS: Record<Lang, Record<string, string>> = {
  de: defaultTexts,
  en: { ...defaultTexts, ...bonusEn, ...defaultTextsEn },
};

export const TEXT_KEYS = Object.keys(defaultTexts);

/* ---------- Списки: FAQ и шаги методики ---------- */

export const defaultFaq: Pair[] = [
  {
    title: "Wie entsteht euer Casino-Ranking?",
    text: "Jedes Casino bekommt eine Note von 0 bis 10 aus fünf Bereichen: Auszahlungsgeschwindigkeit, Fairness des Bonus, Spielauswahl, Support und Lizenz. Die Auszahlung zählt am stärksten, weil sie für Spieler am wichtigsten ist.",
  },
  {
    title: "Sind Online Casinos in Deutschland legal?",
    text: "Seit dem Glücksspielstaatsvertrag 2021 dürfen Anbieter mit deutscher Lizenz der GGL virtuelle Automatenspiele anbieten. Welche Anbieter lizenziert sind, siehst du auf der offiziellen Whitelist der GGL. Bei jedem Casino in unserem Vergleich nennen wir die Lizenz.",
  },
  {
    title: "Was ist ein Bonus ohne Umsatzbedingungen?",
    text: "Ein Bonus, den du nicht erst mehrfach einsetzen musst. Gewinne daraus kannst du sofort auszahlen. Deshalb ist er meist mehr wert als ein größerer Bonus mit 35x Umsatz.",
  },
  {
    title: "Mit welcher Zahlungsmethode geht die Auszahlung am schnellsten?",
    text: "In unseren Tests waren PayPal, Trustly und Kryptowährungen am schnellsten, oft unter einer Stunde. Kreditkarten und Banküberweisungen dauern meist ein bis drei Werktage.",
  },
  {
    title: "Bezahlen Casinos für einen guten Platz im Ranking?",
    text: "Nein. Wir erhalten eine Provision, wenn du dich über unsere Links anmeldest, aber eine bessere Platzierung kann man nicht kaufen. Casinos, die Spielern nicht auszahlen, fliegen raus, egal was sie uns zahlen.",
  },
];

export const defaultSteps: Pair[] = [
  { title: "Echte Einzahlung", text: "Wir melden uns wie normale Spieler an und zahlen eigenes Geld ein. Keine Presse-Accounts, keine Sonderbehandlung." },
  { title: "Bonus im Härtetest", text: "Wir spielen den Willkommensbonus durch und prüfen jede Klausel: Maximaleinsatz, Spielgewichtung, Gültigkeit, Gewinnlimit." },
  { title: "Auszahlung mit Stoppuhr", text: "Wir beantragen eine Auszahlung und messen die Zeit. Verzögerungen bei der Verifizierung und versteckte Gebühren fließen direkt in die Note ein." },
  { title: "Monatlicher Nachtest", text: "Casinos ändern sich. Wir testen jeden Anbieter regelmäßig neu und entfernen alle, die nicht mehr pünktlich auszahlen." },
];

export const DEFAULT_FAQ: Record<Lang, Pair[]> = { de: defaultFaq, en: defaultFaqEn };
export const DEFAULT_STEPS: Record<Lang, Pair[]> = { de: defaultSteps, en: defaultStepsEn };

/* ---------- Функция перевода ---------- */

export type Vars = Record<string, string | number>;
export type T = (key: TextKey, vars?: Vars) => string;

export function fill(text: string, vars: Vars) {
  return text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Глобальные подстановки + сохранённые тексты поверх значений по умолчанию */
export function makeT(texts: Record<string, string>, globals: Vars, lang: Lang = "de"): T {
  const defaults = DEFAULT_TEXTS[lang];
  return (key, vars) => fill(texts[key] ?? defaults[key] ?? key, { ...globals, ...vars });
}

/** Убрать *звёздочки* — для title, alt и разметки */
export function noStars(s: string) {
  return s.replace(/\*([^*]+)\*/g, "$1");
}

/** Номер телефона → tel: ссылка */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function bonusText(t: T, id: BonusType, field: BonusField) {
  return t(`bonus.${id}.${field}`);
}
