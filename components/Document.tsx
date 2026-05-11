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
 * Auto-paginated document: starts with 2 pages, grows as content overflows.
 * Each page is a fixed-height contentEditable div. When a page's scrollHeight
 * exceeds PAGE_HEIGHT, the last child node is moved to the next page (creating
 * a new page if needed). When you delete and a page becomes underfilled, the
 * next page's first child is pulled back.
 */
export function Document() {
  const [pageCount, setPageCount] = useState(MIN_PAGES);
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
        // Single child still overflowing — can't split, accept overflow
        if (page.childNodes.length === 1) break;

        const nextPage = pages[i + 1];
        if (!nextPage) {
          // Need a new page — bail, will retry after re-render
          isPaginatingRef.current = false;
          setPageCount((c) => c + 1);
          restoreSelection(saved);
          return;
        }
        const before = page.scrollHeight;
        nextPage.insertBefore(lastChild, nextPage.firstChild);
        if (page.scrollHeight >= before) break; // move didn't help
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

    // Trim trailing empty pages, keeping at least MIN_PAGES
    let newCount = pages.length;
    while (
      newCount > MIN_PAGES &&
      pages[newCount - 1] &&
      pages[newCount - 1].childNodes.length === 0
    ) {
      newCount--;
    }
    if (newCount !== pages.length) {
      setPageCount(newCount);
    }

    restoreSelection(saved);
    isPaginatingRef.current = false;
  }, []);

  // Re-paginate after page count changes
  useEffect(() => {
    requestAnimationFrame(paginate);
  }, [pageCount, paginate]);

  /* ── Word-like handlers (same as DocPage) ───────────────────── */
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
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      document.execCommand("insertText", false, "\t");
    }
  }
  function onPaste(e: ClipboardEvent<HTMLDivElement>) {
    const items = e.clipboardData?.items;
    if (items) {
      for (let k = 0; k < items.length; k++) {
        const item = items[k];
        if (item.type.startsWith("image/")) {
          e.preventDefault();
          const file = item.getAsFile();
          if (file) insertImageFromFile(file);
          requestAnimationFrame(paginate);
          return;
        }
      }
    }
    setTimeout(paginate, 0);
  }
  function onDrop(e: DragEvent<HTMLDivElement>) {
    const files = e.dataTransfer?.files;
    if (!files || files.length === 0) return;
    for (let k = 0; k < files.length; k++) {
      const file = files[k];
      if (file.type.startsWith("image/")) {
        e.preventDefault();
        insertImageFromFile(file);
        requestAnimationFrame(paginate);
        return;
      }
    }
  }
  function onDragOver(e: DragEvent<HTMLDivElement>) {
    if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
  }
  function onInput(e: React.FormEvent<HTMLDivElement>) {
    // Paginate only if this page overflows or any later page might need pull-back
    const t = e.currentTarget;
    if (t.scrollHeight > PAGE_HEIGHT) {
      paginate();
    } else {
      // Lighter: only pull-back check via paginate
      requestAnimationFrame(paginate);
    }
  }

  /* ── Render ─────────────────────────────────────────────────── */
  return (
    <>
      {Array.from({ length: pageCount }, (_, i) => (
        <div key={i}>
          {i > 0 && <div className="page-gap" />}
          <div
            className="relative mx-auto bg-word-page shadow-page"
            style={{ width: 816, height: PAGE_HEIGHT }}
          >
            <div
              ref={(el) => { pageRefs.current[i] = el; }}
              className="doc-canvas"
              style={{
                padding: `${PAGE_MARGIN}px`,
                height: "100%",
                overflow: "hidden",
                boxSizing: "border-box",
              }}
              contentEditable
              suppressContentEditableWarning
              data-placeholder=""
              onKeyDown={onKeyDown}
              onPaste={onPaste}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onInput={onInput}
              spellCheck
              autoCorrect="on"
              autoCapitalize="sentences"
            />
          </div>
        </div>
      ))}
    </>
  );
}
