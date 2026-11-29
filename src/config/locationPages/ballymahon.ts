import type { LocationPage } from './types';
import { dismantling, drive, lane, stacked } from './photos';

/**
 * Ballymahon: DRAFT (not in live.json) until the owner decides to put it live.
 * Written Nov 2026. Service-first: no history, no council content, no
 * distances, no named storms. No Cawley's job in this town is claimed: the
 * photos are the business's own, captioned without a location, and the
 * jobsDone slots are empty (shown in previews only, hidden on the live site).
 * Local notes: River Inny through the town, Newcastle Wood just outside (Coillte, longford.ie), Lough Ree to the west. Ash dieback is widespread in Irish roadside ash.
 */
export const ballymahon: LocationPage = {
  slug: 'tree-surgeon-ballymahon',
  town: 'Ballymahon',
  seoTitle: "Tree Surgeon Ballymahon, Co. Longford | Cawley's",
  description:
    'Tree surgery around Ballymahon and south Longford: pruning, felling, roadside hedges, stumps and storm call-outs. Fully insured. Free quotes.',
  hero: {
    eyebrow: 'Ballymahon, Co. Longford',
    title: 'Tree care around',
    accent: 'Ballymahon',
    intro:
      'Pruning, felling, hedges and stump grinding for houses, farms and businesses around Ballymahon and south Longford. Experienced, fully insured, with a free price before anything is cut.',
    image: lane,
  },
  intro: {
    title: 'Big gardens,',
    accent: 'big trees',
    paragraphs: [
      'Plenty of homes around Ballymahon sit on a good-sized site, often with a row of mature trees or an old hedge along the road. Those trees are usually healthy, but over the years they spread over the drive, lean towards the house or start to shade the whole garden.',
      'We look at each tree on its own merits. Some only need a crown lift or the dead wood taken out; some are better taken down, with the timber cut into logs for you. Either way, you get a clear price first and the site is left tidy.',
    ],
    facts: [
      'Roadside and boundary trees',
      'Logs cut to length if you want them',
      'Over 15 years in tree surgery',
      'Fully insured',
      'Free quotations',
      'Fallen tree? Ring 24/7',
    ],
  },
  services: {
    title: 'Work we take on',
    accent: 'around Ballymahon',
    intro: 'One tree or a whole boundary.',
    items: [
      {
        title: 'Crown lifting and thinning',
        text: 'Low limbs taken up off a driveway or lane, and a heavy crown thinned to let light into the garden.',
        href: '/tree-pruning',
      },
      {
        title: 'Felling and dismantling',
        text: 'Felled whole where there is open ground, or taken down piece by piece near the house.',
        href: '/tree-removal',
      },
      {
        title: 'Roadside hedges',
        text: 'Long hedges along a country road cut back, topped and kept clear of the road edge.',
        href: '/hedge-cutting',
      },
      {
        title: 'Stump grinding',
        text: 'Stumps ground below the surface so the ground can be reseeded or built on.',
        href: '/stump-grinding',
      },
      {
        title: 'Storm and fallen trees',
        text: 'A tree across a lane or a limb on a roof made safe. Call day or night.',
        href: '/emergency-tree-services',
      },
    ],
  },
  local: {
    title: 'The Inny',
    accent: 'and the woods',
    paragraphs: [
      'Ballymahon sits on the River Inny, with Newcastle Wood just outside the town and Lough Ree to the west. Gardens near the river tend to have alder, willow and ash, which grow quickly in damp ground and can become top-heavy.',
      'Ash dieback is now common in roadside ash. An infected ash turns brittle as it dies, so one that leans over a road, a driveway or a house is worth having looked at before it starts dropping limbs.',
    ],
  },
  jobsDone: {
    title: 'Completed jobs',
    accent: 'in Ballymahon',
    intro: 'Photos and a short note on real jobs in and around Ballymahon will go here.',
    slots: [1, 2, 3].map(() => ({ title: 'Ballymahon job to be added', photo: {} })),
  },
  proof: {
    title: 'Photos from',
    accent: 'our own jobs',
    intro: 'Taken by our team on real jobs, showing how we work on bigger trees and boundaries.',
    photos: [dismantling, stacked, drive],
  },
  advice: {
    title: 'Common questions',
    accent: 'from south Longford',
    intro: 'Things people ask before booking.',
    faqs: [
      {
        question: 'I have a row of tall trees along the road. Do they all have to come down?',
        answer:
          'Not necessarily. Often only one or two are a problem: dead, damaged or leaning. Those can come out and the rest be crown-lifted and tidied, which keeps the shelter and the look of the boundary.',
      },
      {
        question: 'Can I keep the timber?',
        answer:
          'Yes. Tell us when you ask for a price and we will cut it into rings or logs and stack it where you want it. If you would rather not have it, we take it away.',
      },
      {
        question: 'An ash on my road boundary looks bare at the top. Should I be concerned?',
        answer:
          'It could well be ash dieback. Thin, patchy leaves high in the crown in summer and dead twigs at the tips are typical signs. A dying ash over a road is worth dealing with sooner rather than later, so send us a couple of photos.',
      },
      {
        question: 'Do you work around Lanesborough and Keenagh too?',
        answer: 'Yes, along with Abbeyshrule, Newtowncashel, Ballymore and Glasson.',
      },
    ],
  },
  nearby: {
    title: 'Also covered near',
    accent: 'Ballymahon',
    intro: 'Towns and villages either side of the Inny.',
    groups: [
      {
        county: 'Longford',
        towns: ['Keenagh', 'Abbeyshrule', 'Lanesborough', 'Newtowncashel', 'Longford Town'],
      },
      { county: 'Westmeath', towns: ['Ballymore', 'Glasson', 'Athlone'] },
    ],
  },
  cta: {
    title: 'Trees getting',
    accent: 'too big?',
    text: 'Take a photo or two and send them on WhatsApp, or ring us. The quote is free and there is no obligation, and if a tree comes down, ring us at any time.',
  },
};
