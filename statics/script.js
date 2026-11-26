let platos = [
  {
    id: "chicharron-clasico",
    nombre: "Chicharrón entero",
    categoria: "chicharron",
    etiqueta: "El favorito",
    descripcion: "Doradito, jugoso y servido con su acompañamiento de la casa.",
    precio: 110,
    imagen: "./assets/img/imagen2.jpg.jpeg",
    alt: "Plato de chicharrón clásico"
  },
  {
    id: "Chicharrón-entero-medio",
    nombre: "Chicharrón entero medio",
    categoria: "Chicharrón",
    etiqueta: "El clásico",
    descripcion: "Una porción generosa de chicharrón entero, perfecta para compartir.",
    precio: 180,
    imagen: "./assets/img/imagen4.jpg.jpeg",
    alt: "Plato familiar de chicharrón entero y medio."
  },
  {
    id: "Medio-chicharron",
    nombre: "chicharron medio",
    categoria: "Chicharrón",
    etiqueta: "puro sabor",
    descripcion: "Chicharrón medio ideal para compartir entre dos personas.",
    precio: 70,
    imagen: "./assets/img/imagen3.jpg.jpeg",
    alt: "Chicharrón medio servido en plato"
  },
  {
    id: "tocino",
    nombre: "Tocino crujiente",
    categoria: "especial",
    etiqueta: "Bien crocante",
    descripcion: "Bien dorado, crocante y listo para alegrarte el día.",
    precio: 70,
    imagen: "./assets/img/imagen5.jpg.jpeg",
    alt: "Porción de tocino crujiente servido en plato"
  },
  {
    id: "escabeche-mixto",
    nombre: "Escabeche mixto",
    categoria: "especial",
    etiqueta: "Recomendado",
    descripcion: "Una buena porción de escabeche mixto para acompañar tu chicharrón.",
    precio: 60,
    imagen: "./assets/img/imagen6.jpg.jpeg",
    alt: "Plato completo con enrrollado , escabeche y ensalada fresca"
  },
  {
    id: "escabeche-de-pollo",
    nombre: "Escabeche de pollo",
    categoria: "especial",
    etiqueta: "Recomendado",
    descripcion: "Una buena porción de escabeche de pollo, caldito y su porcion de pan. disponible los dias lunes de escabeche.",
    precio: 30,
    imagen: "./assets/img/imagen1.jpg.jpeg",
    alt: "Plato con escabeche de pollo y verdura cocida"
  },
  {
    id: "refresco-de-pepa",
    nombre: "Refresco de pepa",
    categoria: "bebida",
    etiqueta: "Refrescante",
    descripcion: "Un refresco de pepa para refrescarte en el día.",
    precio: 10,
    imagen: "./assets/img/imagen7.jpg.jpg",
    alt: "Refresco de pepa"
  },
  {
    id: "tostado-con-tocino",
    nombre: "Tostado con tocino",
    categoria: "acompanamiento",
    etiqueta: "Para acompañar",
    descripcion: "Un acompañamiento extra para completar tu pedido.",
    precio: 10,
    imagen: "./assets/img/imagen8.jpg.jpeg",
    alt: "Porción extra de acompañamiento"
  }
];

let carrito = new Map();
let menuGrid = document.getElementById("menuGrid");
let cartItems = document.getElementById("cartItems");
let cartEmpty = document.getElementById("cartEmpty");
let cartFooter = document.getElementById("cartFooter");
let cartCount = document.getElementById("cartCount");
let cartTotal = document.getElementById("cartTotal");
let sendWhatsApp = document.getElementById("sendWhatsApp");
let numeroWhatsApp = "59163994632";

function formatoPrecio(monto) {
  return `Bs ${monto.toFixed(2)}`;
}

function obtenerNombreCategoria(categoria) {
  if (categoria === "acompanamiento") {
    return "Acompañamiento";
  }
  if (categoria === "chicharron") {
    return "Chicharrón";
  }
  return "Especial";
}

function crearTarjetaPlato(plato) {
  return `
      <div class="col-12 col-sm-6 col-lg-4">
        <article class="dish-card">
          <div class="dish-photo">
            <img src="${plato.imagen}" alt="${plato.alt}" loading="lazy">
            <span class="dish-tag">${plato.etiqueta}</span>
          </div>
          <div class="dish-body">
            <span class="dish-category">${obtenerNombreCategoria(plato.categoria)}</span>
            <div class="dish-title-row">
              <h3 class="dish-title">${plato.nombre}</h3>
              <span class="dish-price">${formatoPrecio(plato.precio)}</span>
            </div>
            <p class="dish-description">${plato.descripcion}</p>
            <button class="add-dish" type="button" data-add="${plato.id}" aria-label="Agregar ${plato.nombre} al pedido">
              Agregar al pedido <i class="bi bi-plus"></i>
            </button>
          </div>
        </article>
      </div>
  `;
}

