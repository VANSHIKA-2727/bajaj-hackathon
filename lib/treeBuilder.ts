import type { TreeNode } from "@/types/graph";

export function buildTree(
  root: string,
  adjacency: Map<string, string[]>,
  componentNodes: Set<string>
): TreeNode {
  const visited = new Set<string>();

  const buildSubtree = (node: string): TreeNode => {
    visited.add(node);
    const tree: TreeNode = {};
    const children = adjacency.get(node) ?? [];

    for (const child of children) {
      if (!componentNodes.has(child)) continue;
      if (visited.has(child)) continue;
      tree[child] = buildSubtree(child);
    }

    return tree;
  };

  return { [root]: buildSubtree(root) };
}

export function getRootFromTree(tree: TreeNode): string {
  return Object.keys(tree)[0];
}

export function getChildrenTree(tree: TreeNode, root: string): TreeNode {
  return tree[root] ?? {};
}
