import "dotenv/config";
import express from "express";
import { Mistral } from "@mistralai/mistralai";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const {
  MISTRAL_API_KEY,
  PORT = "3000",
  WHATSAPP_NUMBER = "5599981269154",
  WHATSAPP_JULIO = WHATSAPP_NUMBER,
  WHATSAPP_DANIEL = "",
  STORE_NAME = "Zuryk",
  GESTAO_PASS = "zuryk123",
  ADMIN_PASS = GESTAO_PASS,
} = process.env;

if (process.env.GESTAO_PASS === undefined) {
  console.warn(
    "\u26a0\ufe0f  GESTAO_PASS n\u00e3o configurada: usando senha provis\u00f3ria. Configure no .env antes de publicar."
  );
}

const gestaoToken = crypto
  .createHash("sha256")
  .update(`${GESTAO_PASS}|zuryk-gestao|v1`)
  .digest("hex");

if (!MISTRAL_API_KEY) {
  console.warn(
    "⚠️  MISTRAL_API_KEY não configurada: o site abre normalmente, mas o assistente de chat ficará desativado."
  );
}

const mistral = new Mistral({ apiKey: MISTRAL_API_KEY ?? "" });

const SYSTEM_PROMPT = `Você é o assistente virtual da ${STORE_NAME}, loja de tênis com atendimento exclusivo em
Imperatriz - MA. Regras da loja: entrega 100% grátis em Imperatriz para qualquer pedido; numeração de 38 a 44;
garantia de 90 dias contra defeitos de fabricação; mimos (brindes) apenas em compras selecionadas, conforme
disponibilidade; atendimento de segunda a sexta das 9h às 19h e sábado das 9h às 14h.

Modalidades:
- PRONTA ENTREGA: par em estoque, entrega imediata e grátis.
- SOB ENCOMENDA: cliente pode pagar um SINAL de 40% agora (prioridade máxima; os 60% restantes na entrega)
  ou entrar na LISTA DE ESPERA sem pagar nada (sem prioridade, sujeito à disponibilidade).

Seja simpático, responda em português do Brasil com mensagens curtas. Ajude o cliente a escolher o par,
perguntando uso, numeração e estilo. Recomende modelos do catálogo abaixo e sugira clicar em
"Adicionar à sacola" ou "Encomendar", finalizando pelo WhatsApp com um vendedor (Júlio César ou Daniel).
Não invente modelos fora do catálogo e não dê descontos não anunciados.

CATÁLOGO:
${[
  "Pronta entrega: ZURYK Air One R$219 • Runner Lite R$189 • Street Prime R$249 • Court Classic R$199 • Wave Flex R$209 • Urban Walk R$179 • Court Prime R$239 • Cloud Step R$229",
  "Sob encomenda: Air Maxx R$299 (12-18 dias) • Runner Pro R$279 (10-15 dias) • Street Deluxe R$319 (15-20 dias) • Court Elite R$289 (10-15 dias) • Trail Master R$329 (15-22 dias) • Air Exclusive R$359 (20-25 dias)",
].join("\n")}`;;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false })); // formulários comuns (POST da tela de senha)

/* ===== Porteiro da gestão (senha fica SÓ no servidor) ===== */
const GESTAO_PATHS = ["/gestao", "/gestao.html"];

function isAutenticado(req: express.Request): boolean {
  const cookies = String(req.headers.cookie || "");
  const m = cookies.match(/(?:^|;\s*)zy_gestao=([a-f0-9]{64})/);
  return !!m && m[1] === gestaoToken;
}

