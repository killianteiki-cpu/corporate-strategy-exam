"use client";

import { useState } from "react";
import {
  House,
  Save,
  Undo2,
  Redo2,
  Printer,
  MoreHorizontal,
  Search,
  UserCircle2,
} from "lucide-react";

export function TitleBar() {
  const [title, setTitle] = useState("Documento2");
  const [autosave, setAutosave] = useState(false);

  return (
    <div className="bg-word-chrome border-b border-word-divider px-3 py-1.5 flex items-center gap-2 text-word-ink">
      {/* Left — quick access toolbar */}
      <div className="flex items-center gap-1 shrink-0">
        <span className="text-[12px] mr-1">Autoguardado</span>
        <button
          onClick={() => setAutosave((v) => !v)}
          className={`relative w-8 h-4 rounded-full transition-colors ${
            autosave ? "bg-word-accent" : "bg-[#d2d0ce]"
          }`}
          aria-label="Autoguardado"
        >
          <span
            className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-transform ${
              autosave ? "translate-x-4" : "translate-x-0.5"
            }`}
          />
        </button>

        <button className="rb-btn ml-2" title="Inicio"><House size={14} strokeWidth={1.8} /></button>
        <button className="rb-btn" title="Guardar"><Save size={14} strokeWidth={1.8} /></button>
        <button className="rb-btn" title="Deshacer" onClick={() => document.execCommand("undo")}><Undo2 size={14} strokeWidth={1.8} /></button>
        <button className="rb-btn" title="Rehacer" onClick={() => document.execCommand("redo")}><Redo2 size={14} strokeWidth={1.8} /></button>
        <button className="rb-btn" title="Imprimir" onClick={() => window.print()}><Printer size={14} strokeWidth={1.8} /></button>
        <button className="rb-btn" title="Más"><MoreHorizontal size={14} strokeWidth={1.8} /></button>
      </div>

      {/* Center — document title */}
      <div className="flex-1 flex justify-center min-w-0 px-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="bg-transparent outline-none text-[13px] text-word-ink text-center max-w-[320px] truncate hover:bg-white focus:bg-white px-2 py-0.5 rounded border border-transparent hover:border-word-divider"
          spellCheck={false}
          aria-label="Document title"
        />
      </div>

      {/* Right — search + account */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1.5 bg-white border border-word-stroke rounded px-2 h-6 w-[260px]">
          <Search size={12} className="text-word-inkSoft" strokeWidth={1.8} />
          <input
            placeholder="Buscar (Cmd + Ctrl + U)"
            className="bg-transparent outline-none text-[12px] flex-1 placeholder:text-word-inkMuted"
          />
        </div>
        <button className="rb-btn" title="Cuenta"><UserCircle2 size={20} strokeWidth={1.5} /></button>
      </div>
    </div>
  );
}
