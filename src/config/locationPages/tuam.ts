import type { LocationPage } from './types';
import { dismantling, drive, pruning, tidy } from './photos';

/**
 * Tuam: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Second-largest settlement in Co. Galway, designated a Key Town; new housing on several sides of town (Galway County Council). Drained by the River Nanny. Prunus is pruned in summer (silver leaf); birch and maple bleed if cut in late winter/spring.
 */
export const tuam: LocationPage = {
  slug: 'tree-surgeon-tuam',
  town: 'Tuam',
  seoTitle: "Tree Surgeons in Tuam, Co. Galway | Cawley's Tree Care",
  description:
    'Tree surgeons covering Tuam and north Galway: pruning, removals, hedge cutting, stump grinding and fallen trees. Fully insured. Free quotes from photos.',
  hero: {
    eyebrow: 'Tuam, Co. Galway',
    title: 'Tree surgeons covering',
    accent: 'Tuam',
    intro:
      'Pruning, tree removal, hedge cutting and stump grinding across Tuam and north Galway, for houses, businesses and sites. Experienced, fully insured, and happy to price from your photos.',
    image: drive,
  },
  intro: {
    title: 'One team,',
    accent: 'start to finish',
    paragraphs: [
      'From the first photo to the last rake of the lawn, the same experienced team looks after your job. We explain what the tree needs, give you a clear price, and do the work ourselves.',
      'We have been doing tree surgery for more than fifteen years and we are fully insured. Branches are chipped, timber is cut and stacked or taken away, and nothing is left behind.',
    ],
    facts: [
      'Same team from quote to clean-up',
      'Free quotes from your photos',
      'Fully insured',
      '15+ years',
      'Chipping and log cutting',
      'Emergencies: call 24/7',
    ],
  },
  services: {
    title: 'What we cover',
    accent: 'in Tuam',
    intro: 'Tree work for homes and businesses.',
    items: [
      {
        title: 'Tree pruning',
        text: 'Crown lifts, thinning and reductions.',
        href: '/tree-pruning',
      },
      {
        title: 'Tree removal',
        text: 'Controlled felling or sectional dismantling.',
        href: '/tree-removal',
      },
      { title: 'Hedge cutting', text: 'Hedges trimmed and reduced.', href: '/hedge-cutting' },
      {
        title: 'Stump grinding',
        text: 'Stumps ground down out of sight.',
        href: '/stump-grinding',
      },
      {
        title: 'Commercial and site work',
        text: 'Trees and overgrowth cleared from business premises and development sites.',
        href: '/site-clearance',
      },
      {
        title: 'Fallen trees',
        text: 'Trees down after a storm. Call at any hour.',
        href: '/emergency-tree-services',
      },
    ],
  },
  local: {
    title: 'A growing town,',
    accent: 'growing trees',
    paragraphs: [
      'Tuam is the second-largest town in County Galway and it has kept growing, with newer homes on several sides of town. Trees planted in those gardens are now reaching the size where they need a first proper prune, and that early work shapes how the tree grows for years.',
      'A young tree that is pruned well is far cheaper to look after than one left until it is too big for its space.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Tuam',
    intro: 'Photos and a short note on real jobs in and around Tuam will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Tuam job to be added', photo: {} })),
  },
  proof: {
    title: 'Work by',
    accent: 'our own team',
    intro: 'Photos taken on our jobs.',
    photos: [pruning, dismantling, tidy],
  },
  advice: {
    title: 'Good questions',
    accent: 'to ask us',
    intro: 'Answered.',
    faqs: [
      {
        question: 'When should a young tree first be pruned?',
        answer:
          'Once it has settled in, usually a few years after planting. Light pruning to take out crossing branches and competing leaders sets up a strong shape and avoids big cuts later.',
      },
      {
        question: 'Can trees be pruned in summer?',
        answer:
          'Yes, many can. Cherry and plum are best pruned in summer, which lowers the risk of disease. Others, such as birch and maple, bleed sap if cut in late winter or spring, so timing matters.',
      },
      {
        question: 'Do you need to come out to give a price?',
        answer:
          'Often not. Clear photos showing the whole tree and its surroundings are enough for most jobs. For bigger or awkward ones we will arrange a visit.',
      },
      {
        question: 'Do you work in Dunmore, Headford and Glenamaddy?',
        answer: 'Yes, along with Mountbellew, Claregalway and Athenry.',
      },
    ],
  },
  nearby: {
    title: 'North Galway',
    accent: 'towns we cover',
    intro: 'And the villages between them.',
    groups: [
      {
        county: 'Galway',
        towns: ['Dunmore', 'Headford', 'Glenamaddy', 'Mountbellew', 'Claregalway', 'Athenry'],
      },
    ],
  },
  cta: {
    title: 'Send us',
    accent: 'a photo',
    text: 'Of the tree, the hedge or the stump. We will reply with our opinion and a free price. Trees down in bad weather: ring 24/7.',
  },
};
