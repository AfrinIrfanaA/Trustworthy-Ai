import React from "react";
import { FactCheckResult, Claim } from "@workspace/api-client-react";
import { VerdictBadge } from "./VerdictBadge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { Network, FileText, ChevronRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ResultDisplay({ result }: { result: FactCheckResult }) {
  const verifiedCount = result.claims.filter(c => c.verdict === "VERIFIED").length;
  const hallucinatedCount = result.claims.filter(c => c.verdict === "HALLUCINATED").length;
  
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Analysis Complete</h2>
          <p className="text-muted-foreground mt-1">Processed {result.claims.length} claims from {result.sourceType === "pdf" ? "PDF document" : "text input"}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="gap-2">
            <Link href={`/graph/${result.id}`}>
              <Network className="h-4 w-4" />
              View Knowledge Graph
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Overall Verdict</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-1">
              <VerdictBadge verdict={result.overallVerdict as any} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Hallucination Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold font-mono">{(result.hallucinationScore * 100).toFixed(1)}%</span>
            </div>
            <Progress value={result.hallucinationScore * 100} className="h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Claim Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div>
                <span className="text-2xl font-bold text-emerald-600">{verifiedCount}</span>
                <span className="text-xs text-muted-foreground block uppercase font-mono">Verified</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-red-600">{hallucinatedCount}</span>
                <span className="text-xs text-muted-foreground block uppercase font-mono">Failed</span>
              </div>
              <div>
                <span className="text-2xl font-bold text-slate-600">{result.claims.length}</span>
                <span className="text-xs text-muted-foreground block uppercase font-mono">Total</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold border-b pb-2">Detailed Claims</h3>
        <div className="space-y-4">
          {result.claims.map((claim, idx) => (
            <Card key={claim.id || idx} className="overflow-hidden border-l-4" style={{ 
              borderLeftColor: 
                claim.verdict === 'VERIFIED' ? '#10b981' : 
                claim.verdict === 'HALLUCINATED' ? '#ef4444' : 
                claim.verdict === 'DISPUTED' ? '#f59e0b' : '#94a3b8' 
            }}>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <p className="text-lg font-serif leading-relaxed text-foreground/90 italic">"{claim.sentence}"</p>
                  <div className="shrink-0 flex flex-col items-end gap-2">
                    <VerdictBadge verdict={claim.verdict} />
                    <span className="text-xs font-mono text-muted-foreground">Conf: {(claim.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-900 rounded-md p-4 mb-4">
                  <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                    <span className="text-muted-foreground font-mono uppercase text-xs self-center">Subject</span>
                    <span className="font-medium">{claim.subject}</span>
                    <span className="text-muted-foreground font-mono uppercase text-xs self-center">Predicate</span>
                    <span className="font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded w-fit">{claim.predicate}</span>
                    <span className="text-muted-foreground font-mono uppercase text-xs self-center">Object</span>
                    <span className="font-medium">{claim.object}</span>
                  </div>
                </div>

                <div className="text-sm space-y-3">
                  <div>
                    <span className="font-semibold inline-block mb-1">Explanation:</span>
                    <p className="text-muted-foreground">{claim.explanation}</p>
                  </div>
                  
                  {claim.evidence && claim.evidence.length > 0 && (
                    <div className="border-t pt-3 mt-3">
                      <span className="font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                        <FileText className="h-3 w-3" /> Evidence Sources
                      </span>
                      <ul className="space-y-2">
                        {claim.evidence.map((ev, eIdx) => (
                          <li key={eIdx} className="flex flex-col gap-1 bg-white dark:bg-black border rounded-sm p-3 text-xs">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{ev.title} ({ev.source})</span>
                              {ev.url && (
                                <a href={ev.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1">
                                  Link <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                            <p className="text-muted-foreground italic">"...{ev.snippet}..."</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
