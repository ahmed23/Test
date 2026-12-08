import { amortize } from "./src/amortization.mjs";
import { LruCache } from "./src/cache.mjs";
import { requestWithRetry } from "./src/resilience.mjs";
function check(condition, message) { if (!condition) throw new Error(message); }
async function runTests() {
  const tests = [
    ["zero-interest schedule", () => { const r=amortize(10000,0,3);check(r.totalPaidCents===10000&&r.totalInterestCents===0&&r.rows.at(-1).balanceCents===0,"zero interest"); }],
    ["positive-rate accounting", () => { const r=amortize(25000000,450,360);check(r.rows.at(-1).balanceCents===0&&r.rows.reduce((s,x)=>s+x.principalCents,0)===25000000&&r.totalPaidCents===25000000+r.totalInterestCents,"accounting"); }],
    ["invalid principal", () => { let threw=false;try{amortize(-1,500,12)}catch(e){threw=e instanceof RangeError}check(threw,"reject invalid input"); }],
    ["small principal and long term", () => { const r=amortize(1,0,600);check(r.rows.length===1&&r.totalPaidCents===1,"early payoff"); }],
    ["LRU eviction", () => { const c=new LruCache({capacity:2});c.set("a",1);c.set("b",2);check(c.get("a").hit,"hit");c.set("c",3);check(!c.get("b").hit&&c.get("a").value===1,"eviction"); }],
    ["TTL expiration", () => { let now=0;const c=new LruCache({capacity:2,ttlMs:10,clock:()=>now});c.set("a",1);now=10;check(!c.get("a").hit,"expiry"); }],
    ["cache stores undefined distinctly", () => { const c=new LruCache({capacity:1});c.set("a",undefined);check(c.get("a").hit&&!c.get("b").hit,"undefined"); }],
    ["retry recovers", async () => { const delays=[];let calls=0;const r=await requestWithRetry(async()=>({status:++calls===1?503:200}),{sleep:async n=>delays.push(n)});check(r.status===200&&calls===2&&delays[0]===100,"retry"); }],
    ["POST not retried by default", async () => {let calls=0;await requestWithRetry(async()=>{calls++;return {status:503}},{method:"POST",sleep:async()=>{}});check(calls===1,"unsafe retry"); }],
    ["permanent response not retried", async () => {let calls=0;await requestWithRetry(async()=>{calls++;return {status:400}},{sleep:async()=>{}});check(calls===1,"permanent"); }],
    ["retry budget and backoff", async () => {const delays=[];let calls=0;await requestWithRetry(async()=>{calls++;return {status:503}},{maxAttempts:3,sleep:async n=>delays.push(n)});check(calls===3&&delays.join(",")==="100,200","budget"); }],
    ["retry-after exceeds budget", async () => {let calls=0;await requestWithRetry(async()=>{calls++;return {status:429,retryAfterMs:5000}},{sleep:async()=>{}});check(calls===1,"retry after"); }]
  ];
  for (const [name, fn] of tests) { await fn(); }
  return tests.map(t=>t[0]);
}
const passed = await runTests();
for (const name of passed) console.log("PASS " + name);
console.log(passed.length + " tests passed");
