"use client";

import {
  Clipboard, Scissors, Copy, Paintbrush, ChevronDown, Eraser,
  List, ListOrdered, ListChecks, IndentDecrease, IndentIncrease,
  ArrowDownAZ, Pilcrow, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  MoveVertical, PaintBucket, Grid3x3, Mic, Shield, LayoutGrid, PenTool,
  LayoutPanelLeft, ChevronRight,
} from "lucide-react";
import { BigBtn, Divider, RibbonShell, cmd } from "./_shared";

function PasteGroup() {
  return (
    <div className="flex items-stretch gap-1 px-2">
      <BigBtn
        icon={<Clipboard size={22} strokeWidth={1.4} />}
        label="Pegar"
        chevron
        onClick={() => cmd("paste")}
        width={54}
      />
      <div className="flex flex-col justify-center gap-0.5 py-1">
        <button className="rb-btn h-5 px-1" onClick={() => cmd("cut")} title="Cortar"><Scissors size={12} strokeWidth={1.6} /></button>
        <button className="rb-btn h-5 px-1" onClick={() => cmd("copy")} title="Copiar"><Copy size={12} strokeWidth={1.6} /></button>
        <button className="rb-btn h-5 px-1" title="Copiar formato"><Paintbrush size={12} strokeWidth={1.6} /></button>
      </div>
    </div>
  );
}

