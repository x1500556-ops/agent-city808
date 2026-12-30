/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { GameStatus } from "../types";
import {
  BridgeEventEntry,
  BridgeGateDecision,
  BridgeJobKey,
  CloneProfile,
  DoorArtifact,
  HostBridgeTelemetry,
  IntentRouteResult,
  PhantomForce,
  SxloneBridgeSnapshot,
  SxloneHostCommand,
  StagedGateAction,
  TermuxCommandEntry,
} from "./sxloneBridgeTypes";

const STORAGE_KEY = "sxlone_bridge_adapter_state_v1";

export const SXLONE_DOORS: DoorArtifact[] = [
  {
    id: "phantom-doctrine",
    title: "Phantom Forces Doctrine",
    shortName: "Doctrine 808",
    role: "7 Forces & 8 Laws",
    category: "doctrine",
    assetPath: "/assets/aistudio/Phantom_Forces_Doctrine__1__65cbe3fc.html",
    isHtml: true,
    summary:
      "Defines the 7 Phantom Forces, 8 Laws, 7-second hook cadence, BYO phantom builder, and daily shift checklist.",
    capabilities: ["7-second hook timer", "BYO Phantom Orders", "8 Laws governance"],
  },
  {
    id: "godmode-clones",
    title: "Godmode Superhuman Clones",
    shortName: "Clone Deck",
    role: "8 Clones · 1 Job Each",
    category: "clones",
    assetPath: "/assets/aistudio/Godmode_Superhuman_Clones-1_d7e1d218.html",
    isHtml: true,
    summary:
      "Routes tasks across the 8 specialized clones (MuseXpert808, Aiden, Fig, Vik808, Amanda, Hoolulu Brain, nanoMuse, OpenMuse 808).",
    capabilities: ["Job-to-clone router", "Triplet act", "5-piece clone builder"],
  },
  {
    id: "nod-builder",
    title: "Nod Builder",
    shortName: "Nod Builder",
    role: "Repo Map & Flow Builder",
    category: "builder",
    assetPath: "/assets/aistudio/Nod_Builder-1_973b0da5.html",
    isHtml: true,
    summary:
      "Phone-first node pipeline linking F-Droid Atlas, HI-AI Builder, x-it, GitHub repos, n8n hiai808, and live links.",
    capabilities: ["Interactive repo node map", "n8n flow JSON builder", "Build plan export"],
  },
  {
    id: "super-termux",
    title: "Super Termux 808",
    shortName: "Super Termux",
    role: "Terminal, Container & Camera",
    category: "terminal",
    assetPath: "/assets/aistudio/Super_Termux_808-1_4559afd9.html",
    isHtml: true,
    summary:
      "Browser-side Super Termux shell with 4-things People Container maker, offers shelf, Camera Design Tool, and dependencies checklist.",
    capabilities: ["Interactive shell", "4-things container maker", "Camera design prompt builder"],
  },
  {
    id: "termux-manual",
    title: "Termux Master Operations Manual",
    shortName: "Ops Manual",
    role: "65 Aliases & WA Fleet",
    category: "manual",
    assetPath: "/assets/aistudio/Termux_Master_Operations_Manual_48eeb8f5",
    isHtml: false,
    summary:
      "Command deck reference covering Doors, Host, WA Agent Fleet (wamr, wacr, watr, wabr, wacar), Build, and 3-month scaling roadmap.",
    capabilities: ["One-word command deck", "WA fleet reference", "Scaling roadmap"],
  },
];

