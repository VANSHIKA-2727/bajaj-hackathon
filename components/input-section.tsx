"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Play, Sparkles } from "lucide-react";

const SAMPLE_EDGES = `A->B
A->C
B->D`;

interface InputSectionProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  onLoadSample: () => void;
  isLoading: boolean;
}

export function InputSection({
  value,
  onChange,
  onAnalyze,
  onLoadSample,
  isLoading,
}: InputSectionProps) {
  const lineCount = value.split("\n").filter((l) => l.trim()).length;

  return (
    <Card className="glass">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Graph Input</span>
          <span className="text-xs font-normal text-muted-foreground">
            {lineCount} edge{lineCount !== 1 ? "s" : ""}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4" suppressHydrationWarning>
        <Textarea
          placeholder={`Enter edges, one per line:\nA->B\nA->C\nB->D`}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="min-h-[220px] font-mono text-sm leading-relaxed"
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            onClick={onAnalyze}
            disabled={isLoading || !value.trim()}
            className="flex-1 gap-2"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Analyze Graph
              </>
            )}
          </Button>
          <Button
            variant="outline"
            onClick={onLoadSample}
            disabled={isLoading}
            className="gap-2"
            size="lg"
          >
            <Sparkles className="h-4 w-4" />
            Load Sample
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export { SAMPLE_EDGES };
