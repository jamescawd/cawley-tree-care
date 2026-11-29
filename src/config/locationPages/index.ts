import type { LocationPage } from './types';
import { athlone } from './athlone';
import { mullingar } from './mullingar';
import { birr } from './birr';
import { moate } from './moate';
import { kilbeggan } from './kilbeggan';
import { roscommon } from './roscommon';
import { boyle } from './boyle';
import { longford } from './longford';
import { tullamore } from './tullamore';
import { ballinasloe } from './ballinasloe';
import { galway } from './galway';
import { ballymahon } from './ballymahon';
import { clara } from './clara';
import { castlerea } from './castlerea';
import { strokestown } from './strokestown';
import { loughrea } from './loughrea';
import { athenry } from './athenry';
import { edenderry } from './edenderry';
import { kinnegad } from './kinnegad';
import { castlepollard } from './castlepollard';
import { edgeworthstown } from './edgeworthstown';
import { tuam } from './tuam';
import { ferbane } from './ferbane';
import { banagher } from './banagher';
import { granard } from './granard';
import { rochfortbridge } from './rochfortbridge';
import live from './live.json';

export type { LocationPage } from './types';

/** Town pages. Add one only when it has genuine local content (docs/LOCATION-PAGES.md). */
export const locationPages: LocationPage[] = [
  athlone,
  mullingar,
  birr,
  moate,
  kilbeggan,
  roscommon,
  boyle,
  longford,
  tullamore,
  ballinasloe,
  galway,
  ballymahon,
  clara,
  castlerea,
  strokestown,
  loughrea,
  athenry,
  edenderry,
  kinnegad,
  castlepollard,
  edgeworthstown,
  tuam,
  ferbane,
  banagher,
  granard,
  rochfortbridge,
];

/**
 * A town page goes live (indexable, in the sitemap and footer) only once it
 * is listed in live.json; until then it is a preview-only draft. The owner
 * decides when a town goes live (docs/LOCATION-PAGES.md).
 */
export const isLiveLocation = (slug: string): boolean => (live as string[]).includes(slug);

/**
 * Link for a town name (as written in config/areas.ts) when it has a live
 * page, so area lists link to town pages automatically as they go live.
 */
export const liveTownHref = (town: string): string | undefined => {
  const page = locationPages.find((p) => p.town === town && isLiveLocation(p.slug));
  return page ? `/${page.slug}` : undefined;
};

export const locationPage = (slug: string): LocationPage => {
  const page = locationPages.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown location page "${slug}"`);
  return page;
};
