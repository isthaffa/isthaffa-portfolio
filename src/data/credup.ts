// Content for the CredUp case study. Described at architecture level only:
// no client names, prompts, thresholds, formulas or configuration.

export const credupFacts = [
  { value: "8", label: "Tracked stages per document, from upload to analyst review" },
  { value: "3", label: "LLM providers behind one gateway, with automatic fallback" },
  { value: "3", label: "Tool-using agents, each with hard step and image budgets" },
  { value: "0", label: "Figures the model is allowed to calculate. Code does the maths" },
];

export const problem = {
  before: [
    "Analysts retype figures from bank statements, credit bureau reports and audited accounts into an Excel template",
    "Scanned, custom-font and edited PDFs are read by eye, one page at a time",
    "Debt-service ratio and approval conditions are worked out by hand for every application",
    "Tampered documents are only caught if someone happens to notice",
  ],
  after: [
    "Documents are classified, read and checked automatically as they are uploaded",
    "Every extracted figure links back to the exact line on the page it came from",
    "Ratios and policy checks are computed in code from approved figures",
    "Analysts review, correct and decide. The AI never approves a loan",
  ],
};

export type Stage = {
  id: string;
  name: string;
  short: string;
  what: string[];
  decision: string;
  code: string;
};

export const stages: Stage[] = [
  {
    id: "INTAKE",
    name: "Intake",
    short: "Queue the job, open a run",
    what: [
      "The lender's portal uploads a document with its tenant API key",
      "The job is queued and processed in the background, so uploads never wait on the model",
      "A run record is opened, and each stage reports progress back to the portal live",
    ],
    decision:
      "Every stage writes its own status, so a stuck or failed document shows exactly where it stopped instead of a generic error.",
    code: `run = agentRuns.start(document, tenant)
for stage in STAGES:
    run.report(stage, "RUNNING")
    result = stage.execute(context)
    run.report(stage, result.status)   // COMPLETED | NEEDS_REVIEW | FAILED`,
  },
  {
    id: "SOURCE_PREPARATION",
    name: "Source preparation",
    short: "Get readable text for every page",
    what: [
      "Usable text is measured page by page, not across the whole file: one scanned page in an otherwise digital report still gets OCR",
      "Pages without usable text go to AWS Textract one page at a time, with Tesseract as the fallback",
      "A source agent decides whether a page needs a second, visual read before extraction",
    ],
    decision:
      "Digital PDFs are never sent to OCR. That keeps cost down and avoids OCR introducing errors into text that was already exact.",
    code: `for page in pdf.pages:
    if nativeTextCoverage(page) is healthy:
        text[page] = page.nativeText
    else:
        text[page] = cache.get(tenant, page)
                  ?? textract.read(page)       // one page per call
                  ?? tesseract.read(page)      // fallback on any failure`,
  },
  {
    id: "CLASSIFICATION",
    name: "Classification",
    short: "Know what the document is",
    what: [
      "A structured LLM call identifies the document type and whether it can be processed",
      "Bank statements, credit bureau reports, financial statements, company registry records, IDs and company profiles each have their own path",
      "Documents that fail validation are rejected here, before any extraction cost",
    ],
    decision:
      "Rules are document-type aware. A bank statement is never checked with credit report rules, which removed a whole class of false flags.",
    code: `classification = llm.structured(CLASSIFY, text, schema = {
    documentType, isValid, canProceed, reason
})
if not classification.canProceed:
    fail(classification.reason)`,
  },
  {
    id: "SPECIALIST_EXTRACTION",
    name: "Specialist extraction",
    short: "Typed extraction per document type",
    what: [
      "Each document type has its own prompt and a strict schema, validated with Zod",
      "Type-specific code tidies the result. For example, a credit report summary is written by code from the final rows, not by the model",
      "Any figure the model writes into a free-text summary is removed, so numbers appear only in structured fields",
    ],
    decision:
      "Financial statement values are kept exactly as the model read them. Code never silently overwrites them with derived numbers; disagreements are flagged for a person.",
    code: `result = llm.structured(PROMPTS[type], text, SCHEMAS[type])
result = enrichByType(type, result, text)    // deterministic, per type
result.summary = stripModelFigures(result.summary)`,
  },
  {
    id: "INDEPENDENT_VERIFICATION",
    name: "Independent verification",
    short: "Prove every critical value",
    what: [
      "Critical fields for each type, such as monthly totals, revenue and profit, or credit facility amounts, must be found in the source",
      "Each value records its page, the line it came from, and a bounding box so the UI can highlight it",
      "Arithmetic is checked: opening balance plus credits minus debits must equal the closing balance",
      "A failed check triggers a focused re-read, which is accepted only if verification objectively improves",
    ],
    decision:
      "Code checks always win. If code rejects an attempt, the model's opinion cannot pass it, and the best attempt is kept rather than the last one.",
    code: `for attempt in 1..maxAttempts:
    candidate = extract(attempt, feedback)
    verdict = codeChecks(candidate) && modelPostCheck(candidate)
    best = better(best, candidate, verdict)
    if verdict.passed: break
if not best.passed: status = NEEDS_REVIEW   // a person confirms it`,
  },
  {
    id: "RISK_REVIEW",
    name: "Risk review",
    short: "Findings that cite their source",
    what: [
      "Deterministic findings come from parsed credit bureau rows: missed instalments, overdue trade references, balances above their limit",
      "Each finding cites the row or section it came from",
      "Findings written by the model are kept only when the extracted numbers do not contradict them",
    ],
    decision:
      "The model can suggest a risk, but the data can veto it. That stops confident-sounding findings that the document does not support.",
    code: `findings = deterministicFindings(bureauRows)        // each cites its row
for f in modelFindings:
    if contradiction(f, extractedNumbers) is none:
        findings.add(f)`,
  },
  {
    id: "FORENSICS",
    name: "Forensics",
    short: "Look for signs of tampering",
    what: [
      "PDF producer and creator metadata are checked against known editing tools",
      "Modification timelines are checked: a file edited long after it was created is a signal",
      "Bank balance reconciliation feeds the same tamper score",
    ],
    decision:
      "Forensic signals are shown to the analyst as evidence, not as an automatic rejection.",
    code: `signals = []
if suspiciousProducer(pdf.meta): signals.add(...)
if modifiedLongAfterCreation(pdf.meta): signals.add(...)
if not balancesReconcile(statement): signals.add(...)
return { score, signals }`,
  },
  {
    id: "READY_FOR_REVIEW",
    name: "Analyst review",
    short: "A person approves before anything merges",
    what: [
      "The analyst sees every field, its highlighted source on the page, and all flags",
      "Fields can be corrected inline, and nothing merges into the application until it is approved",
      "Corrections become candidate patterns for that tenant. They are tested and promoted by a reviewer, never automatically",
    ],
    decision:
      "The portal is the system of record and the AI layer is advisory. That split keeps decisions auditable and the lender in control.",
    code: `review = await analyst.review(extraction, evidence, flags)
application.merge(review.approvedValues)
learning.recordCorrections(tenant, review.edits)   // reviewed before reuse`,
  },
];

