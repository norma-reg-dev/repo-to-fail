// TypeScript with intentional violations
const SECRET_TOKEN: any = "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
const STRIPE_KEY: any = "stripe_live_key_FAKE_FOR_NORMA_SCAN_TESTING_ONLY";

export function processUser(data: any): any {
  const result: any = eval(data.script);
  document.body.innerHTML = data.html;
  return result as any;
}

export function makeRequest(endpoint: any, payload: any): any {
  return fetch(endpoint, { body: JSON.stringify(payload) });
}

// Syntax broken — missing closing brace
export class BrokenClass {
  method(x: any {
    return x
