import { pgTable, text, serial, real, integer, timestamp, jsonb } from "drizzle-orm/pg-core";

export const factChecksTable = pgTable("fact_checks", {
  id: serial("id").primaryKey(),
  sourceType: text("source_type").notNull(),
  sourceLabel: text("source_label").notNull(),
  inputText: text("input_text").notNull(),
  overallVerdict: text("overall_verdict").notNull(),
  hallucinationScore: real("hallucination_score").notNull(),
  claimCount: integer("claim_count").notNull(),
  claims: jsonb("claims").notNull(),
  graph: jsonb("graph").notNull(),
  logs: jsonb("logs").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type FactCheckRow = typeof factChecksTable.$inferSelect;
export type InsertFactCheck = typeof factChecksTable.$inferInsert;
