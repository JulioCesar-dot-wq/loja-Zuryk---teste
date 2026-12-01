# 👟 ZURYK — Vitrine virtual de tênis (Imperatriz - MA)

Site da loja **ZURYK** com assistente inteligente (Mistral AI) e fechamento de vendas pelo WhatsApp.

## Rodando localmente

```bash
npm install
cp .env.example .env    # opcional: MISTRAL_API_KEY ativa o assistente de chat
npm run dev             # abre em http://localhost:3000
```

> Sem a chave, o site funciona normalmente — só o chat fica desativado.

### Ver sem instalar nada (GitHub Codespaces)

1. Botão verde **Code** → aba **Codespaces** → **Create codespace**
2. No terminal: `npm install` e depois `npm run dev`
3. Aba **Portas** → globo 🌐 na porta 3000

## O que o site tem

- Faixa de aviso, cabeçalho com logo **ZY** e menu, hero com selos e bloco de benefícios
- Carrossel de banners com rotação automática (o 3º tem um tênis feito de **micropartículas interativas** — passe o mouse)
- **Vitrine Pronta Entrega** e **Vitrine Sob Encomenda** com paginação "Ver mais"
- Cards com selos (Destaque, fotos, Entrega Grátis, 🎁 Brinde), preços com desconto e numeração 38–44
- **Galeria de fotos** (lightbox) com setas, miniaturas, contador e arrastar no celular
- **Sob encomenda**: escolha entre **Sinal de 40% agora** ou **Lista de espera**
- **Sacola** com endereço (nome, bairro de Imperatriz, rua, referência), forma de pagamento e **rodízio de vendedores** (Júlio César e Daniel, ou escolha manual)
- Resumo do pedido com sinal de 40%, restante de 60% na entrega e entrega grátis
- Finalização pelo **WhatsApp** com a mensagem do pedido pronta
- Avaliações e comentários, FAQ, políticas em janelas, botão flutuante de WhatsApp
- **Painel oculto do lojista**: adicione `#zy-admin` ao final da URL (senha padrão: `zuryk123` — troque em `public/app.js`, constante `ADMIN_PASS`)

## Personalização rápida

| O quê | Onde |
|---|---|
| Produtos, preços, fotos e prazos | Arrays `PRODUCTS_READY` e `PRODUCTS_ORDER` em `public/app.js` |
| Número do WhatsApp | `WHATSAPP_NUMBER` no `.env` |
| Bairros atendidos | Lista `BAIRROS` em `public/app.js` |
| Textos das políticas | Objeto `POLICIES` em `public/app.js` |
| Comportamento do assistente | `SYSTEM_PROMPT` em `server/index.ts` |
| Cores da marca | Variáveis `--bronze*`, `--dark*` e `--paper*` em `public/styles.css` |