function FontGroup() {
  return (
    <div className="px-2 py-1 flex flex-col gap-1 justify-center">
      <div className="flex items-center gap-1">
        <button className="rb-combo" style={{ width: 132 }}>
          <span className="truncate">Aptos (Cue…</span>
          <ChevronDown size={11} />
        </button>
        <button className="rb-combo" style={{ width: 52 }}>
          12
          <ChevronDown size={11} />
        </button>
        <button className="rb-btn" title="Agrandar fuente">
          <span className="font-semibold text-[12px]">A</span>
          <span className="text-[7px] -ml-0.5 -mt-2">▲</span>
        </button>
        <button className="rb-btn" title="Reducir fuente">
          <span className="text-[10px]">A</span>
          <span className="text-[7px] -ml-0.5 -mb-2">▼</span>
        </button>
        <button className="rb-btn px-1" title="Cambiar mayúsculas y minúsculas">
          <span className="text-[12px]">Aa</span>
          <ChevronDown size={9} className="ml-0.5" />
        </button>
        <button className="rb-btn" title="Borrar formato" onClick={() => cmd("removeFormat")}>
          <Eraser size={13} strokeWidth={1.7} />
        </button>
      </div>
      <div className="flex items-center gap-1">
        <button className="rb-btn px-1.5" onClick={() => cmd("bold")} title="Negrita">
          <span className="font-bold text-[13px]">N</span>
        </button>
        <button className="rb-btn px-1.5" onClick={() => cmd("italic")} title="Cursiva">
          <span className="italic text-[13px]">K</span>
        </button>
        <button className="rb-btn px-1" onClick={() => cmd("underline")} title="Subrayar">
          <span className="text-[13px] underline">S</span>
          <ChevronDown size={9} />
        </button>
        <button className="rb-btn px-1" onClick={() => cmd("strikeThrough")} title="Tachado">
          <span className="text-[12px] line-through">ab</span>
        </button>
        <button className="rb-btn px-1" onClick={() => cmd("subscript")} title="Subíndice">
          <span className="text-[12px]">x<sub className="text-[8px]">2</sub></span>
        </button>
        <button className="rb-btn px-1" onClick={() => cmd("superscript")} title="Superíndice">
          <span className="text-[12px]">x<sup className="text-[8px]">2</sup></span>
        </button>
        <button className="rb-btn px-1" title="Efectos de texto">
          <span className="text-[14px] text-word-accent font-semibold leading-none">A</span>
          <ChevronDown size={9} />
        </button>
        <button className="rb-btn px-1 items-end" title="Color de resaltado">
          <span className="inline-block px-0.5 text-[11px] leading-tight" style={{ background: "#ffe600" }}>ab</span>
          <ChevronDown size={9} />
        </button>
        <button className="rb-btn px-1" title="Color de fuente">
          <div className="flex flex-col items-center leading-none">
            <span className="text-[12px]">A</span>
            <span className="block w-3 h-[2px] bg-[#c83b14] mt-[1px]" />
          </div>
          <ChevronDown size={9} />
        </button>
      </div>
    </div>
  );
}

function ParagraphGroup() {
  return (
    <div className="px-2 py-1 flex flex-col gap-1 justify-center">
      <div className="flex items-center gap-1">
        <button className="rb-btn px-1" onClick={() => cmd("insertUnorderedList")} title="Viñetas">
          <List size={13} strokeWidth={1.7} /><ChevronDown size={9} />
        </button>
        <button className="rb-btn px-1" onClick={() => cmd("insertOrderedList")} title="Numeración">
          <ListOrdered size={13} strokeWidth={1.7} /><ChevronDown size={9} />
        </button>
        <button className="rb-btn px-1" title="Lista multinivel">
          <ListChecks size={13} strokeWidth={1.7} /><ChevronDown size={9} />
        </button>
        <button className="rb-btn" onClick={() => cmd("outdent")} title="Reducir sangría"><IndentDecrease size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn" onClick={() => cmd("indent")} title="Aumentar sangría"><IndentIncrease size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn" title="Ordenar"><ArrowDownAZ size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn" title="Mostrar todo"><Pilcrow size={13} strokeWidth={1.7} /></button>
      </div>
      <div className="flex items-center gap-1">
        <button className="rb-btn" onClick={() => cmd("justifyLeft")}><AlignLeft size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn" onClick={() => cmd("justifyCenter")}><AlignCenter size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn" onClick={() => cmd("justifyRight")}><AlignRight size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn" onClick={() => cmd("justifyFull")}><AlignJustify size={13} strokeWidth={1.7} /></button>
        <button className="rb-btn px-1"><MoveVertical size={13} strokeWidth={1.7} /><ChevronDown size={9} /></button>
        <button className="rb-btn px-1"><PaintBucket size={13} strokeWidth={1.7} /><ChevronDown size={9} /></button>
        <button className="rb-btn px-1"><Grid3x3 size={13} strokeWidth={1.7} /><ChevronDown size={9} /></button>
      </div>
    </div>
  );
}

function StylesGroup() {
  const styles = [
    { id: "normal", label: "Normal", sample: "AaBbCcDdE", size: "11px", color: "#242424", active: true },
    { id: "no-spacing", label: "Sin espaciado", sample: "AaBbCcDdE", size: "11px", color: "#242424" },
    { id: "h1", label: "Título 1", sample: "AaBbCc", size: "16px", color: "#2b579a", weight: 600 },
    { id: "h2", label: "Título 2", sample: "AaBbCc", size: "13px", color: "#2b579a", weight: 600 },
  ];
  function applyStyle(id: string) {
    if (id === "h1") cmd("formatBlock", "<H1>");
    else if (id === "h2") cmd("formatBlock", "<H2>");
    else cmd("formatBlock", "<P>");
  }
  return (
    <div className="px-2 py-1 flex items-center gap-1.5">
      {styles.map((s) => (
        <button
          key={s.id}
          onClick={() => applyStyle(s.id)}
          className={`style-card ${s.active ? "active" : ""}`}
        >
          <span
            className="sample"
            style={{ color: s.color, fontSize: s.size, fontWeight: s.weight }}
          >
            {s.sample}
          </span>
          <span className="name">{s.label}</span>
        </button>
      ))}
      <button className="rb-btn h-12 px-1" title="Más estilos"><ChevronRight size={14} /></button>
    </div>
  );
}

function ExtrasGroup() {
  const items = [
    { icon: <LayoutPanelLeft size={22} strokeWidth={1.3} />, color: "#2b579a", label: "Panel de\nestilos" },
    { icon: <Mic size={22} strokeWidth={1.3} />, color: "#2b579a", label: "Dictar" },
    { icon: <Shield size={22} strokeWidth={1.3} />, color: "#2b579a", label: "Sensibilidad" },
    { icon: <LayoutGrid size={22} strokeWidth={1.3} />, color: "#d83b01", label: "Complementos" },
    { icon: <PenTool size={22} strokeWidth={1.3} />, color: "#2b579a", label: "Editor" },
  ];
  return (
    <div className="px-2 flex items-stretch gap-0.5">
      {items.map((it, i) => (
        <BigBtn key={i} icon={it.icon} label={it.label} iconColor={it.color} width={66} />
      ))}
    </div>
  );
}

export function Inicio() {
  return (
    <RibbonShell>
      <PasteGroup />
      <Divider />
      <FontGroup />
      <Divider />
      <ParagraphGroup />
      <Divider />
      <StylesGroup />
      <Divider />
      <ExtrasGroup />
    </RibbonShell>
  );
}
