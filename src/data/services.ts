export interface ServiceFaq { question:string; answer:string }
export interface Service { id:string; slug:string; name:string; shortDescription:string; deliverables:string[]; priceFrom:number|null; durationEstimate:string|null; eligibility:string[]; faq:ServiceFaq[] }
export const services: Service[] = [];
