// Pon tus fotos en una carpeta llamada "fotos" y escribe aquí sus nombres
const fotos = [
  "fotos/foto1.jpg",
  "fotos/foto2.jpg",
  "fotos/foto3.jpg",
  "fotos/foto4.jpg",
  "fotos/foto5.jpg",
  "fotos/foto6.jpg"
];

const galeria = document.getElementById("galeria");
const visor = document.getElementById("visor");
const fotoGrande = document.getElementById("foto-grande");

fotos.forEach((ruta, i) => {
  const boton = document.createElement("button");
  boton.className = "foto";

  const img = document.createElement("img");
  img.src = ruta;
  img.alt = "Foto " + (i + 1);
  img.loading = "lazy";
  img.onerror = () => { boton.textContent = "Foto " + (i + 1); };

  boton.appendChild(img);
  boton.addEventListener("click", () => {
    if (!boton.contains(img)) return;
    fotoGrande.src = ruta;
    fotoGrande.alt = img.alt;
    visor.hidden = false;
  });
  galeria.appendChild(boton);
});

document.getElementById("cerrar").addEventListener("click", () => { visor.hidden = true; });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") visor.hidden = true; });

document.getElementById("entrar").addEventListener("click", () => {
  document.getElementById("aviso-edad").hidden = true;
  document.getElementById("sitio").inert = false;
  document.body.classList.remove("bloqueado");
});
