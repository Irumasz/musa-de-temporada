// DETALLE: muestra la prenda elegida desde el catálogo.
const producto = JSON.parse(sessionStorage.getItem('producto') || 'null');
const detalle = document.getElementById('detalleProducto');
const contador = document.getElementById('carrito');

// Muestra cuántas prendas distintas hay en la bolsa al abrir el detalle.
const carritoActual = JSON.parse(sessionStorage.getItem('carrito') || '[]');

if (contador) {
    contador.innerText = carritoActual.length;
}

if (producto) {
    let categoria = 'Vestidos';

    if (producto.categoria === 'abrigos') {
        categoria = 'Abrigos';
    } else if (producto.categoria === 'conjuntos') {
        categoria = 'Conjuntos';
    }

    detalle.innerHTML = `
        <div class="col-md-5 text-center">
            <img src="${producto.image}"
                 class="img-fluid"
                 style="max-height:380px"
                 alt="${producto.title}">
        </div>

        <div class="col-md-7">
            <p>${categoria}</p>
            <h1>${producto.title}</h1>
            <p>Temporada: ${producto.temporada}</p>
            <p class="fs-4 fw-bold">$${producto.price}</p>
            <p>${producto.description}</p>

            <button id="agregar" class="btn btn-primary">
                Agregar al carrito
            </button>

            <a href="tienda.html" class="btn btn-outline-dark">
                Volver a la tienda
            </a>
        </div>`;

    document.getElementById('agregar').addEventListener('click', () => {
        agregarAlCarrito(producto);
    });
} else {
    detalle.innerHTML =
        '<div class="col-12">Selecciona una prenda desde el catálogo.</div>';
}

// Guarda la prenda en el carrito y actualiza el contador.
function agregarAlCarrito(producto) {
    const carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');
    const indice = carrito.findIndex(p => p.id === producto.id);

    if (indice >= 0) {
        carrito[indice].cantidad += 1;
    } else {
        const productoNuevo = {
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.image,
            cantidad: 1
        };

        carrito.push(productoNuevo);
    }

    sessionStorage.setItem('carrito', JSON.stringify(carrito));

    if (contador) {
        contador.innerText = carrito.length;
    }

    alert('Prenda agregada al carrito');
}