export function hasCycle(
  root: string,
  adjacency: Map<string, string[]>,
  componentNodes: Set<string>
): boolean {
  const visited = new Set<string>();
  const recursionStack = new Set<string>();

  const dfs = (node: string): boolean => {
    visited.add(node);
    recursionStack.add(node);

    const children = adjacency.get(node) ?? [];
    for (const child of children) {
      if (!componentNodes.has(child)) continue;

      if (!visited.has(child)) {
        if (dfs(child)) return true;
      } else if (recursionStack.has(child)) {
        return true;
      }
    }

    recursionStack.delete(node);
    return false;
  };

  if (dfs(root)) return true;

  for (const node of componentNodes) {
    if (!visited.has(node)) {
      if (dfs(node)) return true;
    }
  }

  return false;
}
