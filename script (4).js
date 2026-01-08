const API_URL = "http://localhost:3000/productos";

function guardarProducto() {
  const nombre = document.getElementById("nombre").value;

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nombre })
  })
  .then(res => res.json())
  .then(() => listarProductos());
}

function listarProductos() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      const lista = document.getElementById("lista");
      lista.innerHTML = "";
      data.forEach(p => {
        lista.innerHTML += `<li>${p.nombre}</li>`;
      });
    });
}

listarProductos();