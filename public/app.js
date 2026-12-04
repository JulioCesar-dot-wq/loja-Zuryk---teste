const IMG = (id, w = 900) =>
  String(id).startsWith("http")
    ? id
    : `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

const SIZES = [38, 39, 40, 41, 42, 43, 44];

const PRODUCTS_READY = [
  { id: "air-one", name: "ZURYK Air One", desc: "Conforto para o dia inteiro, com visual limpo.", price: 219, oldPrice: 259, featured: true, brinde: true, photos: ["1542291026-7eec264c27ff", "1552346154-21d32810aba3", "1560769629-975ec94e6a86"] },
  { id: "runner-lite", name: "ZURYK Runner Lite", desc: "Leve e respirável para o ritmo do dia a dia.", price: 189, photos: ["1600185365483-26d7a4cc7519", "1595950653106-6c9ebd614d3a", "1608231387042-66d1773070a5"] },
  { id: "street-prime", name: "ZURYK Street Prime", desc: "O streetwear que transforma qualquer look.", price: 249, oldPrice: 289, offer: "Leve 2 pares por R$ 449", featured: true, brinde: true, photos: ["1595341888016-a392ef81b7de", "1552346154-21d32810aba3", "1542291026-7eec264c27ff"] },
  { id: "court-classic", name: "ZURYK Court Classic", desc: "Estilo retrô de quadra com couro premium.", price: 199, photos: ["1608231387042-66d1773070a5", "1560769629-975ec94e6a86", "1595950653106-6c9ebd614d3a"] },
  { id: "wave-flex", name: "ZURYK Wave Flex", desc: "Flexibilidade total em cada passo.", price: 209, photos: ["1595950653106-6c9ebd614d3a", "1542291026-7eec264c27ff", "1600185365483-26d7a4cc7519"] },
  { id: "urban-walk", name: "ZURYK Urban Walk", desc: "Perfeito para caminhadas e rolês urbanos.", price: 179, photos: ["1560769629-975ec94e6a86", "1608231387042-66d1773070a5", "1552346154-21d32810aba3"] },
  { id: "court-prime", name: "ZURYK Court Prime", desc: "Acabamento premium para o look elegante.", price: 239, oldPrice: 279, brinde: true, photos: ["1552346154-21d32810aba3", "1595341888016-a392ef81b7de", "1542291026-7eec264c27ff"] },
  { id: "cloud-step", name: "ZURYK Cloud Step", desc: "Espuma macia que parece andar nas nuvens.", price: 229, photos: ["1600185365483-26d7a4cc7519", "1595950653106-6c9ebd614d3a", "1595341888016-a392ef81b7de"] },
];

const PRODUCTS_ORDER = [
  { id: "air-maxx", name: "ZURYK Air Maxx", desc: "Encomende no seu estilo e na sua numeração.", price: 299, prazo: "12 a 18 dias", featured: true, photos: ["1542291026-7eec264c27ff", "1600185365483-26d7a4cc7519", "1595341888016-a392ef81b7de"] },
  { id: "runner-pro", name: "ZURYK Runner Pro", desc: "Performance de corrida sob encomenda.", price: 279, prazo: "10 a 15 dias", photos: ["1595950653106-6c9ebd614d3a", "1608231387042-66d1773070a5", "1560769629-975ec94e6a86"] },
  { id: "street-deluxe", name: "ZURYK Street Deluxe", desc: "Edição caprichada para quem quer destaque.", price: 319, oldPrice: 359, prazo: "15 a 20 dias", brinde: true, photos: ["1595341888016-a392ef81b7de", "1552346154-21d32810aba3", "1542291026-7eec264c27ff"] },
  { id: "court-elite", name: "ZURYK Court Elite", desc: "Clássico de quadra na versão exclusiva.", price: 289, prazo: "10 a 15 dias", photos: ["1608231387042-66d1773070a5", "1595950653106-6c9ebd614d3a", "1600185365483-26d7a4cc7519"] },
  { id: "trail-master", name: "ZURYK Trail Master", desc: "Aventura e trilha com aderência total.", price: 329, prazo: "15 a 22 dias", photos: ["1600185365483-26d7a4cc7519", "1595341888016-a392ef81b7de", "1552346154-21d32810aba3"] },
  { id: "air-exclusive", name: "ZURYK Air Exclusive", desc: "O topo da linha ZURYK, feito para você.", price: 359, prazo: "20 a 25 dias", brinde: true, featured: true, photos: ["1542291026-7eec264c27ff", "1560769629-975ec94e6a86", "1595950653106-6c9ebd614d3a"] },
];

const BAIRROS = [
  "Centro", "Bom Jesus", "Bacuri", "São Benedito", "Ipase", "Vila Ipiranga",
  "Retiro", "Santa Luzia", "Vila Redenção", "Jardim das Oliveiras",
  "Parque do Ipem", "Vila Nova", "Santo Antônio", "Vila Mangueiral",
  "Altamira", "Fátima", "Vila Esperança", "Dom Orione",
  "Parque Alvorada", "Vila São Francisco", "Sol Nascente", "Outro",
];

const POLICIES = {
  trocas: "TROCAS\n\n• Primeiro: fale com seu vendedor pelo WhatsApp em até 7 dias após receber.\n• O par deve estar sem sinais de uso, com caixa e nota.\n• Defeito de fabricação: garantia de 90 dias cobre a troca sem custo.\n• Troca por tamanho: sujeito à disponibilidade de estoque.",
  garantia: "GARANTIA DE QUALIDADE\n\n• Todo par ZURYK tem 90 dias de garantia contra defeitos de fabricação.\n• Cada par passa por inspeção par a par antes da entrega.\n• A garantia não cobre desgaste natural de uso ou mau uso do produto.",
  entrega: "ENTREGA GRÁTIS\n\n• A entrega é 100% gratuita para QUALQUER pedido em Imperatriz - MA.\n• Pronta entrega: envio no mesmo dia (dentro do horário de atendimento).\n• Sob encomenda: entrega assim que o par chegar, dentro do prazo informado no cartão.",
  conservacao: "GUIA DE CONSERVAÇÃO\n\n• Limpe com pano levemente umedecido; evite mergulhar o tênis na água.\n• Deixe secar à sombra, nunca no sol direto ou próximo a fontes de calor.\n• Use o par alternadamente: tênis também precisa de \"descanso\".\n• Guarde em local seco, preferencialmente na própria caixa.",
};

const SELLERS = ["Júlio César", "Daniel"];
const PAGE_SIZE = 6;

/* ===== Supabase: catálogo da gestão + gravação de pedidos ===== */
const SUPA_URL = "https://otrtqvkrgmrzfaeyjxlz.supabase.co";
const SUPA_KEY = "sb_publishable_VuE37GijEQqjFZId15SJTQ_w0GbkIxg";
const SUPA_HEADERS = { apikey: SUPA_KEY, Authorization: `Bearer ${SUPA_KEY}` };
const DEFAULT_DESC = "Selecionado no padrão ZURYK de qualidade, com garantia de 90 dias.";

async function fetchCatalogo() {
  const res = await fetch(
    `${SUPA_URL}/rest/v1/catalogo?ativo=eq.true&order=ordem.asc.nullslast&select=*`,
    { headers: SUPA_HEADERS }
  );
  if (!res.ok) throw new Error(`catálogo indisponível (${res.status})`);
  return res.json();
}

function parseGifts(v) {
  if (!v) return [];
  if (Array.isArray(v)) return v.filter(Boolean);
  const s = String(v).trim();
  if (s.startsWith("[")) {
    try { const a = JSON.parse(s); return Array.isArray(a) ? a.filter(Boolean) : []; }
    catch { return []; }
  }
  return [s];
}

function mapCatalogo(rows) {
  const pronta = [];
  const encomenda = [];
  rows.forEach((r, idx) => {
    const fotos = Array.isArray(r.fotos) ? r.fotos.filter(Boolean) : [];
    if (!fotos.length) return;
    const preco = Number(r.preco) || 0;
    const promo = Number(r.preco_promo) || 0;
    let price = preco;
    let oldPrice = null;
    if (promo > 0 && promo !== preco) {
      if (promo > preco) oldPrice = promo;
      else { price = promo; oldPrice = preco; }
    }
    const prazoTxt = r.prazo ? String(r.prazo).trim() : "";
    const p = {
      id: r.id,
      name: r.nome,
      desc: r.descricao || DEFAULT_DESC,
      price,
      oldPrice,
      offer: r.oferta || "",
      featured: !!r.destaque,
      gifts: parseGifts(r.brinde),
      brinde: parseGifts(r.brinde).length > 0,
      sizes: Array.isArray(r.tamanhos) ? r.tamanhos.map(Number).filter(Boolean) : [],
      photos: fotos,
      prazo: prazoTxt ? (/dia/i.test(prazoTxt) ? prazoTxt : `até ${prazoTxt} dias`) : "",
      _ordem: Number(r.ordem) || idx + 1,
    };
    (r.disponibilidade === "sob_encomenda" ? encomenda : pronta).push(p);
  });
  return { pronta, encomenda };
}

let catalogoHash = null;
function applyCatalogo(rows) {
  const hash = JSON.stringify(rows.map((r) => [r.id, r.atualizado_em, r.preco, r.preco_promo, r.ativo, r.destaque]));
  if (hash === catalogoHash) return false;
  catalogoHash = hash;
  const { pronta, encomenda } = mapCatalogo(rows);
  /* A vitrine espelha a gestão: catálogo vazio = vitrine vazia (sem exemplos) */
  PRODUCTS_READY.length = 0;
  PRODUCTS_ORDER.length = 0;
  PRODUCTS_READY.push(...pronta);
  PRODUCTS_ORDER.push(...encomenda);
  return true;
}

async function refreshCatalogo(silent = true) {
  try {
    const rows = await fetchCatalogo();
    if (!Array.isArray(rows)) return;
    if (applyCatalogo(rows)) {
      renderVitrine("pronta");
      renderVitrine("encomenda");
      if (!silent) showToast("Catálogo atualizado pela gestão ✨");
    }
  } catch (e) {
    if (!silent) showToast("Catálogo da gestão indisponível — usando exemplos");
    console.warn("[catalogo]", e.message);
  }
}

async function gravarPedidoLoja(dados) {
  const itens = dados.itens.map((i) => ({
    nome: i.name, tamanho: i.size, qtd: i.qty, preco: i.price, modo: i.mode,
  }));
  const completo = {
    cliente: dados.nome,
    telefone: dados.telefone,
    bairro: dados.bairro,
    rua: dados.rua,
    referencia: dados.ref,
    pagamento: dados.pagamento,
    vendedor: dados.vendedor,
    itens,
    total: dados.total,
    tipo: dados.tipo,
    status: "Pendente",
    origem: "loja",
  };
  const minimo = {
    cliente: completo.cliente,
    bairro: completo.bairro,
    pagamento: completo.pagamento,
    vendedor: completo.vendedor,
    itens: completo.itens,
    total: completo.total,
  };
  const post = async (body) =>
    fetch(`${SUPA_URL}/rest/v1/pedidos`, {
      method: "POST",
      headers: { ...SUPA_HEADERS, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(body),
    });
  try {
    let res = await post(completo);
    if (!res.ok) res = await post(minimo);
    return res.ok;
  } catch {
    return false;
  }
}

const BRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = (id) => document.getElementById(id);
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let cart = [];
let storeConfig = {
  storeName: "ZURYK",
  whatsappNumber: "5599981269154",
  sellers: [
    { name: "Júlio César", phone: "5599981269154" },
    { name: "Daniel", phone: "5599991634741" },
  ],
};

function sellerPhone(name) {
  const s = (storeConfig.sellers || []).find((x) => x.name === name);
  return (s && s.phone) || storeConfig.whatsappNumber;
}

const chatMessages = $("chatMessages");
let chatHistory = [];

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
};

function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2600);
}

async function loadConfig() {
  try {
    const res = await fetch("/api/config");
    storeConfig = await res.json();
  } catch {
    /* usa placeholders */
  }
  const wa = `https://wa.me/${storeConfig.whatsappNumber}?text=${encodeURIComponent(
    "Olá! Quero falar com um vendedor da ZURYK. 👟"
  )}`;
  $("waFloat").href = wa;
  $("heroWaBtn").href = wa;
  $("footerWaBtn").href = wa;
}

/* ===== Vitrines ===== */

const visible = { pronta: PAGE_SIZE, encomenda: PAGE_SIZE };

function productCard(p, kind) {
  const card = document.createElement("article");
  card.className = "card";
  const badges = [
    p.featured ? `<span class="badge-mini gold">Destaque</span>` : "",
    `<span class="badge-mini count">${p.photos.length} foto${p.photos.length > 1 ? "s" : ""}</span>`,
    `<span class="badge-mini">🚚 Entrega Grátis</span>`,
    p.brinde ? `<span class="badge-mini gift">🎁 Brinde</span>` : "",
  ].join("");
  const photos = p.photos;
  card.innerHTML = `
    <div class="card-img" data-gallery="${p.id}">
      <img src="${IMG(p.photos[0])}" alt="Tênis ${p.name}" loading="lazy" onerror="this.style.opacity='0.25'" />
      <div class="card-badges">${badges}</div>
    </div>
    <div class="card-body">
      <span class="card-type ${kind === "pronta" ? "pronta" : "encomenda"}">
        ${kind === "pronta" ? "Pronta Entrega • Imperatriz" : "Sob Encomenda"}
      </span>
      ${p.prazo ? `<span class="card-prazo">⏱ Prazo médio: ${p.prazo}</span>` : ""}
      <h3>${p.name}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="card-price-row">
        <span class="card-price">${BRL(p.price)}</span>
        ${p.oldPrice ? `<span class="card-old">${BRL(p.oldPrice)}</span>` : ""}
      </div>
      ${p.offer ? `<span class="card-offer">✦ ${p.offer}</span>` : ""}
      <div class="size-row">${(p.sizes && p.sizes.length ? p.sizes : SIZES).map((s) => `<button class="size-pill" data-size="${s}">${s}</button>`).join("")}</div>
      <div class="card-foot">
        <button class="add-btn">${kind === "pronta" ? "Adicionar à sacola" : "Encomendar"}</button>
      </div>
    </div>`;

  card._photos = photos.map((id) => ({ id, brinde: false })).concat((p.gifts || []).map((u) => ({ id: u, brinde: true })));
  card._product = p;

  let selectedSize = null;
  card.querySelectorAll(".size-pill").forEach((pill) =>
    pill.addEventListener("click", () => {
      card.querySelectorAll(".size-pill").forEach((x) => x.classList.remove("sel"));
      pill.classList.add("sel");
      selectedSize = Number(pill.dataset.size);
    })
  );

  card.querySelector(".card-img").addEventListener("click", () =>
    openLightbox(card._photos)
  );

  const btn = card.querySelector(".add-btn");
  btn.addEventListener("click", () => {
    if (!selectedSize) {
      card.querySelector(".size-row").animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }],
        { duration: 250 }
      );
      showToast("Escolha a numeração antes de continuar 👟");
      return;
    }
    if (kind === "pronta") {
      addToCart(p, selectedSize, "pronta", btn);
    } else {
      openOrderModal(p, selectedSize, btn);
    }
  });

  return card;
}

function renderVitrine(kind) {
  const gridEl = $(kind === "pronta" ? "gridPronta" : "gridEncomenda");
  const moreBtn = $(kind === "pronta" ? "morePronta" : "moreEncomenda");
  const list = kind === "pronta" ? PRODUCTS_READY : PRODUCTS_ORDER;
  if (list.length === 0) {
    gridEl.innerHTML = `<p class="catalogo-vazio">A vitrine está sendo preparada pela gestão. Volte em instantes ✨</p>`;
    moreBtn.hidden = true;
    return;
  }
  gridEl.innerHTML = "";
  list.slice(0, visible[kind]).forEach((p) => gridEl.appendChild(productCard(p, kind)));
  const remaining = list.length - visible[kind];
  if (remaining > 0) {
    moreBtn.hidden = false;
    moreBtn.textContent = `Ver mais (faltam ${remaining})`;
  } else {
    moreBtn.hidden = true;
  }
}

$("morePronta").addEventListener("click", () => {
  visible.pronta += PAGE_SIZE;
  renderVitrine("pronta");
});
$("moreEncomenda").addEventListener("click", () => {
  visible.encomenda += PAGE_SIZE;
  renderVitrine("encomenda");
});

/* ===== Modal de encomenda ===== */

let pendingOrder = null;

function openOrderModal(product, size, btn) {
  pendingOrder = { product, size, btn };
  $("orderModalInfo").textContent = `${product.name} • tamanho ${size} • ${BRL(product.price)} • prazo médio: ${product.prazo}`;
  $("orderModal").classList.add("open");
}
function closeOrderModal() {
  $("orderModal").classList.remove("open");
  pendingOrder = null;
}
$("optSinal").addEventListener("click", () => {
  if (pendingOrder) addToCart(pendingOrder.product, pendingOrder.size, "sinal", pendingOrder.btn);
  closeOrderModal();
});
$("optEspera").addEventListener("click", () => {
  if (pendingOrder) addToCart(pendingOrder.product, pendingOrder.size, "espera", pendingOrder.btn);
  closeOrderModal();
});
$("optCancel").addEventListener("click", closeOrderModal);

/* ===== Sacola e checkout ===== */

const MODE_LABEL = {
  pronta: { text: "Pronta Entrega", cls: "pronta" },
  sinal: { text: "Encomenda • Sinal 40%", cls: "sinal" },
  espera: { text: "Lista de espera", cls: "espera" },
};

function addToCart(product, size, mode, btn) {
  const existing = cart.find((i) => i.id === product.id && i.size === size && i.mode === mode);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, size, mode, qty: 1 });
  renderCart();
  showToast("Adicionado à sacola 🛍️");
  if (btn) {
    const original = btn.textContent;
    btn.textContent = "Adicionado ✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("added");
    }, 1200);
  }
}

function renderCart() {
  const items = $("cartItems");
  items.innerHTML = "";
  if (cart.length === 0) {
    items.innerHTML = `<p class="cart-empty">Sua sacola está vazia.<br />Escolha um par na vitrine 👟</p>`;
  } else {
    cart.forEach((item, idx) => {
      const m = MODE_LABEL[item.mode];
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <div class="cart-item-name">${item.name} × ${item.qty}</div>
          <span class="cart-item-mode ${m.cls}">${m.text}</span>
          <div class="cart-item-sub">Tam. ${item.size} · ${BRL(item.price * item.qty)}</div>
        </div>
        <button class="cart-item-remove" aria-label="Remover">🗑</button>`;
      row.querySelector(".cart-item-remove").addEventListener("click", () => {
        cart.splice(idx, 1);
        renderCart();
      });
      items.appendChild(row);
    });
  }
  $("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
  renderOrderSummary();
}

