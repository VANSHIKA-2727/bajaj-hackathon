"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SummaryCards } from "@/components/summary-cards";
import type { GraphResponse, Hierarchy, TreeNode } from "@/types/graph";
import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  ChevronRight,
  Circle,
  GitBranch,
  Layers,
} from "lucide-react";
import { useState } from "react";

interface HierarchyViewerProps {
  data: GraphResponse;
}

function TreeNodeView({
  name,
  childNodes,
  depth = 0,
}: {
  name: string;
  childNodes: TreeNode;
  depth?: number;
}) {
  const childKeys = Object.keys(childNodes);
  const hasChildren = childKeys.length > 0;
  const [open, setOpen] = useState(depth < 2);

  if (!hasChildren) {
    return (
      <div
        className="flex items-center gap-2 py-1 pl-2"
        style={{ marginLeft: depth * 16 }}
      >
        <Circle className="h-2 w-2 fill-primary text-primary" />
        <span className="font-mono text-sm font-medium">{name}</span>
      </div>
    );
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div style={{ marginLeft: depth * 16 }}>
        <CollapsibleTrigger className="flex w-full items-center gap-2 rounded-md py-1 pl-2 pr-2 transition-colors hover:bg-accent/50">
          <ChevronRight
            className={cn(
              "h-4 w-4 shrink-0 transition-transform duration-200",
              open && "rotate-90"
            )}
          />
          <Circle className="h-2.5 w-2.5 fill-primary text-primary" />
          <span className="font-mono text-sm font-semibold">{name}</span>
          <Badge variant="secondary" className="ml-auto text-xs">
            {childKeys.length}
          </Badge>
        </CollapsibleTrigger>
        <CollapsibleContent className="border-l border-dashed border-border/60 pl-2">
          {childKeys.map((key) => (
            <TreeNodeView
              key={key}
              name={key}
              childNodes={childNodes[key]}
              depth={depth + 1}
            />
          ))}
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

function HierarchyCard({ hierarchy, index }: { hierarchy: Hierarchy; index: number }) {
  return (
    <Card
      className="glass animate-fade-in overflow-hidden"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <CardHeader className="border-b border-border/50 bg-muted/30 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-base">
            <GitBranch className="h-4 w-4 text-primary" />
            Component {index + 1}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="font-mono">
              Root: {hierarchy.root}
            </Badge>
            {hierarchy.has_cycle ? (
              <Badge variant="warning">
                <AlertTriangle className="mr-1 h-3 w-3" />
                Cycle
              </Badge>
            ) : (
              <Badge variant="success">Depth: {hierarchy.depth}</Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        {hierarchy.has_cycle ? (
          <div className="flex items-center gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-amber-800 dark:text-amber-200">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <p className="text-sm">
              Cycle detected in this component. Tree structure cannot be generated.
            </p>
          </div>
        ) : (
          <div className="rounded-lg border border-border/50 bg-background/50 p-3">
            <TreeNodeView
              name={hierarchy.root}
              childNodes={hierarchy.tree}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function HierarchyViewer({ data }: HierarchyViewerProps) {
  const hasIssues =
    data.invalid_entries.length > 0 || data.duplicate_edges.length > 0;

  return (
    <div className="space-y-6">
      <SummaryCards summary={data.summary} />

      {hasIssues && (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.invalid_entries.length > 0 && (
            <Card className="glass border-destructive/30">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm text-destructive">
                  <AlertTriangle className="h-4 w-4" />
                  Invalid Entries ({data.invalid_entries.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data.invalid_entries.map((entry, i) => (
                    <Badge key={i} variant="destructive" className="font-mono">
                      {entry === "" ? "(empty)" : entry}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          {data.duplicate_edges.length > 0 && (
            <Card className="glass border-amber-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                  <Layers className="h-4 w-4" />
                  Duplicate Edges ({data.duplicate_edges.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data.duplicate_edges.map((edge) => (
                    <Badge key={edge} variant="warning" className="font-mono">
                      {edge}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {data.hierarchies.length > 0 ? (
        <div className="space-y-4">
          <h3 className="flex items-center gap-2 text-lg font-semibold">
            <Layers className="h-5 w-5 text-primary" />
            Hierarchies
          </h3>
          {data.hierarchies.map((hierarchy, index) => (
            <HierarchyCard
              key={`${hierarchy.root}-${index}`}
              hierarchy={hierarchy}
              index={index}
            />
          ))}
        </div>
      ) : (
        <Card className="glass">
          <CardContent className="py-8 text-center text-muted-foreground">
            No valid graph hierarchies to display. Add edges and analyze again.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