export const SXLONE_CLONES: CloneProfile[] = [
  {
    id: "musexpert808",
    code: "MX",
    name: "MuseXpert808",
    role: "The Talker",
    jobKey: "talk",
    hook: "You talk to one bar. It handles the rest.",
    does: "Answers people in chat and routes them across 12 departments so nobody waits on you.",
    status: "Built — ready for run-through",
  },
  {
    id: "aiden",
    code: "Ai",
    name: "Aiden",
    role: "The Phone Brain",
    jobKey: "phone",
    hook: "No internet? Still working.",
    does: "Lives in Termux on your phone and answers offline from local files when signal drops.",
    status: "On your phone",
  },
  {
    id: "fig",
    code: "Fg",
    name: "Fig",
    role: "The Clean Face",
    jobKey: "talk",
    hook: "The clean first screen people meet.",
    does: "Hosts the knowledgebase behind a clean chat-first screen with one clear prompt.",
    status: "Reference look",
  },
  {
    id: "vik808",
    code: "Vk",
    name: "Vik808",
    role: "The Runner",
    jobKey: "phone",
    hook: "Keeps the machine running on the phone.",
    does: "Runs the daily machine and OS loop on-device while you focus on real-world execution.",
    status: "On your phone",
  },
  {
    id: "amanda",
    code: "Am",
    name: "Amanda",
    role: "The Planner",
    jobKey: "plan",
    hook: "Holds the line. Hands out the jobs.",
    does: "Factory Director: splits work, assigns the right clone, and verifies output before review.",
    status: "Wired to factory",
  },
  {
    id: "hoolulu-brain",
    code: "Hb",
    name: "Hoolulu Brain",
    role: "The Memory",
    jobKey: "remember",
    hook: "The face that knows the whole map.",
    does: "Holds every tool, door, price, and rule so clones never ask twice.",
    status: "Active index",
  },
  {
    id: "nanomuse",
    code: "Nm",
    name: "nanoMuse",
    role: "The Creator",
    jobKey: "create",
    hook: "Makes the pictures and the posts.",
    does: "Produces art, visuals, and content assets bridged directly to your service tiers.",
    status: "Creator face",
  },
  {
    id: "openmuse808",
    code: "Om",
    name: "OpenMuse 808",
    role: "The Home Base",
    jobKey: "remember",
    hook: "Your own assistant, on your own stack.",
    does: "Self-hosted assistant (Open WebUI + Ollama) running on your own infrastructure.",
    status: "Uploaded v1",
  },
];

export const SXLONE_FORCES: PhantomForce[] = [
  {
    id: "hook-phantom",
    index: 1,
    name: "Hook Phantom",
    short: "Stops the thumb in 2 seconds.",
    mission: "Grab attention before the scroll wins — hook, fix, hook again in 7 seconds.",
    does: "Writes the first line, first frame, and first tap for every door and post.",
    never: "Never promises what the fix does not deliver.",
    founderTap: "Runs automatically per draft; Founder approves publish.",
  },
  {
    id: "rea-builder",
    index: 2,
    name: "REA Builder",
    short: "Builds the thing fast.",
    mission: "Turn an idea into a working door, site, tool, or game the same day.",
    does: "Traces the weak spot, builds the free named version, and hands over the link.",
    never: "Never rebuilds working parts when rearranging solves it.",
    founderTap: "YES or NO on the finished build.",
  },
  {
    id: "rsis808-governor",
    index: 3,
    name: "RSIS808 Governor",
    short: "Decides what is allowed.",
    mission: "Enforce the 8 Laws before any outbound action, payment, or publish moves.",
    does: "Checks claims, money moves, and publish gates before execution.",
    never: "Never blocks local building; only gates external releases.",
    founderTap: "Batched YES / LATER / NO on outbound or money calls.",
  },
  {
    id: "elephant-memory",
    index: 4,
    name: "Elephant Memory",
    short: "Remembers what must be true.",
    mission: "Hold names, commitments, receipts, and UNKNOWN gaps without guessing.",
    does: "Records verified facts, receipts, and audit trail state.",
    never: "Never fills an unverified gap with an invented number.",
    founderTap: "Automatic record keeping.",
  },
  {
    id: "goldfish-proof",
    index: 5,
    name: "Goldfish Proof",
    short: "Proves it with fresh eyes.",
    mission: "Check every claim independently: PASS, FAIL, or UNVERIFIED.",
    does: "Runs the build, tests every button, and records verifiable outputs.",
    never: "Never accepts a claim without a live check.",
    founderTap: "Founder run-through before live ship.",
  },
  {
    id: "amanda-face",
    index: 6,
    name: "Amanda Face",
    short: "The face the world sees.",
    mission: "Handle outbound conversations clearly while speaking as the agent.",
    does: "Finds weak spots, drafts concise outreach, and books confirmed responses.",
    never: "Never impersonates the Founder.",
    founderTap: "Approve batch before sending.",
  },
  {
    id: "aiden-offline",
    index: 7,
    name: "Aiden Offline",
    short: "Works with no signal.",
    mission: "Keep pocket operations running offline-first inside Termux.",
    does: "Answers from local files without needing paid external accounts.",
    never: "Never locks basic utility behind a paywall.",
    founderTap: "Open and query directly.",
  },
];

