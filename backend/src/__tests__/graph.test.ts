import { processGraph } from "@/lib/graphProcessor";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function runTests(): void {
  const basic = processGraph(["A->B", "A->C", "B->D"]);
  assert(basic.hierarchies.length === 1, "single tree");
  assert(basic.hierarchies[0].root === "A", "root is A");
  assert(basic.hierarchies[0].has_cycle === false, "no cycle");
  if (!basic.hierarchies[0].has_cycle) {
    assert(basic.hierarchies[0].depth === 3, "depth is 3");
    assert(
      JSON.stringify(basic.hierarchies[0].tree) ===
        JSON.stringify({ B: { D: {} }, C: {} }),
      "tree structure"
    );
  }
  assert(basic.summary.total_trees === 1, "one tree");
  assert(basic.summary.largest_tree_root === "A", "largest root A");

  const duplicates = processGraph(["A->B", "A->B", "A->B"]);
  assert(duplicates.duplicate_edges.length === 1, "one duplicate");
  assert(duplicates.duplicate_edges[0] === "A->B", "duplicate edge");

  const invalid = processGraph(["hello", "1->2", "AB->C", "A-B", "A->", "A->A", ""]);
  assert(invalid.invalid_entries.length === 7, "seven invalid entries");

  const multiParent = processGraph(["A->D", "B->D"]);
  if (!multiParent.hierarchies[0].has_cycle) {
    assert(
      JSON.stringify(multiParent.hierarchies[0].tree) ===
        JSON.stringify({ D: {} }),
      "first parent wins"
    );
  }

  const disconnected = processGraph(["A->B", "C->D"]);
  assert(disconnected.hierarchies.length === 2, "two trees");
  assert(disconnected.summary.total_trees === 2, "two total trees");

  const cycle = processGraph(["A->B", "B->C", "C->A"]);
  assert(cycle.hierarchies[0].has_cycle === true, "cycle detected");
  assert(cycle.summary.total_cycles === 1, "one cycle");
  assert(Object.keys(cycle.hierarchies[0].tree).length === 0, "empty tree on cycle");

  const whitespace = processGraph(["  A->B  ", " A->C"]);
  assert(whitespace.invalid_entries.length === 0, "trimmed edges valid");

  console.log("All tests passed!");
}

runTests();
