export const INDEXNOW_ENDPOINT='https://api.indexnow.org/indexnow';
export interface IndexNowPayload { host:string; key:string; keyLocation:string; urlList:string[] }
export async function notifyIndexNow(payload:IndexNowPayload){if(!payload.key||!payload.urlList.length)return false;const response=await fetch(INDEXNOW_ENDPOINT,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});return response.ok||response.status===202;}