export const TERMUX_COMMANDS: TermuxCommandEntry[] = [
  { alias: "crm", category: "DOORS", description: "Opens local CRM dashboard (crmcpfactory.html)" },
  { alias: "wsp", category: "DOORS", description: "Opens main operator workspace (workspace.html)" },
  { alias: "vsc", category: "DOORS", description: "Opens visibility score lead magnet door" },
  { alias: "door", category: "DOORS", description: "Opens public Tent City site" },
  { alias: "pay", category: "DOORS", description: "Opens payment and checkout hub" },
  { alias: "hooks", category: "DOORS", description: "Views pre-packed traffic hooks" },
  { alias: "hostup", category: "HOST", description: "Restarts Nginx, copies doors, runs 200-check" },
  { alias: "serve", category: "HOST", description: "Syncs local HTML doors into Nginx root" },
  { alias: "doors", category: "HOST", description: "Health check across live doors" },
  { alias: "tun", category: "HOST", description: "Launches public Cloudflare tunnel on localhost:8080" },
  { alias: "wamr", category: "WA FLEET", description: "Runs Xksh Marketing Agent (poll or send)" },
  { alias: "wacr", category: "WA FLEET", description: "Runs Community Agent (promos & local hooks)" },
  { alias: "watr", category: "WA FLEET", description: "Runs Traffic-Snatcher Agent (attention & hooks)" },
  { alias: "wabr", category: "WA FLEET", description: "Runs Boomerang Agent (detect, report, fix, refreeze)" },
  { alias: "wacar", category: "WA FLEET", description: "Runs Care Agent (missed calls, DMs, FAQs)" },
  { alias: "mkgo", category: "BUILD", description: "Builds and runs Markus primary web host app" },
  { alias: "xigo", category: "BUILD", description: "Launches the x-it brain layer dev server" },
  { alias: "pmrun", category: "BUILD", description: "Boots phone-mcp-server (19 phone tools)" },
  { alias: "gs", category: "GIT", description: "Quick git status check" },
];

function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

class SxloneBridgeAdapter {
  private telemetry: HostBridgeTelemetry = {
    appName: "Supersonic Bot (Sonic Skies)",
    status: GameStatus.IDLE,
    finalScore: 0,
    lastProgress: 0,
    godMode: false,
    isMicSimulated: false,
    isGracePeriod: false,
    updatedAt: new Date().toISOString(),
  };

  private stagedActions: StagedGateAction[] = [];
  private events: BridgeEventEntry[] = [];
  private activeDoorId: string | null = SXLONE_DOORS[0].id;
  private listeners = new Set<(snapshot: SxloneBridgeSnapshot) => void>();
  private hostCommandListeners = new Set<(cmd: SxloneHostCommand) => void>();
  private initialized = false;

  constructor() {
    this.loadPersistedState();
  }

  public init(): void {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;

    window.addEventListener("message", this.handleWindowMessage);
    (window as unknown as Record<string, unknown>).__SXLONE_BRIDGE__ = this;

    this.recordEvent({
      direction: "internal",
      channel: "sxlone-core",
      eventType: "BRIDGE_INITIALIZED",
      verification: "PASS",
      summary: "Sxlone Bridge Adapter attached to host application and 5 ecosystem doors.",
    });
  }

  public destroy(): void {
    if (!this.initialized || typeof window === "undefined") return;
    window.removeEventListener("message", this.handleWindowMessage);
    this.initialized = false;
  }

  private handleWindowMessage = (event: MessageEvent) => {
    const data = event.data;
    if (!data || typeof data !== "object") return;
    if (data.channel !== "sxlone-bridge" && data.source !== "sxlone-door") return;

    const eventType = typeof data.type === "string" ? data.type : "DOOR_MESSAGE";
    const doorId = typeof data.doorId === "string" ? data.doorId : "embedded-door";

    this.recordEvent({
      direction: "inbound",
      channel: doorId,
      eventType,
      verification: "PASS",
      summary: typeof data.summary === "string" ? data.summary : `Received ${eventType} from ${doorId}`,
      payload: typeof data.payload === "object" && data.payload ? data.payload : undefined,
    });
  };

