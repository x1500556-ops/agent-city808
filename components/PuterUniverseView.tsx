/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from "react";
import {
  AWESOME_CATEGORIES,
  AWESOME_LLM_APPS,
  AwesomeCategory,
  AwesomeLlmApp,
} from "../modules/awesomeLlmCatalog";
import {
  buildSuperGodProof,
  PUTER_UNIVERSE_TOOLS,
  PuterToolId,
  SUPERGOD_WORKFLOW_STEPS,
  SuperGodProofBundle,
} from "../modules/puterUniverse";
import { sxloneBridge, useSxloneBridge } from "../modules/sxloneBridgeAdapter";

type UniverseSection = "catalog" | "universe" | "supergod";

interface PuterUniverseViewProps {
  onLaunchDroid: () => void;
  onOpenBridge: (initialTab?: "hub" | "doors") => void;
}

const NOTES_STORAGE_KEY = "puter808_notes_v1";
const SHIFT_STORAGE_KEY = "puter808_shift_v1";

const PuterUniverseView: React.FC<PuterUniverseViewProps> = ({
  onLaunchDroid,
  onOpenBridge,
}) => {
  const bridge = useSxloneBridge();
  const [chalkboardDark, setChalkboardDark] = useState(true);
  const [activeSection, setActiveSection] = useState<UniverseSection>("catalog");
  const [selectedCategory, setSelectedCategory] = useState<AwesomeCategory | "All">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [workPrompt, setWorkPrompt] = useState("build a surf lesson booking app");
  const [proofBundle, setProofBundle] = useState<SuperGodProofBundle>(() =>
    buildSuperGodProof("build a surf lesson booking app")
  );
  const [proofTab, setProofTab] = useState<"html" | "poster" | "csv">("html");
  const [activeTool, setActiveTool] = useState<PuterToolId>("supergod-ai");
  const [toast, setToast] = useState<string | null>(null);

  // Shaka Code state
  const [sandboxCode, setSandboxCode] = useState<string>(
    `<main style="font-family:system-ui;padding:24px;background:#0f172a;color:#f8fafc;min-height:100vh">\n  <h2 style="margin:0 0 8px">Shaka Code Live Sandbox</h2>\n  <p style="color:#94a3b8;margin:0 0 16px">Edit HTML/CSS/JS on the left to see live proof.</p>\n  <button onclick="document.getElementById('out').textContent='Verified at ' + new Date().toLocaleTimeString()" style="padding:10px 16px;border:0;border-radius:8px;background:#22c55e;color:#052e16;font-weight:700;cursor:pointer">Run Test</button>\n  <p id="out" style="margin-top:12px;color:#38bdf8"></p>\n</main>`
  );

  // Notes808 state
  const [notesText, setNotesText] = useState<string>(() => {
    try {
      return (
        window.localStorage.getItem(NOTES_STORAGE_KEY) ||
        "1. Open free door ($0)\n2. Run SuperGod proof bundle\n3. Approve white-label only on explicit YES"
      );
    } catch {
      return "";
    }
  });

  // Cal808 shift state
  const [shiftDone, setShiftDone] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(SHIFT_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  // Sheet808 offer math state
  const [setupCount, setSetupCount] = useState(2);
  const [engineCount, setEngineCount] = useState(3);

  // Term808 state
  const [termInput, setTermInput] = useState("");
  const [termLines, setTermLines] = useState<string[]>([
    "Term808 connected to Sxlone Bridge Adapter.",
    "Type: help, ls, skills, doors, status, or clear.",
  ]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  const notify = (msg: string) => setToast(msg);

  const copyText = async (text: string, label: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        notify(`${label} copied`);
        return;
      }
    } catch {
      // Fallback below
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      notify(`${label} copied`);
    } catch {
      notify("Clipboard unavailable");
    }
    document.body.removeChild(ta);
  };

  const downloadBlob = (content: string, mime: string, filename: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 300);
    notify(`Downloaded ${filename}`);
  };

  const downloadPngFromSvg = (svgMarkup: string, filename: string) => {
    const img = new Image();
    const svgBlob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 960;
      canvas.height = 540;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        canvas.toBlob((pngBlob) => {
          if (pngBlob) {
            const pngUrl = URL.createObjectURL(pngBlob);
            const a = document.createElement("a");
            a.href = pngUrl;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.setTimeout(() => {
              URL.revokeObjectURL(pngUrl);
              a.remove();
            }, 300);
            notify(`Downloaded ${filename}`);
          }
        }, "image/png");
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const handleRunSuperGod = (promptOverride?: string) => {
    const targetPrompt = promptOverride ?? workPrompt;
    const bundle = buildSuperGodProof(targetPrompt);
    setProofBundle(bundle);
    setActiveTool("supergod-ai");
    setActiveSection("supergod");
    sxloneBridge.stageAction({
      title: `SuperGod Proof built: ${bundle.title}`,
      targetModule: "supergod-ai",
      actionType: "export_flow",
      payload: {
        prompt: bundle.prompt,
        slug: bundle.slug,
        artifacts: [`${bundle.slug}.html`, `${bundle.slug}.png`, `${bundle.slug}.csv`],
      },
    });
    notify(`Proof ready for "${bundle.title}"`);
  };

  const handleSelectTool = (toolId: PuterToolId) => {
    if (toolId === "droid808") {
      onLaunchDroid();
      return;
    }
    if (toolId === "phantom-docs") {
      onOpenBridge("doors");
      return;
    }
    setActiveTool(toolId);
    setActiveSection("universe");
  };

  const handleUseTemplateInSuperGod = (app: AwesomeLlmApp) => {
    const prompt = `build ${app.name} workflow (${app.models})`;
    setWorkPrompt(prompt);
    handleRunSuperGod(prompt);
  };

  const handleStageTemplate = (app: AwesomeLlmApp) => {
    sxloneBridge.stageAction({
      title: `Stage ${app.name} (${app.category})`,
      targetModule: "awesome-llm-apps",
      actionType: "dispatch_clone",
      payload: {
        id: app.id,
        category: app.category,
        runCommand: app.runCommand,
        repoUrl: app.repoUrl,
      },
    });
    notify(`${app.name} staged at RSIS808 Gate`);
  };

  const runTerminalCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();
    if (lower === "clear") {
      setTermLines([]);
      return;
    }
    const next: string[] = [`808:~$ ${cmd}`];
    if (lower === "help") {
      next.push("Commands: help · ls · skills · doors · status · bridge · clear");
    } else if (lower === "ls") {
      next.push(
        `Universe tools (${PUTER_UNIVERSE_TOOLS.length}): ${PUTER_UNIVERSE_TOOLS.map((t) => t.name).join(", ")}`
      );
    } else if (lower === "skills") {
      const skills = AWESOME_LLM_APPS.filter((a) => a.category === "Agent Skills");
      next.push(`Agent Skills (${skills.length}): ${skills.map((s) => s.name).join(" · ")}`);
    } else if (lower === "doors") {
      next.push(
        `Bridged Doors (${bridge.doors.length}): ${bridge.doors.map((d) => d.title).join(" · ")}`
      );
    } else if (lower === "status") {
      next.push(
        `Host: ${bridge.telemetry.status} · Score: ${bridge.telemetry.finalScore} · Staged Gates: ${bridge.stagedActions.length}`
      );
    } else if (lower === "bridge") {
      onOpenBridge("hub");
      next.push("Opened Sxlone Bridge Adapter.");
    } else {
      next.push(`Unknown command "${cmd}". Type help.`);
    }
    setTermLines((prev) => [...prev.slice(-24), ...next]);
  };

  const featuredApps = useMemo(
    () => AWESOME_LLM_APPS.filter((a) => a.featured),
    []
  );

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AWESOME_LLM_APPS.filter((app) => {
      const matchesCat = selectedCategory === "All" || app.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.summary.toLowerCase().includes(q) ||
        app.models.toLowerCase().includes(q) ||
        app.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const theme = chalkboardDark
    ? {
        page: "bg-slate-950 text-slate-100",
        header: "bg-slate-950/95 border-slate-800",
        surface: "bg-slate-900 border-slate-800",
        subSurface: "bg-slate-950 border-slate-800",
        muted: "text-slate-400",
        body: "text-slate-300",
        heading: "text-slate-50",
        input: "bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500",
        tabBar: "bg-slate-900 border-slate-800",
        tabActive: "bg-slate-100 text-slate-950",
        tabIdle: "text-slate-300 hover:text-white",
        btnSecondary: "bg-slate-800 text-slate-100 border-slate-700 hover:bg-slate-700",
        divider: "border-slate-800",
      }
    : {
        page: "bg-slate-50 text-slate-900",
        header: "bg-white/95 border-slate-200",
        surface: "bg-white border-slate-200",
        subSurface: "bg-slate-50 border-slate-200",
        muted: "text-slate-600",
        body: "text-slate-700",
        heading: "text-slate-950",
        input: "bg-white border-slate-300 text-slate-900 placeholder:text-slate-400",
        tabBar: "bg-slate-100 border-slate-200",
        tabActive: "bg-slate-900 text-white",
        tabIdle: "text-slate-600 hover:text-slate-950",
        btnSecondary: "bg-white text-slate-900 border-slate-300 hover:bg-slate-100",
        divider: "border-slate-200",
      };

  const pendingGateCount = bridge.stagedActions.filter(
    (a) => a.decision === "pending"
  ).length;

  return (
    <div className={`min-h-screen w-full overflow-x-hidden ${theme.page}`}>
      {/* Clean 3-Zone Top Bar Contract */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${theme.header}`}
      >
        <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => setActiveSection("catalog")}
            className={`text-base md:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 text-left ${theme.heading}`}
          >
            Puter Clone 808
          </button>

          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium"
            aria-label="Primary sections"
          >
            <button
              type="button"
              onClick={() => setActiveSection("catalog")}
              className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeSection === "catalog"
                  ? "border-emerald-500 text-emerald-400"
                  : `border-transparent ${theme.tabIdle}`
              }`}
            >
              Awesome LLM Apps
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("universe")}
              className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeSection === "universe"
                  ? "border-emerald-500 text-emerald-400"
                  : `border-transparent ${theme.tabIdle}`
              }`}
            >
              19 Universe Tools
            </button>
            <button
              type="button"
              onClick={() => setActiveSection("supergod")}
              className={`py-2 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                activeSection === "supergod"
                  ? "border-emerald-500 text-emerald-400"
                  : `border-transparent ${theme.tabIdle}`
              }`}
            >
              SuperGod Studio
            </button>
            <button
              type="button"
              onClick={() => onOpenBridge("hub")}
              className={`py-2 whitespace-nowrap shrink-0 border-b-2 border-transparent transition-colors ${theme.tabIdle}`}
            >
              Bridge ({pendingGateCount})
            </button>
          </nav>

          <button
            type="button"
            onClick={onLaunchDroid}
            className="px-4 py-2.5 min-h-[44px] rounded-lg bg-emerald-500 text-slate-950 font-semibold text-xs md:text-sm hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
          >
            Launch Droid808
          </button>
        </div>
      </header>

      {/* Mobile section switcher (kept compact under header) */}
      <div className={`md:hidden border-b px-4 py-2 flex items-center gap-1 overflow-x-auto ${theme.header}`}>
        {(
          [
            { id: "catalog", label: "LLM Apps" },
            { id: "universe", label: "19 Tools" },
            { id: "supergod", label: "SuperGod" },
          ] as { id: UniverseSection; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveSection(item.id)}
            className={`px-3 py-2 min-h-[40px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${
              activeSection === item.id ? theme.tabActive : theme.tabIdle
            }`}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onOpenBridge("hub")}
          className={`px-3 py-2 min-h-[40px] rounded-md text-xs font-medium whitespace-nowrap shrink-0 ${theme.tabIdle}`}
        >
          Bridge ({pendingGateCount})
        </button>
      </div>

      <main className="max-w-[1360px] mx-auto px-4 md:px-8 py-8 md:py-10 space-y-10">
        {toast && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-40 px-4 py-3 rounded-lg bg-emerald-500 text-slate-950 text-sm font-semibold shadow-xl"
          >
            {toast}
          </div>
        )}

        {/* Hero & SuperGod Work Prompt */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className={`lg:col-span-7 border rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6 ${theme.surface}`}>
            <div className="space-y-4">
              <div className={`text-xs font-mono ${theme.muted}`}>
                Apache-2.0 · $0 Free Forever · No Paywall · No Sign-In · Phone-First
              </div>
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08] ${theme.heading}`}
                style={{ textWrap: "balance" }}
              >
                Awesome LLM Apps &amp; Puter Clone 808
              </h1>
              <p className={`text-base md:text-lg leading-relaxed max-w-2xl ${theme.body}`}>
                Browse open-source AI agents, agent skills, MCP tools, and RAG pipelines alongside your 19-tool Puter Clone 808 workspace. Works with Claude, Gemini, GPT, DeepSeek, Llama, and Qwen.
              </p>
            </div>

            <div className="space-y-3">
              <label htmlFor="supergod-work-input" className={`block text-xs font-medium ${theme.muted}`}>
                Tell SuperGod the work — generates live HTML, PNG/SVG poster, and CSV proof
              </label>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleRunSuperGod();
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  id="supergod-work-input"
                  type="text"
                  value={workPrompt}
                  onChange={(e) => setWorkPrompt(e.target.value)}
                  placeholder="build a surf lesson booking app"
                  className={`flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border text-sm md:text-base ${theme.input}`}
                />
                <button
                  type="submit"
                  className="px-6 py-3 min-h-[48px] rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                >
                  Do It
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setChalkboardDark((v) => !v)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  {chalkboardDark ? "Switch to Daylight" : "Switch to Chalkboard"}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBridge("doors")}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  Open 5 Bridged Doors
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTool("market808")}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  White-Label Setup ($450)
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Quick Start CLI + 5-Step Flow */}
          <div className={`lg:col-span-5 border rounded-2xl p-6 flex flex-col justify-between gap-5 ${theme.surface}`}>
            <div className="space-y-3">
              <h2 className={`text-base font-semibold ${theme.heading}`}>
                Quick Start CLI
              </h2>
              <div className={`border rounded-xl p-3.5 space-y-2 ${theme.subSurface}`}>
                <div className={`text-xs ${theme.muted}`}>Add an agent skill in 10 seconds</div>
                <pre className="text-xs font-mono text-emerald-400 overflow-x-auto whitespace-pre-wrap break-all">
                  npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard
                </pre>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      "npx skills add https://github.com/Shubhamsaboo/awesome-llm-apps/tree/main/agent_skills/project-graveyard",
                      "Skill command"
                    )
                  }
                  className={`px-3 py-1.5 min-h-[36px] rounded-md border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  Copy Skill Command
                </button>
              </div>

              <div className={`border rounded-xl p-3.5 space-y-2 ${theme.subSurface}`}>
                <div className={`text-xs ${theme.muted}`}>Clone and run any agent in 30 seconds</div>
                <pre className="text-xs font-mono text-sky-400 overflow-x-auto whitespace-pre-wrap break-all">
                  git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git{"\n"}cd awesome-llm-apps/starter_ai_agents/ai_travel_agent{"\n"}pip install -r requirements.txt && streamlit run travel_agent.py
                </pre>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      "git clone https://github.com/Shubhamsaboo/awesome-llm-apps.git && cd awesome-llm-apps/starter_ai_agents/ai_travel_agent && pip install -r requirements.txt && streamlit run travel_agent.py",
                      "Clone command"
                    )
                  }
                  className={`px-3 py-1.5 min-h-[36px] rounded-md border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  Copy Clone Command
                </button>
              </div>
            </div>

            <div className={`border-t pt-4 ${theme.divider}`}>
              <div className={`text-xs font-medium mb-2 ${theme.muted}`}>
                How Puter Clone 808 Works
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center">
                {SUPERGOD_WORKFLOW_STEPS.map((s) => (
                  <div key={s.step} className={`border rounded-lg p-2 ${theme.subSurface}`}>
                    <div className="text-xs font-mono font-semibold text-emerald-400 tabular-nums">
                      {s.step}
                    </div>
                    <div className={`text-[11px] font-medium mt-0.5 truncate ${theme.heading}`}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1: AWESOME LLM APPS CATALOG */}
        {activeSection === "catalog" && (
          <section className="space-y-8">
            {/* Featured Spotlights */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className={`text-xl font-bold ${theme.heading}`}>
                  Featured Templates &amp; Agent Teams
                </h2>
                <span className={`text-xs font-mono tabular-nums ${theme.muted}`}>
                  {AWESOME_LLM_APPS.length} indexed templates · Apache-2.0
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {featuredApps.map((app) => (
                  <article
                    key={app.id}
                    className={`border rounded-xl p-5 flex flex-col justify-between gap-4 ${theme.surface}`}
                  >
                    <div className="space-y-2">
                      <div className={`text-xs ${theme.muted}`}>
                        {app.category} · {app.models}
                      </div>
                      <h3 className={`text-base font-semibold ${theme.heading}`}>
                        {app.name}
                      </h3>
                      <p className={`text-sm leading-relaxed ${theme.body}`}>
                        {app.summary}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => handleUseTemplateInSuperGod(app)}
                        className="px-3 py-2 min-h-[40px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 whitespace-nowrap shrink-0"
                      >
                        Build Proof
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText(app.runCommand, app.name)}
                        className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                      >
                        Copy CLI
                      </button>
                      <a
                        href={app.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium inline-flex items-center whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                      >
                        Repo
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Search & Category Filter */}
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <h2 className={`text-xl font-bold ${theme.heading}`}>
                  Browse All Templates
                </h2>
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search agents, skills, RAG, MCP, Gemini, Llama..."
                  aria-label="Search Awesome LLM Apps"
                  className={`w-full md:w-96 min-h-[44px] px-4 py-2 rounded-xl border text-sm ${theme.input}`}
                />
              </div>

              <div
                className={`flex items-center gap-1.5 p-1.5 border rounded-xl overflow-x-auto ${theme.tabBar}`}
                role="group"
                aria-label="Filter templates by category"
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                    selectedCategory === "All" ? theme.tabActive : theme.tabIdle
                  }`}
                >
                  All ({AWESOME_LLM_APPS.length})
                </button>
                {AWESOME_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                      selectedCategory === cat ? theme.tabActive : theme.tabIdle
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredApps.length === 0 ? (
                <div className={`border border-dashed rounded-xl p-8 text-center space-y-3 ${theme.surface}`}>
                  <p className={`text-sm ${theme.body}`}>
                    No templates matched "{searchQuery}".
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("All");
                    }}
                    className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-medium ${theme.btnSecondary}`}
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredApps.map((app) => (
                    <article
                      key={app.id}
                      className={`border rounded-xl p-5 flex flex-col justify-between gap-4 ${theme.surface}`}
                    >
                      <div className="space-y-2">
                        <div className={`text-xs ${theme.muted}`}>
                          {app.category} · {app.models}
                        </div>
                        <h3 className={`text-base font-semibold ${theme.heading}`}>
                          {app.name}
                        </h3>
                        <p className={`text-sm leading-relaxed ${theme.body}`}>
                          {app.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => copyText(app.runCommand, `${app.name} CLI`)}
                          className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                        >
                          Copy CLI
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUseTemplateInSuperGod(app)}
                          className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                        >
                          Open in SuperGod
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStageTemplate(app)}
                          className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                        >
                          Stage Gate
                        </button>
                        {app.id === "droid808-supersonic-bot" ? (
                          <button
                            type="button"
                            onClick={onLaunchDroid}
                            className="px-3 py-2 min-h-[40px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 whitespace-nowrap shrink-0"
                          >
                            Play Now
                          </button>
                        ) : (
                          <a
                            href={app.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium inline-flex items-center whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                          >
                            Repo
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 2: PUTER CLONE 808 — 19 UNIVERSE TOOLS */}
        {activeSection === "universe" && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className={`text-xl font-bold ${theme.heading}`}>
                  Every Tool in the Universe
                </h2>
                <p className={`text-sm mt-1 ${theme.muted}`}>
                  19 phone-first tools · $0 free access · Select any tool to open its workbench below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBridge("hub")}
                className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
              >
                Open Sxlone Bridge Adapter
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {PUTER_UNIVERSE_TOOLS.map((tool) => {
                const isSelected = activeTool === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleSelectTool(tool.id)}
                    className={`border rounded-xl p-4 text-left flex flex-col justify-between gap-3 transition-colors min-h-[120px] ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-500/10"
                        : `${theme.surface} hover:border-slate-500`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-emerald-400">
                        {tool.glyph}
                      </span>
                      <span className={`text-[11px] font-mono ${theme.muted}`}>
                        {tool.costLabel}
                      </span>
                    </div>
                    <div>
                      <div className={`text-sm font-semibold ${theme.heading}`}>
                        {tool.name}
                      </div>
                      <div className={`text-xs mt-1 line-clamp-2 ${theme.muted}`}>
                        {tool.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Tool Workbench */}
            <div className={`border rounded-2xl p-6 space-y-4 ${theme.surface}`}>
              <div className={`flex flex-wrap items-center justify-between gap-3 pb-4 border-b ${theme.divider}`}>
                <div>
                  <h3 className={`text-lg font-semibold ${theme.heading}`}>
                    {PUTER_UNIVERSE_TOOLS.find((t) => t.id === activeTool)?.name}
                  </h3>
                  <p className={`text-xs mt-0.5 ${theme.muted}`}>
                    {PUTER_UNIVERSE_TOOLS.find((t) => t.id === activeTool)?.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSection("supergod")}
                  className="px-4 py-2 min-h-[40px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 whitespace-nowrap shrink-0"
                >
                  Open SuperGod Proof Output
                </button>
              </div>

              {activeTool === "shaka-code" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="shaka-editor" className={`text-xs font-medium ${theme.muted}`}>
                      HTML / CSS / JS Source
                    </label>
                    <textarea
                      id="shaka-editor"
                      value={sandboxCode}
                      onChange={(e) => setSandboxCode(e.target.value)}
                      className={`w-full h-72 p-3 rounded-xl border font-mono text-xs ${theme.input}`}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        downloadBlob(sandboxCode, "text/html", "shaka-code-sandbox.html")
                      }
                      className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-medium ${theme.btnSecondary}`}
                    >
                      Download HTML
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className={`text-xs font-medium ${theme.muted}`}>Live Preview</div>
                    <iframe
                      title="Shaka Code Preview"
                      srcDoc={sandboxCode}
                      sandbox="allow-scripts"
                      className="w-full h-72 rounded-xl border border-slate-700 bg-slate-950"
                    />
                  </div>
                </div>
              )}

              {activeTool === "term808" && (
                <div className="space-y-3">
                  <div className="bg-slate-950 text-emerald-300 font-mono text-xs p-4 rounded-xl border border-slate-800 h-56 overflow-y-auto space-y-1">
                    {termLines.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      runTerminalCommand(termInput);
                      setTermInput("");
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={termInput}
                      onChange={(e) => setTermInput(e.target.value)}
                      placeholder="Type help, ls, skills, doors, status, bridge..."
                      aria-label="Term808 command input"
                      className={`flex-1 min-h-[44px] px-3.5 py-2 rounded-lg border font-mono text-sm ${theme.input}`}
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 min-h-[44px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 whitespace-nowrap shrink-0"
                    >
                      Run
                    </button>
                  </form>
                </div>
              )}

              {(activeTool === "notes808" || activeTool === "doc808") && (
                <div className="space-y-3">
                  <textarea
                    value={notesText}
                    onChange={(e) => {
                      setNotesText(e.target.value);
                      try {
                        window.localStorage.setItem(NOTES_STORAGE_KEY, e.target.value);
                      } catch {
                        // Ignore storage quota
                      }
                    }}
                    aria-label="Notes and proposals"
                    className={`w-full h-48 p-4 rounded-xl border text-sm leading-relaxed ${theme.input}`}
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleRunSuperGod(notesText.split("\n")[0] || workPrompt)}
                      className="px-4 py-2 min-h-[40px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400"
                    >
                      Turn First Line into SuperGod Build
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadBlob(notesText, "text/plain", "puter808-notes.txt")}
                      className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-medium ${theme.btnSecondary}`}
                    >
                      Export Notes
                    </button>
                  </div>
                </div>
              )}

              {activeTool === "sheet808" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="setup-count" className={`block text-xs mb-1 ${theme.muted}`}>
                        $450 White-Label Setups
                      </label>
                      <input
                        id="setup-count"
                        type="number"
                        min={0}
                        value={setupCount}
                        onChange={(e) => setSetupCount(Math.max(0, Number(e.target.value) || 0))}
                        className={`w-full min-h-[44px] px-3 rounded-lg border font-mono tabular-nums ${theme.input}`}
                      />
                    </div>
                    <div>
                      <label htmlFor="engine-count" className={`block text-xs mb-1 ${theme.muted}`}>
                        $470/mo Active Engines
                      </label>
                      <input
                        id="engine-count"
                        type="number"
                        min={0}
                        value={engineCount}
                        onChange={(e) => setEngineCount(Math.max(0, Number(e.target.value) || 0))}
                        className={`w-full min-h-[44px] px-3 rounded-lg border font-mono tabular-nums ${theme.input}`}
                      />
                    </div>
                    <div className={`border rounded-xl p-3 ${theme.subSurface}`}>
                      <div className={`text-xs ${theme.muted}`}>Projected Monthly Total</div>
                      <div className="text-2xl font-bold font-mono tabular-nums text-emerald-400 mt-1">
                        ${(setupCount * 450 + engineCount * 470).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      downloadBlob(
                        `item,qty,unit_price,total\nWhite-Label Setup,${setupCount},450,${setupCount * 450}\nMonthly Engine,${engineCount},470,${engineCount * 470}\n`,
                        "text/csv",
                        "sheet808-math.csv"
                      )
                    }
                    className={`px-4 py-2 min-h-[40px] rounded-lg border text-xs font-medium ${theme.btnSecondary}`}
                  >
                    Download CSV Ledger
                  </button>
                </div>
              )}

              {activeTool === "cal808" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { id: "am", title: "Morning · 7 AM", desc: "Post one 7-second hook and open a free door." },
                    { id: "mid", title: "Midday · 12 PM", desc: "Test every live door once; patch anything broken." },
                    { id: "pm", title: "Night · 6 PM", desc: "Review proof receipts and pending Founder Gates." },
                  ].map((slot) => {
                    const done = Boolean(shiftDone[slot.id]);
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => {
                          const updated = { ...shiftDone, [slot.id]: !done };
                          setShiftDone(updated);
                          try {
                            window.localStorage.setItem(SHIFT_STORAGE_KEY, JSON.stringify(updated));
                          } catch {
                            // Ignore quota errors
                          }
                        }}
                        className={`border rounded-xl p-4 text-left space-y-2 ${
                          done ? "border-emerald-500 bg-emerald-500/10" : theme.subSurface
                        }`}
                      >
                        <div className="text-xs font-mono text-emerald-400">{slot.title}</div>
                        <div className={`text-sm ${theme.body}`}>{slot.desc}</div>
                        <div className={`text-xs font-semibold ${done ? "text-emerald-400" : theme.muted}`}>
                          {done ? "Completed" : "Tap to mark done"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {(activeTool === "supergod-ai" ||
                activeTool === "spark-builder" ||
                activeTool === "poster808" ||
                activeTool === "clip808" ||
                activeTool === "mail808" ||
                activeTool === "vault808" ||
                activeTool === "photos808" ||
                activeTool === "island808" ||
                activeTool === "store808" ||
                activeTool === "byox-lab" ||
                activeTool === "market808") && (
                <div className="space-y-4">
                  <p className={`text-sm ${theme.body}`}>
                    Current build: <strong className={theme.heading}>{proofBundle.title}</strong> —{" "}
                    {proofBundle.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSection("supergod")}
                      className="px-4 py-2 min-h-[44px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400"
                    >
                      Inspect Live Proof Bundle
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sxloneBridge.stageAction({
                          title:
                            activeTool === "market808"
                              ? `White-Label Setup ($450) for ${proofBundle.title}`
                              : `Stage ${activeTool} output (${proofBundle.title})`,
                          targetModule: activeTool,
                          actionType: "export_flow",
                          payload: { tool: activeTool, slug: proofBundle.slug },
                        });
                        notify("Staged at RSIS808 Founder Gate");
                      }}
                      className={`px-4 py-2 min-h-[44px] rounded-lg border text-xs font-medium ${theme.btnSecondary}`}
                    >
                      Stage at Founder Gate
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBridge("doors")}
                      className={`px-4 py-2 min-h-[44px] rounded-lg border text-xs font-medium ${theme.btnSecondary}`}
                    >
                      View Bridged HIAI808 Doors
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* SECTION 3: SUPERGOD LIVE PROOF STUDIO */}
        {activeSection === "supergod" && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className={`text-xl font-bold ${theme.heading}`}>
                  SuperGod Proof Output — {proofBundle.title}
                </h2>
                <p className={`text-xs font-mono mt-1 tabular-nums ${theme.muted}`}>
                  Generated {new Date(proofBundle.generatedAt).toLocaleTimeString()} · Prompt: "{proofBundle.prompt}"
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(proofBundle.html, "text/html", `${proofBundle.slug}.html`)
                  }
                  className="px-3.5 py-2 min-h-[40px] rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 whitespace-nowrap shrink-0"
                >
                  Download HTML
                </button>
                <button
                  type="button"
                  onClick={() => downloadPngFromSvg(proofBundle.svg, `${proofBundle.slug}.png`)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  Download PNG
                </button>
                <button
                  type="button"
                  onClick={() =>
                    downloadBlob(proofBundle.csv, "text/csv", `${proofBundle.slug}.csv`)
                  }
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  Download CSV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sxloneBridge.stageAction({
                      title: `Approve $450 White-Label Setup for ${proofBundle.title}`,
                      targetModule: "market808",
                      actionType: "export_flow",
                      payload: { slug: proofBundle.slug, price: "$450", recurring: "$470/mo" },
                    });
                    onOpenBridge("hub");
                  }}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 ${theme.btnSecondary}`}
                >
                  Stage $450 Setup
                </button>
              </div>
            </div>

            <div className={`border rounded-2xl overflow-hidden ${theme.surface}`}>
              <div className={`flex items-center gap-2 px-4 py-3 border-b ${theme.divider}`}>
                {(
                  [
                    { id: "html", label: "Live HTML App" },
                    { id: "poster", label: "PNG / SVG Flyer" },
                    { id: "csv", label: "CSV Ledger" },
                  ] as { id: "html" | "poster" | "csv"; label: string }[]
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setProofTab(t.id)}
                    className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 ${
                      proofTab === t.id ? theme.tabActive : theme.tabIdle
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {proofTab === "html" && (
                <iframe
                  title="SuperGod HTML Proof"
                  srcDoc={proofBundle.html}
                  sandbox="allow-scripts allow-forms"
                  className="w-full h-[520px] bg-slate-950 border-0"
                />
              )}

              {proofTab === "poster" && (
                <div className="p-6 flex justify-center bg-slate-950">
                  <div
                    className="w-full max-w-3xl rounded-xl overflow-hidden border border-slate-800"
                    dangerouslySetInnerHTML={{ __html: proofBundle.svg }}
                  />
                </div>
              )}

              {proofTab === "csv" && (
                <pre className="p-6 text-xs font-mono text-emerald-300 bg-slate-950 overflow-x-auto leading-relaxed">
                  {proofBundle.csv}
                </pre>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default PuterUniverseView;
