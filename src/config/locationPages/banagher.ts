import type { LocationPage } from './types';
import { climbing, conifer, pruning, tidy } from './photos';

/**
 * Banagher: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: On the Shannon; Banagher is at the centre of the Shannon Callows, which flood in winter and, in recent years, in summer (RTE, Irish Times, gov.ie). Bridge to Co. Galway. Waterlogging stresses trees not suited to it.
 */
export const banagher: LocationPage = {
  slug: 'tree-surgeon-banagher',
  town: 'Banagher',
  seoTitle: "Tree Surgeon Banagher, Co. Offaly | Cawley's Tree Care",
  description:
    'Tree surgery in Banagher and along the Shannon: willow and riverside trees, pruning, removals, hedges and storm damage. Insured. Free quotations.',
  hero: {
    eyebrow: 'Banagher, Co. Offaly',
    title: 'Tree work in and around',
    accent: 'Banagher',
    intro:
      'Pruning, tree removal, willow and alder work, hedges and storm clear-ups in Banagher and along the Shannon. Fully insured, with more than fifteen years of experience.',
    image: pruning,
  },
  intro: {
    title: 'Wet ground,',
    accent: 'fast growth',
    paragraphs: [
      'The Shannon callows around Banagher flood most winters, and the trees that do well on that kind of ground, willow and alder in particular, grow very quickly. Within a few years they can shade a garden, block the view of the river or hang over a slipway.',
      'Regular cutting keeps them under control, and they recover quickly from it.',
    ],
    facts: [
      'Willow and alder cut back',
      'Riverside and flood-prone gardens',
      'Fully insured',
      'More than fifteen years',
      'Free quotes',
      'Call 24/7 for fallen trees',
    ],
  },
  services: {
    title: 'Tree services',
    accent: 'in Banagher',
    intro: 'Priced up front.',
    items: [
      {
        title: 'Riverside trees',
        text: 'Willow and alder cut back, reduced or removed.',
        href: '/tree-surgery',
      },
      {
        title: 'Pruning',
        text: 'Branches lifted, thinned or shortened to let light in and keep views open.',
        href: '/tree-pruning',
      },
      {
        title: 'Tree removal',
        text: 'Trees that have to go taken down, piece by piece where space is tight.',
        href: '/tree-removal',
      },
      { title: 'Hedge cutting', text: 'Hedges cut and kept tidy.', href: '/hedge-cutting' },
      {
        title: 'Storm work',
        text: 'Trees down after wind or flooding made safe. Ring 24/7.',
        href: '/emergency-tree-services',
      },
    ],
  },
  local: {
    title: 'Flood-prone',
    accent: 'gardens',
    paragraphs: [
      'Waterlogged ground stresses trees that are not suited to it. After a long wet spell or a flood, a tree used to drier soil can show thin leaves and dieback in the crown a season or two later, and its roots may be weakened.',
      'If a tree near the river has started to lean towards the water, or the bank under it is being washed away, have it looked at before it ends up in the river.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Banagher',
    intro: 'Photos and a short note on real jobs in and around Banagher will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Banagher job to be added', photo: {} })),
  },
  proof: {
    title: 'From',
    accent: 'our own work',
    intro: "Photos from our team's jobs.",
    photos: [climbing, tidy, conifer],
  },
  advice: {
    title: 'Riverside',
    accent: 'questions',
    intro: 'What people near the Shannon ask us.',
    faqs: [
      {
        question: 'Is there anything to check before cutting trees on a riverbank?',
        answer:
          'Work in or right beside a river can need consent, for example from Inland Fisheries Ireland or the Office of Public Works, especially if it disturbs the bank or the channel. If your trees are on the riverbank, check before work is booked. We cannot give legal advice.',
      },
      {
        question: 'Can a willow be cut back hard?',
        answer:
          'Yes. Willow regrows strongly even after heavy cutting, which makes it one of the easiest trees to keep small.',
      },
      {
        question: 'The leaves on my tree are thinning since the floods. What does that mean?',
        answer:
          'It may be stress from waterlogged roots. Some trees recover once the ground dries out; others decline. Keep an eye on it through the next growing season and send us photos if it gets worse.',
      },
      {
        question: 'Do you cover Eyrecourt and Shannonbridge?',
        answer: 'Yes, as well as Birr, Cloghan, Ferbane and Portumna.',
      },
    ],
  },
  nearby: {
    title: 'Both sides',
    accent: 'of the Shannon',
    intro: 'Offaly and east Galway.',
    groups: [
      { county: 'Offaly', towns: ['Birr', 'Cloghan', 'Ferbane', 'Shannonbridge'] },
      { county: 'Galway', towns: ['Eyrecourt', 'Portumna'] },
    ],
  },
  cta: {
    title: 'Willow',
    accent: 'taking over?',
    text: 'Send photos of the trees and the river bank, or ring us. Prices are free, and storm calls are answered 24/7.',
  },
};
