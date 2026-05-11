"use client";

import { useEffect, useState, MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";

interface WordChromeProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const IMAGE_MAP: Record<string, string> = {
  Inicio: "/ribbons/inicio.png",
  Insertar: "/ribbons/insertar.png",
  Dibujar: "/ribbons/dibujar.png",
  "Diseño": "/ribbons/diseno.png",
  "Disposición": "/ribbons/disposicion.png",
  Referencias: "/ribbons/referencias.png",
  Correspondencia: "/ribbons/correspondencia.png",
  Revisar: "/ribbons/revisar.png",
  Vista: "/ribbons/vista.png",
};

/** Native pixel dimensions of each ribbon image (preserves aspect ratio). */
const IMAGE_DIMS: Record<string, { w: number; h: number }> = {
  Inicio:          { w: 2000, h: 196 },
  Insertar:        { w: 2000, h: 196 },
  Dibujar:         { w: 2000, h: 199 },
  "Diseño":        { w: 2000, h: 195 },
  "Disposición":   { w: 2000, h: 215 },
  Referencias:     { w: 2000, h: 196 },
  Correspondencia: { w: 2000, h: 200 },
  Revisar:         { w: 2000, h: 197 },
  Vista:           { w: 2000, h: 199 },
};

/** Tab strip hotspots (% of image). */
const TAB_HOTSPOTS = [
  { name: "Inicio",          left: 0.6,  width: 3.0 },
  { name: "Insertar",        left: 4.4,  width: 4.4 },
  { name: "Dibujar",         left: 9.8,  width: 4.0 },
  { name: "Diseño",          left: 14.2, width: 3.8 },
  { name: "Disposición",     left: 18.6, width: 5.4 },
  { name: "Referencias",     left: 24.8, width: 5.4 },
  { name: "Correspondencia", left: 31.0, width: 8.0 },
  { name: "Revisar",         left: 39.8, width: 4.0 },
  { name: "Vista",           left: 44.4, width: 3.4 },
];
const TAB_TOP = 30;
const TAB_HEIGHT = 26;

/** Inicio formatting hotspots */
function cmd(c: string, v?: string) {
  document.execCommand(c, false, v);
}
const ROW1_TOP = 56;
const ROW1_HEIGHT = 20;
const ROW2_TOP = 78;
const ROW2_HEIGHT = 20;

const INICIO_HOTSPOTS = [
  { left: 27.0, top: ROW1_TOP, width: 1.8, height: ROW1_HEIGHT, fn: () => cmd("removeFormat"),       label: "Borrar formato" },
  { left: 7.0,  top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("bold"),                label: "Negrita" },
  { left: 8.8,  top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("italic"),              label: "Cursiva" },
  { left: 10.6, top: ROW2_TOP, width: 2.0, height: ROW2_HEIGHT, fn: () => cmd("underline"),           label: "Subrayar" },
  { left: 12.8, top: ROW2_TOP, width: 1.8, height: ROW2_HEIGHT, fn: () => cmd("strikeThrough"),       label: "Tachado" },
  { left: 14.8, top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("subscript"),           label: "Subíndice" },
  { left: 16.5, top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("superscript"),         label: "Superíndice" },
  { left: 29.7, top: ROW1_TOP, width: 2.4, height: ROW1_HEIGHT, fn: () => cmd("insertUnorderedList"), label: "Viñetas" },
  { left: 32.3, top: ROW1_TOP, width: 2.4, height: ROW1_HEIGHT, fn: () => cmd("insertOrderedList"),   label: "Numeración" },
  { left: 36.9, top: ROW1_TOP, width: 1.8, height: ROW1_HEIGHT, fn: () => cmd("outdent"),             label: "Reducir sangría" },
  { left: 38.8, top: ROW1_TOP, width: 1.8, height: ROW1_HEIGHT, fn: () => cmd("indent"),              label: "Aumentar sangría" },
  { left: 29.7, top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("justifyLeft"),         label: "Alinear izquierda" },
  { left: 31.4, top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("justifyCenter"),       label: "Centrar" },
  { left: 33.1, top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("justifyRight"),        label: "Alinear derecha" },
  { left: 34.8, top: ROW2_TOP, width: 1.6, height: ROW2_HEIGHT, fn: () => cmd("justifyFull"),         label: "Justificar" },
  { left: 50.8, top: 53, width: 4.6, height: 44, fn: () => cmd("formatBlock", "<P>"),  label: "Normal" },
  { left: 55.6, top: 53, width: 4.6, height: 44, fn: () => cmd("formatBlock", "<P>"),  label: "Sin espaciado" },
  { left: 60.4, top: 53, width: 4.6, height: 44, fn: () => cmd("formatBlock", "<H1>"), label: "Título 1" },
  { left: 65.2, top: 53, width: 4.6, height: 44, fn: () => cmd("formatBlock", "<H2>"), label: "Título 2" },
];

const QAT_TOP = 4;
const QAT_HEIGHT = 22;
const QAT_HOTSPOTS = [
  { left: 13.4, top: QAT_TOP, width: 1.8, height: QAT_HEIGHT, fn: () => cmd("undo"),     label: "Deshacer" },
  { left: 15.6, top: QAT_TOP, width: 1.8, height: QAT_HEIGHT, fn: () => cmd("redo"),     label: "Rehacer" },
  { left: 17.8, top: QAT_TOP, width: 1.8, height: QAT_HEIGHT, fn: () => window.print(),  label: "Imprimir" },
];

const pct = (n: number) => `${n}%`;

export function WordChrome({ activeTab, onTabChange }: WordChromeProps) {
  const [debug, setDebug] = useState(false);
  const [click, setClick] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setDebug(new URLSearchParams(window.location.search).has("debug"));
    }
  }, []);

  function recordClick(e: ReactMouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = +(((e.clientX - rect.left) / rect.width) * 100).toFixed(2);
    const y = +(((e.clientY - rect.top) / rect.height) * 100).toFixed(2);
    setClick({ x, y });
    console.log(`%c click → left: ${x}, top: ${y}`, "background:#fef08a;color:#000;padding:2px 6px;border-radius:3px;font-weight:600");
  }

  const src = IMAGE_MAP[activeTab] ?? IMAGE_MAP.Inicio;
  const dims = IMAGE_DIMS[activeTab] ?? IMAGE_DIMS.Inicio;
  const isInicio = activeTab === "Inicio";

  /* No hover/active background in real mode — keeps the chrome native-looking. */
  const realBtn = "absolute cursor-pointer";
  const debugBtn = (border: string, bg: string, text: string) =>
    `absolute ${border} ${bg} ${text} text-[9px] font-semibold flex items-center justify-center pointer-events-none overflow-hidden text-center leading-tight`;

  return (
    <div className="relative shrink-0 bg-white select-none">
      <Image
        src={src}
        alt={`Cinta de ${activeTab}`}
        width={dims.w}
        height={dims.h}
        priority
        quality={100}
        sizes="100vw"
        className="block w-full h-auto select-none"
        style={{ imageRendering: "auto" }}
        draggable={false}
      />

      {TAB_HOTSPOTS.map((t) => (
        <button
          key={t.name}
          onClick={debug ? undefined : () => onTabChange(t.name)}
          title={t.name}
          aria-label={t.name}
          className={debug
            ? debugBtn("border-2 border-red-500/80", "bg-red-500/15", "text-red-800")
            : realBtn
          }
          style={{ left: pct(t.left), top: pct(TAB_TOP), width: pct(t.width), height: pct(TAB_HEIGHT) }}
        >
          {debug ? t.name : null}
        </button>
      ))}

      {QAT_HOTSPOTS.map((h, i) => (
        <button
          key={`qat-${i}`}
          onClick={debug ? undefined : h.fn}
          onMouseDown={debug ? undefined : (e) => e.preventDefault() /* keep doc selection so undo/redo apply to doc */}
          title={h.label}
          aria-label={h.label}
          className={debug
            ? debugBtn("border-2 border-purple-500/80", "bg-purple-500/15", "text-purple-800")
            : realBtn
          }
          style={{ left: pct(h.left), top: pct(h.top), width: pct(h.width), height: pct(h.height) }}
        >
          {debug ? h.label : null}
        </button>
      ))}

      {isInicio && INICIO_HOTSPOTS.map((h, i) => (
        <button
          key={`inicio-${i}`}
          onClick={debug ? undefined : h.fn}
          onMouseDown={debug ? undefined : (e) => e.preventDefault()}
          title={h.label}
          aria-label={h.label}
          className={debug
            ? debugBtn("border-2 border-blue-500/80", "bg-blue-500/15", "text-blue-800")
            : realBtn
          }
          style={{ left: pct(h.left), top: pct(h.top), width: pct(h.width), height: pct(h.height) }}
        >
          {debug ? h.label : null}
        </button>
      ))}

      {debug && (
        <>
          <div className="absolute inset-0 cursor-crosshair z-10" onClick={recordClick} />
          {click && (
            <div
              className="absolute z-20 px-2 py-0.5 bg-yellow-300 text-black text-[10px] font-mono rounded shadow pointer-events-none whitespace-nowrap"
              style={{ left: `calc(${click.x}% + 6px)`, top: `calc(${click.y}% + 6px)` }}
            >
              {click.x}%, {click.y}%
            </div>
          )}
          <div className="absolute top-1 right-1 z-30 bg-black/80 text-white px-2 py-1 rounded text-[10px] font-mono">
            DEBUG · click cualquier punto para ver % · también en consola
          </div>
        </>
      )}
    </div>
  );
}
