"use client";

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  type KeyboardEvent,
  type ClipboardEvent,
  type DragEvent,
} from "react";

const PAGE_HEIGHT = 1056;  // 8.5"×11" at 96dpi → fixed
const PAGE_MARGIN = 96;    // 1" all around
const MIN_PAGES = 2;

/**
 * Auto-paginated document with full-bleed image paste:
 * - Default: paginated contentEditable pages, text flows across pages.
 * - Paste/drop an image → it fills the ENTIRE page (816×1056, no padding,
 *   no margins) as a background. The contentEditable stays on top so you
 *   can still type over the template if needed.
 */
export function Document() {
  const [pageCount, setPageCount] = useState(MIN_PAGES);
  // Per-page full-bleed background images (data URLs). Keyed by page index.
  const [pageBackgrounds, setPageBackgrounds] = useState<Record<number, string>>({});
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const isPaginatingRef = useRef(false);

  /* ── Selection preservation across DOM moves ─────────────────── */
  function saveSelection() {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return null;
    const r = sel.getRangeAt(0);
    return {
      startContainer: r.startContainer,
      startOffset: r.startOffset,
      endContainer: r.endContainer,
      endOffset: r.endOffset,
    };
  }
  function restoreSelection(saved: ReturnType<typeof saveSelection>) {
    if (!saved) return;
    try {
      const sel = window.getSelection();
      const range = document.createRange();
      range.setStart(saved.startContainer, saved.startOffset);
      range.setEnd(saved.endContainer, saved.endOffset);
      sel?.removeAllRanges();
      sel?.addRange(range);
    } catch {
      /* moved-out nodes; ignore */
    }
  }

  /* ── Pagination engine ──────────────────────────────────────── */
  const paginate = useCallback(() => {
    if (isPaginatingRef.current) return;
    isPaginatingRef.current = true;
    const saved = saveSelection();
    const pages = pageRefs.current.filter(Boolean) as HTMLDivElement[];

    // Forward sweep: push overflow forward
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i];
      let safetyCounter = 1000;
      while (page.scrollHeight > PAGE_HEIGHT && safetyCounter-- > 0) {
        const lastChild = page.lastChild;
        if (!lastChild) break;
        if (page.childNodes.length === 1) break;

        const nextPage = pages[i + 1];
        if (!nextPage) {
          isPaginatingRef.current = false;
          setPageCount((c) => c + 1);
          restoreSelection(saved);
          return;
        }
        const before = page.scrollHeight;
        nextPage.insertBefore(lastChild, nextPage.firstChild);
        if (page.scrollHeight >= before) break;
      }
    }

    // Backward sweep: pull content from next page if current has room
    for (let j = 0; j < pages.length - 1; j++) {
      const page = pages[j];
      const next = pages[j + 1];
      let safety = 1000;
      while (next.firstChild && page.scrollHeight <= PAGE_HEIGHT && safety-- > 0) {
        const firstChild = next.firstChild;
        page.appendChild(firstChild);
        if (page.scrollHeight > PAGE_HEIGHT) {
          next.insertBefore(firstChild, next.firstChild);
          break;
        }
      }
    }

    // Trim trailing empty pages (must also have no background image set)
    let newCount = pages.length;
    while (
      newCount > MIN_PAGES &&
      pages[newCount - 1] &&
      pages[newCount - 1].childNodes.length === 0 &&
      !pageBackgrounds[newCount - 1]
    ) {
      newCount--;
    }
    if (newCount !== pages.length) {
      setPageCount(newCount);
    }

    restoreSelection(saved);
    isPaginatingRef.current = false;
  }, [pageBackgrounds]);

  useEffect(() => {
    requestAnimationFrame(paginate);
  }, [pageCount, paginate]);

  /* ── Image as full-page background (template behavior) ───────── */
  function setPageBackgroundFromFile(pageIndex: number, file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPageBackgrounds((prev) => ({ ...prev, [pageIndex]: dataUrl }));
    };
    reader.readAsDataURL(file);
  }
  function removePageBackground(pageIndex: number) {
    setPageBackgrounds((prev) => {
      const n = { ...prev };
      delete n[pageIndex];
      return n;
    });
  }

  /* ── Keyboard / paste / drop handlers ────────────────────────── */
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      document.execCommand("insertText", false, "\t");
    }
  }
  function makeOnPaste(pageIndex: number) {
    return (e: ClipboardEvent<HTMLDivElement>) => {
      const items = e.clipboardData?.items;
      if (items) {
        for (let k = 0; k < items.length; k++) {
          const item = items[k];
          if (item.type.startsWith("image/")) {
            e.preventDefault();
            const file = item.getAsFile();
            if (file) setPageBackgroundFromFile(pageIndex, file);
            return; // image as background → don't run pagination, content unchanged
          }
        }
      }
      // Non-image paste → let browser handle, then paginate
      setTimeout(paginate, 0);
    };
  }
  function makeOnDrop(pageIndex: number) {
    return (e: DragEvent<HTMLDivElement>) => {
      const files = e.dataTransfer?.files;
      if (!files || files.length === 0) return;
      for (let k = 0; k < files.length; k++) {
        const file = files[k];
        if (file.type.startsWith("image/")) {
          e.preventDefault();
          setPageBackgroundFromFile(pageIndex, file);
          return;
        }
      }
    };
  }
  function onDragOver(e: DragEvent<HTMLDivElement>) {
    if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
  }
  function onInput(e: React.FormEvent<HTMLDivElement>) {
    const t = e.currentTarget;
    if (t.scrollHeight > PAGE_HEIGHT) {
      paginate();
    } else {
      requestAnimationFrame(paginate);
    }
  }

  /* ── Render ─────────────────────────────────────────────────── */
  return (
    <>
      {Array.from({ length: pageCount }, (_, i) => {
        const bg = pageBackgrounds[i];
        return (
          <div key={i}>
            {i > 0 && <div className="page-gap" />}
            <div
              className="group relative mx-auto bg-word-page shadow-page overflow-hidden"
              style={{ width: 816, height: PAGE_HEIGHT }}
            >
              {bg && (
                <>
                  {/* Full-bleed background image: fills 816×1056 exactly, no padding */}
                  <img
                    src={bg}
                    alt=""
                    draggable={false}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "fill",
                      zIndex: 0,
                      pointerEvents: "none",
                      userSelect: "none",
                    }}
                  />
                  {/* Remove button (visible on hover over the page) */}
                  <button
                    type="button"
                    onClick={() => removePageBackground(i)}
                    title="Quitar imagen de fondo"
                    aria-label="Quitar imagen de fondo"
                    className="absolute top-2 right-2 z-20 w-6 h-6 flex items-center justify-center rounded-full bg-white/90 border border-word-stroke text-word-ink text-[13px] leading-none opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
                  >
                    ×
                  </button>
                </>
              )}
              <div
                ref={(el) => { pageRefs.current[i] = el; }}
                className="doc-canvas"
                style={{
                  position: "relative",
                  zIndex: 1,
                  padding: `${PAGE_MARGIN}px`,
                  height: "100%",
                  overflow: "hidden",
                  boxSizing: "border-box",
                  // When a background image is present, make the editable area
                  // transparent so the template shows through. User can still type.
                  background: bg ? "transparent" : undefined,
                }}
                contentEditable
                suppressContentEditableWarning
                data-placeholder=""
                onKeyDown={onKeyDown}
                onPaste={makeOnPaste(i)}
                onDrop={makeOnDrop(i)}
                onDragOver={onDragOver}
                onInput={onInput}
                spellCheck
                autoCorrect="on"
                autoCapitalize="sentences"
              />
            </div>
          </div>
        );
      })}
    </>
  );
}
