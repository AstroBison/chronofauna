/**
 * Builds the cladogram behind the tree page from the Paleobiology Database.
 *
 *   node scripts/fetch-phylogeny.mjs
 *
 * Writes:
 *   src/data/phylogeny.ts   (the nested tree, generated — do not hand-edit)
 *
 * WHAT THIS IS, AND IS NOT. PBDB returns a *classification* — the chain of
 * parent taxa above a genus. For vertebrates that classification is largely
 * cladistic (its nodes are clades like Avemetatarsalia and Ornithodira, not
 * Linnaean ranks), so the branching order is real and sourced. What it is not
 * is a phylogeny computed from character data: there are no branch lengths, and
 * a node's children are unordered. The page says so; don't let the UI imply
 * otherwise.
 *
 * Re-runnable and idempotent. The generated file is committed, so a plain
 * `npm install && npm run dev` never needs the network.
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { CREATURES } from "../src/data/creatures.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_FILE = join(ROOT, "src", "data", "phylogeny.ts");

/**
 * The chain PBDB returns runs all the way to "Life", and the first dozen or so
 * entries are identical for every animal on this chart. They are dropped: a
 * cladogram whose first ten columns never branch is ten columns of nothing.
 */
const STEM = new Set([
  "Life",
  "Eucarya",
  "Opisthokonta",
  "Animalia",
  "Bilateria",
  "Eubilateria",
  "Deuterostomia",
]);

/**
 * What each `group` implies about the classification PBDB should return.
 *
 * This exists because the homonym trap has now bitten twice: a bare "Dvinia"
 * matched a Precambrian taxon, and a bare "Rubidgea" matched a Permian seed
 * plant — which meant a sabre-toothed gorgonopsian was showing Glossopteris
 * leaves on its fossil map. Nothing errors when that happens, because the wrong
 * taxon answers perfectly well.
 *
 * Checking the returned chain against the group we already believe the animal
 * belongs to catches it for free, and catches plain group misassignments too.
 */
const EXPECTED = {
  theropod: { must: "Dinosauria" },
  sauropodomorph: { must: "Dinosauria" },
  ornithischian: { must: "Dinosauria" },
  pterosaur: { must: "Pterosauria" },
  synapsid: { must: "Synapsida" },
  mammal: { must: "Synapsida" },
  hominin: { must: "Primates" },
  // Temnospondyls sit under Amphibia but the lepospondyls (Diplocaulus) do not,
  // so the test that actually separates them from the reptiles is amniote-ness.
  amphibian: { must: "Tetrapoda", mustNot: "Amniota" },
  "marine-reptile": { must: "Amniota" },
  "other-reptile": { must: "Amniota" },
  fish: { mustNot: "Tetrapoda" },
};

function checkGroup(creature, chain) {
  const rule = EXPECTED[creature.group];
  if (!rule) return null;
  const names = new Set(chain.map((c) => c.name));
  if (rule.must && !names.has(rule.must)) {
    return `expected ${rule.must} in its classification for group "${creature.group}"`;
  }
  if (rule.mustNot && names.has(rule.mustNot)) {
    return `found ${rule.mustNot} in its classification, impossible for group "${creature.group}"`;
  }
  return null;
}

async function parentChain(taxon) {
  const url =
    "https://paleobiodb.org/data1.2/taxa/list.json?base_name=" +
    encodeURIComponent(taxon) +
    "&rel=all_parents&show=class";
  const response = await fetch(url);
  if (!response.ok) return [];
  const body = await response.json();
  return (body.records ?? [])
    .map((r) => ({ name: r.nam, rank: r.rnk }))
    .filter((n) => n.name && !STEM.has(n.name));
}

// ── Build ─────────────────────────────────────────────────────────────────
console.log("Classification (Paleobiology Database)\n");

const root = { name: "Gnathostomata", rank: "superclass", children: new Map() };
const missing = [];
const suspect = [];

