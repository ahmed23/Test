import { amortize } from "./src/amortization.mjs";
import { LruCache } from "./src/cache.mjs";
import { requestWithRetry } from "./src/resilience.mjs";
const schedule = amortize(25000000,450,360);
console.log("Synthetic loan: ", {firstMonth:schedule.rows[0],lastMonth:schedule.rows.at(-1),totalInterestCents:schedule.totalInterestCents});
const cache = new LruCache({capacity:2});
for (const key of "ABACBADA") { const result=cache.get(key); console.log("Cache",key,result.hit?"HIT":"MISS"); if (!result.hit) cache.set(key,key); }
const response=await requestWithRetry(async attempt=>({status:attempt===1?503:200}),{sleep:async delay=>console.log("Modeled wait",delay),onEvent:event=>console.log(JSON.stringify(event))});
console.log("Service result",response.status);
