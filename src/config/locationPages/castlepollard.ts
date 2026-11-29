import type { LocationPage } from './types';
import { cutting, snapped, stacked, wall } from './photos';

/**
 * Castlepollard: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Between Lough Derravaragh and Lough Lene in north Westmeath (Wikipedia, askaboutireland.ie, visitwestmeath.ie). Exposure to wind across open water; shallow rooting on wet ground.
 */
export const castlepollard: LocationPage = {
  slug: 'tree-surgeon-castlepollard',
  town: 'Castlepollard',
  seoTitle: "Tree Surgeon Castlepollard, Co. Westmeath | Cawley's",
  description:
    'Tree surgeon near Castlepollard and the north Westmeath lakes: exposed and lakeside trees, crown reduction, felling, hedges and stumps. Free quotes.',
  hero: {
    eyebrow: 'Castlepollard, Co. Westmeath',
    title: 'Tree surgery near',
    accent: 'Castlepollard',
    intro:
      'Crown reduction, felling, storm clear-ups, hedges and stumps for homes and farms around Castlepollard and the lakes of north Westmeath. Fully insured, with a free quotation.',
    image: cutting,
  },
  intro: {
    title: 'Exposed sites',
    accent: 'and big trees',
    paragraphs: [
      'Around the lakes, many houses stand on open ground, with mature trees or shelter belts taking the brunt of the wind. Those trees do a job, but tall, heavy crowns and old conifers are what tend to fail in a gale.',
      'Reducing the crown or thinning a shelter belt can keep the shelter while lowering the risk. Where a tree is too far gone, we take it down safely and clear up.',
    ],
    facts: [
      'Lakeside and exposed sites',
      'Shelter belts thinned and topped',
      'Over fifteen years of experience',
      'Insured',
      'Quotes are free',
      'Storm damage: ring 24/7',
    ],
  },
  services: {
    title: 'Services',
    accent: 'around the lakes',
    intro: 'All priced before we start.',
    items: [
      {
        title: 'Crown reduction',
        text: 'Weight and height taken off exposed trees.',
        href: '/tree-pruning',
      },
      {
        title: 'Felling',
        text: 'Trees felled or dismantled, with the timber cut to length.',
        href: '/tree-removal',
      },
      {
        title: 'Storm damage',
        text: 'Fallen and hanging trees made safe. Call any time.',
        href: '/emergency-tree-services',
      },
      {
        title: 'Hedge cutting',
        text: 'Roadside and garden hedges cut and kept in shape.',
        href: '/hedge-cutting',
      },
      { title: 'Stumps', text: 'Removed below ground level.', href: '/stump-grinding' },
    ],
  },
  local: {
    title: 'Lakes,',
    accent: 'wind and water',
    paragraphs: [
      'Castlepollard sits between Lough Derravaragh and Lough Lene. Trees on lake shores and wet ground grow quickly but often root shallowly, and with the wind coming across open water they can be more exposed than they look from the road.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Castlepollard',
    intro: 'Photos and a short note on real jobs in and around Castlepollard will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Castlepollard job to be added', photo: {} })),
  },
  proof: {
    title: 'From',
    accent: 'our job photos',
    intro: 'All taken by our own team.',
    photos: [snapped, wall, stacked],
  },
  advice: {
    title: 'Questions',
    accent: 'we hear',
    intro: 'Around Castlepollard and the lakes.',
    faqs: [
      {
        question: 'Will a crown reduction make my tree safe in storms?',
        answer:
          'It lowers the risk by reducing the area the wind acts on and the leverage on the trunk and roots. It cannot make any tree storm-proof, and it is no cure for a tree with serious decay or root damage. We will tell you which applies.',
      },
      {
        question: 'How long does a crown reduction last?',
        answer:
          'Most broadleaved trees regrow steadily, so a reduction usually needs repeating every few years, depending on the species and how hard it was cut. We can tell you when the next one is likely to be due.',
      },
      {
        question: 'My garden is often wet. Can you still do the work?',
        answer:
          'In very wet weather we may suggest waiting, or lay boards to protect the ground. We climb rather than drive machinery onto the lawn wherever we can.',
      },
      {
        question: 'Which places do you cover near Castlepollard?',
        answer: 'Delvin, Multyfarnham, Ballynacarrigy, Mullingar and over to Granard.',
      },
    ],
  },
  nearby: {
    title: 'North',
    accent: 'Westmeath and beyond',
    intro: 'Also covered.',
    groups: [
      { county: 'Westmeath', towns: ['Delvin', 'Multyfarnham', 'Ballynacarrigy', 'Mullingar'] },
      { county: 'Longford', towns: ['Granard'] },
    ],
  },
  cta: {
    title: 'Exposed tree',
    accent: 'worrying you?',
    text: 'Send a photo or two, or ring us. We will give you our view and a free quote. If a tree has fallen, call any hour.',
  },
};
