const PRODUCTS = [
  {
    id: "volt-runner",
    name: "Volt Runner",
    tag: "Running",
    desc: "Amortecimento de alta resposta para o seu próximo recorde.",
    price: 499,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=900&auto=format&fit=crop",
    sizes: [38, 39, 40, 41, 42, 43],
  },
  {
    id: "street-one",
    name: "Street One",
    tag: "Casual",
    desc: "O clássico urbano que combina com tudo, do escritório à rua.",
    price: 379,
    img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=900&auto=format&fit=crop",
    sizes: [37, 38, 39, 40, 41, 42],
  },
  {
    id: "court-classic",
    name: "Court Classic",
    tag: "Retrô",
    desc: "Vibe de quadra anos 90 com couro premium.",
    price: 449,
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=900&auto=format&fit=crop",
    sizes: [38, 39, 40, 41, 42, 43],
  },
  {
    id: "air-flex",
    name: "Air Flex",
    tag: "Dia a dia",
    desc: "Leveza extrema para caminhadas e rotina corrida.",
    price: 329,
    img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=900&auto=format&fit=crop",
    sizes: [36, 37, 38, 39, 40, 41],
  },
  {
    id: "hyper-dunk",
    name: "Hyper Dunk",
    tag: "Basquete",
    desc: "Tração agressiva e cano alto para dominar a pintura.",
    price: 599,
    img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=900&auto=format&fit=crop",
    sizes: [40, 41, 42, 43, 44],
  },
  {
    id: "trail-rock",
    name: "Trail Rock",
    tag: "Trilha",
    desc: "Solado cravado pra qualquer terreno, chuva ou poeira.",
    price: 549,
    img: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=900&auto=format&fit=crop",
    sizes: [39, 40, 41, 42, 43, 44],
  },
];

const BRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const $ = (id) => document.getElementById(id);

let cart = [];
let storeConfig = { storeName: "Zuryk", whatsappNumber: "5511999999999" };

const grid = $("productGrid");
const cartDrawer = $("cartDrawer");
const overlay = $("overlay");
const chatPanel = $("chatPanel");
const chatMessages = $("chatMessages");

let chatHistory = [];

async function loadConfig() {
  try {
    const res = await fetch("/api/config");
    storeConfig = await res.json();
  } catch {
    /* usa placeholders */
  }
}

function renderProducts() {
  grid.innerHTML = "";
  for (const p of PRODUCTS) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-img">
        <img src="${p.img}" alt="Tênis ${p.name}" loading="lazy" onerror="this.style.display='none'" />
        <span class="card-tag">${p.tag}</span>
      </div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <p class="card-desc">${p.desc}</p>
        <div class="size-row">${p.sizes.map((s) => `<button class="size-pill" data-size="${s}">${s}</button>`).join("")}</div>
        <div class="card-foot">
          <span class="card-price">${BRL(p.price)}</span>
          <button class="choose-btn">Escolher</button>
        </div>
      </div>`;

    let selectedSize = null;
    card.querySelectorAll(".size-pill").forEach((pill) =>
      pill.addEventListener("click", () => {
        card.querySelectorAll(".size-pill").forEach((x) => x.classList.remove("sel"));
        pill.classList.add("sel");
        selectedSize = Number(pill.dataset.size);
      })
    );

    const btn = card.querySelector(".choose-btn");
    btn.addEventListener("click", () => {
      if (!selectedSize) {
        card.querySelector(".size-row").animate(
          [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0)" }],
          { duration: 250 }
        );
        return;
      }
      addToCart(p, selectedSize, btn);
    });
    grid.appendChild(card);
  }
}

function addToCart(product, size, btn) {
  const existing = cart.find((i) => i.id === product.id && i.size === size);
  if (existing) existing.qty += 1;
  else cart.push({ id: product.id, name: product.name, price: product.price, size, qty: 1 });
  renderCart();
  if (btn) {
    btn.textContent = "Adicionado ✓";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "Escolher";
      btn.classList.remove("added");
    }, 1200);
  }
}

function renderCart() {
  const items = $("cartItems");
  items.innerHTML = "";
  if (cart.length === 0) {
    items.innerHTML = `<p class="cart-empty">Sua sacola está vazia.<br />Escolha um par no catálogo 👟</p>`;
  } else {
    cart.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div>
          <div class="cart-item-name">${item.name} × ${item.qty}</div>
          <div class="cart-item-size">Tam. ${item.size} · ${BRL(item.price * item.qty)}</div>
        </div>
        <button class="cart-item-remove" aria-label="Remover">🗑</button>`;
      row.querySelector(".cart-item-remove").addEventListener("click", () => {
        cart.splice(idx, 1);
        renderCart();
      });
      items.appendChild(row);
    });
  }
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  $("cartTotal").textContent = BRL(total);
  $("cartCount").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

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

function checkout() {
  if (cart.length === 0) return;
  const lines = cart.map(
    (i) => `• ${i.qty}x ${i.name} — tam ${i.size} — ${BRL(i.price * i.qty)}`
  );
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const text = encodeURIComponent(
    `Olá! Quero finalizar meu pedido na ${storeConfig.storeName}:\n\n${lines.join("\n")}\n\nTotal: ${BRL(total)}\n\nAguardo o contato para o pagamento. 🚀`
  );
  window.open(`https://wa.me/${storeConfig.whatsappNumber}?text=${text}`, "_blank");
}

function openChat() {
  chatPanel.classList.add("open");
  chatPanel.setAttribute("aria-hidden", "false");
  if (chatHistory.length === 0) {
    pushMessage("bot", "E aí! 👟 Sou o assistente da Zuryk. Me conta: pra que você quer um tênis — correr, usar no dia a dia, jogar basquete? E qual seu orçamento?");
  }
  $("chatInput").focus();
}
function closeChat() {
  chatPanel.classList.remove("open");
  chatPanel.setAttribute("aria-hidden", "true");
}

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

$("cartOpenBtn").addEventListener("click", openCart);
$("cartCloseBtn").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
$("checkoutBtn").addEventListener("click", checkout);

$("chatFab").addEventListener("click", () =>
  chatPanel.classList.contains("open") ? closeChat() : openChat()
);
$("chatFab").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") openChat();
});
$("chatCloseBtn").addEventListener("click", closeChat);
$("heroChatBtn").addEventListener("click", openChat);

$("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("chatInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  sendMessage(text);
});

loadConfig();
renderProducts();
renderCart();