function renderOrderSummary() {
  const box = $("orderSummary");
  if (cart.length === 0) {
    box.innerHTML = `<div class="sum-row sum-free"><span>Entrega grátis: incluso</span></div>`;
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const sinalBase = cart.filter((i) => i.mode === "sinal").reduce((s, i) => s + i.price * i.qty, 0);
  const sinal = Math.round(sinalBase * 0.4 * 100) / 100;
  const restante = total - sinal;
  const waiting = cart.filter((i) => i.mode === "espera").length;
  box.innerHTML = `
    <div class="sum-row"><span>Valor total</span><strong>${BRL(total)}</strong></div>
    ${sinalBase > 0 ? `<div class="sum-row sum-gold"><span>Sinal de 40% agora (encomenda)</span><span>${BRL(sinal)}</span></div>` : ""}
    ${sinalBase > 0 ? `<div class="sum-row"><span>Restante de 60% na entrega</span><span>${BRL(restante)}</span></div>` : ""}
    ${waiting > 0 ? `<div class="sum-row sum-wait"><span>Lista de espera</span><span>${waiting} par(es) • sem prioridade</span></div>` : ""}
    <div class="sum-row sum-free"><span>Entrega grátis: incluso</span></div>
  `;
}

function nextSeller() {
  const mode = document.querySelector('input[name="seller"]:checked').value;
  if (mode !== "auto") return mode;
  const idx = store.get("zuryk_seller_idx", 0);
  store.set("zuryk_seller_idx", (idx + 1) % SELLERS.length);
  return SELLERS[idx];
}

const cartDrawer = $("cartDrawer");
const overlay = $("overlay");

function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
}