function mostrarPlatos(filtro) {
  let contenido = "";
  let platosMostrados = 0;

  if (!filtro) {
    filtro = "todos";
  }

  for (let i = 0; i < platos.length; i++) {
    if (filtro === "todos" || platos[i].categoria === filtro) {
      contenido += crearTarjetaPlato(platos[i]);
      platosMostrados++;
    }
  }

  if (platosMostrados === 0) {
    contenido = '<div class="col-12 menu-empty">No hay platos en esta categoría por ahora.</div>';
  }

  menuGrid.innerHTML = contenido;
}

function obtenerPlato(id) {
  for (let i = 0; i < platos.length; i++) {
    if (platos[i].id === id) {
      return platos[i];
    }
  }
  return null;
}

function calcularCantidadTotal() {
  let cantidadTotal = 0;

  carrito.forEach(function (cantidad) {
    cantidadTotal += cantidad;
  });

  return cantidadTotal;
}

function calcularSubtotal() {
  let subtotal = 0;

  carrito.forEach(function (cantidad, id) {
    let plato = obtenerPlato(id);
    if (plato) {
      subtotal += plato.precio * cantidad;
    }
  });

  return subtotal;
}

function crearElementoCarrito(id, cantidad) {
  let plato = obtenerPlato(id);

  if (!plato) {
    return "";
  }

  return `
      <article class="cart-item">
        <img src="${plato.imagen}" alt="">
        <div>
          <h3 class="cart-item-name">${plato.nombre}</h3>
          <span class="cart-item-price">${formatoPrecio(plato.precio)} c/u</span>
          <div class="quantity-control" aria-label="Cantidad de ${plato.nombre}">
            <button type="button" data-quantity="-1" data-id="${id}" aria-label="Quitar uno de ${plato.nombre}"><i class="bi bi-dash"></i></button>
            <span>${cantidad}</span>
            <button type="button" data-quantity="1" data-id="${id}" aria-label="Agregar uno de ${plato.nombre}"><i class="bi bi-plus"></i></button>
          </div>
        </div>
        <strong class="cart-line-total">${formatoPrecio(plato.precio * cantidad)}</strong>
      </article>
  `;
}

function crearMensajePedido(subtotal) {
  let resumen = [];

  carrito.forEach(function (cantidad, id) {
    let plato = obtenerPlato(id);
    if (plato) {
      resumen.push(`${cantidad} x ${plato.nombre} — ${formatoPrecio(plato.precio * cantidad)}`);
    }
  });

  return `Hola, quiero hacer este pedido en Ek Gallo Eléctrico:\n${resumen.join("\n")}\nSubtotal: ${formatoPrecio(subtotal)}`;
}

function actualizarEnlaceWhatsApp(subtotal) {
  let textoPedido = crearMensajePedido(subtotal);
  sendWhatsApp.href = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(textoPedido)}`;
}

function actualizarCarrito() {
  let cantidadTotal = calcularCantidadTotal();
  let subtotal = calcularSubtotal();
  let contenidoCarrito = "";

  cartCount.textContent = String(cantidadTotal);
  cartEmpty.hidden = carrito.size > 0;
  cartFooter.hidden = carrito.size === 0;
  carrito.forEach(function (cantidad, id) {
    contenidoCarrito += crearElementoCarrito(id, cantidad);
  });
  cartItems.innerHTML = contenidoCarrito;
  cartTotal.textContent = formatoPrecio(subtotal);
  actualizarEnlaceWhatsApp(subtotal);
}

function cambiarCantidad(id, cambio) {
  let siguienteCantidad = (carrito.get(id) || 0) + cambio;
  if (siguienteCantidad <= 0) {
    carrito.delete(id);
  } else {
    carrito.set(id, siguienteCantidad);
  }
  actualizarCarrito();
}

function filtrarPlatos(evento) {
  let boton = evento.currentTarget;
  let filtroActivo = document.querySelector(".filter-chip.active");

  if (filtroActivo) {
    filtroActivo.classList.remove("active");
  }

  boton.classList.add("active");
  mostrarPlatos(boton.dataset.filter);
}

function agregarPlatoAlPedido(evento) {
  let boton = evento.target.closest("[data-add]");
  if (!boton) return;

  cambiarCantidad(boton.dataset.add, 1);
  boton.innerHTML = 'Agregado <i class="bi bi-check2"></i>';
  window.setTimeout(restaurarTextoBotonAgregar, 900, boton);
}

function restaurarTextoBotonAgregar(boton) {
  boton.innerHTML = 'Agregar al pedido <i class="bi bi-plus"></i>';
}

function actualizarCantidadDesdeCarrito(evento) {
  let boton = evento.target.closest("[data-quantity]");
  if (boton) cambiarCantidad(boton.dataset.id, Number(boton.dataset.quantity));
}

function configurarFiltros() {
  let botonesFiltro = document.querySelectorAll(".filter-chip");

  for (let i = 0; i < botonesFiltro.length; i++) {
    botonesFiltro[i].addEventListener("click", filtrarPlatos);
  }
}

function configurarEventosCarrito() {
  menuGrid.addEventListener("click", agregarPlatoAlPedido);
  cartItems.addEventListener("click", actualizarCantidadDesdeCarrito);
}

function iniciarPagina() {
  configurarFiltros();
  configurarEventosCarrito();
  mostrarPlatos("todos");
  actualizarCarrito();
}

iniciarPagina();
