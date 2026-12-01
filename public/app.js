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
    "M 15 74 Q 15 80 22 80 L 178 80 Q 185 80 185 74 L 185 48 Q 184 38 170 34 Q 152 30 138 26 Q 122 22 108 34 Q 80 42 50 56 Q 25 62 15 68 Z"
  );

  function resize() {
    const r = stage.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    width = r.width;
    height = r.height;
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

    const s = Math.min((width * 0.88) / 200, (height * 0.8) / 100);
    c.save();
    c.translate((width - 200 * s) / 2, (height - 100 * s) / 2 + height * 0.06);
    c.scale(s, s);

    c.fillStyle = "#ffffff";
    c.fill(SHOE_PATH);

    c.save();
    c.clip(SHOE_PATH);
    c.fillStyle = "#ff0000";
    c.fillRect(10, 69, 180, 14);
    c.strokeStyle = "#00ff00";
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(56, 64);
    c.lineTo(134, 40);
    c.stroke();
    c.strokeStyle = "#0000ff";
    c.lineWidth = 2.4;
    for (let i = 0; i < 5; i++) {
      c.beginPath();
      c.moveTo(94 + i * 9.5, 29 + i * 3.6);
      c.lineTo(110 + i * 9.5, 39 + i * 3.6);
      c.stroke();
    }
    c.restore();
    c.restore();

    const data = c.getImageData(0, 0, width, height).data;
    const SP = Math.max(4, Math.round(Math.sqrt((width * height * 0.45) / 2600)));

    const bucketMap = new Map();
    particles = [];

    for (let y = 0; y < height; y += SP) {
      for (let x = 0; x < width; x += SP) {
        const i = (y * width + x) * 4 + 3 - 1;
        const r = data[i - 3];
        const g = data[i - 2];
        const b = data[i - 1];
        if (r + g + b < 220) continue;

        let key;
        let color;
        let radius;
        if (r > 200 && g < 80) {
          key = "sole";
          color = "rgba(240, 240, 248, 0.8)";
          radius = 1.5;
        } else if (g > 200 && r < 80) {
          key = "stripe";
          color = "#ccff00";
          radius = 2.3;
        } else if (b > 200) {
          key = "lace";
          color = "rgba(255, 255, 255, 0.95)";
          radius = 1.3;
        } else {
          const hue = Math.round(258 - (x / width) * 150 / 25) * 25;
          key = "hue" + hue;
          color = "hsl(" + hue + ", 90%, 64%)";
          radius = 1.7;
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
      ctx.fillStyle = list[0].color;
      ctx.beginPath();
      for (const p of list) {
        const r = p.radius;
        ctx.moveTo(p.x + r, p.y);
        ctx.arc(p.x, p.y, r, 0, TAU);
      }
      ctx.fill();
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
  const slide3 = document.querySelector('.slide[data-slide="2"]');
  const shoe = createParticleShoe(particleStage);
  const startWhenVisible = () => { if (slide3.classList.contains("active")) shoe.resize(); };
  slide3.addEventListener("transitionend", startWhenVisible);
  window.addEventListener("load", startWhenVisible);
}

loadConfig();
renderProducts();
renderCart();
restartAuto();
