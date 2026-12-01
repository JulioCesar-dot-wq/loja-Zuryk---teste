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
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
      FX.burst(card);
    });
    grid.appendChild(card);
    FX.attach(card);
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

const FX = (() => {
  if (REDUCED_MOTION) return { attach() {}, burst() {} };

  const SIZE = 7;
  const DELAY_MAX = 0.45;
  const LIFE = 1.15;
  const GAP_CHANCE = 0.06;

  function attach(card) {
    const wrap = card.querySelector(".card-img");
    const img = wrap?.querySelector("img");
    if (!wrap || !img) return;

    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    wrap.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let particles = [];
    let raf = null;
    let mode = "idle";
    let elapsed = 0;
    let last = 0;
    let burstTimer = null;

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width));
      canvas.height = Math.max(1, Math.round(r.height));
    };

    const ready = () =>
      img.complete && img.naturalWidth > 0 && img.style.display !== "none";

    const mapping = () => {
      const scale = Math.max(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight
      );
      return {
        scale,
        offX: (img.naturalWidth * scale - canvas.width) / 2,
        offY: (img.naturalHeight * scale - canvas.height) / 2,
      };
    };

    const gridSpecs = () => {
      const { scale, offX, offY } = mapping();
      const cols = Math.ceil(canvas.width / SIZE);
      const rows = Math.ceil(canvas.height / SIZE);
      return { scale, offX, offY, cols, rows };
    };

    function buildDissolve() {
      const { scale, offX, offY, cols, rows } = gridSpecs();
      particles = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (Math.random() < GAP_CHANCE) continue;
          const tx = col * SIZE;
          const ty = row * SIZE;
          particles.push({
            sx: (tx + offX) / scale,
            sy: (ty + offY) / scale,
            sw: SIZE / scale,
            sh: SIZE / scale,
            x: tx,
            y: ty,
            vx: (Math.random() - 0.35) * 90,
            vy: -(50 + Math.random() * 130),
            delay: Math.random() * DELAY_MAX,
            t: 0,
          });
        }
      }
    }

    function buildReassemble() {
      const { scale, offX, offY, cols, rows } = gridSpecs();
      particles = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (Math.random() < GAP_CHANCE) continue;
          const tx = col * SIZE;
          const ty = row * SIZE;
          particles.push({
            sx: (tx + offX) / scale,
            sy: (ty + offY) / scale,
            sw: SIZE / scale,
            sh: SIZE / scale,
            ox: tx + (Math.random() - 0.5) * 110,
            oy: ty + 50 + Math.random() * 90,
            tx,
            ty,
            delay: Math.random() * DELAY_MAX,
            t: 0,
          });
        }
      }
    }

    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      elapsed += dt;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let allDone = true;
      for (const p of particles) {
        let alpha = 0;
        if (elapsed <= p.delay) {
          allDone = false;
          continue;
        }
        const t = elapsed - p.delay;
        let x;
        let y;
        if (mode === "dissolve") {
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          x = p.x;
          y = p.y;
          alpha = Math.max(0, 1 - t / LIFE);
          if (alpha > 0) allDone = false;
        } else {
          const e = Math.min(1, t / 0.9);
          const ease = 1 - Math.pow(1 - e, 3);
          x = p.ox + (p.tx - p.ox) * ease;
          y = p.oy + (p.ty - p.oy) * ease;
          alpha = ease;
          if (e < 1) allDone = false;
        }
        if (alpha <= 0) continue;
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, p.sx, p.sy, p.sw, p.sh, x, y, SIZE, SIZE);
      }
      ctx.globalAlpha = 1;

      if (allDone) {
        raf = null;
        if (mode === "reassemble") {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          img.style.opacity = "1";
          mode = "idle";
        }
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    function start(newMode) {
      if (!ready()) return;
      resize();
      mode = newMode;
      elapsed = 0;
      last = performance.now();
      if (newMode === "dissolve") {
        buildDissolve();
        img.style.opacity = "0";
      } else {
        buildReassemble();
      }
      if (!raf) raf = requestAnimationFrame(frame);
    }

    card.addEventListener("pointerenter", () => {
      clearTimeout(burstTimer);
      if (mode !== "dissolve") start("dissolve");
    });
    card.addEventListener("pointerleave", () => {
      clearTimeout(burstTimer);
      if (mode !== "reassemble") start("reassemble");
    });

    card.__fxBurst = () => {
      clearTimeout(burstTimer);
      start("dissolve");
      burstTimer = setTimeout(() => start("reassemble"), 950);
    };
  }

  return { attach, burst: (card) => card.__fxBurst?.() };
})();

loadConfig();
renderProducts();
renderCart();
