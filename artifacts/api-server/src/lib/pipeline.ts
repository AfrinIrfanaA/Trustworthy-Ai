import { chatJson } from "./llm";
import { gatherEvidence, type EvidenceItem } from "./evidence";

export type Verdict = "VERIFIED" | "DISPUTED" | "UNVERIFIED" | "HALLUCINATED";

export interface Claim {
  id: string;
  subject: string;
  predicate: string;
  object: string;
  sentence: string;
  verdict: Verdict;
  confidence: number;
  evidence: EvidenceItem[];
  explanation: string;
}

export interface PipelineLog {
  timestamp: string;
  stage: string;
  message: string;
}

export interface GraphNode {
  id: string;
  label: string;
  type: "subject" | "object" | "claim";
  verdict?: Verdict;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  label: string;
  verdict?: Verdict;
}

export interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface PipelineResult {
  inputText: string;
  overallVerdict: Verdict;
  hallucinationScore: number;
  claims: Claim[];
  graph: KnowledgeGraph;
  logs: PipelineLog[];
}

const log = (stage: string, message: string): PipelineLog => ({
  timestamp: new Date().toISOString(),
  stage,
  message,
});

interface ExtractedTriple {
  subject: string;
  predicate: string;
  object: string;
  sentence: string;
}

async function extractClaims(text: string): Promise<ExtractedTriple[]> {
  const sys = `You are an information extraction system. Given input text, extract atomic factual claims as Subject-Predicate-Object (SPO) triples.
Return JSON shaped exactly as: { "claims": [ { "subject": string, "predicate": string, "object": string, "sentence": string } ] }.
Each claim must be an atomic, verifiable fact. The "sentence" field is the original sentence the claim was extracted from. Skip opinions, questions, and instructions. Limit to the 12 most important factual claims if many are present.`;
  const user = `Text to analyze:\n\n${text}`;
  const out = await chatJson<{ claims?: ExtractedTriple[] }>(sys, user);
  return (out.claims ?? []).filter(
    (c) => c.subject && c.predicate && c.object && c.sentence,
  );
}

interface ClassifierOutput {
  verdict: Verdict;
  confidence: number;
  explanation: string;
}

async function classifyClaim(
  triple: ExtractedTriple,
  evidence: EvidenceItem[],
): Promise<ClassifierOutput> {
  const sys = `You are a fact-checking classifier. Given a factual claim and retrieved evidence snippets, decide whether the claim is:
- VERIFIED: evidence clearly supports the claim
- DISPUTED: evidence contradicts the claim
- UNVERIFIED: not enough relevant evidence either way
- HALLUCINATED: evidence directly contradicts and the claim appears to be a fabrication
Return JSON: { "verdict": string, "confidence": number (0-1), "explanation": string (1-2 sentences) }.`;
  const evidenceText = evidence.length
    ? evidence
        .map((e, i) => `[${i + 1}] (${e.source}) ${e.title}: ${e.snippet}`)
        .join("\n")
    : "(no evidence retrieved)";
  const user = `Claim: ${triple.subject} | ${triple.predicate} | ${triple.object}\nOriginal sentence: ${triple.sentence}\n\nEvidence:\n${evidenceText}`;
  try {
    return await chatJson<ClassifierOutput>(sys, user);
  } catch {
    return {
      verdict: "UNVERIFIED",
      confidence: 0.3,
      explanation: "Classifier failed to produce a verdict.",
    };
  }
}

function buildGraph(claims: Claim[]): KnowledgeGraph {
  const nodes = new Map<string, GraphNode>();
  const edges: GraphEdge[] = [];
  for (const c of claims) {
    const subId = `s:${c.subject.toLowerCase()}`;
    const objId = `o:${c.object.toLowerCase()}`;
    if (!nodes.has(subId))
      nodes.set(subId, { id: subId, label: c.subject, type: "subject" });
    if (!nodes.has(objId))
      nodes.set(objId, { id: objId, label: c.object, type: "object" });
    edges.push({
      id: `e:${c.id}`,
      source: subId,
      target: objId,
      label: c.predicate,
      verdict: c.verdict,
    });
  }
  return { nodes: Array.from(nodes.values()), edges };
}

function aggregate(claims: Claim[]): { overallVerdict: Verdict; hallucinationScore: number } {
  if (claims.length === 0) {
    return { overallVerdict: "UNVERIFIED", hallucinationScore: 0 };
  }
  const counts: Record<Verdict, number> = {
    VERIFIED: 0,
    DISPUTED: 0,
    UNVERIFIED: 0,
    HALLUCINATED: 0,
  };
  for (const c of claims) counts[c.verdict]++;
  const halluc = (counts.HALLUCINATED + counts.DISPUTED * 0.5) / claims.length;
  let overall: Verdict = "VERIFIED";
  if (counts.HALLUCINATED > 0) overall = "HALLUCINATED";
  else if (counts.DISPUTED > 0) overall = "DISPUTED";
  else if (counts.UNVERIFIED > counts.VERIFIED) overall = "UNVERIFIED";
  return { overallVerdict: overall, hallucinationScore: Number(halluc.toFixed(3)) };
}

export async function runPipeline(
  inputText: string,
  onLog?: (l: PipelineLog) => void,
): Promise<PipelineResult> {
  const logs: PipelineLog[] = [];
  const push = (stage: string, msg: string) => {
    const l = log(stage, msg);
    logs.push(l);
    onLog?.(l);
  };

  push("EXTRACT", `Extracting factual claims from ${inputText.length} chars`);
  const triples = await extractClaims(inputText);
  push("EXTRACT", `Extracted ${triples.length} claims`);

  push("RETRIEVE", `Querying Wikipedia & DBpedia for ${triples.length} claims`);
  const evidenceList = await Promise.all(
    triples.map((t) => gatherEvidence(`${t.subject} ${t.object}`)),
  );
  push("RETRIEVE", `Retrieved evidence for ${evidenceList.flat().length} sources`);

  push("CLASSIFY", `Classifying claims against evidence`);
  const classified = await Promise.all(
    triples.map((t, i) => classifyClaim(t, evidenceList[i] ?? [])),
  );

  const claims: Claim[] = triples.map((t, i) => ({
    id: `c${i + 1}`,
    subject: t.subject,
    predicate: t.predicate,
    object: t.object,
    sentence: t.sentence,
    verdict: classified[i]?.verdict ?? "UNVERIFIED",
    confidence: classified[i]?.confidence ?? 0.3,
    evidence: evidenceList[i] ?? [],
    explanation: classified[i]?.explanation ?? "",
  }));

  push("GRAPH", `Building knowledge graph from ${claims.length} claims`);
  const graph = buildGraph(claims);

  const { overallVerdict, hallucinationScore } = aggregate(claims);
  push(
    "DONE",
    `Overall: ${overallVerdict} (hallucination score ${hallucinationScore})`,
  );

  return { inputText, overallVerdict, hallucinationScore, claims, graph, logs };
}
