/**
 * ODIN°™ handoff module.
 *
 * ODIN° is the complete Infinitum suite, unified into one command, intelligence
 * and autonomy system for military use only. It is organized around the
 * Observe–Orient–Decide–Act decision cycle; each layer feeds the next.
 *
 * Source: the ODIN° product page build on the live Infinitum site.
 * Product names follow brand/wordmarks.md (NEMESIS is now DAEMON).
 */

export const TM = '<sup class="tm">™</sup>';

export type LayerId = 'observe' | 'orient' | 'decide' | 'act';

export interface OdinProduct {
  /** URL slug under /products/ */
  slug: string;
  /** Exact wordmark, without ™ */
  wordmark: string;
  /** What the product does inside ODIN° */
  role: string;
}

export interface OdinLayer {
  id: LayerId;
  index: '01' | '02' | '03' | '04';
  name: string;
  purpose: string;
  products: OdinProduct[];
}

export const ODIN = {
  wordmark: 'ODIN°',
  slug: 'odin',
  summary:
    'ODIN° is the complete Infinitum suite, unified into one command, intelligence and autonomy system for military use only.',
  militaryOnly: true,
  /** ODIN° has no public token and no data sale. */
  publicToken: false,
  /** Mission data never enters the Infinitum Nexus; ODIN° runs its own private, permissioned Firmament ledger. */
  ledger: 'private-permissioned-firmament',
} as const;

export const ODIN_LAYERS: readonly OdinLayer[] = [
  {
    id: 'observe',
    index: '01',
    name: 'Observe',
    purpose: 'Sense the whole battlespace',
    products: [
      { slug: 'argus', wordmark: '>_ARGUS', role: 'ISR and sensor fusion across every feed' },
      { slug: 'pollen', wordmark: 'POLLEN', role: 'Coordinated micro-aircraft swarm coverage' },
      { slug: 'flower', wordmark: 'Flower', role: 'Field launch, recovery and charging for POLLEN' },
      { slug: 'orbis', wordmark: 'ORBIS', role: 'Protected spherical drone for confined spaces' },
      { slug: 'daemon', wordmark: 'DAEMON', role: 'VECTOR, WARDEN and ZENITH aircraft for reconnaissance' },
      { slug: 'hrvst', wordmark: '[HRVST]', role: 'Soldier-captured field observations' },
    ],
  },
  {
    id: 'orient',
    index: '02',
    name: 'Orient',
    purpose: 'Turn data into understanding',
    products: [
      { slug: 'spectre', wordmark: '+SPCTR', role: 'Open-source intelligence and threat research' },
      { slug: 'eidetic', wordmark: 'ei·det·ic', role: 'Authorized identity resolution' },
      { slug: 'metatron', wordmark: 'METATRON¹⁰⁰', role: 'Common operating picture and analytics' },
    ],
  },
  {
    id: 'decide',
    index: '03',
    name: 'Decide',
    purpose: 'Plan faster than the adversary',
    products: [
      { slug: 'scalus', wordmark: 'SCALVS.ai', role: 'AI agents that draft courses of action' },
      { slug: 'architect', wordmark: ':\\ARCHITECT\\', role: 'Tasking and orchestration with commander approval' },
    ],
  },
  {
    id: 'act',
    index: '04',
    name: 'Act',
    purpose: 'Move orders and teams through contested ground',
    products: [
      { slug: 'aether', wordmark: 'ÆTHER', role: 'Resilient mesh networking to the tactical edge' },
      { slug: 'fabric', wordmark: 'FABRIC', role: 'Secure voice, text and data communications' },
      { slug: 'eon', wordmark: 'E(O)N', role: 'Wearable electronic-warfare protection and secure comms' },
      { slug: 'slug', wordmark: 'SLUG', role: 'Ground resupply, evacuation and relay' },
    ],
  },
];

/** Runs underneath every layer. */
export const ODIN_FOUNDATION: readonly OdinProduct[] = [
  { slug: 'cumulus-exchange', wordmark: 'Cumulus://Cloud', role: 'Sovereign, air-gap-capable cloud and edge compute' },
  { slug: 'firmament-network', wordmark: 'Firmament Network', role: 'Permissioned ledger for chain of custody and audit' },
  { slug: 'throne', wordmark: '#THRONE', role: 'Rugged field computers' },
];

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Wordmark as HTML with the ™ mark, per BUILD_RULES.md §4. */
export const wordmarkHtml = (wordmark: string, mil = false) =>
  `${escapeHtml(wordmark)}${TM}${mil ? ' MIL' : ''}`;

/** Every product in ODIN°, in decision-cycle order, then the foundation. */
export const allOdinProducts = (): OdinProduct[] => [
  ...ODIN_LAYERS.flatMap((l) => l.products),
  ...ODIN_FOUNDATION,
];

/** Render one layer as a list, linking to each product's military section. */
export const renderLayerHtml = (layer: OdinLayer): string =>
  `<section class="odin-layer" id="odin-${layer.id}">` +
  `<p class="one-label">${layer.index} / ${layer.name}</p><h3>${layer.purpose}</h3><ul>` +
  layer.products
    .map((p) => `<li><a href="/products/${p.slug}#military"><strong>${wordmarkHtml(p.wordmark, true)}</strong></a><span>${p.role}</span></li>`)
    .join('') +
  `</ul></section>`;