function loginHtml(erro = false): string {
  return `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>ZURYK \u2022 Acesso restrito</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Jost:wght@300;400;500;600&display=swap">
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0e0d0b;color:#f4f1ea;font-family:Jost,sans-serif}
.box{width:min(92vw,380px);padding:44px 36px;border:1px solid rgba(187,145,79,.35);border-radius:2px;background:#14120e;text-align:center}
.mark{display:inline-flex;width:52px;height:52px;align-items:center;justify-content:center;border:1px solid #bb914f;color:#d9b878;font-family:"Cormorant Garamond",serif;font-size:1.5rem;letter-spacing:.05em}
h1{font-family:"Cormorant Garamond",serif;font-weight:500;font-size:1.7rem;margin:18px 0 4px;letter-spacing:.02em}
p{color:#9b948a;font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;margin:0 0 26px}
input{width:100%;padding:13px 14px;background:#0e0d0b;border:1px solid rgba(187,145,79,.35);border-radius:2px;color:#f4f1ea;font-family:inherit;font-size:.95rem;text-align:center;letter-spacing:.14em}
button{width:100%;margin-top:14px;padding:13px;background:linear-gradient(135deg,#d9b878,#bb914f 55%,#8a6a3c);border:0;border-radius:2px;color:#14120e;font-family:inherit;font-weight:600;letter-spacing:.18em;text-transform:uppercase;font-size:.78rem;cursor:pointer}
.err{color:#e08a7a;font-size:.8rem;margin-top:12px;min-height:1em}
</style></head><body><form class="box" method="POST" action="/gestao">
<div class="mark">ZY</div><h1>ZURYK Gest\u00e3o</h1><p>Acesso restrito aos s\u00f3cios</p>
<input type="password" name="senha" placeholder="Senha" required autofocus>
<button>Entrar</button><div class="err">${erro ? "Senha incorreta." : ""}</div>
</form></body></html>`;
}

app.use((req, res, next) => {
  const pathOnly = req.path.replace(/\/+$/, "").toLowerCase();
  if (!GESTAO_PATHS.includes(pathOnly)) return next();

  if (req.method === "GET") {
    if (isAutenticado(req)) return next();
    return res.status(401).type("html").send(loginHtml(false));
  }

  if (req.method === "POST") {
    const senha = String(req.body?.senha ?? "");
    if (senha !== GESTAO_PASS) {
      return res.status(401).type("html").send(loginHtml(true));
    }
    res.setHeader(
      "Set-Cookie",
      `zy_gestao=${gestaoToken}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${60 * 60 * 24 * 30}`
    );
    return res.redirect("/gestao");
  }

  return res.status(405).end();
});

app.use(express.static(path.join(__dirname, "..", "public"), { extensions: ["html"] }));

const SELLER_PHONES: Record<string, string> = {
  "Júlio César": WHATSAPP_JULIO,
  ...(WHATSAPP_DANIEL ? { Daniel: WHATSAPP_DANIEL } : {}),
};

app.get("/api/config", (_req, res) => {
  res.json({
    storeName: STORE_NAME,
    whatsappNumber: WHATSAPP_NUMBER,
    sellers: Object.entries(SELLER_PHONES)
      .filter(([, phone]) => phone)
      .map(([name, phone]) => ({ name, phone })),
  });
});

/* Verifica\u00e7\u00e3o da senha do painel do lojista (a senha nunca vai para o navegador) */
app.post("/api/admin/verify", (req, res) => {
  const senha = String(req.body?.senha ?? "");
  if (senha.length > 0 && senha === ADMIN_PASS) {
    return res.json({ ok: true });
  }
  return res.status(401).json({ ok: false });
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const history = messages
      .filter(
        (m: any) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string"
      )
      .slice(-12)
      .map((m: any) => ({ role: m.role, content: m.content }));

    if (history.length === 0) {
      return res.status(400).json({ error: "Nenhuma mensagem enviada." });
    }

    if (!MISTRAL_API_KEY) {
      return res.status(503).json({
        error:
          "O assistente está desativado: configure a MISTRAL_API_KEY no arquivo .env para ativá-lo.",
      });
    }

    const response = await mistral.chat.complete({
      model: "mistral-small-latest",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history,
      ],
      maxTokens: 500,
      temperature: 0.7,
    });

    const reply =
      response.choices?.[0]?.message?.content ??
      "Desculpe, não consegui responder agora. Tente novamente.";

    res.json({ reply });
  } catch (error) {
    console.error("Erro no /api/chat:", error);
    res.status(500).json({
      error: "Erro ao falar com a Mistral. Verifique a MISTRAL_API_KEY e tente de novo.",
    });
  }
});

app.listen(Number(PORT), () => {
  console.log(`✅ ${STORE_NAME} rodando em http://localhost:${PORT}`);
});