$("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Sua sacola está vazia 👟");
    return;
  }
  const nome = $("custName").value.trim();
  const bairro = $("custBairro").value;
  let ok = true;
  $("custName").classList.toggle("erro", !nome);
  $("custBairro").classList.toggle("erro", !bairro);
  if (!nome) { showToast("Preencha seu nome para finalizar ✍️"); ok = false; }
  if (!bairro) { showToast("Selecione seu bairro em Imperatriz 📍"); ok = false; }
  if (!ok) return;

  const rua = $("custRua").value.trim();
  const ref = $("custRef").value.trim();
  const pay = $("custPay").value;
  const seller = nextSeller();
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const sinalBase = cart.filter((i) => i.mode === "sinal").reduce((s, i) => s + i.price * i.qty, 0);
  const sinal = Math.round(sinalBase * 0.4 * 100) / 100;
  const restante = total - sinal;

  const lines = cart.map((i) => `• ${i.qty}x ${i.name} — tam ${i.size} — ${BRL(i.price * i.qty)} (${MODE_LABEL[i.mode].text})`);
  const msg = [
    `Olá, ${seller}! Sou ${nome} (${bairro} — Imperatriz/MA).`,
    "",
    "Meu pedido na ZURYK:",
    ...lines,
    "",
    `*Total: ${BRL(total)}*`,
    sinalBase > 0 ? `Sinal de 40% agora: ${BRL(sinal)}` : "",
    sinalBase > 0 ? `Restante de 60% na entrega: ${BRL(restante)}` : "",
    `Endereço: ${rua || "(informar na conversa)"}${ref ? ` — ref.: ${ref}` : ""} • ${bairro}`,
    `Pagamento: ${pay}`,
    "Entrega grátis: incluso 🚚",
  ].filter((l) => l !== "").join("\n");

  const pedidos = store.get("zuryk_pedidos", []);
  pedidos.unshift({
    data: new Date().toLocaleString("pt-BR"),
    nome, bairro, seller, total,
    itens: cart.map((i) => `${i.qty}x ${i.name} tam ${i.size}`).join("; "),
  });
  store.set("zuryk_pedidos", pedidos.slice(0, 50));

  /* Grava o pedido no sistema de gestão (Supabase) — não bloqueia o WhatsApp */
  const tipos = [...new Set(cart.map((i) => (i.mode === "pronta" ? "pronta" : "encomenda")))];
  gravarPedidoLoja({
    nome,
    telefone: "",
    bairro,
    rua,
    ref,
    pagamento: pay,
    vendedor: seller,
    itens: cart,
    total,
    tipo: tipos.length > 1 ? "misto" : tipos[0],
  }).then((ok) => {
    if (!ok) console.warn("[pedidos] não foi possível gravar no Supabase agora");
  });

  window.open(`https://wa.me/${sellerPhone(seller)}?text=${encodeURIComponent(msg)}`, "_blank");
  showToast("Pedido enviado! Converse com o vendedor no WhatsApp 💬");
});

