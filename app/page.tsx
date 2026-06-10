"use client";

import { HeroSection } from "@/components/hero-section";
import { InputSection, SAMPLE_EDGES } from "@/components/input-section";
import { ResultsSection } from "@/components/results-section";
import { ThemeToggle } from "@/components/theme-toggle";
import { toast } from "@/hooks/use-toast";
import type { GraphResponse } from "@/types/graph";
import { useCallback, useRef, useState } from "react";

export default function HomePage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<GraphResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const scrollToResults = useCallback(() => {
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }, []);

  const analyzeGraph = async () => {
    const edgeList = input.split("\n");

    if (!input.trim()) {
      setError("Please enter at least one edge to analyze.");
      toast({
        title: "No input",
        description: "Please enter at least one edge to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setHasAnalyzed(true);
    scrollToResults();

    try {
      const response = await fetch("/api/graph", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ edges: edgeList }),
      });

      let data: GraphResponse | { error: string };

      try {
        data = await response.json();
      } catch {
        const msg = "Server returned invalid JSON.";
        setError(msg);
        toast({ title: "Invalid response", description: msg, variant: "destructive" });
        return;
      }

      if (!response.ok) {
        const msg =
          (data as { error: string }).error ||
          `Server error (${response.status})`;
        setError(msg);
        toast({ title: "Analysis failed", description: msg, variant: "destructive" });
        return;
      }

      const graphData = data as GraphResponse;
      setResult(graphData);
      setError(null);

      toast({
        title: "Analysis complete",
        description: `Found ${graphData.summary.total_trees} tree(s) and ${graphData.summary.total_cycles} cycle(s).`,
        variant: "success",
      });
    } catch {
      const msg = "Could not reach the API. Please try again.";
      setError(msg);
      toast({ title: "Network error", description: msg, variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const loadSample = () => {
    setInput(SAMPLE_EDGES);
    setResult(null);
    setError(null);
    setHasAnalyzed(false);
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

          <div ref={resultsRef}>
            <ResultsSection
              result={result}
              isLoading={isLoading}
              error={error}
              hasAnalyzed={hasAnalyzed}
            />
          </div>
        </div>

        <footer className="mt-16 border-t border-border/50 pt-8 text-center text-sm text-muted-foreground">
          <p>SIT Full Stack Engineering Challenge</p>
          <p className="mt-1">Built with Next.js 15 · TypeScript · Tailwind CSS</p>
        </footer>
      </div>
    </main>
  );
}
