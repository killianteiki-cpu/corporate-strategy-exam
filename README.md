# Corporate Strategy Exam — Word Editor + Claude Tutor

Editor de documento estilo Microsoft Word con un tutor de IA integrado en la última página. Escribes una pregunta, pulsas Enter, y Claude te devuelve una respuesta tipo redacción ESADE-A+ directamente en el documento, lista para copy-paste.

## Qué hace

- **3 (o más) páginas tipo Word**: dos para escribir/pegar plantillas o borradores, una última con el tutor IA.
- **Auto-paginación**: pegas un texto largo y el contenido se reparte en páginas nuevas automáticamente.
- **Tutor IA discreto**: escribes en la última página, Enter, Claude responde en línea sin interfaz de chat. La respuesta llega como texto plano con bullets, lista para copiar al examen.
- **Estilo redacción ESADE-A+**: apertura directa citando framework, bullets con conectores naturales, evidencia explicada, sin "AI tells" (sin em-dashes, sin "En conclusión", sin "Es importante destacar").
- **Límite de palabras**: por defecto 350. Override en cualquier mensaje con `max words: 200` o `máximo 150 palabras`.
- **Idioma bilingüe**: español por defecto, inglés cuando preguntes en inglés.
- **Compresión inteligente**: si Claude se pasa del límite, segunda llamada de compresión preservando el contenido. Nunca se trunca a mitad de frase.

## Setup (5 minutos)

### 1. Clonar e instalar

```bash
git clone https://github.com/killianteiki-cpu/corporate-strategy-exam.git
cd corporate-strategy-exam
npm install
```

### 2. Conseguir tu API key de Anthropic

1. Ve a https://console.anthropic.com/settings/keys
2. Registra cuenta (necesitas saldo, ~$5 USD aguantan cientos de preguntas con cache)
3. Crea una nueva API key, cópiala

### 3. Configurar tu API key

```bash
cp .env.local.example .env.local
```

Abre `.env.local` y reemplaza la cadena de `X` por tu API key real (la que copiaste del dashboard de Anthropic, empieza por `sk-ant-`).

### 4. Cargar tu propia teoría

El archivo `lib/theory.md` viene con apuntes de Corporate Strategy (Sessions 1-12) de ejemplo. **Reemplázalos por tus propios apuntes** en formato Markdown:

```markdown
# Asignatura — [Tu materia]

## Tema 1 — Título
### 1.1 Concepto X
Definición...
Ejemplo...

## Tema 2 — Título
...
```

Sirve cualquier .md, hasta ~150k caracteres (~38k tokens). El sistema usa prompt caching de Anthropic así que aunque la teoría sea grande, solo se procesa una vez cada 5 minutos.

### 5. Arrancar

```bash
npm run dev
```

Abre http://localhost:3000

## Cómo usar

1. **Páginas 1 y 2**: escribe o pega como en cualquier Word. Auto-paginación crea páginas nuevas si pegas texto largo.
2. **Última página**: escribe tu pregunta, Enter. Claude responde inline en texto plano.
3. **Selecciona la respuesta de Claude → Cmd+C → pega en las páginas 1-2** para tu redacción final.

### Comandos útiles dentro del mensaje a Claude

```
qué es parenting advantage
→ default 350 palabras, en español

what is the BCG matrix. max words: 150
→ 150 palabras, en inglés (detecta idioma)

aplica las 4 lógicas de corporate strategy al caso Puig. máximo 500 palabras
→ 500 palabras, en español
```

### Patrón ganador para examen

```
Caso: [pega el enunciado del profe, 4-6 líneas con datos clave]
Pregunta: [la pregunta literal del examen]
max words: 350
```

Cuanto más cite literal del enunciado le des (cifras, fechas, declaraciones), más evidencia tendrá Claude para anclar la respuesta sin inventar.

## Atajos de teclado en el editor

