document.addEventListener("DOMContentLoaded", () => {
  // 1. Menú desplegable en celular
  const btnMenu = document.getElementById("btn-menu");
  const menuLateral = document.getElementById("menu-lateral");

  if (btnMenu && menuLateral) {
    btnMenu.addEventListener("click", () => {
      const estaAbierto = menuLateral.classList.toggle("abierto");
      btnMenu.setAttribute("aria-expanded", String(estaAbierto));
    });

    // Cerrar el menú al elegir una sección en vista móvil
    menuLateral.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", () => {
        if (window.innerWidth <= 820) {
          menuLateral.classList.remove("abierto");
          btnMenu.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  // 2. Minigalorías de proyectos con imágenes
  document.querySelectorAll("[data-galeria]").forEach((galeria) => {
    const imagenes = galeria.querySelectorAll(".minigaleria-imagen");
    const btnPrev = galeria.querySelector(".btn-galeria-prev");
    const btnNext = galeria.querySelector(".btn-galeria-next");
    const indicador = galeria.querySelector(".minigaleria-indicador");

    if (imagenes.length === 0) return;

    let indiceActual = 0;

    function mostrarImagen(nuevoIndice) {
      indiceActual = (nuevoIndice + imagenes.length) % imagenes.length;
      imagenes.forEach((img, idx) => {
        img.classList.toggle("activa", idx === indiceActual);
      });
      if (indicador) {
        indicador.textContent = `${indiceActual + 1} / ${imagenes.length}`;
      }
    }

    if (btnPrev) {
      btnPrev.addEventListener("click", () => mostrarImagen(indiceActual - 1));
    }

    if (btnNext) {
      btnNext.addEventListener("click", () => mostrarImagen(indiceActual + 1));
    }
  });

  // 3. Botón flotante para volver arriba
  const btnSubir = document.getElementById("btn-subir");

  if (btnSubir) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        btnSubir.classList.add("visible");
      } else {
        btnSubir.classList.remove("visible");
      }
    });

    btnSubir.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  // 4. Copiar correo sin exponerlo en texto plano directo
  const btnCopiarCorreo = document.getElementById("btn-copiar-correo");
  const estadoCopiado = document.getElementById("estado-copiado");

  if (btnCopiarCorreo) {
    btnCopiarCorreo.addEventListener("click", async () => {
      const usuario = btnCopiarCorreo.dataset.usuario;
      const dominio = btnCopiarCorreo.dataset.dominio;
      if (!usuario || !dominio) return;

      const correoCompleto = `${usuario}@${dominio}`;

      try {
        await navigator.clipboard.writeText(correoCompleto);
        if (estadoCopiado) {
          estadoCopiado.textContent = "Correo copiado al portapapeles";
        }
      } catch {
        if (estadoCopiado) {
          estadoCopiado.textContent = correoCompleto;
        }
      }
    });
  }

  // 5. Año actual en el pie de página
  const anioActual = document.getElementById("anio-actual");
  if (anioActual) {
    anioActual.textContent = String(new Date().getFullYear());
  }
});