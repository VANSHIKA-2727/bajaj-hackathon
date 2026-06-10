"use client";

import { HeroSection } from "@/components/hero-section";
import { HierarchyViewer } from "@/components/hierarchy-viewer";
import { InputSection, SAMPLE_EDGES } from "@/components/input-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { toast } from "@/hooks/use-toast";
import type { GraphResponse } from "@/types/graph";
import { useState } from "react";

export default function HomePage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<GraphResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const analyzeGraph = async () => {
    const edgeList = input.split("\n");

    if (!input.trim()) {
      toast({
        title: "No input",
        description: "Please enter at least one edge to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
      const response = await fetch(`${apiUrl}/api/graph`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ edges: edgeList }),
      });

      let data: GraphResponse | { error: string };
      try {
        data = await response.json();
      } catch {
        toast({
          title: "Invalid response",
          description: "Server returned invalid JSON.",
          variant: "destructive",
        });
        return;
      }

      if (!response.ok) {
        const errorData = data as { error: string };
        toast({
          title: "Analysis failed",
          description: errorData.error || `Server error (${response.status})`,
          variant: "destructive",
        });
        return;
      }

      setResult(data as GraphResponse);
      toast({
        title: "Analysis complete",
        description: `Found ${(data as GraphResponse).summary.total_trees} tree(s) and ${(data as GraphResponse).summary.total_cycles} cycle(s).`,
        variant: "success",
      });
    } catch {
      toast({
        title: "Network error",
        description: "Could not reach the API. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadSample = () => {
    setInput(SAMPLE_EDGES);
    setResult(null);
    toast({
      title: "Sample loaded",
      description: "Click Analyze Graph to process the sample data.",
    });
  };

  return (
    <main className="gradient-bg min-h-screen">
      <div className="absolute right-4 top-4 z-10">
        <ThemeToggle />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12">
          <HeroSection />
        </div>

        <div className="space-y-8">
          <InputSection
            value={input}
            onChange={setInput}
            onAnalyze={analyzeGraph}
            onLoadSample={loadSample}
            isLoading={isLoading}
          />

          {result && <HierarchyViewer data={result} />}
        </div>

        <footer className="mt-16 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>SIT Full Stack Engineering Challenge</p>
          <p className="mt-1">Built with Next.js 15 · TypeScript · Tailwind CSS</p>
        </footer>
      </div>
    </main>
  );
}
