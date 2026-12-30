/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useRef, useState } from "react";
import { sxloneBridge, useSxloneBridge } from "../modules/sxloneBridgeAdapter";
import { BridgeJobKey, DoorArtifact } from "../modules/sxloneBridgeTypes";

type PanelTab = "hub" | "doors" | "roster" | "audit";
type RosterFilter = "all" | "clones" | "forces" | "termux";

const JOB_OPTIONS: { key: BridgeJobKey; label: string }[] = [
  { key: "talk", label: "Talk & Route" },
  { key: "video", label: "On Camera" },
  { key: "remember", label: "Memory" },
  { key: "plan", label: "Plan Flow" },
  { key: "phone", label: "Phone Offline" },
  { key: "create", label: "Create Assets" },
  { key: "host", label: "Host Doors" },
  { key: "game", label: "Host Game" },
];

interface SxloneBridgePanelProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: PanelTab;
}

const SxloneBridgePanel: React.FC<SxloneBridgePanelProps> = ({
  isOpen,
  onClose,
  initialTab = "hub",
}) => {
  const snapshot = useSxloneBridge();
  const [activeTab, setActiveTab] = useState<PanelTab>(initialTab);
  const [selectedJob, setSelectedJob] = useState<BridgeJobKey>("talk");
  const [rosterFilter, setRosterFilter] = useState<RosterFilter>("all");
  const [rosterQuery, setRosterQuery] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [manualText, setManualText] = useState<string | null>(null);
  const [manualLoading, setManualLoading] = useState(false);
  const [manualError, setManualError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  const routeResult = useMemo(() => sxloneBridge.routeIntent(selectedJob), [selectedJob]);

  const activeDoor: DoorArtifact = useMemo(() => {
    return (
      snapshot.doors.find((d) => d.id === snapshot.activeDoorId) ?? snapshot.doors[0]
    );
  }, [snapshot.doors, snapshot.activeDoorId]);

  const showToast = (msg: string) => {
    setFeedback(msg);
  };

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2400);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  useEffect(() => {
    if (!isOpen || activeTab !== "doors" || activeDoor.isHtml) return;
    let cancelled = false;
    setManualLoading(true);
    setManualError(null);
    fetch(activeDoor.assetPath)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (!cancelled) {
          setManualText(text);
          setManualLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setManualError("Could not load the Operations Manual file from public assets.");
          setManualLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, activeTab, activeDoor]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const copyToClipboard = async (text: string, label: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(`${label} copied`);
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
      showToast(`${label} copied`);
    } catch {
      showToast("Clipboard unavailable in this browser");
    }
    document.body.removeChild(ta);
  };

  const downloadManifest = () => {
    const json = sxloneBridge.buildManifestJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sxlone-bridge-manifest.json";
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 300);
    showToast("Bridge manifest downloaded");
  };

  const filteredClones = useMemo(() => {
    const q = rosterQuery.trim().toLowerCase();
    if (!q) return snapshot.clones;
    return snapshot.clones.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.does.toLowerCase().includes(q) ||
        c.jobKey.toLowerCase().includes(q)
    );
  }, [snapshot.clones, rosterQuery]);

  const filteredForces = useMemo(() => {
    const q = rosterQuery.trim().toLowerCase();
    if (!q) return snapshot.forces;
    return snapshot.forces.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.short.toLowerCase().includes(q) ||
        f.mission.toLowerCase().includes(q)
    );
  }, [snapshot.forces, rosterQuery]);

  const filteredCommands = useMemo(() => {
    const q = rosterQuery.trim().toLowerCase();
    if (!q) return snapshot.commands;
    return snapshot.commands.filter(
      (t) =>
        t.alias.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }, [snapshot.commands, rosterQuery]);

  if (!isOpen) return null;

  const pendingCount = snapshot.stagedActions.filter((a) => a.decision === "pending").length;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-stretch justify-center p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Sxlone Bridge Adapter"
    >
      <div className="w-full max-w-[1280px] bg-slate-900 text-slate-100 border border-slate-800 md:rounded-xl flex flex-col overflow-hidden shadow-2xl">
        {/* Top Bar Contract: Brand wordmark — Nav tabs — Primary close action */}
        <header className="flex flex-wrap items-center justify-between gap-4 md:gap-8 px-4 md:px-6 py-3.5 border-b border-slate-800 bg-slate-900">
          <span className="text-base font-semibold tracking-tight text-slate-50 whitespace-nowrap shrink-0">
            Sxlone Bridge Adapter
          </span>

          <nav
            className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg overflow-x-auto"
            aria-label="Bridge adapter sections"
          >
            {(
              [
                { id: "hub", label: `Bridge Hub (${pendingCount})` },
                { id: "doors", label: `Doors (${snapshot.doors.length})` },
                { id: "roster", label: "Clones & Forces" },
                { id: "audit", label: "Audit & Export" },
              ] as { id: PanelTab; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[44px] text-xs font-medium bg-slate-100 text-slate-950 rounded-lg hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            Back to Game
          </button>
        </header>

        {/* Main Workspace */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          {feedback && (
            <div
              role="status"
              className="px-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-emerald-300"
            >
              {feedback}
            </div>
          )}

          {activeTab === "hub" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left column: Host Link + Intent Router */}
              <div className="lg:col-span-7 space-y-6">
                <section className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-50">
                      01. Host Telemetry Link
                    </h2>
                    <span className="text-xs text-slate-400 font-mono tabular-nums">
                      Updated {new Date(snapshot.telemetry.updatedAt).toLocaleTimeString()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                    <div className="border-t border-slate-800 pt-3">
                      <div className="text-xs text-slate-400">Host Status</div>
                      <div className="text-sm font-semibold text-slate-100 mt-1 font-mono">
                        {snapshot.telemetry.status}
                      </div>
                    </div>
                    <div className="border-t border-slate-800 pt-3">
                      <div className="text-xs text-slate-400">Last Score</div>
                      <div className="text-sm font-semibold text-slate-100 mt-1 font-mono tabular-nums">
                        {snapshot.telemetry.finalScore.toLocaleString()}
                      </div>
                    </div>
                    <div className="border-t border-slate-800 pt-3">
                      <div className="text-xs text-slate-400">Distance</div>
                      <div className="text-sm font-semibold text-slate-100 mt-1 font-mono tabular-nums">
                        {Math.round(snapshot.telemetry.lastProgress).toLocaleString()} px
                      </div>
                    </div>
                    <div className="border-t border-slate-800 pt-3">
                      <div className="text-xs text-slate-400">Input Mode</div>
                      <div className="text-sm font-semibold text-slate-100 mt-1">
                        {snapshot.telemetry.isMicSimulated ? "Simulated" : "Live Mic"}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        sxloneBridge.dispatchHostCommand({ type: "START_GAME" });
                        showToast("Dispatched Start Run to Supersonic Bot");
                        onClose();
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-xs font-medium bg-emerald-500 text-slate-950 rounded-lg hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      Start Host Run
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sxloneBridge.dispatchHostCommand({ type: "TOGGLE_GOD_MODE" });
                        showToast("Toggled God Mode on Host");
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-xs font-medium bg-slate-800 text-slate-100 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      {snapshot.telemetry.godMode ? "Disable God Mode" : "Enable God Mode"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sxloneBridge.stageAction({
                          title: `Sync score (${snapshot.telemetry.finalScore}) to Nod Builder`,
                          targetModule: "nod-builder",
                          actionType: "sync_score",
                          payload: {
                            score: snapshot.telemetry.finalScore,
                            distance: Math.round(snapshot.telemetry.lastProgress),
                            status: snapshot.telemetry.status,
                          },
                        });
                        showToast("Score sync staged at RSIS808 gate");
                      }}
                      className="px-4 py-2.5 min-h-[44px] text-xs font-medium bg-slate-800 text-slate-100 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                    >
                      Stage Score Sync
                    </button>
                  </div>
                </section>

                <section className="bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-lg font-semibold text-slate-50">
                      02. Clone & Force Intent Router
                    </h2>
                    <span className="text-xs text-slate-400">
                      One job · One routed crew
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select job intent">
                    {JOB_OPTIONS.map((job) => (
                      <button
                        key={job.key}
                        type="button"
                        onClick={() => setSelectedJob(job.key)}
                        className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                          selectedJob === job.key
                            ? "bg-slate-100 text-slate-950 border-slate-100"
                            : "bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700"
                        }`}
                      >
                        {job.label}
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-slate-800 pt-4 space-y-3">
                    <p className="text-sm text-slate-200 leading-relaxed">{routeResult.summary}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <div className="text-slate-400 mb-1">Assigned Clones</div>
                        <div className="text-slate-100 font-medium">
                          {routeResult.clones.length > 0
                            ? routeResult.clones.map((c) => `${c.name} (${c.role})`).join(", ")
                            : "REA Builder fallback"}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400 mb-1">Governing Forces</div>
                        <div className="text-slate-100 font-medium">
                          {routeResult.forces.map((f) => f.name).join(" · ")}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400 mb-1">Termux Aliases</div>
                        <div className="text-slate-100 font-mono">
                          {routeResult.commands.map((c) => c.alias).join(" · ")}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          sxloneBridge.stageAction({
                            title: `Dispatch "${selectedJob}" via ${routeResult.door.shortName}`,
                            targetModule: routeResult.door.id,
                            actionType: "dispatch_clone",
                            payload: {
                              jobKey: selectedJob,
                              clones: routeResult.clones.map((c) => c.id),
                              forces: routeResult.forces.map((f) => f.id),
                              aliases: routeResult.commands.map((c) => c.alias),
                            },
                          });
                          showToast("Task staged for Founder YES / NO / LATER");
                        }}
                        className="px-4 py-2.5 min-h-[44px] text-xs font-medium bg-sky-400 text-slate-950 rounded-lg hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0"
                      >
                        Stage Routed Task
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sxloneBridge.setActiveDoor(routeResult.door.id);
                          setActiveTab("doors");
                        }}
                        className="px-4 py-2.5 min-h-[44px] text-xs font-medium bg-slate-800 text-slate-100 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
                      >
                        Open {routeResult.door.shortName}
                      </button>
                    </div>
                  </div>
                </section>
              </div>

              {/* Right column: RSIS808 Founder Gate */}
              <section className="lg:col-span-5 bg-slate-950/60 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-50">
                      03. RSIS808 Founder Gate
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Nothing sends, exports, or executes externally without YES.
                    </p>
                  </div>
                  {snapshot.stagedActions.some((a) => a.decision !== "pending") && (
                    <button
                      type="button"
                      onClick={() => sxloneBridge.clearResolvedGates()}
                      className="px-3 py-1.5 min-h-[36px] text-xs font-medium text-slate-300 border border-slate-700 rounded-md hover:text-white whitespace-nowrap shrink-0"
                    >
                      Clear Resolved
                    </button>
                  )}
                </div>

                {snapshot.stagedActions.length === 0 ? (
                  <div className="border border-dashed border-slate-800 rounded-lg p-6 text-center space-y-3">
                    <p className="text-sm text-slate-400">
                      No actions staged yet. Route an intent or sync host score to test the approval gate.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        sxloneBridge.stageAction({
                          title: "Export initial Sxlone bridge bundle",
                          targetModule: "nod-builder",
                          actionType: "export_flow",
                          payload: { source: "hub-empty-state" },
                        });
                      }}
                      className="px-4 py-2 min-h-[40px] text-xs font-medium bg-slate-800 text-slate-100 rounded-lg hover:bg-slate-700 whitespace-nowrap shrink-0"
                    >
                      Stage Sample Gate Item
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {snapshot.stagedActions.map((item) => (
                      <div
                        key={item.id}
                        className="border border-slate-800 bg-slate-900/80 rounded-lg p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-sm font-medium text-slate-100">{item.title}</div>
                          <span
                            className={`text-xs font-mono uppercase shrink-0 ${
                              item.decision === "approved"
                                ? "text-emerald-400"
                                : item.decision === "held"
                                ? "text-amber-400"
                                : item.decision === "rejected"
                                ? "text-rose-400"
                                : "text-sky-400"
                            }`}
                          >
                            {item.decision}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 font-mono tabular-nums">
                          {item.targetModule} · {new Date(item.createdAt).toLocaleTimeString()}
                        </div>
                        {item.decision === "pending" && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => sxloneBridge.resolveGate(item.id, "approved")}
                              className="px-3 py-2 min-h-[40px] text-xs font-semibold bg-emerald-500 text-slate-950 rounded-md hover:bg-emerald-400 whitespace-nowrap shrink-0"
                            >
                              YES · Approve
                            </button>
                            <button
                              type="button"
                              onClick={() => sxloneBridge.resolveGate(item.id, "held")}
                              className="px-3 py-2 min-h-[40px] text-xs font-medium bg-slate-800 text-amber-300 border border-slate-700 rounded-md hover:bg-slate-700 whitespace-nowrap shrink-0"
                            >
                              LATER · Hold
                            </button>
                            <button
                              type="button"
                              onClick={() => sxloneBridge.resolveGate(item.id, "rejected")}
                              className="px-3 py-2 min-h-[40px] text-xs font-medium bg-slate-800 text-rose-300 border border-slate-700 rounded-md hover:bg-slate-700 whitespace-nowrap shrink-0"
                            >
                              NO · Reject
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {activeTab === "doors" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-2.5">
                {snapshot.doors.map((door) => {
                  const selected = door.id === activeDoor.id;
                  return (
                    <button
                      key={door.id}
                      type="button"
                      onClick={() => sxloneBridge.setActiveDoor(door.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors ${
                        selected
                          ? "bg-slate-800 border-sky-400 text-white"
                          : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <div className="text-sm font-semibold text-slate-50">{door.title}</div>
                      <div className="text-xs text-slate-400 mt-1">
                        {door.role} · {door.isHtml ? "Interactive HTML" : "Operations Manual"}
                      </div>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">{door.summary}</p>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-8 bg-slate-950/60 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900">
                  <div>
                    <div className="text-sm font-semibold text-slate-50">{activeDoor.title}</div>
                    <div className="text-xs text-slate-400 font-mono">{activeDoor.assetPath}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {activeDoor.isHtml ? (
                      <button
                        type="button"
                        onClick={() => {
                          const sent = sxloneBridge.pingIframeDoor(iframeRef.current, activeDoor.id);
                          showToast(sent ? `Synced host telemetry to ${activeDoor.shortName}` : "Door frame not ready");
                        }}
                        className="px-3 py-2 min-h-[40px] text-xs font-medium bg-sky-400 text-slate-950 rounded-lg hover:bg-sky-300 whitespace-nowrap shrink-0"
                      >
                        Sync Host State
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (manualText) copyToClipboard(manualText, "Operations Manual");
                        }}
                        disabled={!manualText}
                        className="px-3 py-2 min-h-[40px] text-xs font-medium bg-sky-400 text-slate-950 rounded-lg hover:bg-sky-300 disabled:opacity-40 whitespace-nowrap shrink-0"
                      >
                        Copy Manual
                      </button>
                    )}
                    <a
                      href={activeDoor.assetPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 min-h-[40px] text-xs font-medium bg-slate-800 text-slate-100 border border-slate-700 rounded-lg hover:bg-slate-700 inline-flex items-center whitespace-nowrap shrink-0"
                    >
                      Open Standalone
                    </a>
                  </div>
                </div>

                {activeDoor.isHtml ? (
                  <iframe
                    ref={iframeRef}
                    title={activeDoor.title}
                    src={activeDoor.assetPath}
                    className="w-full h-[540px] bg-slate-950 border-0"
                  />
                ) : (
                  <div className="p-5 h-[540px] overflow-y-auto bg-slate-950 text-slate-200 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                    {manualLoading && <p className="text-slate-400">Loading Operations Manual...</p>}
                    {manualError && <p className="text-rose-400">{manualError}</p>}
                    {!manualLoading && !manualError && manualText}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "roster" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "clones", label: `Clones (${snapshot.clones.length})` },
                      { id: "forces", label: `Forces (${snapshot.forces.length})` },
                      { id: "termux", label: `Termux (${snapshot.commands.length})` },
                    ] as { id: RosterFilter; label: string }[]
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setRosterFilter(f.id)}
                      className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
                        rosterFilter === f.id
                          ? "bg-slate-800 text-white"
                          : "text-slate-400 hover:text-slate-100"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <input
                  type="search"
                  value={rosterQuery}
                  onChange={(e) => setRosterQuery(e.target.value)}
                  placeholder="Filter clones, forces, or aliases..."
                  aria-label="Filter clones, forces, or aliases"
                  className="w-full sm:w-72 min-h-[44px] px-3.5 py-2 text-sm bg-slate-950 border border-slate-800 rounded-lg text-slate-100 placeholder:text-slate-500"
                />
              </div>

              {(rosterFilter === "all" || rosterFilter === "clones") && (
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Superhuman Clones ({filteredClones.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                    {filteredClones.map((clone) => (
                      <article
                        key={clone.id}
                        className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="text-sm font-semibold text-slate-50">{clone.name}</div>
                          <div className="text-xs text-slate-400">
                            {clone.role} · {clone.jobKey} · {clone.status}
                          </div>
                          <p className="text-xs text-slate-300 pt-1 leading-relaxed">{clone.does}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            sxloneBridge.stageAction({
                              title: `Invoke clone ${clone.name} (${clone.role})`,
                              targetModule: "godmode-clones",
                              actionType: "dispatch_clone",
                              payload: { cloneId: clone.id, jobKey: clone.jobKey },
                            });
                            showToast(`Staged ${clone.name} at RSIS808 gate`);
                          }}
                          className="w-full px-3 py-2 min-h-[40px] text-xs font-medium bg-slate-800 text-slate-100 rounded-lg hover:bg-slate-700 whitespace-nowrap shrink-0"
                        >
                          Stage Clone
                        </button>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {(rosterFilter === "all" || rosterFilter === "forces") && (
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Phantom Forces ({filteredForces.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredForces.map((force) => (
                      <article
                        key={force.id}
                        className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2"
                      >
                        <div className="text-sm font-semibold text-slate-50">
                          0{force.index}. {force.name}
                        </div>
                        <div className="text-xs text-slate-400">{force.short}</div>
                        <p className="text-xs text-slate-300 leading-relaxed">{force.mission}</p>
                        <div className="text-xs text-slate-400 pt-1">
                          Gate: {force.founderTap}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {(rosterFilter === "all" || rosterFilter === "termux") && (
                <section className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-300">
                    Termux Command Deck ({filteredCommands.length})
                  </h3>
                  <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                        <tr>
                          <th className="py-2.5 px-4 font-medium">Alias</th>
                          <th className="py-2.5 px-4 font-medium">Group</th>
                          <th className="py-2.5 px-4 font-medium">Action</th>
                          <th className="py-2.5 px-4 font-medium text-right">Copy</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {filteredCommands.map((cmd) => (
                          <tr key={cmd.alias} className="hover:bg-slate-900/50">
                            <td className="py-2.5 px-4 font-mono font-semibold text-emerald-300">
                              {cmd.alias}
                            </td>
                            <td className="py-2.5 px-4 text-slate-400">{cmd.category}</td>
                            <td className="py-2.5 px-4 text-slate-200">{cmd.description}</td>
                            <td className="py-2.5 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => copyToClipboard(cmd.alias, `Alias "${cmd.alias}"`)}
                                className="px-2.5 py-1.5 min-h-[36px] text-xs bg-slate-800 text-slate-100 rounded-md hover:bg-slate-700 whitespace-nowrap shrink-0"
                              >
                                Copy
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}
            </div>
          )}

          {activeTab === "audit" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-50">
                    Goldfish Verification & Bridge Audit Log
                  </h2>
                  <p className="text-xs text-slate-400">
                    Local-first event ledger persisted in browser storage.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      copyToClipboard(sxloneBridge.buildManifestJson(), "Bridge manifest JSON")
                    }
                    className="px-4 py-2 min-h-[40px] text-xs font-medium bg-slate-800 text-slate-100 border border-slate-700 rounded-lg hover:bg-slate-700 whitespace-nowrap shrink-0"
                  >
                    Copy Manifest JSON
                  </button>
                  <button
                    type="button"
                    onClick={downloadManifest}
                    className="px-4 py-2 min-h-[40px] text-xs font-medium bg-emerald-500 text-slate-950 rounded-lg hover:bg-emerald-400 whitespace-nowrap shrink-0"
                  >
                    Download Manifest
                  </button>
                </div>
              </div>

              <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 px-4 font-medium">Time</th>
                      <th className="py-2.5 px-4 font-medium">Channel</th>
                      <th className="py-2.5 px-4 font-medium">Event</th>
                      <th className="py-2.5 px-4 font-medium">Check</th>
                      <th className="py-2.5 px-4 font-medium">Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {snapshot.events.map((evt) => (
                      <tr key={evt.id} className="hover:bg-slate-900/50">
                        <td className="py-2.5 px-4 font-mono tabular-nums text-slate-400 whitespace-nowrap">
                          {new Date(evt.timestamp).toLocaleTimeString()}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-slate-300 whitespace-nowrap">
                          {evt.channel}
                        </td>
                        <td className="py-2.5 px-4 font-mono text-slate-200 whitespace-nowrap">
                          {evt.eventType}
                        </td>
                        <td
                          className={`py-2.5 px-4 font-mono font-semibold whitespace-nowrap ${
                            evt.verification === "PASS"
                              ? "text-emerald-400"
                              : evt.verification === "PENDING"
                              ? "text-sky-400"
                              : evt.verification === "HELD"
                              ? "text-amber-400"
                              : "text-rose-400"
                          }`}
                        >
                          {evt.verification}
                        </td>
                        <td className="py-2.5 px-4 text-slate-300">{evt.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SxloneBridgePanel;
