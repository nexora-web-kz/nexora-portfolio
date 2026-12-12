"use strict";
// ====== ВАШИ ДАННЫЕ: измените только этот блок ======
const CONFIG = {
  name: "Nexora",
  whatsapp: "77000000000",   // номер без плюса и пробелов, например 77012345678
  telegram: "nexora_landing", // имя в Telegram без @
  email: "your@email.com"
};
// =====================================================
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wa = text => `https://wa.me/${CONFIG.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");

$$("[data-name]").forEach(e => (e.textContent = CONFIG.name));
$$("[data-tg]").forEach(a => (a.href = `https://t.me/${CONFIG.telegram}`));
$$("[data-mail]").forEach(a => (a.href = `mailto:${CONFIG.email}`));
$$("[data-email-text]").forEach(e => (e.textContent = CONFIG.email));
$$("[data-wa]").forEach(a => (a.href = wa("Здравствуйте! Хочу обсудить создание сайта.")));
$("#year").textContent = new Date().getFullYear();

// Выбор задачи: готовое сообщение для WhatsApp
const chips = $$(".chips button");
const setOrder = type => ($("#waOrder").href = wa(`Здравствуйте! Хочу заказать: ${type.toLowerCase()}.`));
chips.forEach(b => b.addEventListener("click", () => {
  chips.forEach(c => c.setAttribute("aria-pressed", String(c === b)));
  setOrder(b.textContent);
}));
setOrder(chips[0].textContent);

// Меню на телефоне
const burger = $("#burger"), menu = $("#menu");
const toggle = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); };
burger.addEventListener("click", () => toggle(!menu.classList.contains("open")));
$$("#menu a").forEach(a => a.addEventListener("click", () => toggle(false)));

// Шапка и подсветка раздела
const nav = $(".nav");
const onScroll = () => nav.classList.toggle("scrolled", scrollY > 10);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const links = $$("#menu a");
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => io.observe(s));

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Меняющаяся фраза в первом экране
if (!calm) {
  const words = ["лендинг для услуги", "сайт-визитку", "сайт для небольшого бизнеса", "версию сайта для телефона"];
  const rot = $("#rot"); let i = 0;
  setInterval(() => {
    rot.classList.add("out");
    setTimeout(() => { i = (i + 1) % words.length; rot.textContent = words[i]; rot.classList.remove("out"); }, 300);
  }, 2800);
}
// Наклон карточек и подсветка за курсором (только на устройствах с мышью)
if (!calm && matchMedia("(hover: hover)").matches) {
  $$("[data-tilt],[data-glow]").forEach(el => {
    el.addEventListener("pointermove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      if (el.hasAttribute("data-tilt")) el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 9}deg)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
}
