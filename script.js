
/* =========================================
   GONZALO SEGOVIA - JAVASCRIPT
========================================= */

// ANO AUTOMÁTICO NO RODAPÉ
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// =========================================
// MENU MÓVEL
// =========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Fechar menu" : "Abrir menu"
    );
  });

  // Fechar menu ao selecionar uma ligação
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  // Fechar menu com a tecla Escape
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Fechar menu ao clicar fora
  document.addEventListener("click", event => {
    if (
      navLinks.classList.contains("active") &&
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  // Fechar menu ao voltar ao ecrã desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) {
      closeMenu();
    }
  });
}

// =========================================
// FORMULÁRIO DE CONTACTO - FORMSPREE
// =========================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

if (contactForm && formStatus && submitBtn) {

  const originalButtonText = submitBtn.innerHTML;

  contactForm.addEventListener("submit", async event => {

    event.preventDefault();

    // Evitar envios duplicados
    if (submitBtn.disabled) return;

    // Validar campos
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "A enviar...";

    formStatus.textContent = "";
    formStatus.className = "form-status";

    try {

      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {

        formStatus.textContent =
          "Mensagem enviada com sucesso! Entrarei em contacto em breve.";

        formStatus.classList.add("success");

        contactForm.reset();

      } else {

        formStatus.textContent =
          "Não foi possível enviar a mensagem. Verifique os dados e tente novamente.";

        formStatus.classList.add("error");

      }

    } catch (error) {

      formStatus.textContent =
        "Erro de ligação. Verifique a sua internet e tente novamente.";

      formStatus.classList.add("error");

    } finally {

      submitBtn.disabled = false;
      submitBtn.innerHTML = originalButtonText;

    }

  });
}