/* ===== Lightbox ===== */

let lbPhotos = [];
let lbIndex = 0;

function openLightbox(photos) {
  lbPhotos = photos;
  lbIndex = 0;
  renderLightbox();
  $("lightbox").classList.add("open");
  $("lightbox").setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  $("lightbox").classList.remove("open");
  $("lightbox").setAttribute("aria-hidden", "true");
}
function renderLightbox() {
  const photo = lbPhotos[lbIndex];
  const img = $("lightboxImg");
  img.src = IMG(photo.id, 1400);
  $("lightboxBrinde").style.display = photo.brinde ? "inline-block" : "none";
  $("lightboxCount").textContent = `${lbIndex + 1} de ${lbPhotos.length}`;
  const thumbs = $("lightboxThumbs");
  thumbs.innerHTML = "";
  lbPhotos.forEach((p, i) => {
    const t = document.createElement("img");
    t.src = IMG(p.id, 200);
    t.alt = `Miniatura ${i + 1}`;
    if (i === lbIndex) t.classList.add("sel");
    if (p.brinde) t.classList.add("gift");
    t.addEventListener("click", () => { lbIndex = i; renderLightbox(); });
    thumbs.appendChild(t);
  });
}
$("lightboxPrev").addEventListener("click", () => { lbIndex = (lbIndex - 1 + lbPhotos.length) % lbPhotos.length; renderLightbox(); });
$("lightboxNext").addEventListener("click", () => { lbIndex = (lbIndex + 1) % lbPhotos.length; renderLightbox(); });
$("lightboxClose").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if ($("lightbox").classList.contains("open")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") $("lightboxPrev").click();
    if (e.key === "ArrowRight") $("lightboxNext").click();
  }
});
let touchX = null;
$("lightbox").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$("lightbox").addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) (dx < 0 ? $("lightboxNext") : $("lightboxPrev")).click();
  touchX = null;
}, { passive: true });