  private loadPersistedState(): void {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as {
        stagedActions?: StagedGateAction[];
        events?: BridgeEventEntry[];
        activeDoorId?: string | null;
      };
      if (Array.isArray(parsed.stagedActions)) {
        this.stagedActions = parsed.stagedActions.slice(0, 30);
      }
      if (Array.isArray(parsed.events)) {
        this.events = parsed.events.slice(0, 50);
      }
      if (typeof parsed.activeDoorId === "string" || parsed.activeDoorId === null) {
        this.activeDoorId = parsed.activeDoorId;
      }
    } catch {
      // Ignore malformed local storage
    }
  }

  private persistState(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stagedActions: this.stagedActions.slice(0, 30),
          events: this.events.slice(0, 50),
          activeDoorId: this.activeDoorId,
        })
      );
    } catch {
      // Storage quota errors do not block runtime
    }
  }

  private notify(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((cb) => cb(snap));
  }

  public subscribe(cb: (snapshot: SxloneBridgeSnapshot) => void): () => void {
    this.init();
    this.listeners.add(cb);
    cb(this.getSnapshot());
    return () => {
      this.listeners.delete(cb);
    };
  }

  public onHostCommand(cb: (cmd: SxloneHostCommand) => void): () => void {
    this.init();
    this.hostCommandListeners.add(cb);
    return () => {
      this.hostCommandListeners.delete(cb);
    };
  }

  public getSnapshot(): SxloneBridgeSnapshot {
    return {
      telemetry: { ...this.telemetry },
      doors: SXLONE_DOORS,
      clones: SXLONE_CLONES,
      forces: SXLONE_FORCES,
      commands: TERMUX_COMMANDS,
      stagedActions: [...this.stagedActions],
      events: [...this.events],
      activeDoorId: this.activeDoorId,
    };
  }

  public updateHostTelemetry(partial: Partial<HostBridgeTelemetry>): void {
    const prevStatus = this.telemetry.status;
    this.telemetry = {
      ...this.telemetry,
      ...partial,
      updatedAt: new Date().toISOString(),
    };

    if (partial.status && partial.status !== prevStatus) {
      this.recordEvent({
        direction: "inbound",
        channel: "supersonic-bot",
        eventType: `HOST_STATUS_${partial.status}`,
        verification: "PASS",
        summary: `Host game transitioned from ${prevStatus} to ${partial.status} (Score: ${this.telemetry.finalScore}).`,
        payload: {
          status: this.telemetry.status,
          finalScore: this.telemetry.finalScore,
          lastProgress: this.telemetry.lastProgress,
        },
      });
    } else {
      this.notify();
    }
  }

  public setActiveDoor(doorId: string): void {
    const door = SXLONE_DOORS.find((d) => d.id === doorId);
    if (!door) return;
    this.activeDoorId = doorId;
    this.persistState();
    this.recordEvent({
      direction: "internal",
      channel: doorId,
      eventType: "DOOR_SELECTED",
      verification: "PASS",
      summary: `Loaded ${door.title} (${door.assetPath}).`,
    });
  }

  public dispatchHostCommand(cmd: SxloneHostCommand): void {
    this.hostCommandListeners.forEach((cb) => cb(cmd));
    this.recordEvent({
      direction: "outbound",
      channel: "supersonic-bot",
      eventType: `HOST_CMD_${cmd.type}`,
      verification: "PASS",
      summary: `Dispatched host command ${cmd.type} via Sxlone Bridge.`,
    });
  }

  public pingIframeDoor(iframe: HTMLIFrameElement | null, doorId: string): boolean {
    if (!iframe || !iframe.contentWindow) return false;
    const envelope = {
      channel: "sxlone-bridge",
      source: "sxlone-host",
      type: "HOST_TELEMETRY_SYNC",
      doorId,
      telemetry: this.telemetry,
      timestamp: new Date().toISOString(),
    };
    iframe.contentWindow.postMessage(envelope, "*");
    this.recordEvent({
      direction: "outbound",
      channel: doorId,
      eventType: "POSTMESSAGE_SYNC",
      verification: "PASS",
      summary: `Sent live host telemetry snapshot to ${doorId} iframe via postMessage.`,
      payload: { score: this.telemetry.finalScore, status: this.telemetry.status },
    });
    return true;
  }

  public routeIntent(jobKey: BridgeJobKey): IntentRouteResult {
    const clones = SXLONE_CLONES.filter((c) => c.jobKey === jobKey);
    const forceMap: Record<BridgeJobKey, string[]> = {
      talk: ["amanda-face", "hook-phantom"],
      video: ["hook-phantom", "amanda-face"],
      remember: ["elephant-memory", "goldfish-proof"],
      plan: ["rsis808-governor", "rea-builder"],
      phone: ["aiden-offline", "rea-builder"],
      create: ["hook-phantom", "rea-builder"],
      host: ["rea-builder", "goldfish-proof"],
      game: ["goldfish-proof", "rea-builder"],
    };
    const cmdMap: Record<BridgeJobKey, string[]> = {
      talk: ["wamr", "wacar"],
      video: ["watr", "hooks"],
      remember: ["crm", "wsp"],
      plan: ["wsp", "wabr"],
      phone: ["pmrun", "xigo"],
      create: ["wacr", "mkgo"],
      host: ["hostup", "doors", "tun"],
      game: ["mkgo", "xigo"],
    };
    const doorMap: Record<BridgeJobKey, string> = {
      talk: "godmode-clones",
      video: "phantom-doctrine",
      remember: "godmode-clones",
      plan: "nod-builder",
      phone: "super-termux",
      create: "phantom-doctrine",
      host: "termux-manual",
      game: "super-termux",
    };

    const forces = SXLONE_FORCES.filter((f) => forceMap[jobKey].includes(f.id));
    const commands = TERMUX_COMMANDS.filter((t) => cmdMap[jobKey].includes(t.alias));
    const door = SXLONE_DOORS.find((d) => d.id === doorMap[jobKey]) ?? SXLONE_DOORS[0];

    const cloneNames = clones.length > 0 ? clones.map((c) => c.name).join(" + ") : "REA Builder";
    const forceNames = forces.map((f) => f.name).join(" + ");

    return {
      jobKey,
      clones,
      forces,
      commands,
      door,
      summary: `Routed "${jobKey}" → ${cloneNames} under ${forceNames} (${door.shortName}).`,
    };
  }

  public stageAction(input: {
    title: string;
    targetModule: string;
    actionType: StagedGateAction["actionType"];
    payload: Record<string, unknown>;
  }): StagedGateAction {
    const action: StagedGateAction = {
      id: createId("gate"),
      title: input.title,
      targetModule: input.targetModule,
      actionType: input.actionType,
      payload: input.payload,
      decision: "pending",
      createdAt: new Date().toISOString(),
    };
    this.stagedActions = [action, ...this.stagedActions].slice(0, 30);
    this.persistState();
    this.recordEvent({
      direction: "internal",
      channel: "rsis808-gate",
      eventType: "ACTION_STAGED",
      verification: "PENDING",
      summary: `Staged "${action.title}" for Founder approval (RSIS808).`,
      payload: action.payload,
    });
    return action;
  }

  public resolveGate(actionId: string, decision: Exclude<BridgeGateDecision, "pending">): void {
    const idx = this.stagedActions.findIndex((a) => a.id === actionId);
    if (idx === -1) return;

    const updated: StagedGateAction = {
      ...this.stagedActions[idx],
      decision,
      resolvedAt: new Date().toISOString(),
    };
    this.stagedActions = [
      ...this.stagedActions.slice(0, idx),
      updated,
      ...this.stagedActions.slice(idx + 1),
    ];
    this.persistState();

    const verification =
      decision === "approved" ? "PASS" : decision === "held" ? "HELD" : "REJECTED";

    if (decision === "approved" && updated.actionType === "host_command") {
      const cmdType = updated.payload.command as SxloneHostCommand["type"] | undefined;
      if (cmdType) {
        this.dispatchHostCommand({ type: cmdType });
      }
    }

    this.recordEvent({
      direction: decision === "approved" ? "outbound" : "internal",
      channel: updated.targetModule,
      eventType: `GATE_${decision.toUpperCase()}`,
      verification,
      summary: `Founder marked "${updated.title}" as ${decision.toUpperCase()}.`,
      payload: updated.payload,
    });
  }

  public clearResolvedGates(): void {
    this.stagedActions = this.stagedActions.filter((a) => a.decision === "pending");
    this.persistState();
    this.notify();
  }

  public buildManifestJson(): string {
    return JSON.stringify(
      {
        adapter: "sxlone-bridge-adapter",
        schemaVersion: "1.0.0",
        exportedAt: new Date().toISOString(),
        host: this.telemetry,
        doors: SXLONE_DOORS.map((d) => ({ id: d.id, title: d.title, path: d.assetPath })),
        clones: SXLONE_CLONES.map((c) => ({ id: c.id, name: c.name, job: c.jobKey })),
        forces: SXLONE_FORCES.map((f) => ({ id: f.id, name: f.name })),
        approvedActions: this.stagedActions.filter((a) => a.decision === "approved"),
        recentEvents: this.events.slice(0, 15),
      },
      null,
      2
    );
  }

  private recordEvent(entry: Omit<BridgeEventEntry, "id" | "timestamp">): void {
    const full: BridgeEventEntry = {
      id: createId("evt"),
      timestamp: new Date().toISOString(),
      ...entry,
    };
    this.events = [full, ...this.events].slice(0, 50);
    this.persistState();

    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sxlone:bridge", { detail: full }));
    }
    this.notify();
  }
}

export const sxloneBridge = new SxloneBridgeAdapter();

export function useSxloneBridge(): SxloneBridgeSnapshot {
  const [snapshot, setSnapshot] = useState<SxloneBridgeSnapshot>(() => sxloneBridge.getSnapshot());

  useEffect(() => {
    return sxloneBridge.subscribe(setSnapshot);
  }, []);

  return snapshot;
}
