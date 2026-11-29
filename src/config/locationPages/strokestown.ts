import type { LocationPage } from './types';
import { chipper, conifer, lane, tripod } from './photos';

/**
 * Strokestown: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: North Roscommon, on the N5 (towncentrefirst.ie, Wikipedia). Roosky and Tarmonbarry are nearby on the Shannon. Content is about rural shelter belts and hedges, not the town's history. ESB Networks must be contacted for trees near lines.
 */
export const strokestown: LocationPage = {
  slug: 'tree-surgeon-strokestown',
  town: 'Strokestown',
  seoTitle: "Tree Surgeon Strokestown, Co. Roscommon | Cawley's",
  description:
    'Tree surgery around Strokestown and north Roscommon: hedges, shelter belts, farm and roadside trees, removals and stump grinding. Free quotes.',
  hero: {
    eyebrow: 'Strokestown, Co. Roscommon',
    title: 'Farm and garden tree work near',
    accent: 'Strokestown',
    intro:
      'Hedge cutting, tree felling, shelter-belt work and storm clear-ups for houses and farms around Strokestown and north Roscommon. Fully insured, with a free price first.',
    image: chipper,
  },
  intro: {
    title: 'Rural jobs,',
    accent: 'done properly',
    paragraphs: [
      'Most of the work we are asked about in north Roscommon is outside the town: overgrown boundary hedges, lines of trees around a yard, and roadside trees that have got too big for the road beside them.',
      'We keep the road and the yard safe while we work, and chip or remove everything we cut unless you want the timber. You know the price before we start.',
    ],
    facts: [
      'Farmyards and rural homes',
      'Shelter belts and boundary hedges',
      'Brash chipped on site',
      'Fully insured',
      '15+ years in the trade',
      'Free quotes, no obligation',
    ],
  },
  services: {
    title: 'Services',
    accent: 'near Strokestown',
    intro: 'For homes, yards and farms.',
    items: [
      {
        title: 'Shelter belts',
        text: 'Overgrown lines of conifers thinned, topped or replaced in stages, so you do not lose all your shelter at once.',
        href: '/tree-surgery',
      },
      {
        title: 'Hedge cutting',
        text: 'Boundary and roadside hedges cut back and kept tidy.',
        href: '/hedge-cutting',
      },
      {
        title: 'Felling',
        text: 'Trees felled where there is room, or dismantled near sheds, houses and lines.',
        href: '/tree-removal',
      },
      {
        title: 'Clearing overgrown ground',
        text: 'Scrub, brambles and self-sown trees cleared from a field corner, a site or an old garden.',
        href: '/site-clearance',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps ground out to below ground level.',
        href: '/stump-grinding',
      },
    ],
  },
  local: {
    title: 'Shelter belts',
    accent: 'that need attention',
    paragraphs: [
      'Lines of leylandii and other conifers were planted around many houses and yards in the area for shelter. Left uncut, they grow very tall, go bare at the bottom and catch the wind like a sail.',
      'Topping a mature leylandii hard rarely looks good, because it will not regrow from bare wood. Often the better answer is to remove the worst trees in stages and plant something slower-growing in their place.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Strokestown',
    intro: 'Photos and a short note on real jobs in and around Strokestown will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Strokestown job to be added', photo: {} })),
  },
  proof: {
    title: 'Hedge and',
    accent: 'tree work',
    intro: 'All taken on our own jobs.',
    photos: [tripod, conifer, lane],
  },
  advice: {
    title: 'Shelter belt',
    accent: 'questions',
    intro: 'What farmers and homeowners ask us.',
    faqs: [
      {
        question: 'My leylandii shelter belt is too tall. Can it be cut down to half the height?',
        answer:
          'It can, but it will look bare for a long time, and a tall leylandii cut hard can become unstable. We will look at the trees and suggest either a staged reduction or replacing them in sections.',
      },
      {
        question: 'Is there a time of year when hedges cannot be cut?',
        answer:
          'Yes. Hedgerow cutting is restricted from the start of March to the end of August under the Wildlife Acts, to protect nesting birds, with exceptions such as road safety. Big hedge and shelter-belt jobs are best planned for autumn and winter.',
      },
      {
        question: 'There is a tree close to the power line into my yard. What should I do?',
        answer:
          'Contact ESB Networks before anyone touches it. Never cut or climb near an overhead line yourself. Once the line has been made safe, the tree work can go ahead.',
      },
      {
        question: 'Do you cover Elphin and Roosky?',
        answer: 'Yes, as well as Roscommon Town, Lanesborough and Ballyleague.',
      },
    ],
  },
  nearby: {
    title: 'Also near',
    accent: 'Strokestown',
    intro: 'Across north Roscommon and over the Shannon.',
    groups: [
      { county: 'Roscommon', towns: ['Elphin', 'Roosky', 'Ballyleague', 'Roscommon Town'] },
      { county: 'Longford', towns: ['Lanesborough', 'Longford Town'] },
    ],
  },
  cta: {
    title: 'A hedge or tree',
    accent: 'out of hand?',
    text: 'Send us photos or ring for a chat. Quotes are free, and for a tree down on a road or a building, we answer 24/7.',
  },
};
