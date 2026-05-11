"use client";

import { ChevronDown, ChevronRight, Palette, AlignJustify, CheckCircle2, Flag } from "lucide-react";
import { BigBtn, SmallBtn, Stack, Divider, RibbonShell } from "./_shared";

type Theme = {
  id: string;
  title: string;
  titleStyle?: React.CSSProperties;
  h1Color: string;
  bg?: string;
  bar?: string;
  bodyAccent?: string;
  active?: boolean;
};

const THEMES: Theme[] = [
  { id: "office", title: "Título", h1Color: "#2b579a", active: true },
  { id: "facet", title: "TÍTULO", titleStyle: { letterSpacing: 1 }, h1Color: "#c8512d", bar: "#c8512d" },
  { id: "ion", title: "TÍTULO", titleStyle: { letterSpacing: 1 }, h1Color: "#1f3864", bar: "#1f3864" },
  { id: "boutique", title: "Título", titleStyle: { fontStyle: "italic" }, h1Color: "#7a4f9c" },
  { id: "minimalist", title: "Título", h1Color: "#242424", bar: "#c40000" },
  { id: "slice", title: "Título", titleStyle: { fontWeight: 800 }, h1Color: "#0e7c66" },
  { id: "berlin", title: "TÍTULO", titleStyle: { letterSpacing: 1.5, fontWeight: 700 }, h1Color: "#0078d4", bg: "#fff8e7" },
  { id: "basic", title: "Título", h1Color: "#242424", titleStyle: { fontWeight: 800, fontSize: 9 } },
  { id: "lines", title: "Título", h1Color: "#404040", bar: "#a0a0a0" },
  { id: "banded", title: "Título", h1Color: "#fff", bg: "#1f3864" },
  { id: "wisp", title: "Título", titleStyle: { fontStyle: "italic" }, h1Color: "#3c7a3c", bar: "#3c7a3c" },
];

function ThemeCard({ t }: { t: Theme }) {
  return (
    <button className={`theme-card ${t.active ? "active" : ""}`}>
      {t.bar && <div style={{ height: 2, background: t.bar, marginBottom: 3 }} />}
      <div
        className="t-title"
        style={{ color: t.h1Color, background: t.bg, padding: t.bg ? "2px 3px" : 0, ...t.titleStyle }}
      >
        {t.title}
      </div>
      <div className="t-h1" style={{ color: t.h1Color }}>Título 1</div>
      <div className="t-body">En la pestaña Insertar, las galerías incluyen elementos diseñados para coordinarse con el aspecto general.</div>
    </button>
  );
}

export function Diseno() {
  return (
    <RibbonShell>
      <div className="rb-group">
        <BigBtn
          icon={
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex gap-0.5">
                <span className="w-1.5 h-1.5 bg-[#2b579a] inline-block" />
                <span className="w-1.5 h-1.5 bg-[#c83b14] inline-block" />
                <span className="w-1.5 h-1.5 bg-[#107c10] inline-block" />
              </div>
              <span className="text-[10px] text-word-ink font-serif italic">Aa</span>
            </div>
          }
          label="Temas"
          chevron
          width={54}
        />
      </div>
      <Divider />

      <div className="px-2 flex items-center gap-1 overflow-x-auto">
        {THEMES.map((t) => <ThemeCard key={t.id} t={t} />)}
        <button className="rb-btn h-16 px-1" title="Más temas"><ChevronRight size={14} /></button>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <div className="grid grid-cols-2 gap-0.5">
              <span className="w-2 h-2 bg-[#2b579a]" />
              <span className="w-2 h-2 bg-[#c83b14]" />
              <span className="w-2 h-2 bg-[#107c10]" />
              <span className="w-2 h-2 bg-[#ffb900]" />
            </div>
          }
          label="Colores"
          chevron
        />
        <BigBtn
          icon={
            <div className="flex flex-col items-center leading-none">
              <span className="text-[16px] font-serif text-word-ink">A</span>
              <span className="text-[10px] font-serif italic text-word-ink -mt-1">a</span>
            </div>
          }
          label="Fuentes"
          chevron
        />
      </div>
      <Divider />

      <div className="rb-group">
        <Stack>
          <SmallBtn icon={<AlignJustify size={14} strokeWidth={1.6} />} label="Espaciado entre párrafos" chevron />
          <SmallBtn icon={<CheckCircle2 size={14} strokeWidth={1.6} className="text-[#107c10]" />} label="Establecer como predeterminado" />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Flag size={22} strokeWidth={1.4} className="text-[#c40000]" />} label={"Marca\nde agua"} chevron width={62} />
        <BigBtn
          icon={
            <div className="w-5 h-5 bg-[#fff8e7] border border-[#bfa14a]" />
          }
          label={"Color de\npágina"}
          chevron
          width={62}
        />
        <BigBtn
          icon={
            <div className="w-5 h-5 border border-word-ink relative">
              <div className="absolute inset-1 border border-word-inkMuted" />
            </div>
          }
          label={"Bordes de\npáginas"}
          chevron
          width={70}
        />
      </div>
    </RibbonShell>
  );
}
