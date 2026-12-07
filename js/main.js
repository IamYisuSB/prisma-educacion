// Número de WhatsApp en formato internacional, sin "+" ni espacios (ej. 593991234567).
const WHATSAPP_NUMBER = "";

document.querySelectorAll("[data-wa]").forEach((el) => {
  const text = encodeURIComponent(el.dataset.wa);
  el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  el.target = "_blank";
  el.rel = "noopener";
});
document.getElementById("year").textContent = new Date().getFullYear();
