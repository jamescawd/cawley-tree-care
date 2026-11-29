import type { LocationPage } from './types';
import { conifer, fence, hedgeLines, laurel } from './photos';

/**
 * Athenry: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Commuter town on the Galway rail line; newer estates mainly north-west and south-west of the old core (Athenry LAP). East Galway is limestone country with many stone walls. Leylandii does not regrow from bare wood.
 */
export const athenry: LocationPage = {
  slug: 'tree-surgeon-athenry',
  town: 'Athenry',
  seoTitle: "Tree Surgery in Athenry, Co. Galway | Cawley's",
  description:
    'Tree surgery in Athenry: hedge reductions, tree removal in estate gardens, pruning, stump grinding and fencing. Fully insured. Free quotes from photos.',
  hero: {
    eyebrow: 'Athenry, Co. Galway',
    title: 'Hedges and trees in',
    accent: 'Athenry',
    intro:
      'Hedge reductions, tree pruning and removal, stump grinding and fencing for homes in and around Athenry. Fully insured, more than fifteen years of experience, and a free quote from your photos.',
    image: conifer,
  },
  intro: {
    title: 'Hedges that',
    accent: 'got away from you',
    paragraphs: [
      'Many homes around Athenry are fairly new, and plenty came with a hedge or a row of conifers along the boundary for privacy. Leylandii in particular grows fast, and in fifteen or twenty years it can easily pass the height of the house.',
      'We bring hedges like that back down to a sensible height, or take them out and put up a fence instead. Young trees planted near the house that have since outgrown the spot are reduced or taken out.',
    ],
    facts: [
      'Leylandii and laurel reduced',
      'Hedges replaced with fencing',
      'Free quotes from photos',
      'Fully insured',
      '15+ years',
      'Brash chipped and taken away',
    ],
  },
  services: {
    title: 'Most asked for',
    accent: 'in Athenry',
    intro: 'Starting with the most common.',
    items: [
      {
        title: 'Hedge reduction',
        text: 'Height and width taken off an overgrown hedge, cut to a clean, even line.',
        href: '/hedge-cutting',
      },
      {
        title: 'Hedge removal and fencing',
        text: 'A hedge that is past saving removed, the roots ground out and a new fence put in.',
        href: '/fencing',
      },
      {
        title: 'Pruning',
        text: 'Young and mature trees shaped and thinned to suit the size of the garden.',
        href: '/tree-pruning',
      },
      {
        title: 'Tree removal',
        text: 'Trees planted too near the house dismantled piece by piece.',
        href: '/tree-removal',
      },
      {
        title: 'Stump grinding',
        text: 'Old hedge roots and stumps ground out along the boundary.',
        href: '/stump-grinding',
      },
    ],
  },
  local: {
    title: 'Stone walls',
    accent: 'and limestone',
    paragraphs: [
      'Much of the land around Athenry is limestone, with thin soil and plenty of stone walls. Trees on shallow soil over rock root sideways, and where they grow beside or into a wall, the roots and trunk can push stones out over time.',
      'If a tree is starting to move a wall, it is usually cheaper to deal with the tree early than to rebuild the wall later.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Athenry',
    intro: 'Photos and a short note on real jobs in and around Athenry will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Athenry job to be added', photo: {} })),
  },
  proof: {
    title: 'Our',
    accent: 'hedge and tree work',
    intro: 'Photos taken by our own team.',
    photos: [laurel, hedgeLines, fence],
  },
  advice: {
    title: 'What Athenry',
    accent: 'homeowners ask',
    intro: 'Mostly about hedges.',
    faqs: [
      {
        question: 'Can a tall hedge be reduced in one go?',
        answer:
          'For height, usually yes. Taking a lot off the sides at once is riskier, especially with conifers, which will not grow back from bare wood. Laurel and beech recover much better from a hard cut.',
      },
      {
        question: 'How often should a hedge be cut?',
        answer:
          'Most garden hedges are fine with one cut a year, or two for fast growers like leylandii. Regular light cutting keeps a hedge dense and saves a big, expensive cut-back later.',
      },
      {
        question: 'A tree is pushing over part of my stone wall. Can it be saved?',
        answer:
          'Sometimes the tree can be reduced and the wall repaired around it. Where the trunk itself is growing into the wall, removing the tree is usually the only real fix. We will look at both and tell you honestly.',
      },
      {
        question: 'Do you cover Oranmore and Claregalway?',
        answer: 'Yes, plus Craughwell, Loughrea, Tuam and Galway City.',
      },
    ],
  },
  nearby: {
    title: 'Nearby',
    accent: 'towns',
    intro: 'Also covered from Athenry.',
    groups: [
      {
        county: 'Galway',
        towns: ['Oranmore', 'Claregalway', 'Craughwell', 'Loughrea', 'Tuam', 'Galway City'],
      },
    ],
  },
  cta: {
    title: 'Ready to tame',
    accent: 'that hedge?',
    text: 'Take a photo of the hedge with the house beside it, so we can see the height, and send it on WhatsApp. We will reply with a free price.',
  },
};
