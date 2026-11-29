const moreOpen = document.getElementById("moreOpen");
const moreMenu = document.getElementById("moreMenu");
const loginModal = document.getElementById("loginModal");
const loginOpen = document.getElementById("loginOpen");
const loginClose = document.getElementById("loginClose");
const loginFeedback = document.getElementById("loginFeedback");
let selectedRole = "";

moreOpen.addEventListener("click", () => {
  const isOpen = moreMenu.classList.toggle("open");
  moreOpen.setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu-wrap")) {
    moreMenu.classList.remove("open");
    moreOpen.setAttribute("aria-expanded", "false");
  }
});
moreMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  moreMenu.classList.remove("open");
  moreOpen.setAttribute("aria-expanded", "false");
}));

function openLogin() {
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLogin() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
loginOpen.addEventListener("click", openLogin);
loginClose.addEventListener("click", closeLogin);
loginModal.addEventListener("click", event => {
  if (event.target === loginModal) closeLogin();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLogin();
});

document.querySelectorAll(".role-option").forEach(button => {
  button.addEventListener("click", () => {
    selectedRole = button.dataset.role;
    document.querySelectorAll(".role-option").forEach(option => option.classList.remove("selected"));
    button.classList.add("selected");
    loginFeedback.textContent = `Perfil selecionado: ${selectedRole}. Informe seus dados para continuar.`;
  });
});

document.getElementById("loginForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!selectedRole) {
    loginFeedback.textContent = "Selecione primeiro o perfil Gestor ou Motorista.";
    return;
  }
  loginFeedback.textContent = `Demonstração: acesso de ${selectedRole} selecionado. A autenticação ainda precisa de um backend.`;
});

document.getElementById("year").textContent = new Date().getFullYear();

// Realça a seção atual na navegação.
const navLinks = [...document.querySelectorAll(".main-nav a")];
const sections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-25% 0px -65% 0px" });
  sections.forEach(section => section && observer.observe(section));
}
