import type { LocationPage } from './types';
import { drive, hedgeLines, lane, tripod } from './photos';

/**
 * Edgeworthstown: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: The N4 and N55 meet at the town, and the Dublin-Sligo railway runs through it (Irish Rail, Wikipedia). Roads Act: landowners must take reasonable care that roadside trees and hedges are not a danger. ESB Networks for lines.
 */
export const edgeworthstown: LocationPage = {
  slug: 'tree-surgeon-edgeworthstown',
  town: 'Edgeworthstown',
  seoTitle: "Tree Surgeon Edgeworthstown, Co. Longford | Cawley's",
  description:
    'Tree surgeon covering Edgeworthstown and east Longford: roadside hedges and trees, pruning, removals, stumps and fallen trees. Insured. Free quotes.',
  hero: {
    eyebrow: 'Edgeworthstown, Co. Longford',
    title: 'Tree work around',
    accent: 'Edgeworthstown',
    intro:
      'Roadside trees and hedges, pruning, removals and stumps in Edgeworthstown and east Longford, for homes, farms and businesses. Fully insured, more than fifteen years of experience, free quotes.',
    image: hedgeLines,
  },
  intro: {
    title: 'Trees near',
    accent: 'roads and wires',
    paragraphs: [
      "With the N4 and N55 meeting at the town and the railway running through it, plenty of properties here have trees and hedges along a busy road or close to overhead lines. Overhanging branches and tall hedges by a road need to be kept clear for everyone's safety.",
      'Where a tree is near an electricity line, ESB Networks needs to be contacted before any work. We will tell you when that applies.',
    ],
    facts: [
      'Roadside hedges kept clear',
      'Pruning and removals',
      'Fully insured',
      'More than fifteen years',
      'Free quotations',
      'Fallen trees: call 24/7',
    ],
  },
  services: {
    title: 'Tree and hedge work',
    accent: 'in east Longford',
    intro: 'For houses, farms and businesses.',
    items: [
      {
        title: 'Roadside hedges',
        text: 'Hedges along roads and lanes cut back to keep sightlines and footpaths clear.',
        href: '/hedge-cutting',
      },
      {
        title: 'Pruning',
        text: 'Low or overhanging branches lifted clear of roads, roofs and drives.',
        href: '/tree-pruning',
      },
      {
        title: 'Removal',
        text: 'Dead or unsafe trees taken down under control.',
        href: '/tree-removal',
      },
      {
        title: 'Stump grinding',
        text: 'Old stumps ground away below ground level.',
        href: '/stump-grinding',
      },
      {
        title: 'Storm call-outs',
        text: 'Fallen trees on roads and buildings made safe, day or night.',
        href: '/emergency-tree-services',
      },
    ],
  },
  local: {
    title: 'Trees along',
    accent: 'the road',
    paragraphs: [
      "If a tree or hedge on your land is beside a public road, keeping it safe is the landowner's responsibility. Dead trees, low branches over the road and hedges blocking the view at an entrance are the usual problems.",
      'Autumn and winter are the time to deal with them: outside the bird-nesting season, and before the winter storms test the trees.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Edgeworthstown',
    intro: 'Photos and a short note on real jobs in and around Edgeworthstown will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Edgeworthstown job to be added', photo: {} })),
  },
  proof: {
    title: 'Photos of',
    accent: 'our own work',
    intro: 'All from jobs our team has done.',
    photos: [lane, drive, tripod],
  },
  advice: {
    title: 'Asked',
    accent: 'around Edgeworthstown',
    intro: 'Mostly about trees beside roads.',
    faqs: [
      {
        question: 'Am I responsible for trees along the road in front of my house?',
        answer:
          'Generally yes, if the trees are on your land. The law expects owners to take reasonable steps so that roadside trees and hedges do not endanger road users. If you are unsure where your boundary lies, check first.',
      },
      {
        question: 'A tree from my land fell across the road overnight. What should I do?',
        answer:
          'If it is blocking the road, ring 112 or 999 so the road can be made safe for traffic, then ring us. Do not try to drag it clear yourself.',
      },
      {
        question: 'How do I know if a branch is dead?',
        answer:
          'In summer it has no leaves while the rest of the tree does. In winter, look for bark falling off, fungus, or twigs that snap cleanly. Dead branches over a road or path should be dealt with first.',
      },
      {
        question: 'Do you cover Granard, Ballinalee and Ardagh?',
        answer: 'Yes, as well as Longford Town and Drumlish.',
      },
    ],
  },
  nearby: {
    title: 'Elsewhere in',
    accent: 'Co. Longford',
    intro: 'Also covered from Edgeworthstown.',
    groups: [
      {
        county: 'Longford',
        towns: ['Longford Town', 'Granard', 'Ballinalee', 'Ardagh', 'Drumlish'],
      },
    ],
  },
  cta: {
    title: 'Need a hedge cut back',
    accent: 'from the road?',
    text: 'Send a photo or ring us for a free price. If a tree has fallen across a road, ring us any time, day or night.',
  },
};
