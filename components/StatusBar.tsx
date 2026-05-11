"use client";

import Image from "next/image";

/**
 * Status bar = user's own screenshot from their licensed Word, served as
 * a single image (Next/Image, AVIF + quality 100). Looks 1:1 with Word.
 */
export function StatusBar() {
  return (
    <div className="relative shrink-0 bg-white select-none border-t border-word-divider">
      <Image
        src="/statusbar.png"
        alt="Barra de estado"
        width={2000}
        height={41}
        priority
        quality={100}
        sizes="100vw"
        className="block w-full h-auto select-none"
        draggable={false}
      />
    </div>
  );
}
