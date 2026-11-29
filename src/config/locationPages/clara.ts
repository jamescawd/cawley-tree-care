import type { LocationPage } from './types';
import { cutting, stormBeech, tidy, uprooted } from './photos';

/**
 * Clara: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: River Brosna runs through Clara; Clara Bog (NPWS nature reserve) lies about 2 km south of the town. Trees on wet or peaty soils root shallowly; birch is short-lived and decays as it ages.
 */
export const clara: LocationPage = {
  slug: 'tree-surgeon-clara',
  town: 'Clara',
  seoTitle: "Tree Surgeon Clara, Co. Offaly | Cawley's Tree Care",
  description:
    'Tree surgeon for Clara and the Brosna area: tall and wind-thrown trees, removals, pruning, hedges and stumps. Insured, 15+ years. Free quotes.',
  hero: {
    eyebrow: 'Clara, Co. Offaly',
    title: 'Tree surgeon for',
    accent: 'Clara',
    intro:
      'Tree removal, pruning, hedge cutting and storm clear-ups in Clara and the surrounding townlands, from a fully insured team with more than fifteen years of experience.',
    image: uprooted,
  },
  intro: {
    title: 'Soft ground,',
    accent: 'shallow roots',
    paragraphs: [
      'Around Clara a lot of gardens are on damp or peaty ground. Trees in that kind of soil tend to root wide and shallow rather than deep, which is fine in calm weather but means a tall tree can go over, roots and all, in a strong wind.',
      'If you have a tall conifer or a big tree near the house, we can tell you whether it is stable, whether reducing it would help, or whether it would be safer to take it down. You get our honest view and a fixed price.',
    ],
    facts: [
      'Trees on wet or peaty ground',
      'Wind-thrown trees cleared',
      'Fully insured',
      '15+ years of experience',
      'Quotes at no cost',
      'Emergency calls taken 24/7',
    ],
  },
  services: {
    title: 'Services for',
    accent: 'Clara homes',
    intro: 'Every job priced before we begin.',
    items: [
      {
        title: 'Tree removal',
        text: 'Tall or unstable trees taken down under control, in sections where they stand close to the house.',
        href: '/tree-removal',
      },
      {
        title: 'Reducing tall trees',
        text: 'Height taken off a tree that catches the wind, so it is lighter and less likely to fail.',
        href: '/tree-pruning',
      },
      {
        title: 'Uprooted and leaning trees',
        text: 'Trees that have gone over or started to tilt made safe and cleared. Call any time, day or night.',
        href: '/emergency-tree-services',
      },
      {
        title: 'Hedge cutting',
        text: 'Leylandii, laurel and mixed hedges cut back, reduced in height or removed.',
        href: '/hedge-cutting',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps ground out, and the lifted root plates of fallen trees cut up and cleared.',
        href: '/stump-grinding',
      },
    ],
  },
  local: {
    title: 'The Brosna',
    accent: 'and the bog',
    paragraphs: [
      'The River Brosna runs through Clara, and Clara Bog lies just south of the town. Willow, alder and birch grow fast in wet ground along the river and around the bog, and they are often what ends up crowding a garden or a drain.',
      'Birch in particular is short-lived and tends to rot from the inside once it matures, so an old birch near a house or a shed should be checked rather than left.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Clara',
    intro: 'Photos and a short note on real jobs in and around Clara will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Clara job to be added', photo: {} })),
  },
  proof: {
    title: 'Some of',
    accent: 'our tree work',
    intro: 'Photos from our own jobs, to show how we work.',
    photos: [stormBeech, cutting, tidy],
  },
  advice: {
    title: 'Clara',
    accent: 'questions',
    intro: 'What people tend to ask us.',
    faqs: [
      {
        question: 'My tree is leaning more than it used to. Is that serious?',
        answer:
          'A tree that has always leaned is usually fine. One that has started to lean recently, especially after wind, with cracked or lifted soil on the far side, may have damaged roots. Keep people and cars away from it and send us photos.',
      },
      {
        question: "A tree has come down in a field and is not in anyone's way. Can it wait?",
        answer:
          'It is still worth dealing with soon. A fallen tree can be under heavy tension, and the root plate can tip back upright once the trunk is cut. That is a job for experienced hands, not a weekend chainsaw.',
      },
      {
        question: 'Can you take a tree down without damaging the lawn?',
        answer:
          'We lay boards where needed, lower sections on ropes rather than dropping them, and rake up afterwards. Soft ground in winter can still mark, so for a good lawn it is sometimes better to wait for drier weather.',
      },
      {
        question: 'Do you also cover Moate, Kilbeggan and Ferbane?',
        answer: 'Yes, and Tullamore, Mucklagh and the country in between.',
      },
    ],
  },
  nearby: {
    title: 'Near',
    accent: 'Clara',
    intro: 'Also on our list.',
    groups: [
      { county: 'Offaly', towns: ['Tullamore', 'Ferbane', 'Mucklagh', 'Kilcormac'] },
      { county: 'Westmeath', towns: ['Moate', 'Kilbeggan'] },
    ],
  },
  cta: {
    title: 'Worried about',
    accent: 'a tall tree?',
    text: 'Send us a photo of it, with the house or road in the picture so we can see what is around it. We will come back with our honest opinion and a price, free of charge. Fallen tree? Ring 24/7.',
  },
};
