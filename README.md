# 👟 Zuryk — prévia de loja de tênis com assistente Mistral

App web mínimo que combina:

- **Loja imersiva de tênis**: hero animado, catálogo com cards, seleção de tamanho e sacola lateral.
- **Assistente de chat**: powered by Mistral AI (`mistral-small-latest`) via SDK oficial
  [`@mistralai/mistralai`](https://www.npmjs.com/package/@mistralai/mistralai). A chamada acontece
  **somente no servidor** (rota `/api/chat`), então a `MISTRAL_API_KEY` nunca chega ao navegador.
- **Checkout no WhatsApp**: ao finalizar, abre o WhatsApp com o pedido formatado (`wa.me/...`).

> ⚠️ **Prévia de layout.** Nome (`Zuryk`), produtos, preços, fotos e número de WhatsApp são
> placeholders — basta dizer como é a sua loja que eu personalizo tudo.

## Rodando localmente

```bash
# 1. instalar dependências
npm install

# 2. configurar as variáveis de ambiente
cp .env.example .env
#   edite o .env e coloque sua chave: MISTRAL_API_KEY=...

# 3. rodar
npm run dev        # modo dev (hot reload em server/)
# ou
npm start          # servidor simples
```

Abra **http://localhost:3000**.

## Estrutura

```
server/index.ts   # Express: serve o site + POST /api/chat (SDK Mistral no servidor)
public/           # Frontend estático (HTML/CSS/JS puro, sem build)
.env.example      # Modelo de variáveis de ambiente
```

## Personalizando

| O quê | Onde |
|---|---|
| Nome da loja | `STORE_NAME` no `.env` + textos em `public/index.html` |
| Produtos e preços | Array `PRODUCTS` em `public/app.js` (e catálogo no prompt em `server/index.ts`) |
| Número do WhatsApp | `WHATSAPP_NUMBER` no `.env` |
| Comportamento do assistente | `SYSTEM_PROMPT` em `server/index.ts` |