for (const creature of CREATURES) {
  const chain = await parentChain(creature.name);

  // The leaf we want is the deepest node PBDB returns, which is the genus or
  // the binomial depending on what `name` asked for.
  if (!chain.length) {
    missing.push(creature.name);
    console.log(`  ✗ ${creature.name.padEnd(26)} no classification`);
    continue;
  }

  const problem = checkGroup(creature, chain);
  if (problem) {
    suspect.push({ name: creature.name, problem });
    console.log(`  ⚠ ${creature.name.padEnd(26)} ${problem}`);
  }

  let node = root;
  for (const step of chain) {
    // Skip anything at or above the root we chose.
    if (step.name === root.name) continue;
    if (!node.children.has(step.name)) {
      node.children.set(step.name, { name: step.name, rank: step.rank, children: new Map() });
    }
    node = node.children.get(step.name);
  }
  node.creatureId = creature.id;
}

/**
 * Collapse runs of single-child nodes.
 *
 * Every node in the raw chain is kept by PBDB whether or not anything branches
 * there, so Tyrannosaurus arrives 45 deep. Splicing out nodes that have exactly
 * one child and carry no species of their own leaves a tree whose internal
 * nodes are real branch points — which is what a cladogram is — and takes the
 * depth down to something a screen can hold. The names passed through are kept
 * on `via` rather than thrown away, so the page can still show that a branch
 * runs through Avemetatarsalia on its way to the dinosaurs.
 */
function collapse(node) {
  let via = node.via ?? [];
  let current = node;

  while (current.children.size === 1 && current.creatureId === undefined) {
    const [only] = current.children.values();
    via = [...via, { name: current.name, rank: current.rank }];
    current = only;
  }

  const children = [...current.children.values()].map(collapse);
  // Deepest-first keeps the tip labels of long-lived lineages from stacking up
  // against each other at the top of the page.
  children.sort((a, b) => a.name.localeCompare(b.name));

  return {
    name: current.name,
    rank: current.rank,
    ...(via.length ? { via } : {}),
    ...(current.creatureId ? { creatureId: current.creatureId } : {}),
    ...(children.length ? { children } : {}),
  };
}

const tree = collapse(root);

// ── Report ────────────────────────────────────────────────────────────────
let leaves = 0;
let internal = 0;
let maxDepth = 0;
(function walk(n, d) {
  maxDepth = Math.max(maxDepth, d);
  if (n.creatureId) leaves++;
  if (n.children) {
    internal++;
    n.children.forEach((c) => walk(c, d + 1));
  }
})(tree, 0);

console.log(
  `\n  ${leaves} species placed, ${internal} branch points, ${maxDepth} levels deep`,
);
if (missing.length) {
  console.log(`\n  ${missing.length} without a classification:`);
  missing.forEach((m) => console.log(`    • ${m}`));
}
if (suspect.length) {
  console.log(
    `\n  ${suspect.length} whose classification contradicts their group — almost` +
      ` always a homonym; try the full binomial:`,
  );
  suspect.forEach((s) => console.log(`    • ${s.name}: ${s.problem}`));
}

const header = `// GENERATED FILE — do not edit by hand.
// Regenerate with: node scripts/fetch-phylogeny.mjs
//
// Classification from the Paleobiology Database (https://paleobiodb.org),
// distributed under CC-BY. This is a cladogram: the branching order is sourced,
// but there are no branch lengths and sibling order carries no meaning.

export interface PhyloNode {
  /** Taxon name, e.g. "Theropoda". */
  name: string;
  /** PBDB's rank string — "genus", "family", "unranked clade", and so on. */
  rank: string;
  /** Names spliced out when an unbranching run was collapsed into this node. */
  via?: { name: string; rank: string }[];
  /** Set on tips that are a species on the timeline; keys into CREATURES. */
  creatureId?: string;
  children?: PhyloNode[];
}

export const PHYLOGENY: PhyloNode = `;

await writeFile(OUT_FILE, header + JSON.stringify(tree, null, 2) + ";\n");
console.log(`\n  written to src/data/phylogeny.ts\n`);
