import type { LocationPage } from './types';
import { border, chipper, laurel, tidy } from './photos';

/**
 * Rochfortbridge: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: Between Tyrrellspass and Milltownpass; bypassed by the M6 in 2006 (Wikipedia). Mix of village homes, estates and one-off rural houses. Sycamore self-seeds freely across Ireland.
 */
export const rochfortbridge: LocationPage = {
  slug: 'tree-surgeon-rochfortbridge',
  town: 'Rochfortbridge',
  seoTitle: "Tree Surgeon Rochfortbridge, Co. Westmeath | Cawley's",
  description:
    'Tree surgeon for Rochfortbridge and Tyrrellspass: hedge cutting, pruning, tree removal, stump grinding and overgrown garden clearance. Free quotes.',
  hero: {
    eyebrow: 'Rochfortbridge, Co. Westmeath',
    title: 'Hedges, trees and gardens in',
    accent: 'Rochfortbridge',
    intro:
      'Hedge cutting, pruning, tree removal, stumps and garden clearance in Rochfortbridge, Tyrrellspass and Milltownpass. Experienced, fully insured, free quotes.',
    image: laurel,
  },
  intro: {
    title: 'Gardens',
    accent: 'brought back',
    paragraphs: [
      'A garden nobody has touched for a few years can look like a big job: hedges twice their height, brambles, self-seeded sycamore and an old tree nobody has touched. We clear it in one go, cut back what is worth keeping and take away the rest.',
      'If you have just bought a house with an overgrown garden, that is often the first job, and it makes everything after it easier.',
    ],
    facts: [
      'Overgrown gardens cleared',
      'Hedges cut back hard',
      'Everything taken away',
      'Fully insured',
      '15+ years in tree surgery',
      'Free quotes',
    ],
  },
  services: {
    title: 'Garden and tree',
    accent: 'services',
    intro: 'In the order a big clear-up usually goes.',
    items: [
      {
        title: 'Clearance',
        text: 'Brambles, scrub and self-sown trees cleared.',
        href: '/site-clearance',
      },
      {
        title: 'Hedge cutting',
        text: 'Overgrown hedges cut back and reshaped.',
        href: '/hedge-cutting',
      },
      {
        title: 'Pruning',
        text: 'Trees you want to keep shaped and tidied.',
        href: '/tree-pruning',
      },
      {
        title: 'Tree removal',
        text: 'Trees that are in the way or unsafe taken down.',
        href: '/tree-removal',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps ground out, ready for a lawn or paving.',
        href: '/stump-grinding',
      },
      {
        title: 'Landscaping',
        text: 'A new lawn, paving or planting once the ground is clear.',
        href: '/landscaping',
      },
    ],
  },
  local: {
    title: 'Village gardens',
    accent: 'and country roads',
    paragraphs: [
      'Around Rochfortbridge, Tyrrellspass and Milltownpass the work is a mix: village gardens with mature trees, newer homes with fast-growing hedges, and one-off houses on the country roads with long boundaries to keep tidy.',
      'Sycamore seeds itself everywhere. Pulled or cut while small it is no trouble; left for ten years it is a tree.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Rochfortbridge',
    intro: 'Photos and a short note on real jobs in and around Rochfortbridge will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Rochfortbridge job to be added', photo: {} })),
  },
  proof: {
    title: 'Clear-ups',
    accent: 'and hedge work',
    intro: 'Our photos, from our own jobs.',
    photos: [chipper, border, tidy],
  },
  advice: {
    title: 'Before',
    accent: 'a big clear-up',
    intro: 'What people usually want to know.',
    faqs: [
      {
        question: 'How long does it take to clear an overgrown garden?',
        answer:
          'It depends on the size, the access and how much has to go. We will give you a time frame when we price it.',
      },
      {
        question: 'Can you leave some of the trees?',
        answer:
          'Of course. Tell us what you like and we will work around it. A good tree in an overgrown garden often looks much better once the scrub around it is gone.',
      },
      {
        question: 'Can you get the garden ready for a lawn?',
        answer:
          'Yes. Once it is cleared and the stumps are ground, the ground can be levelled and turfed, or laid with artificial grass, or we can price paving instead.',
      },
      {
        question: 'Do you cover Tyrrellspass and Milltownpass?',
        answer: 'Yes, and Kinnegad, Kilbeggan, Mullingar and Edenderry.',
      },
    ],
  },
  nearby: {
    title: 'Close by',
    accent: 'too',
    intro: 'Also covered.',
    groups: [
      {
        county: 'Westmeath',
        towns: ['Tyrrellspass', 'Milltownpass', 'Kinnegad', 'Kilbeggan', 'Mullingar'],
      },
      { county: 'Offaly', towns: ['Edenderry'] },
    ],
  },
  cta: {
    title: 'Ready to get',
    accent: 'the garden back?',
    text: 'Send a few photos of the garden as it is now and we will price the clear-up for free. Ring 24/7 if a tree comes down.',
  },
};
