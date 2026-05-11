import Anthropic from "@anthropic-ai/sdk";
import { SYSTEM_PROMPT } from "@/lib/system-prompt";

export const runtime = "nodejs";
// Allow up to ~60s for slower responses on Vercel.
export const maxDuration = 60;

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";

const DEFAULT_WORD_LIMIT = 350;
// Generous multiplier so token cap NEVER truncates mid-sentence even if
// Claude slightly overshoots the word limit. The system prompt enforces the
// real word limit; this is just a safety net.
const TOKENS_PER_WORD_ES = 3.5;
const TOKEN_BUDGET_FLOOR = 300;
const TOKEN_BUDGET_CEILING = 4096;

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

/**
 * Extract a user-specified word limit from the latest user message.
 * Falls back to DEFAULT_WORD_LIMIT if nothing matches.
 */
function extractMaxWords(text: string): number {
  const patterns: RegExp[] = [
    /\bmax\s*words?\s*[:=]?\s*(\d{2,4})\b/i,
    /\bmax\s*palabras?\s*[:=]?\s*(\d{2,4})\b/i,
    /\bm[áa]ximo?\s*(?:de\s*)?(\d{2,4})\s*palabras?\b/i,
    /\b(\d{2,4})\s*words?\s*max\b/i,
    /\b(\d{2,4})\s*palabras?\s*m[áa]x(?:imo)?\b/i,
    /\bl[íi]mite\s*(?:de\s*)?(\d{2,4})\s*palabras?\b/i,
  ];
  for (const re of patterns) {
    const match = text.match(re);
    if (match) {
      const n = parseInt(match[1], 10);
      if (!isNaN(n) && n >= 50 && n <= 3000) return n;
    }
  }
  return DEFAULT_WORD_LIMIT;
}

/**
 * Sanitize Claude's response for the ESADE-A+ style:
 * - KEEP "- " bullet markers (user wants them as structural element)
 * - REMOVE markdown formatting that would render as literal symbols
 *   (**bold**, ## headers, `code`, > blockquotes)
 * - KILL em-dash / en-dash mid-sentence (the #1 AI tell)
 */
