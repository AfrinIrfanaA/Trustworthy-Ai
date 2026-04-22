import React, { useMemo } from "react";
import { useGetFactCheckById, getGetFactCheckByIdQueryKey } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import ReactFlow, { Background, Controls, MarkerType, Node, Edge } from "reactflow";
import "reactflow/dist/style.css";
import { Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const VERDICT_COLORS = {
  VERIFIED: "#10b981", // emerald-500
  DISPUTED: "#f59e0b", // amber-500
  UNVERIFIED: "#94a3b8", // slate-400
  HALLUCINATED: "#ef4444", // red-500
  DEFAULT: "#3b82f6" // blue-500
};

export default function KnowledgeGraph() {
  const { id } = useParams<{ id: string }>();
  const { data: result, isLoading } = useGetFactCheckById(id, { query: { enabled: !!id, queryKey: getGetFactCheckByIdQueryKey(id) } });

  const { nodes, edges } = useMemo(() => {
    if (!result?.graph) return { nodes: [], edges: [] };

    const rfNodes: Node[] = result.graph.nodes.map((n, idx) => {
      const angle = (idx / result.graph.nodes.length) * 2 * Math.PI;
      const radius = 250;
      
      const bgColor = n.verdict ? VERDICT_COLORS[n.verdict as keyof typeof VERDICT_COLORS] : (n.type === 'claim' ? VERDICT_COLORS.DEFAULT : '#f8fafc');
      const textColor = n.verdict ? '#ffffff' : '#0f172a';
      const borderColor = n.verdict ? VERDICT_COLORS[n.verdict as keyof typeof VERDICT_COLORS] : '#cbd5e1';

      return {
        id: n.id,
        position: { x: 300 + Math.cos(angle) * radius, y: 300 + Math.sin(angle) * radius },
        data: { label: n.label },
        style: {
          background: bgColor,
          color: textColor,
          borderColor: borderColor,
          borderRadius: n.type === 'claim' ? '4px' : '50%',
          padding: '10px 15px',
          fontWeight: 'bold',
          fontSize: '12px',
          borderWidth: '2px',
          boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
        }
      };
    });

    const rfEdges: Edge[] = result.graph.edges.map(e => ({
      id: e.id,
      source: e.source,
      target: e.target,
      label: e.label,
      animated: e.verdict === 'HALLUCINATED',
      style: {
        stroke: e.verdict ? VERDICT_COLORS[e.verdict as keyof typeof VERDICT_COLORS] : '#94a3b8',
        strokeWidth: 2,
      },
      labelStyle: { fill: '#64748b', fontWeight: 600, fontSize: 10 },
      labelBgStyle: { fill: '#ffffff', fillOpacity: 0.8 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: e.verdict ? VERDICT_COLORS[e.verdict as keyof typeof VERDICT_COLORS] : '#94a3b8',
      },
    }));

    return { nodes: rfNodes, edges: rfEdges };
  }, [result]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-24 space-y-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Building Knowledge Graph...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center p-12">
        <h2 className="text-xl font-bold">Graph Not Found</h2>
        <Button asChild className="mt-4" variant="outline">
          <Link href="/history">Back to History</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-8rem)] w-full flex flex-col space-y-4">
      <div className="flex items-center justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Button asChild variant="ghost" size="sm" className="gap-1 -ml-3 text-muted-foreground hover:text-foreground">
              <Link href={`/result/${result.id}`}>
                <ArrowLeft className="h-4 w-4" /> Back to Analysis
              </Link>
            </Button>
          </div>
          <h1 className="text-2xl font-bold">Knowledge Graph</h1>
          <p className="text-sm text-muted-foreground">Entity-relationship map derived from extracted claims.</p>
        </div>
        
        <div className="flex gap-4 text-xs font-mono border rounded-md p-2 bg-card shadow-sm">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500"></div>Verified</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-amber-500"></div>Disputed</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-400"></div>Unverified</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div>Hallucinated</div>
        </div>
      </div>

      <div className="flex-1 border rounded-lg overflow-hidden bg-card shadow-sm relative">
        <ReactFlow nodes={nodes} edges={edges} fitView minZoom={0.2} maxZoom={2}>
          <Background color="hsl(var(--muted-foreground))" gap={16} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
