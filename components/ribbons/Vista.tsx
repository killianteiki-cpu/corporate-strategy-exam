"use client";

import {
  FileText, Globe, AlignLeft, FileEdit, Focus, BookOpen,
  ZoomIn, FileStack, BookCopy, Maximize, Plus, Layers, Columns,
  ChevronDown, Code,
} from "lucide-react";
import { BigBtn, Check, Divider, RibbonShell } from "./_shared";

export function Vista() {
  return (
    <RibbonShell>
      <div className="rb-group items-stretch">
        <div className="flex flex-col items-center px-1">
          <BigBtn icon={<FileText size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Diseño de\nimpresión"} width={68} />
        </div>
        <div className="flex flex-col gap-0.5 py-1">
          <button className="rb-btn-sm">
            <span className="icn"><Globe size={14} strokeWidth={1.6} /></span>
            Diseño Web
          </button>
          <button className="rb-btn-sm">
            <span className="icn"><AlignLeft size={14} strokeWidth={1.6} /></span>
            Esquema
          </button>
          <button className="rb-btn-sm">
            <span className="icn"><FileEdit size={14} strokeWidth={1.6} /></span>
            Borrador
          </button>
        </div>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Focus size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Foco" width={48} />
        <BigBtn icon={<BookOpen size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Lector\ninmersivo"} width={66} />
      </div>
      <Divider />

      <div className="px-2 py-1 flex flex-col gap-0.5 justify-center">
        <Check label="Regla" />
        <Check label="Líneas de división" />
        <Check label="Panel de navegación" />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<ZoomIn size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Zoom" width={48} />
        <BigBtn
          icon={
            <div className="w-5 h-5 border border-word-accent relative">
              <span className="absolute inset-0 flex items-center justify-center text-[7px] font-semibold text-word-accent">100</span>
            </div>
          }
          label={"Acercar\nal 100%"}
          width={56}
        />
        <BigBtn
          icon={
            <div className="w-5 h-5 border-2 border-word-accent" />
          }
          label={"Una\npágina"}
          width={48}
        />
        <BigBtn
          icon={
            <div className="flex gap-0.5">
              <div className="w-2 h-5 border border-word-accent" />
              <div className="w-2 h-5 border border-word-accent" />
            </div>
          }
          label={"Varias\npáginas"}
          width={54}
        />
        <BigBtn
          icon={
            <div className="w-6 h-3 border border-word-accent flex items-center">
              <span className="text-[8px] mx-auto text-word-accent">↔</span>
            </div>
          }
          label={"Ancho de\npágina"}
          width={62}
        />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Plus size={22} strokeWidth={1.6} />} iconColor="#2b579a" label={"Nueva\nventana"} width={62} />
        <BigBtn icon={<Layers size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Organizar\ntodas"} width={68} />
        <BigBtn icon={<Columns size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Dividir" width={52} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<FileStack size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Cambiar\nventanas"} chevron width={68} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Code size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Macros" chevron width={56} />
      </div>
    </RibbonShell>
  );
}
