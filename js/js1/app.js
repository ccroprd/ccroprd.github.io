/* ===== Menu hambúrguer ===== */
const hamburger_menu = document.querySelector(".hamburger-menu");
const container = document.querySelector(".container");

if (hamburger_menu && container) {
  hamburger_menu.addEventListener("click", () => {
    container.classList.toggle("active");
  });
}

/* ===== Slideshow automático (3s, transição suave) ===== */
(function () {
  const slides = document.querySelectorAll(".slideshow .slide");
  if (!slides.length) return;

  let i = 0;

  function show(index) {
    slides.forEach((s, k) => {
      s.style.opacity = k === index ? "1" : "0";
      s.style.zIndex = k === index ? "2" : "1";
    });
  }

  show(i);

  setInterval(() => {
    i = (i + 1) % slides.length;
    show(i);
  }, 3000);
})();

/* ===== Caixa de contato ===== */
(function () {
  const btn = document.getElementById("contactBtn");
  const box = document.getElementById("contactBox");
  const send = document.getElementById("cSend");
  if (!btn || !box) return;

  const fechar = () => {
    box.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    box.hidden = !box.hidden;
    btn.setAttribute("aria-expanded", String(!box.hidden));
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contact")) fechar();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fechar();
  });

  send.addEventListener("click", () => {
    const assunto = document.getElementById("cSubject").value.trim() || "Contato pelo site";
    const msg = document.getElementById("cMessage").value.trim();
    window.location.href =
      "mailto:contato@ccro.com.br?subject=" + encodeURIComponent(assunto) +
      "&body=" + encodeURIComponent(msg);
    fechar();
  });
})();
