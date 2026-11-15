import type { PhyloNode } from "../data/phylogeny";

/** Shared metrics, kept here so the rows and the connector lines agree. */
export const TREE_ROW_HEIGHT = 22;
export const TREE_INDENT = 18;
/** Where a node's vertical spine sits, measured from its own left edge. */
export const TREE_SPINE_OFFSET = 7;

export interface TreeRow {
  node: PhyloNode;
  /** Stable identity for expand/collapse state; names are unique per parent. */
  key: string;
  depth: number;
  row: number;
  /** Species at or below this node, whether or not they are currently shown. */
  speciesCount: number;
  hasChildren: boolean;
  expanded: boolean;
  /**
   * Row of this node's last *visible* descendant, or its own row when it has
   * none. Needed to nest the walk; not what the spine is drawn to.
   */
  lastDescendantRow: number;
  /**
   * Row of this node's last *direct* child. The spine stops here, not at the
   * last descendant — running it to the bottom of the whole subtree would draw
   * a line past every grandchild it does not connect to.
   */
  lastChildRow: number;
}

/** Species at or below a node. Cached: the tree is walked on every render. */
const speciesCache = new WeakMap<PhyloNode, number>();

export function speciesUnder(node: PhyloNode): number {
  const hit = speciesCache.get(node);
  if (hit !== undefined) return hit;
  let total = node.creatureId ? 1 : 0;
  for (const child of node.children ?? []) total += speciesUnder(child);
  speciesCache.set(node, total);
  return total;
}

/**
 * Flatten the tree into one row per visible node.
 *
 * Every node gets a row of its own — internal clades included — rather than the
 * classic cladogram layout that puts internal nodes at the midpoint of their
 * children. That layout is prettier, but at this size it cannot label what it
 * draws: 184 clade names would have to be squeezed onto branch segments 18px
 * apart, and most would have to be dropped. A row each means every name on the
 * tree is readable, which is the point of the page.
 */
export function flattenTree(root: PhyloNode, collapsed: ReadonlySet<string>): TreeRow[] {
  const rows: TreeRow[] = [];

  const visit = (node: PhyloNode, depth: number, parentKey: string): number => {
    const key = parentKey ? `${parentKey}/${node.name}` : node.name;
    const children = node.children ?? [];
    const hasChildren = children.length > 0;
    const expanded = hasChildren && !collapsed.has(key);

    const self: TreeRow = {
      node,
      key,
      depth,
      row: rows.length,
      speciesCount: speciesUnder(node),
      hasChildren,
      expanded,
      lastDescendantRow: rows.length,
      lastChildRow: rows.length,
    };
    rows.push(self);

    if (expanded) {
      for (const child of children) {
        self.lastChildRow = rows.length;
        self.lastDescendantRow = visit(child, depth + 1, key);
      }
    }
    return self.lastDescendantRow;
  };

  visit(root, 0, "");
  return rows;
}

/** Every collapsible key in the tree, for the expand/collapse-all controls. */
export function allBranchKeys(root: PhyloNode): string[] {
  const keys: string[] = [];
  const visit = (node: PhyloNode, parentKey: string) => {
    const key = parentKey ? `${parentKey}/${node.name}` : node.name;
    if (node.children?.length) {
      keys.push(key);
      node.children.forEach((c) => visit(c, key));
    }
  };
  visit(root, "");
  return keys;
}

/**
 * Keys of every ancestor of a species, so a search hit can be revealed without
 * the reader hunting down the branch for it.
 */
export function ancestorKeysOf(root: PhyloNode, creatureIds: ReadonlySet<string>): Set<string> {
  const needed = new Set<string>();
  const visit = (node: PhyloNode, parentKey: string, trail: string[]): boolean => {
    const key = parentKey ? `${parentKey}/${node.name}` : node.name;
    const nextTrail = [...trail, key];
    let hit = node.creatureId !== undefined && creatureIds.has(node.creatureId);
    for (const child of node.children ?? []) {
      if (visit(child, key, nextTrail)) hit = true;
    }
    if (hit) nextTrail.forEach((k) => needed.add(k));
    return hit;
  };
  visit(root, "", []);
  return needed;
}
