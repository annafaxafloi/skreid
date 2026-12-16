// Builds /llms.txt: a plain-text summary of Skreið for AI assistants
// (ChatGPT, Claude, Perplexity and others). Generated from the same data
// files as the website, so it never goes out of date.
import site from '../data/site.json';
import menu from '../data/menu.json';
import xmas from '../data/christmas.json';
import { SITE_URL } from '../lib/schema';

type Section = { title: string; titleEn: string; items: { name: string; en: string; price: string }[] };

const list = (sections: Section[]) =>
  sections
    .map((s) => {
      const head = s.title === s.titleEn ? s.title : `${s.title} / ${s.titleEn}`;
      const items = s.items
        .map((it) => `- ${it.name}${it.en ? ` (${it.en})` : ''}${it.price ? `: ${it.price} kr.` : ''}`)
        .join('\n');
      return `### ${head}\n\n${items}`;
    })
    .join('\n\n');

export function GET() {
  const hours = site.hours.map((h) => `- ${h.labelEn}: ${h.open} - ${h.close}`).join('\n');
  const hh = site.happyHour.prices.map((p) => `- ${p.nameEn}: ${p.price} kr.`).join('\n');

  const body = `# Skreið

> ${site.descriptionEn}
> Icelandic: ${site.description}

## Pages
- [Home](${SITE_URL}/en/): tapas and wine on Laugavegur 4
- [Menu](${SITE_URL}/en/menu/): food, drinks and wine list
- [Holiday menu](${SITE_URL}/en/holidays/): Christmas and New Year set menu
- [Brunch](${SITE_URL}/en/brunch/)
- [Book a table](${site.links.bookingEn})

## Key facts

- Type: Basque-inspired tapas restaurant and wine bar
- Address: ${site.address.street}, ${site.address.postcode} ${site.address.city}, Iceland
- Phone: ${site.phone}
- Email: ${site.email}
- Reservations: ${site.links.bookingEn} (English) / ${site.links.booking} (Icelandic)
- Gift cards: ${site.links.giftcardEn}
- Map: ${site.links.maps}
- Instagram: ${site.links.instagram}
- Website in English: ${SITE_URL}/en/ (menu: ${SITE_URL}/en/menu/)
- Website in Icelandic: ${SITE_URL}/ (menu: ${SITE_URL}/menu/)
- Prices are in Icelandic krónur (ISK).

## Opening hours (Reykjavík time)

${hours}
- ${site.kitchenNoteEn}.

## Happy hour (Gleðistund)

Every day:

${site.happyHour.schedule.map((r) => `- ${r.labelEn}: ${r.from} - ${r.to}`).join('\n')}

${site.happyHour.textEn} Special prices on drinks:

${hh}

## How to order

- ${menu.introEn}
- ${site.chefsChoice.title} (chef's choice): ${site.chefsChoice.price} kr. per person. ${site.chefsChoice.textEn}
- Dietary marks: (v) = vegan, (veg) = vegetarian.
- ${menu.allergyEn}

## Good to know

${site.goodToKnow.map((g) => `- ${g.titleEn}: ${g.textEn}`).join('\n')}
- Groups of more than 8: contact ${site.email} or ${site.phone}.
- Gift cards: ${site.giftcardAmounts}, bought online at ${site.links.giftcardEn}

${xmas.end >= new Date().toISOString().slice(0, 10) ? `## Christmas menu (until ${xmas.end})\nSet menu ISK ${xmas.price} per person, wine pairing ISK ${xmas.pairing}. ${xmas.minGuestsEn}. Details: ${SITE_URL}/en/christmas/\n${xmas.courses.flatMap((c) => c.dishes.map((d) => `- ${d.en}`)).join('\n')}\n\n` : ''}## Food menu

${list(menu.food)}

## Drinks

${list(menu.drinks)}

## Wine list

${menu.wineNoteEn}

${list(menu.wine)}

---
${menu.disclaimerEn}
Last updated: ${new Date().toISOString().slice(0, 10)}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
