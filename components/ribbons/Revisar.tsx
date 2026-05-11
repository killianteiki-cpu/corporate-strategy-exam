"use client";

import {
  PenTool, SpellCheck, BarChart2, Volume2, Accessibility, Languages,
  MessageSquarePlus, MessageSquareX, CheckCircle2, ChevronLeft, ChevronRight,
  MessageSquare, GitBranch, FileSearch, Check, X, GitCompare, Lock, EyeOff,
} from "lucide-react";
import { BigBtn, SmallBtn, Stack, Divider, Combo, RibbonShell } from "./_shared";

export function Revisar() {
  return (
    <RibbonShell>
      <div className="rb-group">
        <BigBtn icon={<PenTool size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Editor" width={50} />
        <Stack>
          <SmallBtn
            icon={
              <span className="text-[11px] font-mono">
                abc<span className="text-[#107c10]">✓</span>
              </span>
            }
            label=""
          />
          <SmallBtn
            icon={
              <span className="text-[10px] font-semibold">
                Ξ<sub className="text-[8px]">123</sub>
              </span>
            }
            label=""
          />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Volume2 size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Leer en\nvoz alta"} width={62} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Accessibility size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Comprobar\naccesibilidad"} width={84} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="text-[14px] font-serif text-word-accent leading-none">
              A<span className="text-[10px]">가</span>
            </span>
          }
          label="Traducir"
          chevron
          width={56}
        />
        <BigBtn
          icon={
            <span className="text-[14px] font-serif text-word-accent leading-none">
              A<span className="text-[10px]">가</span>
            </span>
          }
          label="Idioma"
          chevron
          width={56}
        />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="relative inline-flex">
              <MessageSquarePlus size={22} strokeWidth={1.4} className="text-word-accent" />
            </span>
          }
          label={"Nuevo\ncomentario"}
          width={70}
        />
        <Stack>
          <SmallBtn icon={<MessageSquareX size={14} strokeWidth={1.6} />} label="Eliminar" chevron muted />
          <SmallBtn icon={<CheckCircle2 size={14} strokeWidth={1.6} />} label="Resolver" muted />
          <SmallBtn icon={<ChevronLeft size={14} strokeWidth={1.6} />} label="Anterior" muted />
        </Stack>
        <Stack>
          <SmallBtn icon={<ChevronRight size={14} strokeWidth={1.6} />} label="Siguiente" muted />
          <SmallBtn icon={<MessageSquare size={14} strokeWidth={1.6} />} label="Mostrar comentarios" chevron />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<GitBranch size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Control de\ncambios"} chevron width={74} />
        <Stack>
          <Combo value="Todas las revisiones" width={150} />
          <Combo value="Opciones de marcado" width={150} />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<FileSearch size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Revisión" width={58} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="relative inline-flex">
              <Check size={22} strokeWidth={1.8} className="text-[#107c10]" />
            </span>
          }
          label="Aceptar"
          chevron
          width={56}
        />
        <BigBtn
          icon={
            <span className="relative inline-flex">
              <X size={22} strokeWidth={1.8} className="text-[#c40000]" />
            </span>
          }
          label="Rechazar"
          chevron
          width={62}
        />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<GitCompare size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Comparar" chevron width={62} />
        <BigBtn icon={<Lock size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Proteger" chevron width={56} />
        <BigBtn icon={<EyeOff size={22} strokeWidth={1.4} />} iconColor="#c40000" label={"Ocultar\nlápiz"} chevron width={56} />
      </div>
    </RibbonShell>
  );
}