| Atajo | Acción |
|---|---|
| ⌘B / ⌘I / ⌘U | Negrita / Cursiva / Subrayar |
| ⌘C / ⌘X / ⌘V | Copiar / Cortar / Pegar |
| ⌘Z / ⇧⌘Z | Deshacer / Rehacer |
| ⌘A | Seleccionar todo (dentro de una página) |
| Tab | Tab real (no salta foco) |
| ⌘+ / ⌘- / ⌘0 | Zoom in / out / reset (solo del documento, no del ribbon) |
| Enter (última página) | Envía pregunta a Claude |
| ⇧Enter (última página) | Salto de línea sin enviar |

## Deploy a Vercel (URL pública)

```bash
npm i -g vercel  # primera vez
vercel           # linkea proyecto
vercel --prod    # deploy producción
```

Después en el dashboard de Vercel:
1. Settings → Environment Variables
2. Añade `ANTHROPIC_API_KEY` con tu key
3. (Opcional) `ANTHROPIC_MODEL`
4. Redeploy

URL pública quedará tipo `https://tu-proyecto.vercel.app`.

## Estructura del proyecto

```
.
├── app/
│   ├── page.tsx              UI principal (chrome + páginas + chat)
│   ├── layout.tsx
│   ├── globals.css           Estilos Word-like
│   └── api/chat/route.ts     Endpoint a Claude (parsea max words, compresión)
├── components/
│   ├── WordChrome.tsx        Cinta de Word (imagen + hotspots clickables)
│   ├── StatusBar.tsx         Barra inferior
│   ├── Document.tsx          Páginas auto-paginadas
│   └── ChatPage.tsx          Última página (tutor IA discreto)
├── lib/
│   ├── system-prompt.ts      Reglas de estilo + idioma + word limit
│   └── theory.md             ← TUS APUNTES van aquí
├── public/
│   └── ribbons/              Screenshots del chrome de Word
└── .env.local                ← TU API KEY (gitignored)
```

## Stack

- Next.js 16 + React 18 + TypeScript
- Tailwind CSS
- Anthropic SDK (`@anthropic-ai/sdk`)
- Modelo: Claude Sonnet 4.5 por defecto

## Coste estimado

Con cache hit (segunda pregunta en adelante dentro de 5 min):
- ~$0.005 por respuesta normal
- ~$0.010 por respuesta con compresión (cuando Claude se pasa del límite y se hace segunda llamada)

Los primeros $5 USD de saldo te dan ~500-800 preguntas.

## Privacidad

- Tu API key se queda en `.env.local` (gitignored, nunca sube a git)
- Las conversaciones van directamente Anthropic ↔ tu servidor (Vercel/local), no pasan por nadie más
- Anthropic no entrena con tu input por defecto si usas la API directa
- Tu teoría en `lib/theory.md` se queda en tu máquina (y en tu deploy)

## Cambiar el modelo

En `.env.local`:
```
ANTHROPIC_MODEL=claude-opus-4-7   # más potente, más caro
ANTHROPIC_MODEL=claude-sonnet-4-5 # default, balance
ANTHROPIC_MODEL=claude-haiku-4-5  # más rápido, más barato
```

## Troubleshooting

**"ANTHROPIC_API_KEY no está configurada"** → No has hecho `cp .env.local.example .env.local` o no has rellenado la key.

**"Error 401 Unauthorized"** → Tu API key es incorrecta o no tiene saldo. Revisa en https://console.anthropic.com.

**Claude responde en inglés cuando quiero español** → Tu mensaje tiene mayoritariamente palabras en inglés. Escribe la pregunta en español natural.

**Respuesta se pasa de palabras** → El sistema tiene compresión automática si supera 5% del límite. Si aun así pasa, abre issue.

**No funcionan los botones de la cinta de Word** → Son una imagen con hotspots transparentes calibrados a posiciones aproximadas. Las pestañas (Inicio/Insertar/etc.) cambian la imagen visualmente. Los botones de formato (N/K/S/etc.) ejecutan execCommand en el documento.

---

Hecho con Claude Code. Si lo mejoras, PR welcome.
