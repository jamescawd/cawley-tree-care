import type { LocationPage } from './types';
import { border, dismantling, grass, tidy } from './photos';

/**
 * Loughrea: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Lough Rea beside the town, Slieve Aughty hills to the south; strong housing growth with new estates on the edges of town (Loughrea LAP 2024-2030, An Bord Pleanala reports). Landscaping, fencing and artificial grass are confirmed services.
 */
export const loughrea: LocationPage = {
  slug: 'tree-surgeon-loughrea',
  town: 'Loughrea',
  seoTitle: "Tree Surgeons in Loughrea, Co. Galway | Cawley's",
  description:
    'Tree surgeons for Loughrea: reductions and removals in estates and gardens, hedge cutting, stump grinding, plus fencing and garden work. Free quotes.',
  hero: {
    eyebrow: 'Loughrea, Co. Galway',
    title: 'Trees and hedges in',
    accent: 'Loughrea',
    intro:
      'Tree reductions, removals, hedge cutting and stump grinding in Loughrea, with fencing and garden work when the trees are done. One insured team, one clear price.',
    image: tidy,
  },
  intro: {
    title: 'From the tree',
    accent: 'to the finished garden',
    paragraphs: [
      'Taking out a tree or an overgrown hedge often leaves a gap: a bare boundary, a patch of lawn that will not grow, a stump in the way. As well as the tree work, we can grind out the stump, put up new fencing and finish the ground, so you deal with one team instead of three.',
      'We have more than fifteen years of experience, we are fully insured, and every job is priced before it starts.',
    ],
    facts: [
      'Tree and hedge work',
      'Stumps ground out',
      'New fencing after removals',
      'Fully insured',
      'Over 15 years',
      'Free quotations',
    ],
  },
  services: {
    title: 'What we offer',
    accent: 'in Loughrea',
    intro: 'Tree work first, garden work after if you need it.',
    items: [
      {
        title: 'Tree reduction',
        text: 'A tree that is too big for its space brought down to size.',
        href: '/tree-pruning',
      },
      {
        title: 'Tree removal',
        text: 'Removed in sections where houses are close together.',
        href: '/tree-removal',
      },
      {
        title: 'Hedge cutting',
        text: 'Hedges trimmed, lowered or removed.',
        href: '/hedge-cutting',
      },
      {
        title: 'Stump grinding',
        text: 'Ground out so the area can be turfed, paved or planted.',
        href: '/stump-grinding',
      },
      {
        title: 'Fencing',
        text: 'New boundary fencing once an old hedge or row of trees is gone.',
        href: '/fencing',
      },
      {
        title: 'Artificial grass',
        text: 'For a lawn that never recovered from tree shade or roots.',
        href: '/artificial-grass',
      },
    ],
  },
  local: {
    title: 'Estates',
    accent: 'and older gardens',
    paragraphs: [
      'Loughrea has grown a lot in recent years, with new estates on the edges of town. In those gardens the usual jobs are fast-growing hedges planted for privacy that have doubled in height, and trees put in too near the house or the boundary.',
      'Older properties around the town are more likely to have large, mature trees in small spaces. Those usually need climbing work and careful sectional removal rather than felling.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Loughrea',
    intro: 'Photos and a short note on real jobs in and around Loughrea will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Loughrea job to be added', photo: {} })),
  },
  proof: {
    title: 'Trees, then',
    accent: 'the garden',
    intro: 'Tree and garden work by our own team. None of these are stock photos.',
    photos: [border, grass, dismantling],
  },
  advice: {
    title: 'Questions',
    accent: 'from Loughrea',
    intro: 'What homeowners here ask us.',
    faqs: [
      {
        question: "My neighbour's tree hangs over my garden. Can you cut it back?",
        answer:
          "Generally you can cut back branches that cross onto your side of the boundary, but no further, and the cuttings should be offered back to the tree's owner. It is always better to talk to your neighbour first. This is general information, not legal advice.",
      },
      {
        question: 'How soon can I lay a lawn or patio after a stump is ground out?',
        answer:
          'A lawn can usually go down straight away once the grindings are cleared and the hole topped up with soil. For paving, allow a few weeks for the soil to settle first.',
      },
      {
        question: 'Is it worth keeping a big tree in a small garden?',
        answer:
          'Sometimes. A careful reduction every few years can keep a good tree in proportion with the garden. If it is too close to the house or already causing damage, removing it and planting something smaller is usually the better long-term answer.',
      },
      {
        question: 'Do you work in Craughwell, Athenry and Portumna?',
        answer: 'Yes, as well as Gort, Ballinasloe and the villages around them.',
      },
    ],
  },
  nearby: {
    title: 'Also covering',
    accent: 'east Galway',
    intro: 'Within reach of Loughrea.',
    groups: [
      { county: 'Galway', towns: ['Craughwell', 'Athenry', 'Gort', 'Portumna', 'Ballinasloe'] },
    ],
  },
  cta: {
    title: 'Plan the tree work',
    accent: 'and the garden',
    text: 'Send a few photos of the tree and the space around it, and tell us what you would like the garden to look like after. We will price the lot, free of charge. Fallen trees: ring 24/7.',
  },
};
