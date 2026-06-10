import type { ParsedEdge } from "@/types/graph";
import { normalizeEdge, parseValidEdge } from "./validator";

export interface EdgeProcessingResult {
  validEdges: ParsedEdge[];
  invalidEntries: string[];
  duplicateEdges: string[];
}

export function processEdges(rawEdges: string[]): EdgeProcessingResult {
  const invalidEntries: string[] = [];
  const duplicateEdges: string[] = [];
  const seen = new Set<string>();
  const validEdges: ParsedEdge[] = [];

  for (const raw of rawEdges) {
    const trimmed = raw.trim();

    if (!trimmed) {
      invalidEntries.push(raw);
      continue;
    }

    const parsed = parseValidEdge(trimmed);
    if (!parsed) {
      invalidEntries.push(raw);
      continue;
    }

    const normalized = normalizeEdge(trimmed);
    if (seen.has(normalized)) {
      if (!duplicateEdges.includes(normalized)) {
        duplicateEdges.push(normalized);
      }
      continue;
    }

    seen.add(normalized);
    validEdges.push({
      parent: parsed.parent,
      child: parsed.child,
      raw: normalized,
    });
  }

  return { validEdges, invalidEntries, duplicateEdges };
}

export function applyMultiParentRule(edges: ParsedEdge[]): ParsedEdge[] {
  const childToParent = new Map<string, string>();
  const result: ParsedEdge[] = [];

  for (const edge of edges) {
    if (childToParent.has(edge.child)) {
      continue;
    }
    childToParent.set(edge.child, edge.parent);
    result.push(edge);
  }

  return result;
}

export function buildAdjacencyList(edges: ParsedEdge[]): Map<string, string[]> {
  const adjacency = new Map<string, string[]>();

  const ensureNode = (node: string) => {
    if (!adjacency.has(node)) {
      adjacency.set(node, []);
    }
  };

  for (const { parent, child } of edges) {
    ensureNode(parent);
    ensureNode(child);
    adjacency.get(parent)!.push(child);
  }

  for (const children of adjacency.values()) {
    children.sort();
  }

  return adjacency;
}

export function collectNodes(edges: ParsedEdge[]): Set<string> {
  const nodes = new Set<string>();
  for (const { parent, child } of edges) {
    nodes.add(parent);
    nodes.add(child);
  }
  return nodes;
}

export function findConnectedComponents(
  nodes: Set<string>,
  edges: ParsedEdge[]
): Set<string>[] {
  const parent = new Map<string, string>();

  const find = (node: string): string => {
    if (!parent.has(node)) parent.set(node, node);
    if (parent.get(node) !== node) {
      parent.set(node, find(parent.get(node)!));
    }
    return parent.get(node)!;
  };

  const union = (a: string, b: string) => {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) {
      parent.set(rootB, rootA);
    }
  };

  for (const node of nodes) {
    find(node);
  }

  for (const { parent: p, child } of edges) {
    union(p, child);
  }

  const components = new Map<string, Set<string>>();
  for (const node of nodes) {
    const root = find(node);
    if (!components.has(root)) {
      components.set(root, new Set());
    }
    components.get(root)!.add(node);
  }

  return Array.from(components.values()).sort((a, b) => {
    const minA = Math.min(...Array.from(a).map((c) => c.charCodeAt(0)));
    const minB = Math.min(...Array.from(b).map((c) => c.charCodeAt(0)));
    return minA - minB;
  });
}

export function getComponentEdges(
  edges: ParsedEdge[],
  componentNodes: Set<string>
): ParsedEdge[] {
  return edges.filter(
    (e) => componentNodes.has(e.parent) && componentNodes.has(e.child)
  );
}

export function findRoot(
  componentNodes: Set<string>,
  edges: ParsedEdge[]
): string {
  const children = new Set(edges.map((e) => e.child));
  const roots = Array.from(componentNodes).filter((n) => !children.has(n));

  if (roots.length > 0) {
    return roots.sort()[0];
  }

  return Array.from(componentNodes).sort()[0];
}
