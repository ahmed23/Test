export const training={
  "database": [
    "database connection pool exhausted sql query timeout",
    "postgres deadlock transaction rollback",
    "sql database connection refused",
    "jdbc pool max connections reached",
    "database lock wait query slow",
    "database replica replication lag",
    "connection pool busy database unavailable",
    "postgres query execution timeout",
    "database deadlock detected transaction"
  ],
  "network": [
    "upstream gateway 504 connection timeout",
    "dns lookup failed network unreachable",
    "tcp connection reset upstream gateway",
    "http 502 bad gateway upstream service",
    "socket network timeout retry exhausted",
    "tls handshake failed remote host",
    "upstream proxy connection refused gateway",
    "dns resolution timeout remote endpoint",
    "network packet loss connection reset"
  ],
  "memory": [
    "heap out of memory allocation failed",
    "oom killed container memory limit",
    "garbage collection overhead heap pressure",
    "memory allocation exhausted process killed",
    "heap usage high gc pause",
    "container memory limit exceeded oom",
    "java heap space allocation error",
    "memory leak rising heap consumption",
    "garbage collector long pause memory"
  ],
  "auth": [
    "http 401 unauthorized token expired",
    "403 forbidden permission denied access",
    "jwt signature invalid authentication",
    "oauth access token expired",
    "authentication invalid credentials login failed",
    "access denied role missing authorization",
    "certificate validation authentication failure",
    "invalid bearer token unauthorized request",
    "permission denied forbidden resource"
  ],
  "deployment": [
    "deployment version mismatch rollback",
    "release failed migration schema incompatible",
    "startup failed after deploy health check",
    "new version configuration missing deploy",
    "rolling deployment readiness probe failed",
    "release configuration regression rollback",
    "application startup failed version mismatch",
    "deployment migration failed startup",
    "canary release health check failed"
  ],
  "normal": [
    "request completed http 200 ok",
    "health check passed service ready",
    "request processed successfully status 200",
    "database connection established healthy",
    "scheduled job completed success",
    "service startup complete ready",
    "cache hit response success",
    "heartbeat healthy status ok",
    "request successful latency normal"
  ]
};
export const holdout=[
  [
    "database",
    "postgres transaction deadlock"
  ],
  [
    "database",
    "sql query connection pool exhausted"
  ],
  [
    "network",
    "dns lookup failed upstream"
  ],
  [
    "network",
    "gateway 504 remote timeout"
  ],
  [
    "memory",
    "oom heap allocation failed"
  ],
  [
    "memory",
    "memory limit garbage collection"
  ],
  [
    "auth",
    "jwt token expired unauthorized"
  ],
  [
    "auth",
    "403 permission denied"
  ],
  [
    "deployment",
    "deployment readiness probe failed"
  ],
  [
    "deployment",
    "release rollback after version mismatch"
  ],
  [
    "normal",
    "heartbeat service healthy"
  ],
  [
    "normal",
    "request completed 200 ok"
  ]
];
export const playbooks={
  "database": {
    "en": [
      "Database contention or connectivity",
      "Check connection-pool saturation and database health.",
      "Inspect slow queries and locks using read-only diagnostics.",
      "Escalate to database owner; validate recovery before closure."
    ],
    "ar": [
      "ازدحام أو اتصال قاعدة البيانات",
      "راجع صحة قاعدة البيانات واستهلاك مجمع الاتصالات.",
      "افحص الاستعلامات البطيئة والأقفال بطرق القراءة فقط.",
      "صعّد لمسؤول قاعدة البيانات وتحقق من التعافي."
    ]
  },
  "network": {
    "en": [
      "Upstream or network failure",
      "Check upstream service availability and DNS resolution.",
      "Compare gateway errors, latency and network metrics.",
      "Use approved retry policy; escalate persistent faults."
    ],
    "ar": [
      "خلل في الشبكة أو الخدمة المرتبطة",
      "تحقق من توفر الخدمة وحل أسماء النطاقات.",
      "قارن أخطاء البوابة وزمن الاستجابة ومقاييس الشبكة.",
      "راجع سياسة المحاولات المعتمدة وصعّد الخلل المستمر."
    ]
  },
  "memory": {
    "en": [
      "Memory pressure",
      "Check memory trends, limits and garbage collection.",
      "Compare recent workload and release changes.",
      "Request capacity or rollback review; validate memory stability."
    ],
    "ar": [
      "ضغط على الذاكرة",
      "راجع اتجاهات الذاكرة وحدودها وجمع النفايات.",
      "قارن الحمل والتغييرات الأخيرة.",
      "اطلب مراجعة السعة أو التراجع وتحقق من الاستقرار."
    ]
  },
  "auth": {
    "en": [
      "Authentication or authorization failure",
      "Verify token expiry and service identity without exposing secrets.",
      "Review approved role and permission configuration.",
      "Ask the identity owner to validate changes; never bypass access controls."
    ],
    "ar": [
      "خلل المصادقة أو الصلاحيات",
      "تحقق من انتهاء الرموز وهوية الخدمة دون كشف الأسرار.",
      "راجع الأدوار والصلاحيات المعتمدة.",
      "اطلب مراجعة مسؤول الهوية ولا تتجاوز ضوابط الوصول."
    ]
  },
  "deployment": {
    "en": [
      "Release or configuration regression",
      "Correlate errors with recent deployment timestamps.",
      "Inspect readiness checks and approved configuration changes.",
      "Evaluate rollback with release owner; do not execute automatically."
    ],
    "ar": [
      "خلل إصدار أو إعدادات",
      "قارن الأخطاء بأوقات آخر إصدار.",
      "راجع اختبارات الجاهزية وتغييرات الإعدادات المعتمدة.",
      "قيّم التراجع مع مسؤول الإصدار دون تنفيذ تلقائي."
    ]
  },
  "normal": {
    "en": [
      "No clear incident pattern",
      "Monitor the baseline and compare with historical trends.",
      "Confirm service objectives and investigate any user-reported impact."
    ],
    "ar": [
      "لا يوجد نمط حادث واضح",
      "راقب خط الأساس وقارنه بالاتجاهات السابقة.",
      "تحقق من أهداف الخدمة وأي أثر أبلغ عنه المستخدمون."
    ]
  },
  "unknown": {
    "en": [
      "Insufficient evidence",
      "Collect sanitized logs and service metrics.",
      "Request human review before choosing a remediation."
    ],
    "ar": [
      "أدلة غير كافية",
      "اجمع سجلات منزوعة البيانات الحساسة ومقاييس الخدمة.",
      "اطلب مراجعة بشرية قبل اختيار المعالجة."
    ]
  }
};
export const scenarios={
  "database": "2026-01-01T10:00:00Z INFO request completed status 200 latency=85ms\n2026-01-01T10:01:00Z WARN database connection pool max connections latency=1400ms\n2026-01-01T10:02:00Z ERROR postgres query timeout sql database connection pool exhausted latency=4200ms\n2026-01-01T10:03:00Z ERROR database deadlock transaction rollback latency=5100ms",
  "network": "2026-01-01T10:00:00Z INFO request completed 200 latency=90ms\n2026-01-01T10:01:00Z WARN dns lookup failed remote endpoint latency=950ms\n2026-01-01T10:02:00Z ERROR upstream gateway 504 connection timeout latency=5000ms\n2026-01-01T10:03:00Z ERROR http 502 bad gateway upstream service latency=5100ms",
  "memory": "2026-01-01T10:00:00Z INFO heartbeat healthy latency=50ms\n2026-01-01T10:01:00Z WARN heap usage high gc pause latency=800ms\n2026-01-01T10:02:00Z ERROR oom killed container memory limit\n2026-01-01T10:03:00Z CRITICAL heap out of memory allocation failed",
  "auth": "2026-01-01T10:00:00Z INFO request completed latency=75ms\n2026-01-01T10:01:00Z ERROR http 401 unauthorized token expired\n2026-01-01T10:02:00Z ERROR jwt signature invalid authentication\n2026-01-01T10:03:00Z WARN 403 forbidden permission denied access",
  "deployment": "2026-01-01T10:00:00Z INFO service ready latency=80ms\n2026-01-01T10:01:00Z WARN rolling deployment readiness probe failed\n2026-01-01T10:02:00Z ERROR release failed migration schema incompatible\n2026-01-01T10:03:00Z ERROR deployment version mismatch rollback",
  "normal": "2026-01-01T10:00:00Z INFO request completed http 200 ok latency=80ms\n2026-01-01T10:01:00Z INFO health check passed service ready latency=92ms\n2026-01-01T10:02:00Z INFO scheduled job completed success latency=90ms\n2026-01-01T10:03:00Z INFO heartbeat healthy status ok latency=88ms"
};
export function tokens(s){return String(s).toLowerCase().match(/[a-z][a-z0-9_-]*|\b[45]\d\d\b/g)||[]}
export function redact(s){return String(s).replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,"[EMAIL]").replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g,"[IP]").replace(/\bBearer\s+[^\s,;]+/gi,"Bearer [REDACTED]").replace(/\b(password|secret|api[_-]?key|access[_-]?token)\s*[:=]\s*["']?[^\s,;"']+["']?/gi,"$1=[REDACTED]").replace(/\beyJ[\w-]+\.[\w-]+\.[\w-]+\b/g,"[JWT]")}
export function train(samples){const labels=Object.keys(samples), vocab=new Set(), model={};for(const k of labels){const counts={};let total=0;for(const doc of samples[k])for(const w of tokens(doc)){counts[w]=(counts[w]||0)+1;total++;vocab.add(w)}model[k]={counts,total,docs:samples[k].length}}return {labels,vocab,model,totalDocs:labels.reduce((n,k)=>n+samples[k].length,0)}}
export function classify(s,m){const words=tokens(s).filter(w=>m.vocab.has(w));if(words.length<2)return {label:"unknown",score:0,ranking:[],evidence:[],known:words.length};const counts={};for(const w of words)counts[w]=Math.min(3,(counts[w]||0)+1);const ll=m.labels.map(label=>{const c=m.model[label];return {label,log:Math.log(c.docs/m.totalDocs)+Object.entries(counts).reduce((a,[w,n])=>a+n*Math.log(((c.counts[w]||0)+1)/(c.total+m.vocab.size)),0)}}).sort((a,b)=>b.log-a.log);const max=ll[0].log,den=ll.reduce((a,x)=>a+Math.exp(x.log-max),0);const ranking=ll.map(x=>({label:x.label,score:Math.exp(x.log-max)/den}));const winner=m.model[ranking[0].label],other=m.model[ranking[1].label];const evidence=Object.keys(counts).map(w=>({term:w,weight:Math.log(((winner.counts[w]||0)+1)/(winner.total+m.vocab.size))-Math.log(((other.counts[w]||0)+1)/(other.total+m.vocab.size))})).filter(x=>x.weight>0).sort((a,b)=>b.weight-a.weight).slice(0,6);return {label:ranking[0].score<.45?"unknown":ranking[0].label,score:ranking[0].score,ranking,evidence,known:words.length}}
export function analyze(input,m){if(typeof input!=="string"||input.length>60000)throw Error("Input must be text with at most 60,000 characters.");const lines=redact(input).split(/\r?\n/).map(x=>x.trim()).filter(Boolean).slice(0,1000);let errors=0,warnings=0,critical=0;const latencies=[];for(const line of lines){if(/\b(?:ERROR|FATAL|CRITICAL)\b/i.test(line))errors++;if(/\bWARN(?:ING)?\b/i.test(line))warnings++;if(/\b(?:CRITICAL|FATAL)\b/i.test(line))critical++;const ms=line.match(/\b(?:latency|duration)\s*[:=]\s*(\d+(?:\.\d+)?)\s*ms\b/i);if(ms)latencies.push(Number(ms[1]))}const sorted=latencies.slice().sort((a,b)=>a-b),p95=sorted.length?sorted[Math.ceil(.95*sorted.length)-1]:null;const focus=lines.filter(x=>/\b(?:ERROR|FATAL|CRITICAL|WARN(?:ING)?)\b/i.test(x));const result=classify((focus.length?focus:lines).join(" "),m);const severity=critical?"critical":errors&&errors/lines.length>=.5?"high":errors||warnings||p95>1000?"moderate":"low";return {...result,severity,lines:lines.length,errors,warnings,critical,p95,latencies,sanitized:lines,actions:playbooks[result.label]}}
export function evaluate(m){const rows=holdout.map(([expected,input])=>({expected,predicted:classify(input,m).label,input}));return {total:rows.length,correct:rows.filter(x=>x.expected===x.predicted).length,rows}}
export const model=train(training);
