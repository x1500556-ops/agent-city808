/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GameStatus } from "../types";

export type BridgeGateDecision = "pending" | "approved" | "held" | "rejected";

export type BridgeJobKey =
  | "talk"
  | "video"
  | "remember"
  | "plan"
  | "phone"
  | "create"
  | "host"
  | "game";

export interface DoorArtifact {
  id: string;
  title: string;
  shortName: string;
  role: string;
  category: "doctrine" | "clones" | "builder" | "terminal" | "manual";
  assetPath: string;
  isHtml: boolean;
  summary: string;
  capabilities: string[];
}

export interface CloneProfile {
  id: string;
  code: string;
  name: string;
  role: string;
  jobKey: BridgeJobKey;
  hook: string;
  does: string;
  status: string;
}

export interface PhantomForce {
  id: string;
  index: number;
  name: string;
  short: string;
  mission: string;
  does: string;
  never: string;
  founderTap: string;
}

export interface TermuxCommandEntry {
  alias: string;
  category: "DOORS" | "HOST" | "WA FLEET" | "BUILD" | "GIT";
  description: string;
}

export interface HostBridgeTelemetry {
  appName: string;
  status: GameStatus;
  finalScore: number;
  lastProgress: number;
  godMode: boolean;
  isMicSimulated: boolean;
  isGracePeriod: boolean;
  updatedAt: string;
}

export interface StagedGateAction {
  id: string;
  title: string;
  targetModule: string;
  actionType: "dispatch_clone" | "sync_score" | "export_flow" | "host_command" | "door_ping";
  payload: Record<string, unknown>;
  decision: BridgeGateDecision;
  createdAt: string;
  resolvedAt?: string;
}

export interface BridgeEventEntry {
  id: string;
  timestamp: string;
  direction: "inbound" | "outbound" | "internal";
  channel: string;
  eventType: string;
  verification: "PASS" | "PENDING" | "HELD" | "REJECTED";
  summary: string;
  payload?: Record<string, unknown>;
}

export interface IntentRouteResult {
  jobKey: BridgeJobKey;
  clones: CloneProfile[];
  forces: PhantomForce[];
  commands: TermuxCommandEntry[];
  door: DoorArtifact;
  summary: string;
}

export interface SxloneBridgeSnapshot {
  telemetry: HostBridgeTelemetry;
  doors: DoorArtifact[];
  clones: CloneProfile[];
  forces: PhantomForce[];
  commands: TermuxCommandEntry[];
  stagedActions: StagedGateAction[];
  events: BridgeEventEntry[];
  activeDoorId: string | null;
}

export type SxloneHostCommand =
  | { type: "START_GAME" }
  | { type: "TOGGLE_GOD_MODE" }
  | { type: "OPEN_BRIDGE" }
  | { type: "CLOSE_BRIDGE" };
