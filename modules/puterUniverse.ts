/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PuterToolId =
  | "spark-builder"
  | "shaka-code"
  | "droid808"
  | "supergod-ai"
  | "poster808"
  | "clip808"
  | "doc808"
  | "sheet808"
  | "mail808"
  | "cal808"
  | "vault808"
  | "notes808"
  | "photos808"
  | "island808"
  | "store808"
  | "byox-lab"
  | "phantom-docs"
  | "term808"
  | "market808";

export interface PuterTool {
  id: PuterToolId;
  glyph: string;
  name: string;
  description: string;
  costLabel: string;
  kind: "builder" | "code" | "runtime" | "creative" | "ops" | "bridge";
}

export interface SuperGodProofBundle {
  prompt: string;
  slug: string;
  title: string;
  generatedAt: string;
  html: string;
  svg: string;
  csv: string;
  summary: string;
}

export const PUTER_UNIVERSE_TOOLS: PuterTool[] = [
  {
    id: "spark-builder",
    glyph: "SP",
    name: "Spark Builder",
    description: "AI website and booking app builder with instant HTML proof",
    costLabel: "Free",
    kind: "builder",
  },
  {
    id: "shaka-code",
    glyph: "</>",
    name: "Shaka Code",
    description: "Live browser code editor and instant preview sandbox",
    costLabel: "Free",
    kind: "code",
  },
  {
    id: "droid808",
    glyph: "D8",
    name: "Droid808",
    description: "Voice-controlled Android Bot runner bridged via Sxlone",
    costLabel: "Free",
    kind: "runtime",
  },
  {
    id: "supergod-ai",
    glyph: "SG",
    name: "SuperGod AI",
    description: "Turn one plain prompt into HTML, SVG/PNG, and CSV proof",
    costLabel: "Free",
    kind: "builder",
  },
  {
    id: "poster808",
    glyph: "P8",
    name: "Poster808",
    description: "Design flyers and visual announcement cards in SVG/PNG",
    costLabel: "Free",
    kind: "creative",
  },
  {
    id: "clip808",
    glyph: "CL",
    name: "Clip808",
    description: "7-second video hook, fix, and scene outline builder",
    costLabel: "Free",
    kind: "creative",
  },
  {
    id: "doc808",
    glyph: "DC",
    name: "Doc808",
    description: "Structured client proposals and plain-English scopes",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "sheet808",
    glyph: "SH",
    name: "Sheet808",
    description: "Offer math, unit margins, and CSV ledger calculator",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "mail808",
    glyph: "ML",
    name: "Mail808",
    description: "Concise outreach drafts staged behind Founder approval",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "cal808",
    glyph: "31",
    name: "Cal808",
    description: "Daily 3-tap shift planner (Morning, Midday, Night)",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "vault808",
    glyph: "VT",
    name: "Vault808",
    description: "Local browser storage manager for saved builds and proof",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "notes808",
    glyph: "NT",
    name: "Notes808",
    description: "Persistent scratchpad that turns raw notes into work",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "photos808",
    glyph: "PH",
    name: "Photos808",
    description: "Screenshot and visual reference inspection frame",
    costLabel: "Free",
    kind: "creative",
  },
  {
    id: "island808",
    glyph: "IS",
    name: "Island808",
    description: "Hawaii local doors, 211 outreach, and island routes",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "store808",
    glyph: "ST",
    name: "Store808",
    description: "Zero-paywall catalog of open-source agents and templates",
    costLabel: "Free",
    kind: "ops",
  },
  {
    id: "byox-lab",
    glyph: "BY",
    name: "BYOX Lab",
    description: "Build-Your-Own-X sandbox templates from local clones",
    costLabel: "Free",
    kind: "code",
  },
  {
    id: "phantom-docs",
    glyph: "PD",
    name: "Phantom Docs",
    description: "Opens all 5 bridged HIAI808 HTML doors and Ops Manual",
    costLabel: "Free",
    kind: "bridge",
  },
  {
    id: "term808",
    glyph: ">_",
    name: "Term808",
    description: "Command shell wired directly to Sxlone Bridge Adapter",
    costLabel: "Free",
    kind: "code",
  },
  {
    id: "market808",
    glyph: "$M",
    name: "Market808",
    description: "Stage $450 white-label setup or $470/mo Engine via Gate",
    costLabel: "Gate",
    kind: "bridge",
  },
];