export const ocrRoute = [
  { step: "Measure", text: "Usable native text per physical page" },
  { step: "Native", text: "Healthy pages use the PDF's own text: exact and free" },
  { step: "Cache", text: "OCR'd pages are cached per tenant, so reprocessing costs nothing" },
  { step: "Textract", text: "Scans and custom-font pages, one page per call, with parallel calls capped" },
  { step: "Tesseract", text: "Local fallback whenever Textract fails or is paused" },
  { step: "Vision", text: "A page image for a second read when the text is ambiguous" },
];

export const principles = [
  {
    title: "The model reads. Code calculates.",
    body: "LLMs are poor at arithmetic, so they never compute anything. Debt-service ratio, totals and policy checks all run in code on approved figures.",
  },
  {
    title: "Every value has an address",
    body: "Extracted values carry their page, source line and bounding box. 'View source' highlights the exact figure, and it says 'located' only when the page really prints it.",
  },
  {
    title: "Code overrules the model",
    body: "If a deterministic check fails, the model's verdict cannot pass the attempt. Model-proposed corrections the page does not print are shown, never applied.",
  },
  {
    title: "Documents are data, not instructions",
    body: "Agent prompts treat all document text and images as untrusted, which guards against prompt injection hidden in an uploaded PDF.",
  },
  {
    title: "Bounded agents",
    body: "Every agent has a fixed tool list, a step budget, an image budget and a size limit on its context. When it runs out, it reports what it could not resolve instead of guessing.",
  },
  {
    title: "A human decides",
    body: "The recommendation workflow ends in an independent review stage, and the analyst holds decision authority. The AI prepares the decision; it does not make it.",
  },
];

