document.addEventListener("DOMContentLoaded", typeWriter);

const text = "LuxuryHosting";
let i = 0;
const speed = 120;
const brand = document.querySelector(".brand-text");

function typeWriter() {
  if (!brand) return;
  brand.textContent = ""; // Limpiar antes de escribir
  function type() {
    if (i < text.length) {
      brand.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

document.addEventListener("DOMContentLoaded", typeWriter);
