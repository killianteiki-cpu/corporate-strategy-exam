"use client";

import { ChevronDown, MessageSquare, Pencil, Share2 } from "lucide-react";

const TABS = [
  "Inicio",
  "Insertar",
  "Dibujar",
  "Diseño",
  "Disposición",
  "Referencias",
  "Correspondencia",
  "Revisar",
  "Vista",
];

interface RibbonTabsProps {
  active: string;
  onChange: (tab: string) => void;
}

export function RibbonTabs({ active, onChange }: RibbonTabsProps) {
  return (
    <div className="bg-white border-b border-word-divider px-3 flex items-center gap-1">
      <div className="flex items-center gap-0.5 flex-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`tab-btn ${active === t ? "active" : ""}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 py-1">
        <button className="rb-btn px-2 h-7 text-[12px] gap-1.5 border border-word-stroke rounded">
          <MessageSquare size={13} strokeWidth={1.8} />
          Comentarios
        </button>
        <button className="rb-btn px-2 h-7 text-[12px] gap-1.5 border border-word-stroke rounded">
          <Pencil size={13} strokeWidth={1.8} />
          Edición
          <ChevronDown size={12} />
        </button>
        <button className="inline-flex items-center gap-1.5 px-3 h-7 rounded bg-word-accent text-white text-[12px] font-medium hover:brightness-110">
          <Share2 size={13} strokeWidth={2} />
          Compartir
        </button>
      </div>
    </div>
  );
}
