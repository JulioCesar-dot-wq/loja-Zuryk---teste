import "dotenv/config";
import express from "express";
import { Mistral } from "@mistralai/mistralai";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const {
  MISTRAL_API_KEY,
  PORT = "3000",
  WHATSAPP_NUMBER = "5511999999999",
  STORE_NAME = "Zuryk",
} = process.env;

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
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/config", (_req, res) => {
  res.json({ storeName: STORE_NAME, whatsappNumber: WHATSAPP_NUMBER });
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
