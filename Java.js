document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("busqueda-input");
  const button = document.getElementById("busqueda-boton");

  const redirecciones = {
    "inicio": "index.html",
    "conozcanos": "index.html",
    "conózcanos": "index.html",
    "docentes": "docentes.html",
    "administrativos": "docentes.html",
    "estudiantes": "estudiantes.html",
    "ctp de copal": "ctp.html",
    "copal": "ctp.html",
    "noticias": "noticias.html",
    "oferta extracurricular": "oferta-extracurricular.html",
    "arte": "arte.html",
    "deporte": "deporte.html",
    "cooperativa": "cooperativa.html",
    "informacion": "informacion.html",
    "información": "informacion.html",
    "oferta tecnica": "oferta-tecnica.html",
    "oferta técnica": "oferta-tecnica.html",
    "oferta-demanda": "oferta-demanda.html",
    "oferta demanda": "oferta-demanda.html",
    "talleres": "talleres.html",
    "especialidad": "especialidad.html"
  };

  button.addEventListener("click", () => {
    const valor = input.value.trim().toLowerCase();

    // Búsqueda parcial
    const claveCoincidente = Object.keys(redirecciones).find(clave => valor.includes(clave));
    if (claveCoincidente) {
      window.location.href = redirecciones[claveCoincidente];
    } else {
      alert("Página no encontrada. Intenta con palabras como: inicio, docentes, especialidad, cooperativa, etc.");
    }
  });

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      button.click();
    }
  });

  // Submenús toggle
  const toggles = document.querySelectorAll(".submenu-toggle");

  toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
      const parentLi = toggle.closest(".has-submenu");
      const submenu = parentLi.querySelector(".submenu");

      // Cierra otros submenús
      document.querySelectorAll(".has-submenu").forEach(li => {
        if (li !== parentLi) {
          li.classList.remove("open");
          li.querySelector(".submenu").classList.remove("visible");
        }
      });

      // Alterna el actual
      submenu.classList.toggle("visible");
      parentLi.classList.toggle("open");
    });
  });

  // Cierre de submenús al hacer clic fuera
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-submenu")) {
      document.querySelectorAll(".has-submenu").forEach(li => {
        li.classList.remove("open");
        li.querySelector(".submenu").classList.remove("visible");
      });
    }
  });

  // Cierre de submenús al hacer scroll
  window.addEventListener("scroll", () => {
    document.querySelectorAll(".has-submenu").forEach(li => {
      li.classList.remove("open");
      li.querySelector(".submenu").classList.remove("visible");
    });
  });
});
