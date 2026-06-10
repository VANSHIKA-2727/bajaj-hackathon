import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { GraphSummary } from "@/types/graph";
import { AlertTriangle, GitBranch, TreePine } from "lucide-react";

interface SummaryCardsProps {
  summary: GraphSummary;
}

const cards = [
  {
    key: "total_trees" as const,
    label: "Total Trees",
    icon: TreePine,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    key: "total_cycles" as const,
    label: "Total Cycles",
    icon: AlertTriangle,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    key: "largest_tree_root" as const,
    label: "Largest Root",
    icon: GitBranch,
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

export function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {cards.map((card, index) => {
        const Icon = card.icon;
        const value =
          card.key === "largest_tree_root"
            ? summary.largest_tree_root || "—"
            : summary[card.key];

        return (
          <Card
            key={card.key}
            className="glass animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.label}
              </CardTitle>
              <div className={`rounded-lg p-2 ${card.bg}`}>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{value}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
