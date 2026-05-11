"use client";

import {
  Frame, RotateCw, FileText, Columns3, FilePlus2, ListOrdered, Minus,
  Move, WrapText, ArrowUpFromLine, ArrowDownToLine, ListChecks,
  AlignVerticalDistributeCenter, Group, RotateCcw, ChevronDown,
} from "lucide-react";
import { BigBtn, SmallBtn, Stack, Divider, NumField, RibbonShell } from "./_shared";

export function Disposicion() {
  return (
    <RibbonShell>
      <div className="rb-group">
        <BigBtn icon={<Frame size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Márgenes" chevron />
        <BigBtn icon={<RotateCw size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Orientación" chevron width={66} />
        <BigBtn icon={<FileText size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Tamaño" chevron />
        <BigBtn icon={<Columns3 size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Columnas" chevron />
      </div>
      <Divider />

      <div className="rb-group">
        <Stack>
          <SmallBtn icon={<FilePlus2 size={14} strokeWidth={1.6} />} label="Pausas" chevron />
          <SmallBtn icon={<ListOrdered size={14} strokeWidth={1.6} />} label="Números de línea" chevron />
          <SmallBtn icon={<Minus size={14} strokeWidth={1.6} />} label="Guiones" chevron />
        </Stack>
      </div>
      <Divider />

      <div className="px-2 py-1 flex gap-5 items-center">
        <div className="flex flex-col">
          <span className="rb-section-label">Sangría</span>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] text-word-ink w-[72px] flex items-center gap-1">
              <ArrowUpFromLine size={11} className="rotate-90 text-word-inkSoft" />
              Izquierda:
            </span>
            <NumField defaultValue="0 cm" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-word-ink w-[72px] flex items-center gap-1">
              <ArrowDownToLine size={11} className="rotate-90 text-word-inkSoft" />
              Derecha:
            </span>
            <NumField defaultValue="0 cm" />
          </div>
        </div>

        <div className="flex flex-col">
          <span className="rb-section-label">Espaciado</span>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] text-word-ink w-[58px]">↕ Antes:</span>
            <NumField defaultValue="0 pt" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] text-word-ink w-[58px]">↕ Después:</span>
            <NumField defaultValue="7,92 pt" />
          </div>
        </div>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Move size={22} strokeWidth={1.4} />} label="Posición" chevron muted />
        <BigBtn icon={<WrapText size={22} strokeWidth={1.4} />} label={"Ajustar\ntexto"} chevron muted />
        <BigBtn icon={<ArrowUpFromLine size={22} strokeWidth={1.4} />} label={"Traer\nadelante"} chevron muted />
        <BigBtn icon={<ArrowDownToLine size={22} strokeWidth={1.4} />} label={"Enviar\natrás"} chevron muted />
        <BigBtn icon={<ListChecks size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Panel de\nselección"} width={62} />
        <BigBtn icon={<AlignVerticalDistributeCenter size={22} strokeWidth={1.4} />} label="Alinear" chevron muted />
        <BigBtn icon={<Group size={22} strokeWidth={1.4} />} label="Agrupar" chevron muted />
        <BigBtn icon={<RotateCcw size={22} strokeWidth={1.4} />} label="Girar" chevron muted />
      </div>
    </RibbonShell>
  );
}
