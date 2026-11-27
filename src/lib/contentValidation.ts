import type { CaseStudy } from '@/data/caseStudies';
export function warnMissing(label:string, fields:Record<string,unknown>):string[] { const missing=Object.entries(fields).filter(([,v])=>v===''||v===null||v===undefined).map(([k])=>k); if(missing.length) console.warn(`[content] ${label}: missing ${missing.join(', ')}`); return missing; }
export function validateCaseStudy(item:CaseStudy){ return warnMissing(`case study ${item.id}`,{outcome:item.outcome,evidenceUrl:item.evidenceUrl}); }
