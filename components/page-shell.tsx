"use client";

import { HeroSection } from "@/components/hero-section";
import { InputSection } from "@/components/input-section";
import { ResultsSection } from "@/components/results-section";
import { ThemeToggle } from "@/components/theme-toggle";
import type { GraphResponse } from "@/types/graph";

interface PageShellProps {
  input: string;
  onInputChange: (value: string) => void;
  onAnalyze: () => void;
  onLoadSample: () => void;
  isLoading: boolean;
  result: GraphResponse | null;
  error: string | null;
  hasAnalyzed: boolean;
  resultsRef: React.RefObject<HTMLDivElement | null>;
}

export function PageShell({
  input,
  onInputChange,
  onAnalyze,
  onLoadSample,
  isLoading,
  result,
  error,
  hasAnalyzed,
  resultsRef,
}: PageShellProps) {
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
            onChange={onInputChange}
            onAnalyze={onAnalyze}
            onLoadSample={onLoadSample}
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
          <p className="mt-1">
            Built with Next.js 15 · TypeScript · Tailwind CSS
          </p>
        </footer>
      </div>
    </main>
  );
}
