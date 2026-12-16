/**
 * Interface text in Icelandic and English.
 * Menu items, hours and prices come from src/data/*.json (they have their own English fields).
 */
export type Lang = 'is' | 'en';

export const paths = {
  is: { home: '/', menu: '/menu/', xmas: '/jol/', brunch: '/brunch/', holiday: '/hatidarsedill/' },
  en: { home: '/en/', menu: '/en/menu/', xmas: '/en/christmas/', brunch: '/en/brunch/', holiday: '/en/holidays/' },
};

/** The same page in the other language, e.g. /menu/ <-> /en/menu/ */
export function altPath(pathname: string, lang: Lang): string {
  const other: Lang = lang === 'is' ? 'en' : 'is';
  if (pathname.includes('/menu')) return paths[other].menu;
  if (pathname.includes('/hatidarsedill') || pathname.includes('/holidays')) return paths[other].holiday;
  if (pathname.includes('/brunch')) return paths[other].brunch;
  if (pathname.includes('/jol') || pathname.includes('/christmas')) return paths[other].xmas;
  return paths[other].home;
}

export const ui = {
  is: {
    skip: 'Fara beint í efni',
    navLabel: 'Aðalvalmynd',
    nav: { xmas: 'Jólaseðill', menu: 'Matseðill', happyHour: 'Gleðistund', giftcards: 'Gjafabréf', findUs: 'Staðsetning' },
    book: 'Bóka borð',
    openMenu: 'Opna valmynd',
    closeMenu: 'Loka valmynd',
    switchTo: 'English',
    switchLang: 'en',
    homeLabel: 'Skreið, forsíða',

    openToday: 'Opið í dag',
    closedToday: 'Lokað í dag',
    holidayHours: 'Breyttur opnunartími',
    closedDay: 'Lokað',
    closedTonight: 'Lokað í kvöld',
    kitchenCloses: 'Eldhúsið lokar kl. 22',

    heroEyebrow: 'Tapas og vín',
    heroTitle: 'Baskneskur tapas&shy;bar í miðbænum',
    heroLead: 'Smáréttir undir baskneskum áhrifum, gott vín og hlý stemning. Við mælum með 3-5 réttum á mann, eða að leyfa eldhúsinu að ráða.',
    heroSub: 'Basque-inspired tapas & wine on Laugavegur.',
    seeMenu: 'Skoða matseðil',
    heroAlt: 'Borð við bekkinn með veggteppinu á Skreið',
    perPerson: 'Á mann / per person',
    bookGroup: 'Bóka borð fyrir hópinn',
    fromMenu: 'Af seðlinum',
    fullMenu: 'Allur matseðillinn',
    hhEyebrow: 'Gleðistund · Happy hour',
    roomAlt: 'Barinn á Skreið með koparborði og vínflöskum í hillum',
    roomLabel: 'Staðurinn',
    giftTitle: 'Gjafabréf',
    giftText: 'Kvöldstund á Skreið er góð gjöf. Veldu upphæð frá 5.000 til 50.000 kr. og gjafabréfið berst strax í tölvupósti.',
    giftSub: 'Gift cards, delivered by email.',
    giftBuy: 'Kaupa gjafabréf',
    giftAlt: 'Dúkuð borð við gluggana á Skreið',

    goodToKnow: 'Gott að vita',
    hours: 'Opnunartími',
    mapTitle: 'Kort: Laugavegur 4',

    menuTitle: 'Matseðill',
    menuTabs: 'Seðlar',
    tabs: { food: 'Matur / Food', drinks: 'Drykkir / Drinks', wine: 'Vín / Wine' },
    menuPhotoAlt: 'Löngu-crudo með sólberja-mojo, agúrku og radísum',
    chefBarSub: "Chef's choice, for the whole table",
    perPersonShort: 'á mann / per person',
    hhPanel: 'Gleðistund',
  },
  en: {
    skip: 'Skip to content',
    navLabel: 'Main menu',
    nav: { xmas: 'Christmas menu', menu: 'Menu', happyHour: 'Happy hour', giftcards: 'Gift cards', findUs: 'Find us' },
    book: 'Book a table',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchTo: 'Íslenska',
    switchLang: 'is',
    homeLabel: 'Skreið, home',

    openToday: 'Open today',
    closedToday: 'Closed today',
    holidayHours: 'Holiday hours',
    closedDay: 'Closed',
    closedTonight: 'Closed tonight',
    kitchenCloses: 'Kitchen closes at 22:00',

    heroEyebrow: 'Tapas & wine',
    heroTitle: 'Basque tapas bar in the heart of Reykjavík',
    heroLead: 'Basque-inspired small plates, good wine and a warm atmosphere. We recommend 3-5 dishes per person, or let the kitchen decide.',
    heroSub: '',
    seeMenu: 'See the menu',
    heroAlt: 'A table by the tapestry bench at Skreið',
    perPerson: 'Per person',
    bookGroup: 'Book for your group',
    fromMenu: 'From the menu',
    fullMenu: 'Full menu',
    hhEyebrow: 'Happy hour',
    roomAlt: 'The bar at Skreið with its copper counter and wine shelves',
    roomLabel: 'The restaurant',
    giftTitle: 'Gift cards',
    giftText: 'An evening at Skreið makes a great gift. Choose any amount from 5.000 to 50.000 kr. and the gift card arrives by email right away.',
    giftSub: '',
    giftBuy: 'Buy a gift card',
    giftAlt: 'Set tables by the windows at Skreið',

    goodToKnow: 'Good to know',
    hours: 'Opening hours',
    mapTitle: 'Map: Laugavegur 4',

    menuTitle: 'Menu',
    menuTabs: 'Menus',
    tabs: { food: 'Food', drinks: 'Drinks', wine: 'Wine' },
    menuPhotoAlt: 'Ling crudo with blackcurrant mojo, cucumber and radish',
    chefBarSub: 'Served for the whole table',
    perPersonShort: 'per person',
    hhPanel: 'Happy hour',
  },
} as const;

export const t = (lang: Lang) => ui[lang];
