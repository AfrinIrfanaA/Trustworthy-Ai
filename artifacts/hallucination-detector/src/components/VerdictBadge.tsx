import React from "react";
import { Badge } from "@/components/ui/badge";
import { ClaimVerdict } from "@workspace/api-client-react";

export function VerdictBadge({ verdict }: { verdict: ClaimVerdict }) {
  switch (verdict) {
    case ClaimVerdict.VERIFIED:
      return <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100 uppercase tracking-wider font-mono text-[10px]">Verified</Badge>;
    case ClaimVerdict.DISPUTED:
      return <Badge variant="outline" className="bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-100 uppercase tracking-wider font-mono text-[10px]">Disputed</Badge>;
    case ClaimVerdict.UNVERIFIED:
      return <Badge variant="outline" className="bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-100 uppercase tracking-wider font-mono text-[10px]">Unverified</Badge>;
    case ClaimVerdict.HALLUCINATED:
      return <Badge variant="outline" className="bg-red-100 text-red-800 border-red-200 hover:bg-red-100 uppercase tracking-wider font-mono text-[10px]">Hallucinated</Badge>;
    default:
      return <Badge variant="outline" className="uppercase tracking-wider font-mono text-[10px]">{verdict}</Badge>;
  }
}
