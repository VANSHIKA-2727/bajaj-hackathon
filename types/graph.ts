export interface GraphRequest {
  edges: string[];
}

export interface TreeNode {
  [key: string]: TreeNode;
}

export interface HierarchyWithCycle {
  root: string;
  tree: Record<string, never>;
  has_cycle: true;
}

export interface HierarchyWithoutCycle {
  root: string;
  tree: TreeNode;
  has_cycle: false;
  depth: number;
}

export type Hierarchy = HierarchyWithCycle | HierarchyWithoutCycle;

export interface GraphSummary {
  total_trees: number;
  total_cycles: number;
  largest_tree_root: string;
}

export interface GraphResponse {
  user_id: string;
  email_id: string;
  enrollment_number: string;
  hierarchies: Hierarchy[];
  invalid_entries: string[];
  duplicate_edges: string[];
  summary: GraphSummary;
}

export interface ParsedEdge {
  parent: string;
  child: string;
  raw: string;
}

export interface ProcessedGraph {
  adjacency: Map<string, string[]>;
  nodes: Set<string>;
  edges: ParsedEdge[];
}