/* ===== Comentários ===== */

const SEED_REVIEWS = [
  { nome: "Mariana S.", bairro: "Centro", nota: 5, texto: "Chegou super rápido e o tênis é lindo! Acabamento impecável, dá pra ver o cuidado.", data: "há 2 dias" },
  { nome: "Rodrigo T.", bairro: "Bom Jesus", nota: 4, texto: "Ótimo atendimento, entrega grátis mesmo. Recomendo!", data: "há 5 dias" },
  { nome: "Camila R.", bairro: "Bacuri", nota: 5, texto: "Pedi sob encomenda com o sinal e veio no prazo certinho. Vou comprar de novo!", data: "há 1 semana" },
];

let reviews = store.get("zuryk_reviews", []);
if (reviews.length === 0) reviews = [...SEED_REVIEWS];
let reviewStars = 5;

document.querySelectorAll("#starsInput button").forEach((b) =>
  b.addEventListener("click", () => {
    reviewStars = Number(b.dataset.star);
    document.querySelectorAll("#starsInput button").forEach((x) => x.classList.remove("sel"));
    b.classList.add("sel");
  })
);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderReviews() {
  const list = $("reviewList");
  list.innerHTML = "";
  reviews.forEach((r) => {
    const card = document.createElement("div");
    card.className = "review-card";
    card.innerHTML = `
      <div class="review-head">
        <strong>${escapeHtml(r.nome)}</strong>
        <small>${escapeHtml(r.bairro)} • ${escapeHtml(r.data || "")}</small>
      </div>
      <div class="review-stars">${"★".repeat(r.nota)}${"☆".repeat(5 - r.nota)}</div>
      <p>${escapeHtml(r.texto)}</p>`;
    list.appendChild(card);
  });
}

