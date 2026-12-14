
const menuLinks = [
  { label: "Homepage", url: "index.html" },
  { label: "Atlante interattivo", url: "mappa.html" },
  { label: "Guerra del Vietnam", url: "vietnam.html" },
  { label: "Letteratura", url: "letteratura.html" },
  { label: "Scienze alimentari", url: "alimentazione.html" },
  { label: "Scienze motorie", url: "motoria.html" },
  { label: "Seconda guerra mondiale", url: "ww2.html" },
  { label: "Economia e diritto", url: "economia.html" },
  { label: "Español", url: "spagnolo.html" },
  { label: "Français", url: "francese.html" }
];

const currentPage = location.pathname.split("/").pop() || "index.html";

const linksHTML = menuLinks.map(item => {
  const active = currentPage === item.url ? "active" : "";
  const home = item.url === "index.html" ? "menu-home" : "";
  return `<a href="${item.url}" class="${active} ${home}">${item.label}</a>`;
}).join("");

document.body.insertAdjacentHTML("beforeend", `
  <button id="museum-menu-button" aria-label="Apri il menu" aria-expanded="false">
    ☰ MENU
  </button>

  <div id="museum-menu-overlay"></div>

  <nav id="museum-side-menu" aria-label="Navigazione principale">
    <div class="menu-top">
      <div class="menu-title">ESPLORA IL MUSEO</div>
      <button class="menu-close" aria-label="Chiudi il menu">×</button>
    </div>

    <div class="menu-label">TUTTE LE SEZIONI</div>
    ${linksHTML}
  </nav>
`);

const button = document.getElementById("museum-menu-button");
const menu = document.getElementById("museum-side-menu");
const overlay = document.getElementById("museum-menu-overlay");
const closeButton = menu.querySelector(".menu-close");

function openMenu() {
  menu.classList.add("open");
  overlay.classList.add("open");
  document.body.classList.add("menu-is-open");
  button.setAttribute("aria-expanded", "true");
}

function closeMenu() {
  menu.classList.remove("open");
  overlay.classList.remove("open");
  document.body.classList.remove("menu-is-open");
  button.setAttribute("aria-expanded", "false");
}

button.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
