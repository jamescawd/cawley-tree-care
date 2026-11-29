import type { LocationPage } from './types';
import { dismantling, pruning, reduced, stacked } from './photos';

/**
 * Castlerea: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: River Suck and River Francis run through Castlerea; the old demesne is now a public park with mature trees (visitroscommon.ie, askaboutireland.ie). Willow and alder are commonly pollarded or reduced.
 */
export const castlerea: LocationPage = {
  slug: 'tree-surgeon-castlerea',
  town: 'Castlerea',
  seoTitle: "Tree Surgeons in Castlerea, Co. Roscommon | Cawley's",
  description:
    'Tree surgeons covering Castlerea and west Roscommon: pruning, tree removal near homes, riverside trees, hedges and stumps. Insured. Free quotes.',
  hero: {
    eyebrow: 'Castlerea, Co. Roscommon',
    title: 'Tree surgeons covering',
    accent: 'Castlerea',
    intro:
      'Crown reductions, careful tree removal, hedges and stumps for homes, farms and businesses in Castlerea and west Roscommon. Careful work, full insurance and a free quotation.',
    image: reduced,
  },
  intro: {
    title: 'Mature trees',
    accent: 'near the house',
    paragraphs: [
      'Many of the trees we are asked about were planted decades ago, when they were small and the house had plenty of room. Now they overhang the roof, fill the gutters with leaves, or have roots near the drains.',
      'Before suggesting removal we will look at whether a reduction would do the job. When a tree has to come down, it is taken apart in sections and lowered, so the roof, walls and garden stay as they were.',
    ],
    facts: [
      'Reductions before removals',
      'Sectional dismantling near buildings',
      'More than fifteen years',
      'Insured for the work we do',
      'Free, clear quotations',
      'Call us 24/7 if a tree comes down',
    ],
  },
  services: {
    title: 'How we help',
    accent: 'in Castlerea',
    intro: 'The jobs we are asked to do most.',
    items: [
      {
        title: 'Crown reduction',
        text: 'Height and spread brought in, so you keep a mature tree but smaller and safer.',
        href: '/tree-pruning',
      },
      {
        title: 'Removing a tree near the house',
        text: 'Climbed and taken apart from the top down, lowering each piece under control.',
        href: '/tree-removal',
      },
      {
        title: 'Riverside trees',
        text: 'Fast-growing willow and alder by a river or stream reduced before they become top-heavy.',
        href: '/tree-surgery',
      },
      {
        title: 'Hedges',
        text: 'Overgrown hedges trimmed, cut back hard or taken out.',
        href: '/hedge-cutting',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps that are in the way ground down below the surface.',
        href: '/stump-grinding',
      },
      {
        title: 'Emergency call-outs',
        text: 'A fallen tree on a house, car or road: ring at any hour.',
        href: '/emergency-tree-services',
      },
    ],
  },
  local: {
    title: 'Riverside',
    accent: 'gardens',
    paragraphs: [
      "The River Suck and the River Francis both run through Castlerea, and the trees in the town's demesne park show how big trees grow here. Gardens near the water often have willow and alder, which grow quickly and can split or drop limbs as they age.",
      'Cutting them back every few years keeps them in check and is far easier than dealing with a big, top-heavy tree later.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Castlerea',
    intro: 'Photos and a short note on real jobs in and around Castlerea will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Castlerea job to be added', photo: {} })),
  },
  proof: {
    title: 'Real jobs,',
    accent: 'real photos',
    intro: 'Every photo here was taken by our own team.',
    photos: [dismantling, pruning, stacked],
  },
  advice: {
    title: 'Good',
    accent: 'to ask',
    intro: 'Answers to what people ask us in west Roscommon.',
    faqs: [
      {
        question: 'Leaves from a big tree block my gutters every year. Will pruning help?',
        answer:
          'Usually. Reducing the side of the crown nearest the roof, and lifting branches clear of it, cuts down how much ends up in the gutters. It will not stop it completely, but it can make a big difference.',
      },
      {
        question: 'A tree drips sticky sap onto my car. Will pruning help?',
        answer:
          'That stickiness is usually honeydew from aphids feeding in the leaves, common on lime and sycamore. Lifting or reducing the branches that hang over the drive means less of it lands on the car. It will not stop it altogether.',
      },
      {
        question: 'Is a hollow tree always dangerous?',
        answer:
          'Not always. Many trees stand for years with some decay, because much of their strength is in the outer wood. What matters is how much sound wood is left and what the tree would hit if it failed. We will tell you honestly what we see.',
      },
      {
        question: 'Which areas do you cover from Castlerea?',
        answer: 'Ballinlough, Frenchpark, Ballaghaderreen, Elphin and out towards Roscommon Town.',
      },
    ],
  },
  nearby: {
    title: 'West Roscommon',
    accent: 'and beyond',
    intro: 'Other towns we work in.',
    groups: [
      {
        county: 'Roscommon',
        towns: ['Ballinlough', 'Frenchpark', 'Ballaghaderreen', 'Elphin', 'Roscommon Town'],
      },
    ],
  },
  cta: {
    title: 'Ask about',
    accent: 'your tree',
    text: 'Ring us or send a few photos on WhatsApp. We will say what the tree needs and what it costs, free of charge. Trees down in a storm: ring at any hour.',
  },
};
