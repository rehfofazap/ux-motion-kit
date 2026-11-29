// tools/servidor.mjs — servidor local sem dependências / zero-dependency local server
// PT: `npm start` (ou `node tools/servidor.mjs`) e abra http://127.0.0.1:5173
// EN: `npm start` (or `node tools/servidor.mjs`) then open http://127.0.0.1:5173
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const RAIZ = resolve(import.meta.dirname, "..");
const PORTA = Number(process.env.PORT) || 5173;
const TIPOS = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".md": "text/plain; charset=utf-8",
};

createServer(async (req, res) => {
  try {
    let caminho = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let arq = normalize(join(RAIZ, caminho));
    if (!arq.startsWith(RAIZ)) { res.writeHead(403).end(); return; } // não sai da pasta / stay inside the folder
    if ((await stat(arq)).isDirectory()) arq = join(arq, "index.html");
    const corpo = await readFile(arq);
    res.writeHead(200, { "Content-Type": TIPOS[extname(arq)] || "application/octet-stream", "Cache-Control": "no-store" });
    res.end(corpo);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 · não encontrado / not found");
  }
}).listen(PORTA, "127.0.0.1", () => console.log(`UX Motion Kit →http://127.0.0.1:${PORTA}`));