$("reviewForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = $("reviewName").value.trim();
  const bairro = $("reviewBairro").value;
  const texto = $("reviewText").value.trim();
  if (!nome || !bairro || !texto) {
    showToast("Preencha nome, bairro e comentário ✍️");
    return;
  }
  reviews.unshift({ nome, bairro, nota: reviewStars, texto, data: "agora mesmo" });
  store.set("zuryk_reviews", reviews);
  renderReviews();
  e.target.reset();
  showToast("Comentário publicado! Obrigado 💛");
});

/* ===== Políticas ===== */

document.querySelectorAll("[data-policy]").forEach((b) =>
  b.addEventListener("click", () => {
    $("policyTitle").textContent = { trocas: "Trocas", garantia: "Garantia de Qualidade", entrega: "Entrega Grátis", conservacao: "Guia de Conservação" }[b.dataset.policy];
    $("policyBody").textContent = POLICIES[b.dataset.policy];
    $("policyModal").classList.add("open");
  })
);
$("policyClose").addEventListener("click", () => $("policyModal").classList.remove("open"));
$("policyModal").addEventListener("click", (e) => { if (e.target === $("policyModal")) $("policyModal").classList.remove("open"); });

/* ===== Painel do lojista (oculto: #zy-admin na URL) ===== */

function openAdmin() {
  $("adminModal").classList.add("open");
  $("adminLogin").hidden = false;
  $("adminPanel").hidden = true;
  $("adminPass").value = "";
}
$("adminEnter").addEventListener("click", async () => {
  let ok = false;
  try {
    const res = await fetch("/api/admin/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ senha: $("adminPass").value }),
    });
    ok = res.ok && (await res.json()).ok === true;
  } catch {
    ok = false;
  }
  if (!ok) {
    showToast("Senha incorreta 🔒");
    return;
  }
  $("adminLogin").hidden = true;
  $("adminPanel").hidden = false;
  const pedidos = store.get("zuryk_pedidos", []);
  const list = $("adminOrders");
  list.innerHTML = pedidos.length
    ? ""
    : `<div class="admin-list-item">Nenhum pedido registrado ainda neste dispositivo.</div>`;
  pedidos.forEach((p) => {
    const el = document.createElement("div");
    el.className = "admin-list-item";
    el.innerHTML = `<strong>${escapeHtml(p.nome)} — ${escapeHtml(p.bairro)}</strong>
      <small>${escapeHtml(p.data)} • vendedor: ${escapeHtml(p.seller)}</small>
      <small>${escapeHtml(p.itens)}</small>
      <small>Total: ${BRL(p.total)}</small>`;
    list.appendChild(el);
  });
  const rlist = $("adminReviews");
  rlist.innerHTML = "";
  reviews.slice(0, 10).forEach((r) => {
    const el = document.createElement("div");
    el.className = "admin-list-item";
    el.innerHTML = `<strong>${escapeHtml(r.nome)} (${"★".repeat(r.nota)})</strong> <small>${escapeHtml(r.texto)}</small>`;
    rlist.appendChild(el);
  });
});
$("adminClear").addEventListener("click", () => {
  localStorage.removeItem("zuryk_pedidos");
  reviews = [...SEED_REVIEWS];
  store.set("zuryk_reviews", reviews);
  renderReviews();
  showToast("Dados deste dispositivo apagados 🧹");
  $("adminEnter").click();
});
$("adminClose").addEventListener("click", () => $("adminModal").classList.remove("open"));
$("adminModal").addEventListener("click", (e) => { if (e.target === $("adminModal")) $("adminModal").classList.remove("open"); });
window.addEventListener("hashchange", () => { if (location.hash === "#zy-admin") openAdmin(); });
if (location.hash === "#zy-admin") openAdmin();

