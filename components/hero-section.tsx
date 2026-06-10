import { Badge } from "@/components/ui/badge";
import { GitBranch, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="text-center">
      <div className="mb-4 flex items-center justify-center gap-2">
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3" />
          SIT Full Stack Challenge
        </Badge>
      </div>
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <GitBranch className="h-7 w-7" />
      </div>
      <h1 className="bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] bg-clip-text text-4xl font-bold tracking-tight text-transparent animate-shimmer sm:text-5xl">
        Graph Hierarchy Analyzer
      </h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
        Transform directed edge relationships into beautiful nested hierarchies.
        Detect cycles, validate inputs, and visualize complex graph structures
        with production-grade precision.
      </p>
    </section>
  );
}
