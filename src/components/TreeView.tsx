import { useCallback, useEffect, useMemo, useState } from "react";
import { CREATURES } from "../data/creatures";
import { PHYLOGENY } from "../data/phylogeny";
import { contemporariesOf } from "../lib/layout";
import { allBranchKeys, ancestorKeysOf, speciesUnder } from "../lib/phyloLayout";
import { PhyloTree } from "./PhyloTree";
import { DetailPanel } from "./DetailPanel";

const BY_ID = new Map(CREATURES.map((c) => [c.id, c]));

export function TreeView() {
  const [collapsed, setCollapsed] = useState<ReadonlySet<string>>(new Set());
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = selectedId ? BY_ID.get(selectedId) ?? null : null;
  const contemporaries = useMemo(
    () => (selected ? contemporariesOf(selected, CREATURES) : []),
    [selected],
  );

  const matchedIds = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return null;
    return new Set(
      CREATURES.filter(
        (c) =>
          c.name.toLowerCase().includes(needle) ||
          (c.commonName?.toLowerCase().includes(needle) ?? false),
      ).map((c) => c.id),
    );
  }, [query]);

  /**
   * A search result buried under a collapsed clade is no result at all, so
   * searching force-opens the branches that lead to a hit — without disturbing
   * what the reader collapsed by hand, which is restored when the box clears.
   */
  const effectiveCollapsed = useMemo(() => {
    if (!matchedIds) return collapsed;
    const reveal = ancestorKeysOf(PHYLOGENY, matchedIds);
    const next = new Set(collapsed);
    reveal.forEach((key) => next.delete(key));
    return next;
  }, [collapsed, matchedIds]);

  const toggle = useCallback((key: string) => {
    setCollapsed((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  const selectCreature = useCallback((id: string) => {
    setSelectedId((current) => (current === id ? null : id));
  }, []);

  // Esc clears the selection here as it does on the timeline; the two views
  // keep their own selection, so each needs its own listener.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const totalSpecies = speciesUnder(PHYLOGENY);

  return (
    <div className="stage">
      <div className="tree-pane">
        <div className="tree-toolbar">
          <label className="search">
            <span className="visually-hidden">Search the tree</span>
            <input
              type="search"
              placeholder="Search animals…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <div className="zoom" role="group" aria-label="Branches">
            <button onClick={() => setCollapsed(new Set())}>Expand all</button>
            <button onClick={() => setCollapsed(new Set(allBranchKeys(PHYLOGENY)))}>
              Collapse all
            </button>
          </div>

          <span className="result-count">
            {matchedIds
              ? `${matchedIds.size} of ${totalSpecies}`
              : `${totalSpecies} species`}
          </span>
        </div>

        <div className="tree-viewport">
          <p className="tree-note">
            Branching order is the Paleobiology Database's classification. It is a{" "}
            <strong>cladogram</strong>: the shape of the tree is sourced, but the
            branches carry no lengths and the order of sibling groups means nothing.
          </p>

          <PhyloTree
            collapsed={effectiveCollapsed}
            onToggle={toggle}
            selectedId={selectedId}
            onSelectCreature={selectCreature}
            matchedIds={matchedIds}
          />
        </div>
      </div>

      {selected && (
        <DetailPanel
          creature={selected}
          contemporaries={contemporaries}
          onSelect={selectCreature}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
