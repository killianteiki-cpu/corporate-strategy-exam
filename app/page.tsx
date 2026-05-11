"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import { WordChrome } from "@/components/WordChrome";
import { StatusBar } from "@/components/StatusBar";
import { Document } from "@/components/Document";
import { ChatPage } from "@/components/ChatPage";

const ZOOM_MIN = 0.25;
const ZOOM_MAX = 4;
const ZOOM_STEP_KEY = 0.1;
const ZOOM_STEP_WHEEL = 0.05;

function clamp(z: number) {
  return Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
}
function round2(z: number) {
  return parseFloat(z.toFixed(2));
}

export default function Page() {
  const [activeTab, setActiveTab] = useState("Inicio");
  const [docZoom, setDocZoom] = useState(1);
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function flashToast() {
    setShowToast(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setShowToast(false), 1200);
  }
  function bumpZoom(delta: number) {
    setDocZoom((z) => clamp(round2(z + delta)));
    flashToast();
  }
  function resetZoom() {
    setDocZoom(1);
    flashToast();
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const isCmd = e.metaKey || e.ctrlKey;
      if (!isCmd) return;
      if (e.key === "=" || e.key === "+") {
        e.preventDefault();
        bumpZoom(ZOOM_STEP_KEY);
      } else if (e.key === "-") {
        e.preventDefault();
        bumpZoom(-ZOOM_STEP_KEY);
      } else if (e.key === "0") {
        e.preventDefault();
        resetZoom();
      }
    }
    function onWheel(e: WheelEvent) {
      if (!(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      bumpZoom(e.deltaY > 0 ? -ZOOM_STEP_WHEEL : ZOOM_STEP_WHEEL);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <div className="h-screen flex flex-col bg-word-canvas overflow-hidden">
      {/* Fixed chrome (top) — never zooms */}
      <header className="shrink-0 relative z-10">
        <WordChrome activeTab={activeTab} onTabChange={setActiveTab} />
      </header>

      {/* Scrollable doc area — this is what zooms */}
      <main className="flex-1 overflow-auto docs-scroll relative">
        <div
          className="flex flex-col items-center py-8 px-8"
          style={{ zoom: docZoom } as CSSProperties}
        >
          <Document />
          <div className="page-gap" />
          <ChatPage />
        </div>
      </main>

      {/* Fixed chrome (bottom) — never zooms */}
      <StatusBar />

      {/* Zoom toast — floats above status bar */}
      <div
        className={`fixed right-6 px-3 py-1.5 rounded-md bg-black/80 text-white text-[13px] font-medium tabular-nums transition-opacity duration-200 pointer-events-none z-50 ${
          showToast ? "opacity-100" : "opacity-0"
        }`}
        style={{ bottom: "60px" }}
      >
        {Math.round(docZoom * 100)} %
      </div>
    </div>
  );
}