export const SUPERGOD_WORKFLOW_STEPS = [
  {
    step: "01",
    label: "Free Door",
    detail: "Whole universe opens at $0 with no paywall, no coins, and no sign-in.",
  },
  {
    step: "02",
    label: "Build Live",
    detail: "SuperGod drafts the app, flyer, or workflow immediately in your browser.",
  },
  {
    step: "03",
    label: "Proof in Hand",
    detail: "Preview and download working HTML, PNG/SVG, and CSV artifacts locally.",
  },
  {
    step: "04",
    label: "$450 Setup",
    detail: "White-label custom setup only moves forward on explicit Founder YES.",
  },
  {
    step: "05",
    label: "$470/mo Engine",
    detail: "Ongoing visibility, door upkeep, and monthly growth loop.",
  },
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toTitleCase(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .slice(0, 6)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function buildSuperGodProof(rawPrompt: string): SuperGodProofBundle {
  const prompt = rawPrompt.trim() || "build a surf lesson booking app";
  const title = toTitleCase(prompt.replace(/^build\s+(a|an|the)?\s*/i, "")) || "Custom 808 Build";
  const slug =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "custom-808-build";
  const safeTitle = escapeHtml(title);
  const safePrompt = escapeHtml(prompt);
  const generatedAt = new Date().toISOString();

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${safeTitle} · Puter Clone 808</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,sans-serif;background:#0f172a;color:#f8fafc;line-height:1.5;padding:24px}
  .shell{max-width:720px;margin:0 auto;background:#1e293b;border:1px solid #334155;border-radius:16px;padding:28px}
  .eyebrow{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#38bdf8;margin:0 0 8px}
  h1{font-size:32px;margin:0 0 8px;line-height:1.15}
  .sub{color:#cbd5e1;margin:0 0 24px}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-bottom:24px}
  .box{background:#0f172a;border:1px solid #334155;border-radius:12px;padding:14px}
  .box strong{display:block;font-size:15px;margin-bottom:4px}
  .box span{font-size:13px;color:#94a3b8}
  form{display:grid;gap:12px;background:#0f172a;border:1px solid #334155;border-radius:12px;padding:18px}
  label{font-size:13px;color:#cbd5e1;display:block;margin-bottom:4px}
  input,select{width:100%;padding:10px 12px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#f8fafc;font-size:15px}
  button{background:#22c55e;color:#052e16;border:0;border-radius:10px;padding:12px 16px;font-weight:700;font-size:15px;cursor:pointer}
  .receipt{margin-top:14px;padding:12px;border-radius:8px;background:#052e16;color:#bbf7d0;display:none;font-size:14px}
</style>
</head>
<body>
  <main class="shell">
    <p class="eyebrow">Puter Clone 808 · Live Proof Build</p>
    <h1>${safeTitle}</h1>
    <p class="sub">Generated from prompt: "${safePrompt}" — $0 free door ready for review.</p>
    <div class="grid">
      <div class="box"><strong>01 · Free Door</strong><span>$0 entry, no paywall, phone-first layout</span></div>
      <div class="box"><strong>02 · Direct Action</strong><span>Zero sign-in required to test or reserve</span></div>
      <div class="box"><strong>03 · Founder Gate</strong><span>Pay or publish only on explicit YES</span></div>
    </div>
    <form id="bookingForm">
      <div><label for="n">Name</label><input id="n" required placeholder="Your name" /></div>
      <div><label for="c">Contact (Phone or Email)</label><input id="c" required placeholder="808-555-0199" /></div>
      <div><label for="s">Slot</label><select id="s"><option>Morning · 8:00 AM</option><option>Midday · 12:30 PM</option><option>Sunset · 4:30 PM</option></select></div>
      <button type="submit">Confirm Request</button>
      <div class="receipt" id="receipt"></div>
    </form>
  </main>
  <script>
    document.getElementById('bookingForm').addEventListener('submit', function(e){
      e.preventDefault();
      var r = document.getElementById('receipt');
      r.style.display = 'block';
      r.textContent = 'Staged for ' + document.getElementById('n').value + ' (' + document.getElementById('s').value + ') — ready for Founder confirmation.';
    });
  </script>
</body>
</html>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <rect width="960" height="540" fill="#0f172a" />
  <rect x="36" y="36" width="888" height="468" rx="20" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <text x="72" y="102" fill="#38bdf8" font-family="system-ui, sans-serif" font-size="18" font-weight="700" letter-spacing="3">PUTER CLONE 808 · PROOF FLYER</text>
  <text x="72" y="176" fill="#f8fafc" font-family="system-ui, sans-serif" font-size="48" font-weight="800">${safeTitle.slice(0, 28)}</text>
  <text x="72" y="226" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="22">Built live at $0 · No paywall · No sign-in</text>
  <rect x="72" y="274" width="252" height="148" rx="14" fill="#0f172a" stroke="#334155" />
  <text x="94" y="318" fill="#22c55e" font-family="monospace" font-size="16" font-weight="700">01 / FREE DOOR</text>
  <text x="94" y="352" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="18">HTML + PNG + CSV</text>
  <text x="94" y="382" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="15">Verified local proof</text>
  <rect x="354" y="274" width="252" height="148" rx="14" fill="#0f172a" stroke="#334155" />
  <text x="376" y="318" fill="#38bdf8" font-family="monospace" font-size="16" font-weight="700">02 / WHITE-LABEL</text>
  <text x="376" y="352" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="18">$450 Custom Setup</text>
  <text x="376" y="382" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="15">Only on explicit YES</text>
  <rect x="636" y="274" width="252" height="148" rx="14" fill="#0f172a" stroke="#334155" />
  <text x="658" y="318" fill="#f59e0b" font-family="monospace" font-size="16" font-weight="700">03 / ENGINE</text>
  <text x="658" y="352" fill="#e2e8f0" font-family="system-ui, sans-serif" font-size="18">$470/mo Ongoing</text>
  <text x="658" y="382" fill="#94a3b8" font-family="system-ui, sans-serif" font-size="15">Monthly growth loop</text>
  <text x="72" y="468" fill="#64748b" font-family="monospace" font-size="14">Prompt: ${safePrompt.slice(0, 68)}</text>
</svg>`;

  const csv = [
    "step,stage,price,status,artifact",
    `1,"Free Door (${title.replace(/"/g, '""')})",$0,LIVE,${slug}.html`,
    `2,"SuperGod Proof Flyer",$0,LIVE,${slug}.png`,
    `3,"White-Label Setup",$450,GATED_YES,${slug}-setup.json`,
    `4,"Monthly Engine",$470/mo,GATED_YES,${slug}-engine.json`,
  ].join("\n");

  return {
    prompt,
    slug,
    title,
    generatedAt,
    html,
    svg,
    csv,
    summary: `Built live HTML door, SVG/PNG proof card, and CSV ledger for "${title}".`,
  };
}
