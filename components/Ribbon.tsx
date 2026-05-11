"use client";

import { Inicio } from "./ribbons/Inicio";
import { Insertar } from "./ribbons/Insertar";
import { Dibujar } from "./ribbons/Dibujar";
import { Diseno } from "./ribbons/Diseno";
import { Disposicion } from "./ribbons/Disposicion";
import { Referencias } from "./ribbons/Referencias";
import { Correspondencia } from "./ribbons/Correspondencia";
import { Revisar } from "./ribbons/Revisar";
import { Vista } from "./ribbons/Vista";

interface RibbonProps {
  active: string;
}

export function Ribbon({ active }: RibbonProps) {
  switch (active) {
    case "Insertar": return <Insertar />;
    case "Dibujar": return <Dibujar />;
    case "Diseño": return <Diseno />;
    case "Disposición": return <Disposicion />;
    case "Referencias": return <Referencias />;
    case "Correspondencia": return <Correspondencia />;
    case "Revisar": return <Revisar />;
    case "Vista": return <Vista />;
    case "Inicio":
    default:
      return <Inicio />;
  }
}
