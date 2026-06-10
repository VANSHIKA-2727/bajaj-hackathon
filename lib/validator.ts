const EDGE_PATTERN = /^([A-Z])->([A-Z])$/;

export function isValidEdge(edge: string): boolean {
  const trimmed = edge.trim();
  if (!trimmed) return false;

  const match = trimmed.match(EDGE_PATTERN);
  if (!match) return false;

  const [, parent, child] = match;
  if (parent === child) return false;

  return true;
}

export function parseValidEdge(edge: string): { parent: string; child: string } | null {
  const trimmed = edge.trim();
  if (!isValidEdge(trimmed)) return null;

  const match = trimmed.match(EDGE_PATTERN)!;
  return { parent: match[1], child: match[2] };
}

export function normalizeEdge(edge: string): string {
  const parsed = parseValidEdge(edge);
  if (!parsed) return edge.trim();
  return `${parsed.parent}->${parsed.child}`;
}