export const agents = [
  {
    name: "Source agent",
    role: "Prepares evidence for the extractor",
    tools: ["read_native_page", "ocr_page", "view_page", "finish"],
    limits: "At most 6 decisions and 4 page images",
    body: "Chooses one tool per turn to fill in missing or unreadable pages, or attaches a page image for a visual second read. It never extracts fields itself, and finishes immediately when the prepared text is already healthy.",
  },
  {
    name: "Application review agent",
    role: "Cross-checks a whole application",
    tools: ["get_figures", "list_pages", "read_page", "search", "recover_text"],
    limits: "Fixed turn budget, capped OCR reads, about 100k-token context",
    body: "Starts from a short overview of every document instead of the full text, then decides which figures and pages to open. It flags amounts that appear in no document, records which documents it actually opened, and lists what it could not resolve.",
  },
  {
    name: "Intake sorting agent",
    role: "Sorts bulk uploads by company and person",
    tools: ["read_page", "search", "ocr_page", "inspect_page"],
    limits: "One action per turn, up to 4 identity images",
    body: "Works out who each file belongs to by company registration number, old local number, or director name and ID. A separate model pass has to accept the proposed identity before a file is grouped.",
  },
];

export const reviewRun = [
  { t: "sys", text: "overview: D1 bank statement (6 pages) · D2 credit report · D3 audited accounts FY2025" },
  { t: "call", text: 'get_figures D3' },
  { t: "obs", text: "revenue 4,812,300 · profit before tax 391,520 · total equity 2,104,880" },
  { t: "call", text: 'search "391,520"' },
  { t: "obs", text: "D3 p.7 L14: Profit before taxation  391,520" },
  { t: "call", text: "list_pages D1" },
  { t: "obs", text: "p.1–6 native text · p.4 low coverage" },
  { t: "call", text: "read_page D1 4" },
  { t: "obs", text: "closing balance 182,440.15 · credits 1,204,118.60" },
  { t: "think", text: "Statement credits fit the declared revenue band. No conflict." },
  { t: "out", text: "finding: facility in D2 has no matching repayment in D1 → unresolved, analyst to confirm" },
];

export const ragSteps = [
  { n: "01", title: "Chunk", text: "Approved documents are split into 1,000-character chunks with a 200-character overlap." },
  { n: "02", title: "Embed", text: "Chunks are embedded and stored in a vector collection named per tenant." },
  { n: "03", title: "Scope", text: "Each chunk carries tenant and application metadata, so a query only searches one application." },
  { n: "04", title: "Retrieve", text: "The top 6 matching chunks are joined into the context. With no match, the model is told so explicitly." },
  { n: "05", title: "Answer", text: "A guarded prompt with recent chat history and the application's context. Input is sanitised first." },
  { n: "06", title: "Follow up", text: "The answer is parsed for structured blocks, and suggested follow-up questions are generated." },
];

export const gateway = [
  { title: "One interface", text: "Text and structured calls go through one gateway that routes to OpenAI, Gemini or Claude per prompt." },
  { title: "Prompts in the database", text: "A versioned prompt registry with per-tenant overrides, rendered with Handlebars, so prompts change without a deploy." },
  { title: "Prompt caching", text: "Prompts are split into a stable, cacheable prefix and a variable tail to cut repeat cost." },
  { title: "Failover", text: "Account errors take a provider out for minutes and outages for less; the request moves to the fallback model. The same input is never retried on the same model." },
  { title: "Usage tracking", text: "Every interaction is logged per tenant and model, then rolled up for cost and failure monitoring." },
  { title: "Vision input", text: "Page images and files reach every provider through the same options, so any model can make a visual second read." },
];

export const tenancy = [
  "Each lender gets a tenant with its own slug, API keys, prompts and rules",
  "Every query is scoped by tenant ID, and vector collections and OCR caches are per tenant",
  "API keys are scoped and support rotation and expiry, with per-tenant rate limits",
  "Critical actions and decision steps write immutable audit events",
  "Each lender's portal owns its own database: CredUp is the AI layer, not the system of record",
];

export const results = [
  { value: "134", unit: "pages", label: "OCR benchmark: every hand-checked figure read correctly across 7 scanned and custom-font documents" },
  { value: "−33%", unit: "tokens", label: "after skipping the model post-check when code had already rejected the attempt" },
  { value: "52→43", unit: "model calls", label: "on the same 14-document A/B, with all 38 extracted values unchanged" },
  { value: "~10", unit: "parallel", label: "OCR calls: the measured ceiling before throttling, which set the limiter" },
];

export const stack = [
  { group: "Backend", items: ["NestJS", "TypeScript", "MongoDB", "Redis", "S3", "Zod"] },
  { group: "AI", items: ["OpenAI", "Gemini", "Claude", "Chroma", "Embeddings", "Handlebars prompts"] },
  { group: "Documents", items: ["AWS Textract", "Tesseract.js", "pdf.js", "Vision models", "pdfmake"] },
  { group: "Portals", items: ["Next.js", "React", "Supabase", "Postgres", "Vite"] },
];
