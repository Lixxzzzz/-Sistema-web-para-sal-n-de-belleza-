const imagenes = document.querySelectorAll(".galeria-grid img");
const modal = document.getElementById("modal");
const imgGrande = document.getElementById("imgGrande");

imagenes.forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    imgGrande.src = img.src;
  });
});

modal.addEventListener("click", () => {
  modal.style.display = "none";
});


// Cuando carga la página
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

const links = document.querySelectorAll("a");

links.forEach(link => {
  link.addEventListener("click", function(e) {
    const url = this.href;

    if (url && !url.includes("#")) {
      e.preventDefault();

      document.body.classList.remove("loaded");

      setTimeout(() => {
        window.location.href = url;
      }, 500);
    }
  });
});


const form = document.getElementById("formCita");
const nombre = document.getElementById("nombre");
const telefono = document.getElementById("telefono");
const servicio = document.getElementById("servicio");
const fecha = document.getElementById("fecha");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (
    nombre.value === "" ||
    telefono.value === "" ||
    servicio.value === "" ||
    fecha.value === ""
  ) {
    mensaje.textContent = "❌ Por favor completa todos los campos";
    mensaje.style.color = "red";
  } else {
    mensaje.innerHTML = "🎉 ¡Cita agendada con éxito!";
mensaje.style.color = "green";


// Mostrar mensaje
mensaje.style.opacity = "1";
anuncio.style.transform = "translateY(0) scale(1.1)";
setTimeout(() => {
  anuncio.style.transform = "translateY(0) scale(1)";
}, 200);

// Ocultarlo después de 3 segundos
setTimeout(() => {
  mensaje.style.opacity = "0";
}, 3000);

    
    form.reset();
  }
});


const seccionCita = document.getElementById("cita");

window.addEventListener("scroll", () => {
  const posicion = seccionCita.getBoundingClientRect().top;
  const pantalla = window.innerHeight;

  if (posicion < pantalla - 100) {
    seccionCita.classList.add("visible");
  }
});




const anuncio = document.getElementById("anuncio");

function mostrarAnuncio() {
  anuncio.classList.add("visible");

  // Se oculta después de 3 segundos
  setTimeout(() => {
    anuncio.classList.remove("visible");
  }, 3000);
}

// Mostrar cada 10 segundos
setInterval(mostrarAnuncio, 5000);

// Mostrar uno al inicio (opcional)
mostrarAnuncio();



document.getElementById("btnCita").addEventListener("click", function(e) {
  e.preventDefault(); // evita el scroll
  abrirModal();       //  abre el modal
});


function abrirModal() {
  document.getElementById("modalCita").style.display = "block";
}

function cerrarModal() {
  document.getElementById("modalCita").style.display = "none";
}

// Cerrar si hace clic fuera del modal
window.onclick = function(event) {
  const modal = document.getElementById("modalCita");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};


