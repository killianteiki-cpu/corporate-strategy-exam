"use client";

import {
  List, FilePlus, RefreshCw, BookOpen, BookmarkPlus, Tag,
  FileImage, FileText, ArrowRightLeft, FilePen, Book,
} from "lucide-react";
import { BigBtn, SmallBtn, Stack, Divider, Combo, RibbonShell } from "./_shared";

export function Referencias() {
  return (
    <RibbonShell>
      <div className="rb-group">
        <BigBtn icon={<List size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Tabla de\ncontenido"} chevron width={66} />
        <Stack>
          <SmallBtn icon={<FilePlus size={14} strokeWidth={1.6} />} label="Agregar texto" chevron />
          <SmallBtn
            icon={
              <span className="relative inline-flex">
                <RefreshCw size={14} strokeWidth={1.6} className="text-word-accent" />
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#c40000] border border-white" />
              </span>
            }
            label="Actualizar tabla"
          />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="text-[15px] font-serif text-word-ink leading-none">
              ab<sup className="text-[8px]">1</sup>
            </span>
          }
          label={"Insertar\nnota al pie"}
          width={66}
        />
        <BigBtn
          icon={
            <span className="text-[15px] font-serif text-word-ink leading-none">
              ab<span className="text-[10px]">[i]</span>
            </span>
          }
          label={"Insertar\nnota al final"}
          width={66}
        />
        <Stack>
          <Combo value="Siguiente pie de página" width={160} />
          <SmallBtn icon={<FileText size={14} strokeWidth={1.6} />} label="Mostrar notas" muted />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="relative inline-flex">
              <FileText size={22} strokeWidth={1.4} className="text-word-accent" />
              <span className="absolute -top-1 -right-1 text-[#107c10] text-[12px] font-bold leading-none">+</span>
            </span>
          }
          label={"Insertar\ncita"}
          width={56}
        />
        <BigBtn icon={<Book size={22} strokeWidth={1.4} />} iconColor="#2b579a" label="Citas" width={48} />
        <Stack>
          <Combo value="APA" width={130} />
          <SmallBtn icon={<BookOpen size={14} strokeWidth={1.6} />} label="Bibliografía" chevron />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<FileImage size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Insertar\ntítulo"} width={62} />
        <BigBtn icon={<List size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Insertar tabla\nde ilustraciones"} width={86} />
        <BigBtn icon={<RefreshCw size={22} strokeWidth={1.4} />} label="Actualizar tabla" muted width={80} />
        <BigBtn icon={<ArrowRightLeft size={22} strokeWidth={1.4} />} iconColor="#2b579a" label={"Referencia\ncruzada"} width={70} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="relative inline-flex">
              <Tag size={22} strokeWidth={1.4} className="text-word-accent" />
              <span className="absolute -top-1 -right-1 text-[#107c10] text-[12px] font-bold leading-none">+</span>
            </span>
          }
          label={"Marcar\nentrada"}
          width={62}
        />
        <Stack>
          <SmallBtn icon={<BookmarkPlus size={14} strokeWidth={1.6} />} label="Insertar índice" />
          <SmallBtn icon={<RefreshCw size={14} strokeWidth={1.6} />} label="Actualizar índice" muted />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={
            <span className="relative inline-flex">
              <FilePen size={22} strokeWidth={1.4} className="text-word-accent" />
              <span className="absolute -top-1 -right-1 text-[#c40000] text-[10px] font-bold leading-none">!</span>
            </span>
          }
          label={"Marcar\ncita"}
          width={54}
        />
      </div>
      <Divider />

      <div className="rb-group">
        <button className="rb-btn-lg" style={{ width: 64 }}>
          <span className="mendeley">M</span>
          <span className="lbl whitespace-pre-line text-center leading-tight">{"Mendeley\nCite"}</span>
        </button>
      </div>
    </RibbonShell>
  );
}
