// Número de WhatsApp en formato internacional, sin "+" ni espacios (ej. 593991234567).
const WHATSAPP_NUMBER = "593968010917";

document.querySelectorAll("[data-wa]").forEach((el) => {
  const text = encodeURIComponent(el.dataset.wa);
  el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  el.target = "_blank";
  el.rel = "noopener";
});
// Año del copyright: se actualiza solo con la fecha del visitante.
const yearEl = document.getElementById("year");
if (yearEl) {
  const year = String(new Date().getFullYear());
  yearEl.textContent = year;
  yearEl.dateTime = year;
}

// Menú hamburguesa (móvil y tablet).
const header = document.querySelector(".top");
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

if (header && menuToggle && menu) {
  const setMenu = (open) => {
    header.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };

  menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  // Cerrar al elegir una sección.
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  // Cerrar con Escape y devolver el foco al botón.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Cerrar al tocar fuera del menú.
  document.addEventListener("click", (e) => {
    if (header.classList.contains("is-open") && !header.contains(e.target)) setMenu(false);
  });

  // Si se agranda la pantalla al tamaño escritorio, resetear.
  window.matchMedia("(min-width: 1025px)").addEventListener("change", (e) => {
    if (e.matches) setMenu(false);
  });
}
