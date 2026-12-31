(() => {
  const header = document.getElementById("header");
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("nav");

  /* Header con fondo al hacer scroll */
  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Menú móvil */
  const closeNav = () => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
  }

  /* Aparición de secciones */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* Año del footer */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Formulario de contacto -> correo */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const EMAIL = "rupradoia@gmail.com";

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const value = (name) => String(data.get(name) || "").trim();

      const nombre = value("nombre");
      const empresa = value("empresa");
      const correo = value("correo");
      const telefono = value("telefono");
      const interes = value("interes");
      const mensaje = value("mensaje");

      const subject = `Cotización: ${interes} - ${nombre}${empresa ? ` (${empresa})` : ""}`;
      const body = [
        `Nombre: ${nombre}`,
        `Empresa: ${empresa || "No especificada"}`,
        `Correo: ${correo}`,
        `WhatsApp: ${telefono || "No especificado"}`,
        `Interés: ${interes}`,
        "",
        "Proyecto:",
        mensaje,
      ].join("\n");

      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (status) {
        status.textContent = `Abrimos tu cliente de correo con el mensaje listo. Si no pasa nada, escríbenos a ${EMAIL}`;
      }
    });
  }
})();

/* RF-19 / CA-35: Chatwoot asíncrono, condicionado a token.
   Sin CHATWOOT_WEBSITE_TOKEN no se carga ningún script de terceros
   (cero errores de consola en GitHub Pages). */
(function () {
  "use strict";
  var CHATWOOT_BASE_URL = "https://app.chatwoot.com";
  var CHATWOOT_WEBSITE_TOKEN = ""; // Pendiente: token real del inbox web de Chatwoot

  window.chatwootSettings = {
    hideMessageBubble: false,
    position: "right",
    locale: "es",
    type: "standard",
    darkMode: "dark"
  };

  if (!CHATWOOT_WEBSITE_TOKEN) {
    return; // Chatwoot no configurado: solo queda el botón de WhatsApp.
  }

  var script = document.createElement("script");
  script.src = CHATWOOT_BASE_URL + "/packs/js/sdk.js";
  script.defer = true;
  script.async = true;
  script.onload = function () {
    if (window.chatwootSDK) {
      window.chatwootSDK.run({
        websiteToken: CHATWOOT_WEBSITE_TOKEN,
        baseUrl: CHATWOOT_BASE_URL
      });
    }
  };
  document.body.appendChild(script);
})();
