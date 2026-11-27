export type InsightPillar = 'local-first-ai'|'rag-pipelines'|'mcp'|'workflow-automation';
export interface Insight { id:string; slug:string; pillar:InsightPillar; title:string; summary:string; publishedAt:string; updatedAt:string; author:string; body:string }
export const insights: Insight[] = [];
