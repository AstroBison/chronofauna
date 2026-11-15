import { CREATURES } from "../data/creatures";
import { PHYLOGENY } from "../data/phylogeny";
import { GROUP_META } from "../lib/layout";
import { formatMya } from "../lib/scale";
import {
  TREE_INDENT,
  TREE_ROW_HEIGHT,
  TREE_SPINE_OFFSET,
  flattenTree,
  type TreeRow,
} from "../lib/phyloLayout";
import { Silhouette } from "./Silhouette";
import type { Creature } from "../types";

const BY_ID = new Map(CREATURES.map((c) => [c.id, c]));

interface PhyloTreeProps {
  collapsed: ReadonlySet<string>;
  onToggle: (key: string) => void;
  selectedId: string | null;
  onSelectCreature: (id: string) => void;
  /** `null` means no search is running; otherwise the species that matched. */
  matchedIds: Set<string> | null;
}

/** A clade row: the branch points and the names of the groups they define. */
function CladeRow({ row, onToggle }: { row: TreeRow; onToggle: (key: string) => void }) {
  const { node } = row;
  const label = `${node.name}, ${node.rank}, ${row.speciesCount} species`;

  return (
    <button
      className={`phylo-clade${row.expanded ? "" : " is-collapsed"}`}
      style={{ top: row.row * TREE_ROW_HEIGHT, left: row.depth * TREE_INDENT }}
      onClick={() => onToggle(row.key)}
      aria-expanded={row.expanded}
      aria-label={`${label}. ${row.expanded ? "Collapse" : "Expand"}.`}
      title={
        node.via?.length
          ? `${node.name} — by way of ${node.via.map((v) => v.name).join(", ")}`
          : node.name
      }
    >
      <span className="phylo-toggle" aria-hidden="true">
        {row.expanded ? "▾" : "▸"}
      </span>
      <span className="phylo-clade-name">{node.name}</span>
      <span className="phylo-count">{row.speciesCount}</span>
    </button>
  );
}

/** A tip: one of the species that is also on the timeline. */
function SpeciesRow({
  row,
  creature,
  selected,
  dimmed,
  onSelect,
}: {
  row: TreeRow;
  creature: Creature;
  selected: boolean;
  dimmed: boolean;
  onSelect: (id: string) => void;
}) {
  const meta = GROUP_META[creature.group];
  const lifespan = `${formatMya(creature.start)} to ${formatMya(creature.end)}`;

  return (
    <button
      className={`phylo-tip${selected ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}`}
      style={
        {
          top: row.row * TREE_ROW_HEIGHT,
          left: row.depth * TREE_INDENT,
          "--tip-color": meta.color,
        } as React.CSSProperties
      }
      data-creature-id={creature.id}
      onClick={() => onSelect(creature.id)}
      aria-pressed={selected}
      /* Named in full for the same reason the timeline bars are: the visible
         row is a name and a date, and a reader who cannot see it still needs
         to know what group it belongs to. */
      aria-label={`${creature.name}, ${meta.label}, ${lifespan}`}
    >
      <Silhouette creatureId={creature.id} className="silhouette--tip" />
      <span className="phylo-tip-name">{creature.name}</span>
      {creature.commonName && (
        <span className="phylo-tip-common">{creature.commonName}</span>
      )}
      <span className="phylo-tip-age">{formatMya(creature.start)}</span>
    </button>
  );
}

export function PhyloTree({
  collapsed,
  onToggle,
  selectedId,
  onSelectCreature,
  matchedIds,
}: PhyloTreeProps) {
  const rows = flattenTree(PHYLOGENY, collapsed);
  const height = rows.length * TREE_ROW_HEIGHT + TREE_ROW_HEIGHT;

  /*
   * Every row is absolutely positioned, so none of them contribute to the
   * canvas box and it would collapse to nothing without this — leaving the deep
   * rows unreachable because the viewport would have nothing to scroll.
   */
  const deepest = rows.reduce((max, row) => Math.max(max, row.depth), 0);
  const width = deepest * TREE_INDENT + 360;

  return (
    <div className="phylo-canvas" style={{ height, width }}>
      {/*
        Connectors first, so every row paints over them. Each expanded clade
        draws one vertical spine down to its last direct child, and each child
        draws a short elbow back to it.
      */}
      {rows.map((row) =>
        row.expanded && row.lastChildRow > row.row ? (
          <span
            key={`spine-${row.key}`}
            className="phylo-spine"
            aria-hidden="true"
            style={{
              left: row.depth * TREE_INDENT + TREE_SPINE_OFFSET,
              top: row.row * TREE_ROW_HEIGHT + TREE_ROW_HEIGHT,
              height: (row.lastChildRow - row.row) * TREE_ROW_HEIGHT - TREE_ROW_HEIGHT / 2,
            }}
          />
        ) : null,
      )}

      {rows.map((row) =>
        row.depth > 0 ? (
          <span
            key={`elbow-${row.key}`}
            className="phylo-elbow"
            aria-hidden="true"
            style={{
              left: (row.depth - 1) * TREE_INDENT + TREE_SPINE_OFFSET,
              top: row.row * TREE_ROW_HEIGHT + TREE_ROW_HEIGHT / 2,
              width: TREE_INDENT - TREE_SPINE_OFFSET + 2,
            }}
          />
        ) : null,
      )}

      {rows.map((row) => {
        const creature = row.node.creatureId ? BY_ID.get(row.node.creatureId) : undefined;
        if (creature) {
          return (
            <SpeciesRow
              key={row.key}
              row={row}
              creature={creature}
              selected={selectedId === creature.id}
              dimmed={matchedIds !== null && !matchedIds.has(creature.id)}
              onSelect={onSelectCreature}
            />
          );
        }
        return <CladeRow key={row.key} row={row} onToggle={onToggle} />;
      })}
    </div>
  );
}