function sanitize(text: string): string {
  let out = text;

  // ──── STRIP META-COMMENTARY PREAMBLE (Claude leaking internal reasoning) ────
  // These lines occasionally leak from the system prompt's internal protocol.
  out = out.replace(/^.*\bidioma\s+detectado\b.*$/gim, "");
  out = out.replace(/^.*\bidioma\s+de\s+la\s+pregunta\b.*$/gim, "");
  out = out.replace(/^.*\bl[íi]mite\s+(?:de\s+)?palabras?\b.*$/gim, "");
  out = out.replace(/^.*\bmax\s+words?\s*[:=].*$/gim, "");
  out = out.replace(/^antes\s+de\s+(?:redactar|responder|empezar|escribir)\b.*$/gim, "");
  out = out.replace(/^aqu[íi]\s+(?:tienes|est[áa]|va)\b.*$/gim, "");
  out = out.replace(/^voy\s+a\s+(?:estructurar|responder|redactar|analizar)\b.*$/gim, "");
  // Standalone horizontal rules and box-drawing separators
  out = out.replace(/^[-_=─═]{3,}\s*$/gm, "");
  // Leftover blank lines after stripping
  out = out.replace(/^\n+/, "");

  // Remove **bold** / __bold__ but keep content
  out = out.replace(/\*\*([^*\n]+?)\*\*/g, "$1");
  out = out.replace(/__([^_\n]+?)__/g, "$1");

  // Remove *italic* / _italic_ (single-delim, only clean pairs)
  out = out.replace(/(?<![*\w])\*([^*\n]+?)\*(?!\*)/g, "$1");
  out = out.replace(/(?<![_\w])_([^_\n]+?)_(?!_)/g, "$1");

  // Strip heading marks: # X, ## X, ### X …
  out = out.replace(/^#{1,6}\s+/gm, "");

  // Normalize bullet markers: "* X" / "+ X" → "- X" (keep as bullets)
  out = out.replace(/^(\s*)[*+](\s+)/gm, "$1-$2");

  // Code fences → keep inner
  out = out.replace(/```[\w]*\n?([\s\S]*?)\n?```/g, "$1");

  // Inline code `X` → X
  out = out.replace(/`([^`\n]+?)`/g, "$1");

  // Blockquote markers > X → X
  out = out.replace(/^>\s+/gm, "");

  // ──── KILL THE AI TELL: em-dash / en-dash mid-sentence ────
  // Pattern "word — word" or "word – word" → "word, word"
  out = out.replace(/(\S)\s*[—–]\s*(\S)/g, "$1, $2");
  // Any leftover standalone em/en-dash → regular dash
  out = out.replace(/[—–]/g, "-");

  // Collapse 3+ consecutive blank lines → 2 (max one empty line between blocks)
  out = out.replace(/\n{3,}/g, "\n\n");

  // Trim trailing whitespace per line
  out = out.split("\n").map((l) => l.trimEnd()).join("\n").trim();

  return out;
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "ANTHROPIC_API_KEY no está configurada en el servidor." },
      { status: 500 },
    );
  }

  let body: { messages?: IncomingMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Cuerpo de la petición inválido." }, { status: 400 });
  }

  const messages = body.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Faltan mensajes." }, { status: 400 });
  }

  const sanitized = messages
    .filter((m) => m && typeof m.content === "string" && (m.role === "user" || m.role === "assistant"))
    .map((m) => ({ role: m.role, content: m.content }));

  // Read word limit from the latest user message
  const lastUserMsg = [...sanitized].reverse().find((m) => m.role === "user");
  const maxWords = lastUserMsg ? extractMaxWords(lastUserMsg.content) : DEFAULT_WORD_LIMIT;

  // Token cap is generous (×3.5 + 200) so the API never truncates mid-sentence
  // even if Claude overshoots word count. Word adherence is enforced by the
  // dynamic system block below.
  const maxTokensForLimit = Math.min(
    TOKEN_BUDGET_CEILING,
    Math.max(TOKEN_BUDGET_FLOOR, Math.ceil(maxWords * TOKENS_PER_WORD_ES) + 200),
  );

  // Dynamic per-call instructions — NOT cached so they change with each call's
  // word target without invalidating the big cached system prompt above.
  const bulletCount = Math.min(6, Math.max(2, Math.floor((maxWords - 60) / 70)));
  const wordsPerBullet = Math.max(30, Math.floor((maxWords - 60) / bulletCount));
  const targetLow = Math.floor(maxWords * 0.88);
  const targetHigh = Math.floor(maxWords * 0.96);
  const callInstructions = [
    "═══════════════════════════════════════════════════════════════",
    `LÍMITE ESTRICTO PARA ESTA RESPUESTA: ${maxWords} PALABRAS`,
    "═══════════════════════════════════════════════════════════════",
    "",
    `Tu output TOTAL no puede superar ${maxWords} palabras. Regla inviolable.`,
    "",
    "DISTRIBUCIÓN SUGERIDA:",
    "- Opener (tesis + framework): 30-40 palabras.",
    `- ${bulletCount} bullets de ~${wordsPerBullet} palabras cada uno.`,
    "- Cierre breve opcional si queda espacio.",
    "",
    "Si la pregunta pide cubrir más dimensiones de las que caben:",
    `- Elige las ${bulletCount} más importantes.`,
    "- Omite las secundarias. NO intentes cubrir todo.",
    "- COMPRIMIR > TRUNCAR. Decir lo esencial en menos palabras siempre.",
    "",
    `OBJETIVO: ${targetLow}-${targetHigh} palabras (apunta a quedar por debajo del techo).`,
    `TECHO ABSOLUTO: ${maxWords}. Si superas, has fallado la tarea.`,
    "",
    "Cuenta palabras conforme escribes. Si en el bullet 3 ya llevas 280 palabras y el límite es 350, cierra con un bullet final tight, no metas un cuarto largo.",
  ].join("\n");

  const client = new Anthropic();

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: maxTokensForLimit,
      temperature: 0.3,
      // First system block: cached static prompt (theory + style rules).
      // Second system block: dynamic per-call constraints (word limit, distribution).
      system: [
        {
          type: "text",
          text: SYSTEM_PROMPT,
          cache_control: { type: "ephemeral" },
        },
        {
          type: "text",
          text: callInstructions,
        },
      ],
      messages: sanitized,
    });

    const rawText = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    let text = sanitize(rawText);
    let wordCount = text.split(/\s+/).filter(Boolean).length;
    let compressed = false;

    // If Claude overshoots word limit by >5%, run a compression pass.
    // This preserves all content (the user wants summarized info, not truncated).
    const OVERSHOOT_TOLERANCE = 1.05;
    if (wordCount > maxWords * OVERSHOOT_TOLERANCE) {
      try {
        const compressionResponse = await client.messages.create({
          model: MODEL,
          max_tokens: Math.ceil(maxWords * TOKENS_PER_WORD_ES) + 200,
          temperature: 0.2,
          system: [{
            type: "text",
            text: [
              `Recibes un texto. Tu tarea: comprimirlo a un MÁXIMO de ${maxWords} palabras.`,
              "",
              "REGLAS:",
              "- Preserva TODOS los puntos clave, marcos teóricos citados, datos concretos (cifras, marcas, fechas).",
              "- Mantén la estructura de bullets con guion al inicio de línea.",
              "- Mantén el estilo ESADE-A+: conectores naturales, sin AI tells (sin em-dashes, sin 'Es importante destacar', sin 'En conclusión').",
              "- Idioma: el mismo que el texto original.",
              "- Comprimir = condensar cada frase, eliminar redundancias, omitir ejemplos secundarios. NO truncar.",
              `- Objetivo: ${Math.floor(maxWords * 0.92)}-${Math.floor(maxWords * 0.98)} palabras. Techo absoluto: ${maxWords}.`,
              "",
              "OUTPUT: solo el texto comprimido. Sin preamble, sin 'Aquí tienes', sin meta-comentario. Empieza directamente con la primera frase del texto comprimido.",
            ].join("\n"),
          }],
          messages: [
            { role: "user", content: text },
          ],
        });

        const compressedRaw = compressionResponse.content
          .filter((b): b is Anthropic.TextBlock => b.type === "text")
          .map((b) => b.text)
          .join("\n")
          .trim();

        const compressedClean = sanitize(compressedRaw);
        const compressedWords = compressedClean.split(/\s+/).filter(Boolean).length;

        // Only swap if compression actually shrunk the text meaningfully
        if (compressedWords > 0 && compressedWords < wordCount) {
          text = compressedClean;
          wordCount = compressedWords;
          compressed = true;
        }
      } catch {
        // Compression failed; keep original text
      }
    }

    return Response.json({
      text,
      usage: response.usage,
      model: response.model,
      maxWordsApplied: maxWords,
      wordCount,
      compressed,
    });
  } catch (err: any) {
    const status = err?.status ?? 500;
    const message =
      err?.error?.error?.message ||
      err?.message ||
      "Error llamando a la API de Anthropic.";
    return Response.json({ error: message }, { status });
  }
}
