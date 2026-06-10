import type { GraphResponse, Hierarchy } from "@/types/graph";
import { hasCycle } from "./cycle";
import { calculateDepth, findLargestTreeRoot } from "./depth";
import {
  applyMultiParentRule,
  buildAdjacencyList,
  collectNodes,
  findConnectedComponents,
  findRoot,
  getComponentEdges,
  processEdges,
} from "./graph";
import { buildTree } from "./treeBuilder";

const USER_ID = "REPLACE_ME";
const EMAIL_ID = "REPLACE_ME";
const ENROLLMENT_NUMBER = "REPLACE_ME";

export function processGraph(rawEdges: string[]): GraphResponse {
  const { validEdges, invalidEntries, duplicateEdges } = processEdges(rawEdges);
  const filteredEdges = applyMultiParentRule(validEdges);
  const nodes = collectNodes(filteredEdges);

  if (nodes.size === 0) {
    return {
      user_id: USER_ID,
      email_id: EMAIL_ID,
      enrollment_number: ENROLLMENT_NUMBER,
      hierarchies: [],
      invalid_entries: invalidEntries,
      duplicate_edges: duplicateEdges,
      summary: {
        total_trees: 0,
        total_cycles: 0,
        largest_tree_root: "",
      },
    };
  }

  const components = findConnectedComponents(nodes, filteredEdges);
  const hierarchies: Hierarchy[] = [];
  let totalTrees = 0;
  let totalCycles = 0;
  const depthEntries: Array<{
    root: string;
    depth: number;
    has_cycle: boolean;
  }> = [];

  for (const componentNodes of components) {
    const componentEdges = getComponentEdges(filteredEdges, componentNodes);
    const adjacency = buildAdjacencyList(componentEdges);
    const root = findRoot(componentNodes, componentEdges);
    const cycleDetected = hasCycle(root, adjacency, componentNodes);

    if (cycleDetected) {
      totalCycles += 1;
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true,
      });
      depthEntries.push({ root, depth: 0, has_cycle: true });
    } else {
      totalTrees += 1;
      const tree = buildTree(root, adjacency, componentNodes);
      const depth = calculateDepth(tree, root);

      hierarchies.push({
        root,
        tree: tree[root],
        has_cycle: false,
        depth,
      });
      depthEntries.push({ root, depth, has_cycle: false });
    }
  }

  return {
    user_id: USER_ID,
    email_id: EMAIL_ID,
    enrollment_number: ENROLLMENT_NUMBER,
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary: {
      total_trees: totalTrees,
      total_cycles: totalCycles,
      largest_tree_root: findLargestTreeRoot(depthEntries),
    },
  };
}
