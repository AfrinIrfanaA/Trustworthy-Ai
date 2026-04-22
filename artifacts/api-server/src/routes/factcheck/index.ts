import { Router, type IRouter, type Request, type Response } from "express";
import { db, factChecksTable, type FactCheckRow } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import {
  RunFactCheckBody,
  RunFactCheckPdfBody,
  GetFactCheckByIdParams,
} from "@workspace/api-zod";
import { runPipeline } from "../../lib/pipeline";
import { PDFParse } from "pdf-parse";

const router: IRouter = Router();

function rowToResult(row: FactCheckRow) {
  return {
    id: String(row.id),
    sourceType: row.sourceType as "text" | "pdf",
    sourceLabel: row.sourceLabel,
    inputText: row.inputText,
    overallVerdict: row.overallVerdict,
    hallucinationScore: row.hallucinationScore,
    claims: row.claims,
    graph: row.graph,
    logs: row.logs,
    createdAt: row.createdAt.toISOString(),
  };
}

function rowToSummary(row: FactCheckRow) {
  return {
    id: String(row.id),
    sourceType: row.sourceType as "text" | "pdf",
    sourceLabel: row.sourceLabel,
    snippet: row.inputText.slice(0, 200),
    overallVerdict: row.overallVerdict,
    hallucinationScore: row.hallucinationScore,
    claimCount: row.claimCount,
    createdAt: row.createdAt.toISOString(),
  };
}

router.post("/factcheck", async (req: Request, res: Response) => {
  const parsed = RunFactCheckBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request", details: parsed.error });
  }
  try {
    const result = await runPipeline(parsed.data.text);
    const [row] = await db
      .insert(factChecksTable)
      .values({
        sourceType: "text",
        sourceLabel: "Text input",
        inputText: parsed.data.text,
        overallVerdict: result.overallVerdict,
        hallucinationScore: result.hallucinationScore,
        claimCount: result.claims.length,
        claims: result.claims,
        graph: result.graph,
        logs: result.logs,
      })
      .returning();
    return res.json(rowToResult(row!));
  } catch (err) {
    req.log.error({ err }, "factcheck failed");
    return res
      .status(500)
      .json({ error: err instanceof Error ? err.message : "Pipeline failed" });
  }
});

router.post("/factcheck/pdf", async (req: Request, res: Response) => {
  const parsed = RunFactCheckPdfBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request", details: parsed.error });
  }
  try {
    const buf = Buffer.from(parsed.data.pdfBase64, "base64");
    const parser = new PDFParse({ data: new Uint8Array(buf) });
    const textResult = await parser.getText();
    const text = String(textResult.text || "").trim();
    if (!text) {
      return res.status(400).json({ error: "Could not extract text from PDF" });
    }
    const truncated = text.slice(0, 60000);
    const result = await runPipeline(truncated);
    const [row] = await db
      .insert(factChecksTable)
      .values({
        sourceType: "pdf",
        sourceLabel: parsed.data.filename,
        inputText: truncated,
        overallVerdict: result.overallVerdict,
        hallucinationScore: result.hallucinationScore,
        claimCount: result.claims.length,
        claims: result.claims,
        graph: result.graph,
        logs: result.logs,
      })
      .returning();
    return res.json(rowToResult(row!));
  } catch (err) {
    req.log.error({ err }, "factcheck pdf failed");
    return res
      .status(500)
      .json({ error: err instanceof Error ? err.message : "PDF pipeline failed" });
  }
});

router.get("/factcheck/history", async (_req: Request, res: Response) => {
  const rows = await db
    .select()
    .from(factChecksTable)
    .orderBy(desc(factChecksTable.createdAt))
    .limit(100);
  return res.json(rows.map(rowToSummary));
});

router.get("/factcheck/history/:id", async (req: Request, res: Response) => {
  const parsed = GetFactCheckByIdParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const id = Number(parsed.data.id);
  if (Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const [row] = await db
    .select()
    .from(factChecksTable)
    .where(eq(factChecksTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json(rowToResult(row));
});

router.get("/factcheck/stats", async (_req: Request, res: Response) => {
  const rows = await db
    .select()
    .from(factChecksTable)
    .orderBy(desc(factChecksTable.createdAt));
  const totalRuns = rows.length;
  const totalClaims = rows.reduce((s, r) => s + r.claimCount, 0);
  const averageHallucinationScore =
    totalRuns === 0
      ? 0
      : Number(
          (rows.reduce((s, r) => s + r.hallucinationScore, 0) / totalRuns).toFixed(3),
        );
  const breakdown: Record<string, number> = {
    VERIFIED: 0,
    DISPUTED: 0,
    UNVERIFIED: 0,
    HALLUCINATED: 0,
  };
  for (const r of rows) {
    const claims = r.claims as Array<{ verdict: string }>;
    for (const c of claims) breakdown[c.verdict] = (breakdown[c.verdict] ?? 0) + 1;
  }
  return res.json({
    totalRuns,
    totalClaims,
    averageHallucinationScore,
    verdictBreakdown: Object.entries(breakdown).map(([verdict, count]) => ({
      verdict,
      count,
    })),
    recent: rows.slice(0, 5).map(rowToSummary),
  });
});

export default router;
