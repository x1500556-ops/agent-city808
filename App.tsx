/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useCallback } from "react";
import GameCanvas from "./components/GameCanvas";
import { GameStatus } from "./types";
import { COLORS, GAME_CONFIG } from "./constants";
import useMicrophonePermission from "./hooks/useMicrophonePermission";
import InfoDialog from "./components/InfoDialog.tsx";
import SxloneBridgePanel from "./components/SxloneBridgePanel";
import PuterUniverseView from "./components/PuterUniverseView";
import { sxloneBridge } from "./modules/sxloneBridgeAdapter";

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<"universe" | "droid808">("universe");
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [lastProgress, setLastProgress] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [godMode, setGodmode] = useState(false);
  const [isRequestingMic, setIsRequestingMic] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const microphonePermissions = useMicrophonePermission();
  const startGameOnLateMicGranted = false;
  const [micStream, setMicStream] = useState<MediaStream | null>(null);
  const [isGracePeriod, setIsGracePeriod] = useState(false);
  const [isMicSimulated, setIsMicSimulated] = useState(false);
  const [isBridgeOpen, setIsBridgeOpen] = useState(false);
  const [bridgeTab, setBridgeTab] = useState<"hub" | "doors">("hub");
  const isDeveloperMode = GAME_CONFIG.DEV_ENABLED;

  const startGame = useCallback(async () => {
    if (status === GameStatus.PLAYING) return;

    setActiveMode("droid808");
    setIsRequestingMic(true);
    setStatus(GameStatus.PREPARING);
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicStream(stream);
      setIsMicSimulated(false);

      setIsGracePeriod(true);
      setStatus(GameStatus.PLAYING);
      setLastProgress(0);

      setTimeout(() => {
        setIsGracePeriod(false);
      }, 3000);
    } catch (err) {
      console.error("Microphone access denied:", err);
      setMicStream(null);
      setIsMicSimulated(true);

      setIsGracePeriod(true);
      setStatus(GameStatus.PLAYING);
      setLastProgress(0);

      setTimeout(() => {
        setIsGracePeriod(false);
      }, 3000);
    } finally {
      setIsRequestingMic(false);
    }
  }, [status]);

  const handleGameOver = useCallback((distanceInPixels: number) => {
    const score = Math.round(distanceInPixels * GAME_CONFIG.SCORE_MULTIPLIER);
    setFinalScore(score);
    setStatus(GameStatus.GAMEOVER);
    setLastProgress(distanceInPixels);
  }, []);

  const handleWin = useCallback((distanceInPixels: number) => {
    const score = Math.round(distanceInPixels * GAME_CONFIG.SCORE_MULTIPLIER);
    setFinalScore(score);
    setStatus(GameStatus.WON);
    setLastProgress(distanceInPixels);
  }, []);

  useEffect(() => {
    const onStart = () => {
      startGame();
    };
    window.addEventListener("build:start", onStart);
    return () => window.removeEventListener("build:start", onStart);
  }, [startGame]);

  useEffect(() => {
    sxloneBridge.updateHostTelemetry({
      status,
      finalScore,
      lastProgress,
      godMode,
      isMicSimulated,
      isGracePeriod,
    });
  }, [status, finalScore, lastProgress, godMode, isMicSimulated, isGracePeriod]);

  useEffect(() => {
    return sxloneBridge.onHostCommand((cmd) => {
      if (cmd.type === "START_GAME") {
        startGame();
      } else if (cmd.type === "TOGGLE_GOD_MODE") {
        setGodmode((prev) => !prev);
      } else if (cmd.type === "OPEN_BRIDGE") {
        setBridgeTab("hub");
        setIsBridgeOpen(true);
      } else if (cmd.type === "CLOSE_BRIDGE") {
        setIsBridgeOpen(false);
      }
    });
  }, [startGame]);

  useEffect(() => {
    if (status === GameStatus.IDLE && startGameOnLateMicGranted && microphonePermissions.granted) {
      startGame();
    } else if (status === GameStatus.PLAYING) {
      const trulyLostAccess = !micStream && !microphonePermissions.granted;
      if (trulyLostAccess && !isRequestingMic && !isMicSimulated) {
        setStatus(GameStatus.PAUSED);
      }
    }
  }, [
    status,
    microphonePermissions.granted,
    micStream,
    isRequestingMic,
    startGameOnLateMicGranted,
    startGame,
    isMicSimulated,
  ]);

  const openBridge = useCallback((tab: "hub" | "doors" = "hub") => {
    setBridgeTab(tab);
    setIsBridgeOpen(true);
  }, []);

  return (
    <>
      {activeMode === "universe" ? (
        <PuterUniverseView
          onLaunchDroid={() => setActiveMode("droid808")}
          onOpenBridge={openBridge}
        />
      ) : (
        <>
          <div
            className="relative w-full h-screen overflow-hidden"
            style={{ background: `linear-gradient(to bottom, ${COLORS.BG_TOP}, ${COLORS.BG_BOTTOM})` }}
          >
            <GameCanvas
              micStream={micStream}
              status={status}
              onGameOver={handleGameOver}
              onWin={handleWin}
              godMode={godMode}
              isMicSimulated={isMicSimulated}
            />

            {isDeveloperMode && (
              <div className="absolute left-0 top-0">
                <button
                  onClick={() => setGodmode(!godMode)}
                  className="px-10 py-4 rounded-full bg-white text-black font-black text-xl shadow-lg hover:shadow-xl hover:bg-gray-100 active:scale-95 transition-all"
                  title="Set God Mode"
                  style={godMode ? { background: "white" } : { background: "grey" }}
                >
                  god mode
                </button>
              </div>
            )}

            <div className="fixed top-4 right-4 z-40 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setStatus(GameStatus.IDLE);
                  setActiveMode("universe");
                }}
                className="px-4 py-2.5 min-h-[44px] rounded-lg bg-slate-900/90 text-slate-100 border border-slate-700 text-xs font-medium tracking-tight shadow-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Back to Universe
              </button>
              <button
                type="button"
                onClick={() => openBridge("hub")}
                className="px-4 py-2.5 min-h-[44px] rounded-lg bg-slate-900/90 text-slate-100 border border-slate-700 text-xs font-medium tracking-tight shadow-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Sxlone Bridge
              </button>
            </div>

            {micError && (
              <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300 z-50">
                <div className="bg-white p-12 rounded-[20px] shadow-2xl flex flex-col items-center w-full max-w-md text-center border text-white rainbow-border-2 [--gradient-angle:270deg] text-[18px]">
                  <div className="py-10">
                    <p className="font-medium tracking-tight leading-none mb-2">Could not find mic</p>
                    <p className="font-medium tracking-tight leading-none mb-2">Allow mic permissions and try again</p>
                    <p>{micError}</p>
                  </div>

                  <button
                    onClick={() => startGame()}
                    className="flex justify-center py-5 w-[220px] md:w-[259px] cursor-pointer bg-white text-black rounded-[120px] transition-[filter] duration-200 focus-overflow hover:brightness-110 ease-out will-change-[filter] mb-[22px]"
                  >
                    Play
                  </button>
                </div>
              </div>
            )}

            {status === GameStatus.GAMEOVER && (
              <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300 z-50">
                <div className="bg-white p-12 rounded-[20px] shadow-2xl flex flex-col items-center w-full max-w-md text-center border text-white rainbow-border-2 [--gradient-angle:270deg] text-[18px]">
                  <h2 className="text-5xl font-medium tracking-tight">Game over</h2>

                  <div className="py-10">
                    <p className="text-[96px] font-medium tracking-tight leading-none mb-2">{finalScore.toLocaleString()}</p>
                    <p className="text-[#9BA0A6] text-lg tracking-tight font-medium leading-none">Points</p>
                  </div>

                  <button
                    onClick={() => startGame()}
                    className="flex justify-center py-5 w-[220px] md:w-[259px] cursor-pointer bg-white text-black rounded-[120px] transition-[filter] duration-200 focus-overflow hover:brightness-110 ease-out will-change-[filter] mb-[22px]"
                  >
                    Play again
                  </button>
                </div>
              </div>
            )}

            {status === GameStatus.WON && (
              <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300 z-50">
                <div className="bg-white p-12 rounded-[20px] shadow-2xl flex flex-col items-center w-full max-w-md text-center border text-white rainbow-border-2 [--gradient-angle:270deg] text-[18px]">
                  <h2 className="text-5xl font-medium tracking-tight">Congratulations!</h2>

                  <div className="py-10">
                    <p className="text-[96px] font-medium tracking-tight leading-none mb-2">{finalScore.toLocaleString()}</p>
                    <p className="text-[#9BA0A6] text-lg tracking-tight font-medium leading-none">Points</p>
                  </div>

                  <button
                    onClick={() => startGame()}
                    className="flex justify-center py-5 w-[220px] md:w-[259px] cursor-pointer bg-white text-black rounded-[120px] transition-[filter] duration-200 focus-overflow hover:brightness-110 ease-out will-change-[filter] mb-[22px]"
                  >
                    Play again
                  </button>
                </div>
              </div>
            )}
          </div>
          <InfoDialog
            title="Fly with your voice"
            goal="Help the Android Bot reach safety by controlling its flight by the volume of your voice."
            goalNote="Requires microphone access"
            onClose={() => {
              if (status === GameStatus.IDLE) {
                startGame();
              }
            }}
          />
        </>
      )}

      <SxloneBridgePanel
        isOpen={isBridgeOpen}
        onClose={() => setIsBridgeOpen(false)}
        initialTab={bridgeTab}
      />
    </>
  );
};

export default App;