/* ===== Menu, sacola e overlay ===== */

$("menuBtn").addEventListener("click", () => $("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach((a) =>
  a.addEventListener("click", () => $("mainNav").classList.remove("open"))
);
$("cartOpenBtn").addEventListener("click", openCart);
$("cartCloseBtn").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

/* ===== Chat ===== */

const chatPanel = $("chatPanel");

function openChat() {
  chatPanel.classList.add("open");
  chatPanel.setAttribute("aria-hidden", "false");
  if (chatHistory.length === 0) {
    pushMessage("bot", "Olá! 👟 Sou o assistente da ZURYK. Posso te ajudar a escolher seu par: pronta entrega ou sob encomenda? Me conta qual modelo gostou e seu tamanho!");
  }
  $("chatInput").focus();
}
function closeChat() {
  chatPanel.classList.remove("open");
  chatPanel.setAttribute("aria-hidden", "true");
}

$("chatFab").addEventListener("click", () =>
  chatPanel.classList.contains("open") ? closeChat() : openChat()
);
$("chatFab").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") openChat();
});
$("chatCloseBtn").addEventListener("click", closeChat);

function pushMessage(role, content) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = content;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

async function sendMessage(text) {
  pushMessage("user", text);
  chatHistory.push({ role: "user", content: text });

  const typing = pushMessage("bot", "digitando…");
  typing.classList.add("typing");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chatHistory }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Erro no servidor");
    const reply = data.reply;
    typing.remove();
    pushMessage("bot", reply);
    chatHistory.push({ role: "assistant", content: reply });
  } catch (err) {
    typing.remove();
    pushMessage("bot", `Ops, tive um problema: ${err.message}`);
  }
}

$("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("chatInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  sendMessage(text);
});

/* ===== Carrossel ===== */

/* No celular, o banner de micropartículas entra fora do carrossel (só desktop) */
if (window.matchMedia("(max-width: 700px)").matches) {
  document.querySelectorAll("#carousel .slide").forEach((s) => {
    if (s.querySelector(".particle-stage")) s.remove();
  });
}

const slides = Array.from(document.querySelectorAll("#carousel .slide"));
const dotsWrap = $("carDots");
const carousel = $("carousel");
const INTERVAL = 5500;

let current = 0;
let autoTimer = null;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "car-dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", `Ir para o banner ${i + 1}`);
  dot.addEventListener("click", () => goTo(i, true));
  dotsWrap.appendChild(dot);
});
const dots = Array.from(dotsWrap.children);

function goTo(i, manual = false) {
  current = (i + slides.length) % slides.length;
  slides.forEach((s, idx) => s.classList.toggle("active", idx === current));
  dots.forEach((d, idx) => d.classList.toggle("active", idx === current));
  if (manual) restartAuto();
}

function restartAuto() {
  clearInterval(autoTimer);
  if (!REDUCED_MOTION) autoTimer = setInterval(() => goTo(current + 1), INTERVAL);
}

$("carPrev").addEventListener("click", () => goTo(current - 1, true));
$("carNext").addEventListener("click", () => goTo(current + 1, true));
carousel.addEventListener("pointerenter", () => clearInterval(autoTimer));
carousel.addEventListener("pointerleave", restartAuto);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) clearInterval(autoTimer);
  else restartAuto();
});

/* ===== Tênis de micropartículas (banner 3) ===== */

