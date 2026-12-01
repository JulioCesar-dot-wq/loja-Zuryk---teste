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

const SYSTEM_PROMPT = `Você é o assistente virtual da ${STORE_NAME}, uma loja de tênis.
Seu papel é ajudar o cliente a escolher o par ideal: pergunte sobre uso (corrida, casual, basquete, skate),
orçamento, tamanho e preferências de estilo/cor. Seja simpático, use português do Brasil e respostas curtas.
Você conhece o catálogo abaixo e pode recomendar modelos, sempre sugerindo clicar em "Escolher" no card do
produto ou finalizar pelo WhatsApp. Não invente modelos fora do catálogo e não dê descontos não anunciados.

CATÁLOGO:
${[
  "Volt Runner — running, R$ 499, cores: preto/branco",
  "Street One — casual urbano, R$ 379, cores: cinza/verde",
  "Court Classic — quadra/estilo retrô, R$ 449, cores: branco/azul",
  "Air Flex — caminhada e dia a dia, R$ 329, cores: bege/marrom",
  "Hyper Dunk — basquete, R$ 599, cores: preto/dourado",
  "Trail Rock — trilha e aventura, R$ 549, cores: laranja/cinza",
].join("\n")}`;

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
