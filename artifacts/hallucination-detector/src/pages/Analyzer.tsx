import React, { useState } from "react";
import { useRunFactCheck } from "@workspace/api-client-react";
import { ResultDisplay } from "@/components/ResultDisplay";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Loader2, Play } from "lucide-react";

export default function Analyzer() {
  const [text, setText] = useState("");
  const { mutate: runCheck, data: result, isPending } = useRunFactCheck();

  const handleAnalyze = () => {
    if (!text.trim()) return;
    runCheck({ data: { text } });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Text Analyzer</h1>
        <p className="text-muted-foreground">Paste LLM output, news articles, or paragraphs for immediate hallucination detection.</p>
      </div>

      {!result && (
        <Card className="border-2 shadow-sm">
          <CardContent className="p-6">
            <Textarea
              placeholder="Enter text to verify..."
              className="min-h-[250px] font-serif text-lg leading-relaxed resize-y border-0 focus-visible:ring-0 p-0 shadow-none"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isPending}
            />
            <div className="mt-4 pt-4 border-t flex justify-end">
              <Button 
                onClick={handleAnalyze} 
                disabled={!text.trim() || isPending}
                className="gap-2 px-8"
                size="lg"
              >
                {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                {isPending ? "Analyzing..." : "Analyze"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {isPending && (
        <Card className="border shadow-sm animate-pulse">
          <CardContent className="p-8 flex flex-col items-center justify-center space-y-6">
            <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
            <div className="space-y-2 text-center">
              <h3 className="font-semibold text-lg">Running Forensic Analysis</h3>
              <p className="text-muted-foreground text-sm max-w-sm">Extracting SPO claims, querying Wikipedia/DBpedia, building knowledge graph, and classifying evidence...</p>
            </div>
            
            <div className="w-full max-w-md space-y-3 mt-4">
              {['Claim Extraction', 'Evidence Retrieval', 'Graph Consistency', 'Classification'].map((stage, i) => (
                <div key={stage} className="flex items-center gap-3 text-sm">
                  <div className={`h-4 w-4 rounded-full flex items-center justify-center border ${i === 0 ? 'bg-primary border-primary text-primary-foreground' : 'border-muted'}`}>
                    {i === 0 && <Loader2 className="h-3 w-3 animate-spin" />}
                  </div>
                  <span className={i === 0 ? 'font-medium text-foreground' : 'text-muted-foreground'}>{stage}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">Original Text</h2>
            <Button variant="ghost" size="sm" onClick={() => { setText(""); runCheck({ data: { text: "" } } as any); /* hack to reset */ }}>New Analysis</Button>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-md border text-sm font-serif italic text-muted-foreground leading-relaxed">
            {text}
          </div>
          <ResultDisplay result={result} />
        </div>
      )}
    </div>
  );
}
