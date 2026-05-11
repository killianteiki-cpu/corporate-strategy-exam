"use client";

import {
  File, FileText, FilePlus2, Table, Image as ImageIcon, Shapes,
  Leaf, Box, Workflow, BarChart3, Camera, Film, Link2, Bookmark,
  ArrowRightLeft, MessageSquarePlus, Heading, FileType2, Hash, TextCursorInput,
  Type, ChevronDown, Clock, Component, Sigma, FileCode2,
} from "lucide-react";
import { BigBtn, SmallBtn, Stack, Divider, RibbonShell } from "./_shared";

export function Insertar() {
  return (
    <RibbonShell>
      <div className="rb-group">
        <Stack>
          <SmallBtn icon={<File size={14} strokeWidth={1.6} />} label="Portada" chevron />
          <SmallBtn icon={<FileText size={14} strokeWidth={1.6} />} label="Página en blanco" />
          <SmallBtn icon={<FilePlus2 size={14} strokeWidth={1.6} />} label="Salto de página" />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Table size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Tabla" chevron width={56} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<ImageIcon size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Imágenes" chevron />
        <BigBtn icon={<Shapes size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Formas" chevron />
        <BigBtn icon={<Leaf size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Iconos" chevron />
        <BigBtn icon={<Box size={22} strokeWidth={1.3} />} iconColor="#2b579a" label={"Modelos\n3D"} chevron />
        <BigBtn icon={<Workflow size={22} strokeWidth={1.3} />} iconColor="#7cb342" label="SmartArt" chevron />
        <BigBtn icon={<BarChart3 size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Gráfico" chevron />
        <BigBtn icon={<Camera size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Captura" chevron />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Film size={22} strokeWidth={1.3} />} iconColor="#2b579a" label={"Elementos\nmultimedia"} chevron width={70} />
      </div>
      <Divider />

      <div className="rb-group">
        <Stack>
          <SmallBtn icon={<Link2 size={14} strokeWidth={1.6} />} label="Vínculo" />
          <SmallBtn icon={<Bookmark size={14} strokeWidth={1.6} />} label="Marcador" />
          <SmallBtn icon={<ArrowRightLeft size={14} strokeWidth={1.6} />} label="Referencia cruzada" />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<MessageSquarePlus size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Comentario" width={66} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<Heading size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="Encabezado" chevron width={66} />
        <BigBtn icon={<FileType2 size={22} strokeWidth={1.3} />} iconColor="#2b579a" label={"Pie de\npágina"} chevron />
        <BigBtn icon={<Hash size={22} strokeWidth={1.3} />} iconColor="#2b579a" label={"Número\nde página"} chevron width={62} />
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn icon={<TextCursorInput size={22} strokeWidth={1.3} />} iconColor="#2b579a" label={"Cuadro\nde texto"} chevron />
        <BigBtn icon={<Type size={22} strokeWidth={1.3} />} iconColor="#2b579a" label="WordArt" chevron />
        <BigBtn icon={<span className="text-[18px] text-word-accent font-serif">Æ</span>} label={"Letra\ncapital"} chevron />
      </div>
      <Divider />

      <div className="rb-group">
        <Stack>
          <SmallBtn icon={<FileCode2 size={14} strokeWidth={1.6} />} label="Campo" />
          <SmallBtn icon={<Clock size={14} strokeWidth={1.6} />} label="Fecha y hora" />
          <SmallBtn icon={<Component size={14} strokeWidth={1.6} />} label="Objeto" />
        </Stack>
      </div>
      <Divider />

      <div className="rb-group">
        <BigBtn
          icon={<span className="text-[18px] text-word-accent font-serif">π</span>}
          label="Ecuación"
          chevron
        />
        <BigBtn
          icon={<span className="text-[18px] text-word-accent font-serif">Ω</span>}
          label={"Símbolo\navanzado"}
          width={62}
        />
      </div>
    </RibbonShell>
  );
}
