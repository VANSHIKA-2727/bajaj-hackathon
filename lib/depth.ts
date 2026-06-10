import type { TreeNode } from "@/types/graph";

export function calculateDepth(tree: TreeNode, root: string): number {
  const subtree = tree[root];
  if (!subtree || Object.keys(subtree).length === 0) {
    return 1;
  }

  let maxChildDepth = 0;
  for (const child of Object.keys(subtree)) {
    const childTree: TreeNode = { [child]: subtree[child] };
    const childDepth = calculateDepth(childTree, child);
    maxChildDepth = Math.max(maxChildDepth, childDepth);
  }

  return 1 + maxChildDepth;
}

export function findLargestTreeRoot(
  hierarchies: Array<{ root: string; depth: number; has_cycle: boolean }>
): string {
  const trees = hierarchies.filter((h) => !h.has_cycle);

  if (trees.length === 0) return "";

  let best = trees[0];
  for (const tree of trees) {
    if (tree.depth > best.depth) {
      best = tree;
    } else if (tree.depth === best.depth && tree.root < best.root) {
      best = tree;
    }
  }

  return best.root;
}
