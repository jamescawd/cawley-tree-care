import type { LocationPage } from './types';
import { cutting, laurel, stacked, uprooted } from './photos';

/**
 * Ferbane: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Bogland around the town (Ferbane Bog SAC to the north-west, NPWS) and the River Brosna. Firewood needs seasoning before burning. Winter is a good time for most tree work.
 */
export const ferbane: LocationPage = {
  slug: 'tree-surgeon-ferbane',
  town: 'Ferbane',
  seoTitle: "Tree Surgeon Ferbane, Co. Offaly | Cawley's Tree Care",
  description:
    'Tree surgeon for Ferbane and west Offaly: tree removal, crown reduction, hedges, stump grinding and wind-blown trees. Fully insured. Free quotes.',
  hero: {
    eyebrow: 'Ferbane, Co. Offaly',
    title: 'Trees looked after in',
    accent: 'Ferbane',
    intro:
      'Felling, crown work, hedges and stumps for homes and farms in Ferbane and west Offaly, by an experienced, fully insured team.',
    image: stacked,
  },
  intro: {
    title: 'Honest advice',
    accent: 'first',
    paragraphs: [
      "Not every tree that worries you needs to come down, and not every tree that looks fine is safe. We weigh up the tree's health, what it could hit and how you use the garden, then tell you plainly what we would do.",
      'When the work is agreed, it is done carefully and we tidy up before we leave. Timber can be cut to stove length and left for you to burn, if you want it.',
    ],
    facts: [
      'Plain advice before any work',
      'Logs cut for the stove',
      'Experienced and fully insured',
      'Over 15 years',
      'Free quotes',
      '24/7 for fallen trees',
    ],
  },
  services: {
    title: 'What we',
    accent: 'look after',
    intro: 'Around Ferbane, Cloghan and Shannonbridge.',
    items: [
      {
        title: 'Crown reduction',
        text: 'A tree that has got too big made smaller all round.',
        href: '/tree-pruning',
      },
      {
        title: 'Tree removal',
        text: 'Felling or dismantling, depending on the space.',
        href: '/tree-removal',
      },
      {
        title: 'Hedges and boundaries',
        text: 'Overgrown hedges cut, reduced or removed.',
        href: '/hedge-cutting',
      },
      {
        title: 'Wind-blown trees',
        text: 'Uprooted or snapped trees cut up and cleared.',
        href: '/emergency-tree-services',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps ground out after felling.',
        href: '/stump-grinding',
      },
    ],
  },
  local: {
    title: 'Bogland',
    accent: 'and the Brosna',
    paragraphs: [
      'Ferbane is ringed by bogland, with the River Brosna running past the town. On soft ground, getting in matters as much as the tree: in a wet winter a garden or field edge can be too soft for heavy equipment, so bigger jobs are planned for a dry spell, and climbing work goes ahead whatever the ground is like.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Ferbane',
    intro: 'Photos and a short note on real jobs in and around Ferbane will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Ferbane job to be added', photo: {} })),
  },
  proof: {
    title: 'Pictures from',
    accent: 'our jobs',
    intro: 'Taken by our own team.',
    photos: [uprooted, cutting, laurel],
  },
  advice: {
    title: 'Asked',
    accent: 'in west Offaly',
    intro: 'A few things people want to know.',
    faqs: [
      {
        question: 'Is it worth keeping the logs?',
        answer:
          'If you have a stove, yes. Fresh-cut wood needs to be split and left to season, usually for a year or more, before it burns well. We can cut it to the length you want.',
      },
      {
        question: 'Can you work in winter?',
        answer:
          'Yes. Winter is a good time for most tree work: broadleaved trees have no leaves and birds are not nesting. Very wet ground can delay jobs that need machinery.',
      },
      {
        question: 'Can a tree with fungus growing on it be saved?',
        answer:
          'It depends on the fungus and where it is. Some only feed on dead wood; others mean the roots or the base are decaying. Send a clear photo of the fungus and the trunk and we will give you our view.',
      },
      {
        question: 'Do you go to Banagher, Cloghan and Shannonbridge?',
        answer: 'Yes, and to Clara, Birr and Kilcormac.',
      },
    ],
  },
  nearby: {
    title: 'Covering',
    accent: 'west Offaly',
    intro: 'From Ferbane out to the Shannon.',
    groups: [
      {
        county: 'Offaly',
        towns: ['Cloghan', 'Banagher', 'Shannonbridge', 'Clara', 'Birr', 'Kilcormac'],
      },
    ],
  },
  cta: {
    title: 'Want a second',
    accent: 'opinion?',
    text: 'Ring us, or send a couple of photos. You will get a straight answer and a free price, and if a tree is down we answer 24/7.',
  },
};
