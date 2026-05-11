"use client";

import {
  Mail, Tags, MailPlus, Users, ListChecks, Filter, SquarePlus,
  FileCog, RefreshCw, ChevronFirst, ChevronLeft, ChevronRight,
  ChevronLast, Search, CheckCircle2, ChevronDown,
} from "lucide-react";
import { BigBtn, Divider, Combo, RibbonShell } from "./_shared";

export function Correspondencia() {
  return (
    <RibbonShell>
      <div className="rb-group">
        <BigBtn icon={<Mail size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Sobres" width={50} />
        <BigBtn icon={<Tags size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Etiquetas" width={62} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={<MailPlus size={22} strokeWidth={1.4} />}
          iconColor="#2b579a"
          label={"Iniciar combinación\nde correspondencia"}
          chevron
          width={130}
        />
        <BigBtn icon={<Users size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Seleccionar\ndestinatarios"} chevron width={88} />
        <BigBtn icon={<ListChecks size={22} strokeWidth={1.4} />} label={"Editar lista de\ndestinatarios"} width={92} muted />
        <BigBtn icon={<Filter size={22} strokeWidth={1.4} />} label={"Filtrar\ndestinatarios"} width={82} muted />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<SquarePlus size={22} strokeWidth={1.4} />} label={"Insertar campo\nde combinación"} chevron width={102} muted />
        <BigBtn icon={<FileCog size={22} strokeWidth={1.4} />} label="Reglas" chevron width={56} muted />
        <BigBtn icon={<RefreshCw size={22} strokeWidth={1.4} />} label={"Actualizar\netiquetas"} width={70} muted />
      </div>
      <Divider />

      <div className="rb-group items-center">
        <BigBtn
          icon={
            <span className="text-[14px] font-semibold text-[#a19f9d] tracking-tight leading-none">
              «ABC»
            </span>
          }
          label={"Vista previa\nde resultados"}
          muted
          width={80}
        />

        <div className="flex flex-col items-center px-1 gap-1 justify-center">
          <div className="flex items-center gap-0.5">
            <button className="rb-btn" disabled><ChevronFirst size={13} strokeWidth={1.6} className="text-[#a19f9d]" /></button>
            <button className="rb-btn" disabled><ChevronLeft size={13} strokeWidth={1.6} className="text-[#a19f9d]" /></button>
            <input className="w-12 h-5 border border-word-stroke rounded px-1 text-[11px] bg-white" defaultValue="" />
            <button className="rb-btn" disabled><ChevronRight size={13} strokeWidth={1.6} className="text-[#a19f9d]" /></button>
            <button className="rb-btn" disabled><ChevronLast size={13} strokeWidth={1.6} className="text-[#a19f9d]" /></button>
          </div>
          <button className="rb-btn-sm muted">
            <Search size={12} strokeWidth={1.6} className="text-[#a19f9d]" />
            Buscar destinatario
          </button>
        </div>
      </div>
      <Divider />

      <div className="px-2 py-1 flex flex-col gap-1 justify-center">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-word-ink">Intervalo de combinación</span>
          <Combo value="" width={110} />
        </div>
        <div className="flex items-center gap-2">
          <input className="w-16 h-5 border border-word-stroke rounded px-1 text-[11px] bg-white" />
          <span className="text-[11px] text-word-ink">A</span>
          <input className="w-16 h-5 border border-word-stroke rounded px-1 text-[11px] bg-white" />
        </div>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={<CheckCircle2 size={22} strokeWidth={1.4} />}
          label={"Finalizar y\ncombinar"}
          chevron
          width={82}
          muted
        />
      </div>
    </RibbonShell>
  );
}
