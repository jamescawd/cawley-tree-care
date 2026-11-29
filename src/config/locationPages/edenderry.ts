import type { LocationPage } from './types';
import { border, climbing, stacked, tripod } from './photos';

/**
 * Edenderry: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: On the northern edge of the Bog of Allen, with the Grand Canal just south of the town (Wikipedia, Visit Offaly). Birch and willow colonise cutaway and wet ground.
 */
export const edenderry: LocationPage = {
  slug: 'tree-surgeon-edenderry',
  town: 'Edenderry',
  seoTitle: "Tree Surgeon Edenderry, Co. Offaly | Cawley's Tree Care",
  description:
    'Tree surgeon covering Edenderry and east Offaly: felling, crown work, hedges, stump grinding, site clearance and fallen trees. Insured. Free quotations.',
  hero: {
    eyebrow: 'Edenderry, Co. Offaly',
    title: 'Tree surgery for',
    accent: 'Edenderry',
    intro:
      'Felling, crown reduction, hedge cutting and stump grinding for homes and businesses in Edenderry and east Offaly. More than fifteen years in the trade, fully insured, and a free quote.',
    image: tripod,
  },
  intro: {
    title: 'Clear advice,',
    accent: 'clear prices',
    paragraphs: [
      'Most callers have the same questions. Is it dangerous? Will it damage the house? Is it worth keeping? We will look at it, or at your photos, and give you a straight answer before we talk about price.',
      'Then you get a quote that sets out exactly what we will do, what is done with the timber and what it costs. No surprises on the day.',
    ],
    facts: [
      'Straight answers about your trees',
      'Quotes that list what is included',
      'More than 15 years in tree surgery',
      'Fully insured',
      'Fallen tree? We answer 24/7',
    ],
  },
  services: {
    title: 'Tree and hedge',
    accent: 'services',
    intro: 'For houses, businesses and sites around Edenderry.',
    items: [
      {
        title: 'Felling and sectional removal',
        text: 'Felled in one where there is space; taken down in sections where there is not.',
        href: '/tree-removal',
      },
      {
        title: 'Crown reduction and thinning',
        text: 'A big tree made smaller and lighter, letting more light into the garden.',
        href: '/tree-pruning',
      },
      { title: 'Hedges', text: 'Tall hedges reduced, trimmed or removed.', href: '/hedge-cutting' },
      {
        title: 'Site clearance',
        text: 'Overgrown sites and gardens cleared of trees, scrub and brambles.',
        href: '/site-clearance',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps removed below ground level.',
        href: '/stump-grinding',
      },
      {
        title: 'Emergency tree work',
        text: 'Trees down on roads, roofs or cars. Ring at any hour.',
        href: '/emergency-tree-services',
      },
    ],
  },
  local: {
    title: 'On the edge',
    accent: 'of the Bog of Allen',
    paragraphs: [
      'Edenderry sits on the northern edge of the Bog of Allen, with the Grand Canal passing just south of the town. Birch and willow seed themselves readily on wet and cutaway ground, and on neglected land they can take over in a few years.',
      'If you have bought a site or an older property where the ground has been left, clearing it early, before the self-sown trees get big, saves a lot of time and cost.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Edenderry',
    intro: 'Photos and a short note on real jobs in and around Edenderry will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Edenderry job to be added', photo: {} })),
  },
  proof: {
    title: 'Taken on',
    accent: 'our own jobs',
    intro: 'Photos from work we have done.',
    photos: [climbing, border, stacked],
  },
  advice: {
    title: 'Straight',
    accent: 'answers',
    intro: 'To the questions we hear most.',
    faqs: [
      {
        question: 'Will you ever tell me to leave a tree alone?',
        answer:
          "Yes. If a tree is healthy and not in anyone's way, we will say so. We would rather you call us back in a few years than pay for work you do not need.",
      },
      {
        question: 'Do I need to be at home while you work?',
        answer:
          'Not always. If we have access and everything is agreed beforehand, many jobs can be done while you are out. We will let you know when we are finished.',
      },
      {
        question: 'What happens to all the branches?',
        answer:
          'They go through a chipper on site, and the chippings are taken away or left for your garden, whichever you prefer. Timber is cut into logs for you or removed.',
      },
      {
        question: 'Which areas near Edenderry do you cover?',
        answer: 'Daingean, Rochfortbridge, Kinnegad, Milltownpass and Tullamore.',
      },
    ],
  },
  nearby: {
    title: 'Close to',
    accent: 'Edenderry',
    intro: 'On both sides of the county boundary.',
    groups: [
      { county: 'Offaly', towns: ['Daingean', 'Tullamore'] },
      { county: 'Westmeath', towns: ['Rochfortbridge', 'Kinnegad', 'Milltownpass'] },
    ],
  },
  cta: {
    title: 'Get a straight answer',
    accent: 'about your tree',
    text: 'Ring or send a few photos. The quote is free and you are under no obligation. If a tree has come down, call us 24/7.',
  },
};
