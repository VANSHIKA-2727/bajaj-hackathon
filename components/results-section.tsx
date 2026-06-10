"use client";

import { HierarchyViewer } from "@/components/hierarchy-viewer";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import type { GraphResponse } from "@/types/graph";
import { BarChart3, Loader2 } from "lucide-react";

interface ResultsSectionProps {
  result: GraphResponse | null;
  isLoading: boolean;
  error: string | null;
  hasAnalyzed: boolean;
}

export function ResultsSection({
  result,
  isLoading,
  error,
  hasAnalyzed,
}: ResultsSectionProps) {
  if (isLoading) {
    return (
      <section id="results" className="scroll-mt-8">
        <Card className="glass border-primary/20">
          <CardContent className="flex flex-col items-center justify-center gap-4 py-16">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-sm font-medium text-muted-foreground">
              Analyzing graph structure...
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  if (error) {
    return (
      <section id="results" className="scroll-mt-8">
        <Alert variant="destructive">
          <AlertTitle>Analysis Failed</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </section>
    );
  }

  if (!hasAnalyzed) {
    return (
      <section id="results" className="scroll-mt-8">
        <Card className="glass border-dashed border-border/60">
          <CardContent className="flex flex-col items-center justify-center gap-3 py-14 text-center">
            <BarChart3 className="h-10 w-10 text-muted-foreground/50" />
            <p className="text-sm font-medium text-muted-foreground">
              Results will appear here after you analyze the graph
            </p>
            <p className="text-xs text-muted-foreground/70">
              Enter edges above and click &quot;Analyze Graph&quot; or load the sample
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  if (!result) return null;

  return (
    <section id="results" className="scroll-mt-8 space-y-4">
      <div className="flex items-center gap-2">
        <BarChart3 className="h-5 w-5 text-primary" />
        <h2 className="text-xl font-semibold">Analysis Results</h2>
      </div>
      <HierarchyViewer data={result} />
    </section>
  );
}
