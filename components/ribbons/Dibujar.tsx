"use client";

import { useState } from "react";
import { ChevronDown, PenTool, Eraser, Plus } from "lucide-react";
import { BigBtn, Divider, RibbonShell } from "./_shared";

function PenIcon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 16 56" width="18" height="60">
      <rect x="4" y="4" width="8" height="6" rx="1" fill="#666" />
      <rect x="4" y="9" width="8" height="6" fill="#888" />
      <rect x="4" y="14" width="8" height="32" fill={color} />
      <polygon points="4,46 12,46 8,56" fill={color} />
    </svg>
  );
}

const PENS = [
  { color: "#1f1f1f", id: "black" },
  { color: "#c40000", id: "red" },
  { color: "#737373", id: "gray" },
  { color: "#ffcc00", id: "yellow" },
];

export function Dibujar() {
  const [activePen, setActivePen] = useState("black");
  const [touchDraw, setTouchDraw] = useState(false);

  return (
    <RibbonShell>
      <div className="rb-group">
        <BigBtn icon={<PenTool size={22} strokeWidth={1.4} />} iconColor="#c40000" label="Dibujar" width={54} />
        <BigBtn icon={<Eraser size={22} strokeWidth={1.4} />} iconColor="#7e57c2" label="Borrador" chevron width={56} />
      </div>
      <Divider />

      <div className="rb-group items-center px-2">
        <div className="flex items-stretch border border-word-stroke rounded bg-white px-1">
          {PENS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePen(p.id)}
              className={`pen-card ${activePen === p.id ? "active" : ""}`}
              aria-label={`Pluma ${p.id}`}
            >
              <PenIcon color={p.color} />
              <ChevronDown size={9} className="text-word-inkSoft mt-0.5" />
            </button>
          ))}
        </div>
      </div>
      <Divider />

      <div className="rb-group items-center px-2">
        <BigBtn
          icon={<Plus size={22} strokeWidth={2.2} className="text-[#107c10]" />}
          label="Agregar"
          chevron
          width={56}
        />
      </div>
      <Divider />

      <div className="flex items-center gap-3 px-3">
        <button
          className={`rb-toggle ${touchDraw ? "on" : ""}`}
          onClick={() => setTouchDraw((v) => !v)}
          aria-label="Dibujar con el panel táctil"
        >
          <span className="knob" />
        </button>
        <div className="flex flex-col">
          <span className="text-[10.5px] text-word-inkSoft uppercase tracking-wide font-semibold">
            {touchDraw ? "ACTIVADO" : "DESACTIVADO"}
          </span>
          <span className="text-[11px] text-word-ink">Dibujar con el panel táctil</span>
        </div>
      </div>
    </RibbonShell>
  );
}
