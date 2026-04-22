import React from "react";
import { useGetFactCheckById, getGetFactCheckByIdQueryKey } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { ResultDisplay } from "@/components/ResultDisplay";
import { Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ResultDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: result, isLoading } = useGetFactCheckById(id, { query: { enabled: !!id, queryKey: getGetFactCheckByIdQueryKey(id) } });

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-24 space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Loading forensic data...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center p-12">
        <h2 className="text-xl font-bold">Result Not Found</h2>
        <p className="text-muted-foreground mt-2">The requested analysis could not be loaded.</p>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/history">Back to History</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Button asChild variant="ghost" size="sm" className="gap-1 -ml-3 text-muted-foreground hover:text-foreground">
          <Link href="/history">
            <ArrowLeft className="h-4 w-4" /> History
          </Link>
        </Button>
      </div>
      
      <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-md border text-sm font-serif italic text-muted-foreground leading-relaxed">
        {result.inputText || `Extracted from PDF: ${result.sourceLabel}`}
      </div>
      
      <ResultDisplay result={result} />
    </div>
  );
}
