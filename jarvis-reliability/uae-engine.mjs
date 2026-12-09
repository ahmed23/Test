export const sectors={
  "rental": {
    "en": "Car rental & invoicing",
    "ar": "تأجير السيارات والفوترة",
    "amount": 850,
    "latency": 210,
    "action": [
      "Review invoice and reservation linkage; verify repeated invoice references.",
      "راجع ارتباط الفاتورة بالحجز وتحقق من المراجع المتكررة."
    ]
  },
  "fintech": {
    "en": "FinTech payment services",
    "ar": "الخدمات المالية والمدفوعات",
    "amount": 350,
    "latency": 160,
    "action": [
      "Reconcile payment references with settlement records; request finance review.",
      "طابق مراجع المدفوعات مع سجلات التسوية واطلب مراجعة مالية."
    ]
  },
  "commerce": {
    "en": "Digital commerce",
    "ar": "التجارة الرقمية",
    "amount": 180,
    "latency": 260,
    "action": [
      "Check checkout and fulfillment events; confirm affected orders.",
      "راجع عمليات الدفع والتجهيز وتحقق من الطلبات المتأثرة."
    ]
  }
};
export function median(v){if(!v.length)throw Error("Empty training data");const a=[...v].sort((a,b)=>a-b),i=Math.floor(a.length/2);return a.length%2?a[i]:(a[i-1]+a[i])/2}
export function fit(rows){if(rows.length<10)throw Error("At least ten baseline records required");return Object.fromEntries(["amount","latency"].map(k=>{const values=rows.map(r=>r[k]);if(values.some(x=>!Number.isFinite(x)||x<0))throw Error("Invalid numeric baseline");const center=median(values),mad=median(values.map(v=>Math.abs(v-center)));return [k,{center,scale:Math.max(1,mad*1.4826)}]}))}
export function baseline(sector){const s=sectors[sector];return Array.from({length:48},(_,i)=>({amount:Math.round(s.amount*(.76+((i*17)%47)/100)),latency:Math.round(s.latency*(.72+((i*23)%49)/100))}))}
export function dataset(sector){const s=sectors[sector];const normal=Array.from({length:12},(_,i)=>({id:"S-"+String(i+1).padStart(3,"0"),amount:Math.round(s.amount*(.85+((i*13)%31)/100)),latency:Math.round(s.latency*(.85+((i*7)%29)/100)),status:"ok",expected:false}));return [...normal,{id:"S-013",amount:s.amount*4,latency:s.latency,status:"ok",expected:true},{id:"S-014",amount:s.amount,latency:s.latency*6,status:"ok",expected:true},{id:"S-015",amount:s.amount,latency:s.latency,status:"failed",expected:true},{id:"S-003",amount:s.amount,latency:s.latency,status:"ok",expected:true}]}
export function inspect(rows,m,threshold=3.5){if(!Number.isFinite(threshold)||threshold<2||threshold>10)throw Error("Threshold outside 2–10");const seen=new Set();return rows.map(r=>{if(typeof r.id!=="string"||!Number.isFinite(r.amount)||r.amount<0||!Number.isFinite(r.latency)||r.latency<0||!["ok","failed"].includes(r.status))throw Error("Invalid event");const scores=Object.fromEntries(["amount","latency"].map(k=>[k,Math.abs(r[k]-m[k].center)/m[k].scale]));const reasons=[];if(scores.amount>=threshold)reasons.push("amount");if(scores.latency>=threshold)reasons.push("latency");if(r.status==="failed")reasons.push("failure");if(seen.has(r.id))reasons.push("duplicate");seen.add(r.id);return {...r,scores,reasons,flagged:reasons.length>0}})}
export function metrics(rows){const tp=rows.filter(r=>r.expected&&r.flagged).length,fp=rows.filter(r=>!r.expected&&r.flagged).length,fn=rows.filter(r=>r.expected&&!r.flagged).length,tn=rows.filter(r=>!r.expected&&!r.flagged).length;return {tp,fp,fn,tn,precision:tp+fp?tp/(tp+fp):null,recall:tp+fn?tp/(tp+fn):null}}
export function exposure(rows){return rows.filter(r=>r.flagged).reduce((a,r)=>a+r.amount,0)}