function createParticleShoe(stage) {
  const canvas = document.createElement("canvas");
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const TAU = Math.PI * 2;

  const mouse = { x: -9999, y: -9999, active: false };
  const R = 85;
  const R2 = R * R;

  let particles = [];
  let buckets = [];
  let raf = null;
  let last = performance.now();
  let width = 0;
  let height = 0;

  const SHOE_PATH = new Path2D(
    "M 8 76 C 6 69 11 63 23 59 C 36 55 50 50 64 45 C 78 40 90 34 101 30 C 107 27 113 25 119 26 C 125 27 128 32 133 35 C 138 38 144 33 149 27 C 155 21 163 19 169 23 C 179 29 185 41 188 53 C 190 61 191 69 191 77 Q 191 84 184 84 L 15 84 Q 8 84 8 76 Z"
  );

  function resize() {
    const r = stage.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    width = Math.round(r.width);
    height = Math.round(r.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
  }

  function build() {
    const off = document.createElement("canvas");
    off.width = width;
    off.height = height;
    const c = off.getContext("2d");

    const s = Math.min((width * 0.92) / 200, (height * 0.86) / 100);
    const tx = (width - 200 * s) / 2;
    const ty = (height - 100 * s) / 2 + height * 0.07;
    c.save();
    c.translate(tx + 100 * s, ty + 50 * s);
    c.rotate(0.11);
    c.translate(-100 * s, -50 * s);
    c.scale(s, s);

    c.fillStyle = "#ffffff";
    c.fill(SHOE_PATH);

    c.save();
    c.clip(SHOE_PATH);
    c.fillStyle = "#ff0000";
    c.fillRect(4, 73, 192, 12);
    c.strokeStyle = "#00ff00";
    c.lineWidth = 5.5;
    c.beginPath();
    c.moveTo(152, 66);
    c.quadraticCurveTo(104, 54, 62, 48);
    c.stroke();
    c.strokeStyle = "#0000ff";
    c.lineWidth = 2.2;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(70 + i * 8, 44 - i * 2.5);
      c.lineTo(80 + i * 8, 38 - i * 2.5);
      c.stroke();
    }
    c.strokeStyle = "#ff00ff";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(38, 84);
    c.quadraticCurveTo(18, 72, 25, 58);
    c.stroke();
    c.beginPath();
    c.moveTo(178, 84);
    c.quadraticCurveTo(184, 58, 170, 30);
    c.stroke();
    c.restore();
    c.restore();

    const stride = off.width;
    const data = c.getImageData(0, 0, stride, height).data;
    const SP = Math.max(3, Math.round(Math.sqrt((width * height * 0.5) / 5200)));

    const bucketMap = new Map();
    particles = [];

    for (let y = 0; y < height; y += SP) {
      for (let x = 0; x < width; x += SP) {
        const idx = (y * stride + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        if (r + g + b < 220) continue;

        let key;
        let color;
        let radius;
        if (r > 200 && b > 200 && g < 120) {
          key = "edge";
          color = "#caa25c";
          radius = 1.6;
        } else if (r > 200 && g < 80) {
          key = "sole";
          color = "rgba(238, 214, 160, 0.95)";
          radius = 1.2;
        } else if (g > 200 && r < 80) {
          key = "stripe";
          color = "#d6b36a";
          radius = 1.9;
        } else if (b > 200) {
          key = "lace";
          color = "#f2dcab";
          radius = 1.1;
        } else {
          const tone = Math.floor(Math.random() * 6);
          key = "up" + tone;
          color = ["#e3c48d", "#d4ad72", "#c1975c", "#aa814a", "#946c3d", "#7d5a30"][tone];
          radius = 1.35;
          if (Math.random() < 0.055) {
            key = "spark" + Math.floor(Math.random() * 3);
            color = "#f6e3b0";
            radius = 1.6;
          }
        }

        const p = {
          hx: x + (Math.random() - 0.5) * SP * 0.8,
          hy: y + (Math.random() - 0.5) * SP * 0.8,
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          phase: Math.random() * TAU,
          radius,
          key,
          color,
        };
        p.x = p.hx;
        p.y = p.hy;
        particles.push(p);
        let list = bucketMap.get(p.key);
        if (!list) {
          list = [];
          bucketMap.set(p.key, list);
        }
        list.push(p);
      }
    }

    buckets = Array.from(bucketMap.values());
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
    last = now;
    const time = now / 1000;

    if (!stage.offsetParent) return;
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
      const bx = p.hx + Math.sin(time * 1.4 + p.phase) * 1.6;
      const by = p.hy + Math.cos(time * 1.1 + p.phase * 1.7) * 1.6;

      p.vx += (bx - p.x) * 0.03;
      p.vy += (by - p.y) * 0.03;

      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const f = ((R - d) / R) * 2.2;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
      }

      p.vx *= 0.9;
      p.vy *= 0.9;
      p.x += p.vx * dt * 60;
      p.y += p.vy * dt * 60;
    }

    for (const list of buckets) {
      const k = list[0].key;
      if (k.startsWith("spark")) {
        const si = +k.slice(5) || 0;
        ctx.globalAlpha = 0.3 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2.6 + si * 2.1));
      }
      ctx.fillStyle = list[0].color;
      ctx.beginPath();
      for (const p of list) {
        const r = p.radius;
        ctx.moveTo(p.x + r, p.y);
        ctx.arc(p.x, p.y, r, 0, TAU);
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.active = true;
  });
  stage.addEventListener("pointerleave", () => {
    mouse.active = false;
    mouse.x = -9999;
    mouse.y = -9999;
  });

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  });

  resize();
  raf = requestAnimationFrame(frame);
}

const particleStage = $("particleStage");
if (particleStage && !REDUCED_MOTION) {
  createParticleShoe(particleStage);
}

/* ===== Init ===== */

const bairroOptions = BAIRROS.map((b) => `<option value="${b}">${b}</option>`).join("");
$("custBairro").insertAdjacentHTML("beforeend", bairroOptions);
$("reviewBairro").insertAdjacentHTML("beforeend", bairroOptions);

loadConfig();
renderVitrine("pronta");
renderVitrine("encomenda");
renderCart();
renderReviews();
restartAuto();

/* Catálogo da gestão: carrega já e sincroniza a cada 60 segundos */
refreshCatalogo();
setInterval(() => refreshCatalogo(), 60000);
