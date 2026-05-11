"use client";

import { useRef, KeyboardEvent, ClipboardEvent, DragEvent } from "react";

interface DocPageProps {
  placeholder?: string;
}

/**
 * Letter-sized (8.5"×11" = 816×1056px) editable page.
 * contentEditable already gives you: type, select, cut/copy/paste, undo/redo,
 * ⌘B/⌘I/⌘U, ⌘A, right-click menu, drag-to-select, formatted paste from Word/Docs.
 * On top of that we add: Tab insertion, ⌘S suppression, image paste, image drop.
 */
export function DocPage({ placeholder }: DocPageProps) {
  const ref = useRef<HTMLDivElement>(null);

  function insertImageFromFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const html = `<img src="${dataUrl}" style="max-width:100%;display:block;margin:6pt 0;" />`;
      document.execCommand("insertHTML", false, html);
    };
    reader.readAsDataURL(file);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    // ⌘S → suppress browser's "Save Page As"
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      return;
    }
    // Tab → real tab character (Word behavior)
    if (e.key === "Tab") {
      e.preventDefault();
      document.execCommand("insertText", false, "\t");
      return;
    }
  }

  function onPaste(e: ClipboardEvent<HTMLDivElement>) {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.type.startsWith("image/")) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) insertImageFromFile(file);
        return;
      }
    }
    // Plain text / HTML paste → let the browser handle (preserves Word formatting)
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    const files = e.dataTransfer?.files;
    if (!files || files.length === 0) return;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith("image/")) {
        e.preventDefault();
        insertImageFromFile(file);
        return;
      }
    }
  }

  function onDragOver(e: DragEvent<HTMLDivElement>) {
    if (e.dataTransfer?.types.includes("Files")) {
      e.preventDefault();
    }
  }

  return (
    <div
      className="relative mx-auto bg-word-page shadow-page"
      style={{ width: 816, minHeight: 1056 }}
    >
      <div
        ref={ref}
        className="doc-canvas"
        style={{ padding: "96px 96px 96px 96px", minHeight: 1056 }}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder ?? ""}
        onKeyDown={onKeyDown}
        onPaste={onPaste}
        onDrop={onDrop}
        onDragOver={onDragOver}
        spellCheck
        autoCorrect="on"
        autoCapitalize="sentences"
      />
    </div>
  );
}
