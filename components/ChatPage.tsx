"use client";

import {
  useEffect,
  useRef,
  type KeyboardEvent,
  type ClipboardEvent,
  type DragEvent,
} from "react";

type Message = { role: "user" | "assistant"; content: string };

function escapeHTML(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Página 3 — blank Word page that quietly talks to Claude.
 *
 * Behaviour:
 * - Looks identical to pages 1 & 2 (no chat UI, no header, no bubbles).
 * - User types anywhere, presses Enter at end of a paragraph.
 * - The text the user has typed since the last Enter is sent to Claude.
 * - Response is inserted in place, in the same body style as user's text,
 *   so it can be copy-pasted directly.
 */
export function ChatPage() {
  const editorRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<Message[]>([]);
  const userBufferRef = useRef<string>("");
  const busyRef = useRef(false);
  const ignoreInputRef = useRef(false);

  /* ── Same Word-like handlers as DocPage ──────────────────────────── */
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

  /* ── Claude integration ──────────────────────────────────────────── */
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) return;

    function send(userText: string) {
      busyRef.current = true;

      const placeholderId = `c-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 6)}`;
      // Two <br>s with a tiny placeholder between → cursor ends up after, ready
      // for the next question once Claude replaces the placeholder with the
      // response text.
      const placeholderHTML = `<br><span id="${placeholderId}" style="color:#cfcfcf;">…</span><br>`;

      ignoreInputRef.current = true;
      document.execCommand("insertHTML", false, placeholderHTML);
      ignoreInputRef.current = false;

      const history: Message[] = [
        ...historyRef.current,
        { role: "user", content: userText },
      ];

      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      })
        .then(async (r) => {
          const data = await r.json();
          if (!r.ok) throw new Error(data.error || `HTTP ${r.status}`);
          return data as { text: string };
        })
        .then((data) => {
          const placeholder = document.getElementById(placeholderId);
          if (!placeholder) return;
          const responseText = data.text || "";
          // Plain text → preserve newlines as <br>, escape HTML, keep doc style
          const responseHTML = responseText
            .split("\n")
            .map((l) => escapeHTML(l) || "&nbsp;")
            .join("<br>");
          placeholder.outerHTML = responseHTML;
          historyRef.current = [
            ...history,
            { role: "assistant", content: responseText },
          ];
        })
        .catch((err: Error) => {
          const placeholder = document.getElementById(placeholderId);
          if (placeholder) {
            placeholder.textContent = `[Error: ${err.message}]`;
            placeholder.style.color = "#c40000";
            placeholder.removeAttribute("id");
          }
        })
        .finally(() => {
          busyRef.current = false;
        });
    }

    function onBeforeInput(ev: Event) {
      if (ignoreInputRef.current) return;
      const e = ev as InputEvent;
      const t = e.inputType;

      if ((t === "insertText" || t === "insertCompositionText") && e.data != null) {
        userBufferRef.current += e.data;
      } else if (t === "deleteContentBackward") {
        userBufferRef.current = userBufferRef.current.slice(0, -1);
      } else if (t === "insertFromPaste") {
        const text = e.dataTransfer?.getData("text/plain") ?? "";
        userBufferRef.current += text;
      } else if (t === "insertLineBreak") {
        userBufferRef.current += "\n";
      } else if (t === "insertParagraph") {
        const userText = userBufferRef.current.trim();
        userBufferRef.current = "";
        if (userText && !busyRef.current) {
          e.preventDefault();
          send(userText);
        }
      }
    }

    editor.addEventListener("beforeinput", onBeforeInput);
    return () => editor.removeEventListener("beforeinput", onBeforeInput);
  }, []);

  return (
    <div
      className="relative mx-auto bg-word-page shadow-page"
      style={{ width: 816, minHeight: 1056 }}
    >
      <div
        ref={editorRef}
        className="doc-canvas"
        style={{
          padding: "96px 96px 96px 96px",
          minHeight: 1056,
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: '11pt',
        }}
        contentEditable
        suppressContentEditableWarning
        data-placeholder=""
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
