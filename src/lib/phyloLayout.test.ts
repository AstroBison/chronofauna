import { describe, expect, it } from "vitest";
import {
  allBranchKeys,
  ancestorKeysOf,
  flattenTree,
  speciesUnder,
} from "./phyloLayout";
import { PHYLOGENY, type PhyloNode } from "../data/phylogeny";
import { CREATURES } from "../data/creatures";

/** A small hand-built tree: two clades, three tips. */
const TOY: PhyloNode = {
  name: "Root",
  rank: "unranked",
  children: [
    {
      name: "LeftClade",
      rank: "order",
      children: [
        { name: "A", rank: "genus", creatureId: "a" },
        { name: "B", rank: "genus", creatureId: "b" },
      ],
    },
    { name: "C", rank: "genus", creatureId: "c" },
  ],
};

describe("speciesUnder", () => {
  it("counts the tips below a node, not the nodes", () => {
    expect(speciesUnder(TOY)).toBe(3);
    expect(speciesUnder(TOY.children![0])).toBe(2);
    expect(speciesUnder(TOY.children![1])).toBe(1);
  });
});

describe("flattenTree", () => {
  it("emits one row per node in depth-first order", () => {
    const rows = flattenTree(TOY, new Set());
    expect(rows.map((r) => r.node.name)).toEqual([
      "Root",
      "LeftClade",
      "A",
      "B",
      "C",
    ]);
    expect(rows.map((r) => r.depth)).toEqual([0, 1, 2, 2, 1]);
  });

  it("hides the subtree of a collapsed clade", () => {
    const rows = flattenTree(TOY, new Set(["Root/LeftClade"]));
    expect(rows.map((r) => r.node.name)).toEqual(["Root", "LeftClade", "C"]);
  });

  it("keys nodes by their path, so a name reused elsewhere stays independent", () => {
    const rows = flattenTree(TOY, new Set());
    expect(rows.map((r) => r.key)).toEqual([
      "Root",
      "Root/LeftClade",
      "Root/LeftClade/A",
      "Root/LeftClade/B",
      "Root/C",
    ]);
  });

  it("stops the spine at the last direct child, not the last descendant", () => {
    // Root's spine must reach C (row 4), but LeftClade's must stop at B (row 3)
    // rather than running on past the grandchildren it does not connect to.
    const rows = flattenTree(TOY, new Set());
    const root = rows[0];
    const left = rows[1];
    expect(root.lastChildRow).toBe(4);
    expect(left.lastChildRow).toBe(3);
    expect(left.lastDescendantRow).toBe(3);
  });
});

describe("allBranchKeys", () => {
  it("lists the clades and leaves the tips out", () => {
    expect(allBranchKeys(TOY)).toEqual(["Root", "Root/LeftClade"]);
  });
});

describe("ancestorKeysOf", () => {
  it("returns the path to a hit and nothing else", () => {
    expect([...ancestorKeysOf(TOY, new Set(["b"]))].sort()).toEqual([
      "Root",
      "Root/LeftClade",
      "Root/LeftClade/B",
    ]);
  });

  it("returns nothing when no tip matches", () => {
    expect(ancestorKeysOf(TOY, new Set(["nope"])).size).toBe(0);
  });
});

describe("the generated phylogeny", () => {
  it("holds every creature exactly once", () => {
    const seen: string[] = [];
    const visit = (node: PhyloNode) => {
      if (node.creatureId) seen.push(node.creatureId);
      node.children?.forEach(visit);
    };
    visit(PHYLOGENY);

    expect(new Set(seen).size, "a creature appears on two branches").toBe(seen.length);
    expect([...seen].sort()).toEqual(CREATURES.map((c) => c.id).sort());
  });

  it("has no clade left with a single child", () => {
    // Unbranching runs are collapsed by the fetch script; one surviving would
    // mean a whole screen of rows that say nothing about branching order.
    const singletons: string[] = [];
    const visit = (node: PhyloNode) => {
      if (node.children?.length === 1) singletons.push(node.name);
      node.children?.forEach(visit);
    };
    visit(PHYLOGENY);
    expect(singletons).toEqual([]);
  });

  it("gives every node a name and a rank", () => {
    const visit = (node: PhyloNode) => {
      expect(node.name, "unnamed node").toBeTruthy();
      expect(node.rank, `${node.name} has no rank`).toBeTruthy();
      node.children?.forEach(visit);
    };
    visit(PHYLOGENY);
  });
});
