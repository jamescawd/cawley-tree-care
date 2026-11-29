import type { LocationPage } from './types';
import { drive, fence, hedgeTall, laurel } from './photos';

/**
 * Kinnegad: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Commuter town; about 79% of homes recorded in Census 2016 were built 1991-2010; youngest average age of Westmeath towns in Census 2022 (Wikipedia, Westmeath Examiner).
 */
export const kinnegad: LocationPage = {
  slug: 'tree-surgeon-kinnegad',
  town: 'Kinnegad',
  seoTitle: "Tree Surgeon Kinnegad, Co. Westmeath | Cawley's",
  description:
    'Kinnegad tree surgeon: overgrown leylandii cut down to size, trees too close to houses removed, stumps ground and fences put up. Insured. Free quotes.',
  hero: {
    eyebrow: 'Kinnegad, Co. Westmeath',
    title: 'Hedge and tree work in',
    accent: 'Kinnegad',
    intro:
      'Leylandii and hedge reductions, tree removal, stump grinding and new fencing for homes in Kinnegad. Experienced, fully insured and able to price from photos.',
    image: hedgeTall,
  },
  intro: {
    title: 'Twenty years',
    accent: 'of growth',
    paragraphs: [
      'Most homes in Kinnegad were built from the 1990s onwards, and the trees and hedges planted with them have had twenty years or more to grow. That is when a leylandii hedge goes from a neat screen to a wall that shades the whole garden, and a small tree by the front door starts to lift the paving.',
      'We bring overgrown hedges back under control, take out trees that are too close to the house, and put in fencing where a hedge is better gone.',
    ],
    facts: [
      'Leylandii brought back under control',
      'Trees too close to houses removed',
      'Fencing where hedges come out',
      'Fully insured',
      '15+ years of experience',
      'Free quotes',
    ],
  },
  services: {
    title: 'Jobs we take on',
    accent: 'in Kinnegad',
    intro: 'The work people ask us for most.',
    items: [
      {
        title: 'Hedge reduction',
        text: 'Tall hedges cut down to a height that can be kept tidy from a stepladder.',
        href: '/hedge-cutting',
      },
      {
        title: 'Tree removal',
        text: 'Trees too close to walls, drains or the house taken down in sections.',
        href: '/tree-removal',
      },
      {
        title: 'Pruning',
        text: 'Trees shaped and kept to a size that suits the garden.',
        href: '/tree-pruning',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps and hedge roots ground out before paving, fencing or a new lawn.',
        href: '/stump-grinding',
      },
      { title: 'Fencing', text: 'A new fence where an old hedge used to be.', href: '/fencing' },
    ],
  },
  local: {
    title: 'Roots, paving',
    accent: 'and boundaries',
    paragraphs: [
      'In smaller gardens the trouble usually comes from where a tree was planted rather than the tree itself: a birch or cherry beside a driveway lifting the paving, or a hedge on a shared boundary that neither neighbour can reach.',
      'Shared hedges are easiest when both neighbours agree the work and the cost. We can price it so you both see what is involved.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Kinnegad',
    intro: 'Photos and a short note on real jobs in and around Kinnegad will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Kinnegad job to be added', photo: {} })),
  },
  proof: {
    title: 'Hedges, trees',
    accent: 'and fencing',
    intro: 'Photos from our own jobs.',
    photos: [fence, laurel, drive],
  },
  advice: {
    title: 'Kinnegad',
    accent: 'questions answered',
    intro: 'The ones we hear most.',
    faqs: [
      {
        question: 'Roots are lifting my driveway. Do I have to remove the tree?',
        answer:
          'Not always, but cutting large roots can make a tree unstable, so it is not something to do without advice. If the tree is small and close to the drive, removing it and grinding out the stump is often the long-term fix.',
      },
      {
        question: 'What height should a garden hedge be?',
        answer:
          'There is no single rule, but a hedge you can reach from a stepladder, usually around two metres, is far easier and cheaper to keep tidy than one that needs a tower or a climber every year.',
      },
      {
        question: 'Can you take out a leylandii hedge and put up a fence in the same week?',
        answer:
          'Usually, yes. The hedge comes out and the roots are ground first, then the fence goes in. We price it as one job.',
      },
      {
        question: 'Do you cover Rochfortbridge and Killucan?',
        answer: 'Yes, along with Milltownpass, Delvin, Mullingar and Edenderry.',
      },
    ],
  },
  nearby: {
    title: 'Also serving',
    accent: 'nearby',
    intro: 'Towns and villages around Kinnegad.',
    groups: [
      {
        county: 'Westmeath',
        towns: ['Rochfortbridge', 'Milltownpass', 'Killucan', 'Delvin', 'Mullingar'],
      },
      { county: 'Offaly', towns: ['Edenderry'] },
    ],
  },
  cta: {
    title: 'Hedge taller',
    accent: 'than the house?',
    text: 'Send us a photo and we will tell you what it would take to bring it back down, with a free price. Call any time if a tree has come down.',
  },
};
