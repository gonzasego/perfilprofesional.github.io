// Año automático en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menú móvil
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Envío de formulario sin salir de la página (Formspree)
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const actionUrl = contactForm.getAttribute("action");
  if (actionUrl.includes("SEU_ID_FORMSPREE")) {
    formStatus.textContent = "Configuração pendente: substitua 'SEU_ID_FORMSPREE' pelo seu ID do Formspree no index.html.";
    formStatus.className = "form-status error";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "A enviar...";
  formStatus.textContent = "";

  try {
    const response = await fetch(actionUrl, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      formStatus.textContent = "Mensagem enviada com sucesso! Entrarei em contacto em breve.";
      formStatus.className = "form-status success";
      contactForm.reset();
    } else {
      formStatus.textContent = "Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.";
      formStatus.className = "form-status error";
    }
  } catch (error) {
    formStatus.textContent = "Erro de ligação. Verifique a sua internet e tente novamente.";
    formStatus.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Enviar Mensagem";
  }
});
