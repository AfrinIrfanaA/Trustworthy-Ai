import React from "react";
import { useListFactCheckHistory } from "@workspace/api-client-react";
import { Link } from "wouter";
import { VerdictBadge } from "@/components/VerdictBadge";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Type, ChevronRight, Loader2 } from "lucide-react";

export default function History() {
  const { data: history, isLoading } = useListFactCheckHistory();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Analysis History</h1>
        <p className="text-muted-foreground">Review past fact-check runs and their detailed verdicts.</p>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : history?.length === 0 ? (
        <Card className="border-dashed shadow-sm">
          <CardContent className="p-12 text-center text-muted-foreground">
            No history found. Run an analysis first.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history?.map((run) => (
            <Link key={run.id} href={`/result/${run.id}`}>
              <Card className="hover:border-primary/50 transition-colors cursor-pointer group shadow-sm">
                <CardContent className="p-5 flex items-center gap-6">
                  <div className="shrink-0 text-muted-foreground">
                    {run.sourceType === 'pdf' ? <FileText className="h-8 w-8" /> : <Type className="h-8 w-8" />}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-lg truncate pr-4">{run.sourceLabel || "Text Analysis"}</h3>
                      <div className="shrink-0 text-xs text-muted-foreground font-mono">
                        {new Date(run.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-2 font-serif italic">"{run.snippet}"</p>
                    <div className="flex items-center gap-4 text-xs font-mono">
                      <span className="text-muted-foreground">{run.claimCount} Claims</span>
                      <span className="text-muted-foreground border-l pl-4 border-border">Score: {(run.hallucinationScore * 100).toFixed(1)}%</span>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-4">
                    <VerdictBadge verdict={run.overallVerdict as any} />
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
