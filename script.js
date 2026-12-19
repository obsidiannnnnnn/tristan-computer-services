/* ==========================================================
   script.js - Tristan Computer Services
   1 Settings  2 Services list  3 Build cards + filters
   4 Click a service to start an order  5 Order form  6 Menu + year
   ========================================================== */

/* 1. SETTINGS - EDIT: change the Messenger link here */
const MESSENGER_URL = "https://m.me/tristan.gan.96";

/* 2. SERVICES LIST - this is the only place you edit service names.
   Add, remove or rename items and the cards, filters and the form dropdown all update.
   color can be: yellow, red, blue, ink (see the .c-... classes in style.css) */
const SERVICES = [
  { category: "Computer services", color: "yellow", items: ["Typing jobs", "Xerox", "ID lamination", "Scan, email and print", "CD burning", "Internet searching", "Downloading", "Printing documents"] },
  { category: "Graphic design", color: "red", items: ["Logo", "Flyer", "Brochure", "Poster", "Tarpaulin", "Sticker", "Yearbook", "T-shirt design", "Lanyard design"] },
  { category: "Invitations", color: "blue", items: ["Wedding invitation", "Birthday invitation", "Christening invitation"] },
  { category: "Photo printing", color: "ink", items: ["Wallet size", "3R, 4R, 5R and 8R prints", "Photo restoration", "Photo editing"] },
  { category: "Digital printing", color: "yellow", items: ["Mug printing", "Calling cards", "Business cards", "PVC ID cards", "PVC students' ID set", "PVC teachers' ID set"] },
  { category: "T-shirt printing", color: "red", items: ["Silk screen printing", "Heat press printing", "Sublimation printing", "Vinyl printing"] },
  { category: "Supplies", color: "blue", items: ["Picture frames", "Photo paper and photo sticker", "Laminating film", "Dye and sublimation ink"] }
];

/* Shortcut so we can write $("#id") instead of document.querySelector("#id") */
const $ = (selector) => document.querySelector(selector);

const grid = $("#services-grid");
const filters = $("#filters");
const select = $("#service");

/* 3. BUILD THE CARDS, FILTER BUTTONS AND FORM DROPDOWN */
function makeFilter(label, category) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "filter";
  btn.textContent = label;
  btn.dataset.category = category; // "all" or a category name
  btn.setAttribute("aria-pressed", category === "all");
  filters.append(btn);
}

makeFilter("All", "all");

SERVICES.forEach((group) => {
  // One card per category, with one button per service
  const card = document.createElement("article");
  card.className = `card c-${group.color}`;
  card.dataset.category = group.category;
  card.innerHTML =
    `<h3>${group.category}</h3>` +
    group.items.map((name) => `<button class="item" type="button">${name}</button>`).join("");
  grid.append(card);

  makeFilter(group.category, group.category);

  // Same services go into the order form dropdown
  const optgroup = document.createElement("optgroup");
  optgroup.label = group.category;
  group.items.forEach((name) => optgroup.append(new Option(name, name)));
  select.append(optgroup);
});

/* Clicking a filter button shows only that category */
filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filters.querySelectorAll(".filter").forEach((b) => b.setAttribute("aria-pressed", b === btn));
  grid.querySelectorAll(".card").forEach((card) => {
    card.hidden = btn.dataset.category !== "all" && card.dataset.category !== btn.dataset.category;
  });
});

/* 4. CLICK A SERVICE -> fills the form and jumps to it */
grid.addEventListener("click", (e) => {
  const item = e.target.closest(".item");
  if (!item) return;
  select.value = item.textContent;
  $("#order").scrollIntoView({ behavior: "smooth" });
  $("#details").focus({ preventScroll: true });
});

/* 5. ORDER FORM - writes a message, copies it, then opens Messenger.
   (A static site has no server, so Messenger is where the order is actually sent.) */
$("#orderForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const message =
    `Hi Tristan Computer Services! I'm ${data.get("name")}. ` +
    `I'd like to ask about: ${data.get("service")}.\n${data.get("details") || ""}`;

  window.open(MESSENGER_URL, "_blank", "noopener");
  try {
    await navigator.clipboard.writeText(message);
    $("#status").textContent = "Message copied. Paste it in Messenger and send.";
  } catch {
    $("#status").textContent = "Messenger is open. Type your order there.";
  }
});

/* 6. MOBILE MENU + FOOTER YEAR */
const menuBtn = $("#menuBtn");
const nav = $("#nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  }
});

$("#year").textContent = new Date().getFullYear();
