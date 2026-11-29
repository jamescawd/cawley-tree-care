import type { LocationPage } from './types';
import { roof, snapped, uprooted, wall } from './photos';

/**
 * Granard: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: North Longford is the hillier part of the county; Lough Gowna and Lough Kinale form part of the border with Cavan (Wikipedia, longford.ie).
 */
export const granard: LocationPage = {
  slug: 'tree-surgeon-granard',
  town: 'Granard',
  seoTitle: "Tree Surgeon Granard, Co. Longford | Cawley's Tree Care",
  description:
    'Granard tree surgeon: dead wood and heavy limbs removed before winter, felling, hedges, stump grinding and storm call-outs. Insured. Free quotes.',
  hero: {
    eyebrow: 'Granard, Co. Longford',
    title: 'Tree surgery around',
    accent: 'Granard',
    intro:
      'Dead wood removal, crown reduction, felling and hedge cutting for homes and farms around Granard and north Longford, out to Lough Gowna and Lough Kinale. Fully insured, more than fifteen years in the trade.',
    image: snapped,
  },
  intro: {
    title: 'Ready for',
    accent: 'the winter',
    paragraphs: [
      'The best time to deal with a big tree is before a storm finds its weak spot. A check in autumn, removing dead wood and lightening heavy limbs over the house, the yard or the road, costs far less than clearing up after one has come down.',
      'We will tell you honestly which trees need work now and which can be left, and price only what is needed.',
    ],
    facts: [
      'Pre-winter tree checks',
      'Dead wood and heavy limbs removed',
      'Fully insured',
      '15+ years',
      'Free quotes',
      'Storm calls taken 24/7',
    ],
  },
  services: {
    title: 'Tree work',
    accent: 'in north Longford',
    intro: 'For homes, yards and farms.',
    items: [
      {
        title: 'Dead wood removal',
        text: 'Dead and broken branches taken out before they fall.',
        href: '/tree-pruning',
      },
      {
        title: 'Crown reduction',
        text: 'Weight taken off heavy limbs over roofs, yards and roads.',
        href: '/tree-pruning',
      },
      {
        title: 'Felling',
        text: 'Trees taken down, with the timber cut and stacked.',
        href: '/tree-removal',
      },
      { title: 'Hedges', text: 'Roadside and garden hedges cut back.', href: '/hedge-cutting' },
      {
        title: 'Storm-damaged trees',
        text: 'Snapped or hanging limbs dealt with. Ring day or night.',
        href: '/emergency-tree-services',
      },
      {
        title: 'Stumps',
        text: 'Cut out below ground with a stump grinder.',
        href: '/stump-grinding',
      },
    ],
  },
  local: {
    title: 'Hills',
    accent: 'and lakes',
    paragraphs: [
      'North Longford is hillier than the rest of the county, with Lough Gowna and Lough Kinale on the border with Cavan. Trees on higher, open ground take more wind, and older trees around farmyards and on hedgerow banks are often the first to lose limbs in a winter gale.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Granard',
    intro: 'Photos and a short note on real jobs in and around Granard will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Granard job to be added', photo: {} })),
  },
  proof: {
    title: 'Storm and',
    accent: 'tree work',
    intro: 'Photographs from our own jobs.',
    photos: [roof, uprooted, wall],
  },
  advice: {
    title: 'Storm season',
    accent: 'questions',
    intro: 'Before and after the wind.',
    faqs: [
      {
        question: 'What should I look for on my trees before winter?',
        answer:
          'From the ground: dead branches, cracks or splits, fungus at the base, mushrooms around the roots, and any new lean. If you see any of those on a tree that could hit something, have it looked at.',
      },
      {
        question: 'A big limb is hanging in the tree after a storm. What should I do?',
        answer:
          'Keep everyone away from underneath it and do not try to pull it down. A hung-up limb can drop or swing without warning. Ring us and we will make it safe.',
      },
      {
        question: 'Is it worth doing tree work in autumn rather than spring?',
        answer:
          'For storm preparation, yes: dead wood and weak limbs are dealt with before the winter gales arrive, not after.',
      },
      {
        question: 'Do you cover Ballinalee and Edgeworthstown?',
        answer: 'Yes, plus Drumlish, Longford Town and Castlepollard.',
      },
    ],
  },
  nearby: {
    title: 'North Longford',
    accent: 'and nearby',
    intro: 'Also covered.',
    groups: [
      { county: 'Longford', towns: ['Ballinalee', 'Edgeworthstown', 'Drumlish', 'Longford Town'] },
      { county: 'Westmeath', towns: ['Castlepollard'] },
    ],
  },
  cta: {
    title: 'Book a check',
    accent: 'before winter',
    text: 'Send photos of any tree you are unsure about. We will tell you if it needs work this year, and the price is free. Storm damage: ring 24/7.',
  },
};
