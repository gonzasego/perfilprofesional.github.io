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

// Envío de formulario Formspree
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.textContent = "A enviar...";
  formStatus.textContent = "";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      formStatus.textContent = "Mensagem enviada com sucesso! Entrarei em contacto em breve.";
      formStatus.className = "form-status success";
      contactForm.reset();
    } else {
      formStatus.textContent = "Não foi possível enviar a mensagem. Verifique os campos e tente novamente.";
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
