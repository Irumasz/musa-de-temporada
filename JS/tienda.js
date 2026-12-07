const productosTienda = [
    {
        id: 1,
        title: 'Look de invierno con chamarra de borrega',
        price: 899,
        image: 'img/look-invierno-borrega.jpg',
        categoria: 'abrigos',
        temporada: 'invierno',
        description: 'Look cálido con chamarra de borrega.'
    },
    {
        id: 2,
        title: 'Look urbano con chamarra de cuero',
        price: 799,
        image: 'img/look-otono-cuero.jpg',
        categoria: 'conjuntos',
        temporada: 'otono',
        description: 'Look urbano para los días frescos.'
    },
    {
        id: 3,
        title: 'Look de invierno con suéter azul',
        price: 749,
        image: 'img/look-invierno-azul.jpg',
        categoria: 'conjuntos',
        temporada: 'invierno',
        description: 'Look cómodo con suéter azul y bufanda.'
    },
    {
        id: 4,
        title: 'Look de otoño con abrigo largo',
        price: 1099,
        image: 'img/look-otono-abrigo.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Look de otoño con abrigo largo.'
    },
    {
        id: 5,
        title: 'Look de invierno con chamarra acolchada',
        price: 999,
        image: 'img/look-invierno-acolchado.jpg',
        categoria: 'abrigos',
        temporada: 'invierno',
        description: 'Look abrigado con chamarra acolchada.'
    },
    {
        id: 6,
        title: 'Look de otoño con suéter color vino',
        price: 699,
        image: 'img/look-otono-burdeos.jpg',
        categoria: 'conjuntos',
        temporada: 'otono',
        description: 'Look de otoño con suéter color vino.'
    },
    {
        id: 7,
        title: 'Vestido de cuadros',
        price: 849,
        image: 'img/vestido-cuadros.jpg',
        categoria: 'vestidos',
        temporada: 'primavera',
        description: 'Vestido de cuadros para un día cálido.'
    },
    {
        id: 8,
        title: 'Atuendo fresco con bolso grande',
        price: 1099,
        image: 'img/look-verano.png',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Atuendo sencillo para verano.'
    },
    {
        id: 9,
        title: 'Vestido azul largo y fresco',
        price: 899,
        image: 'img/vestido-azul.png',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Atuendo sofisticado para el día.'
    },
    {
        id: 10,
        title: 'Vestido verde largo y fresco',
        price: 1099,
        image: 'img/conjunto-primavera.png',
        categoria: 'conjuntos',
        temporada: 'primavera',
        description: 'Atuendo sofisticado para el día.'
    }
];

const contenedor = document.getElementById('productos');
const filtro = document.getElementById('filtro');
const categoriaSelect = document.getElementById('categoriaSelect');
const temporadaSelect = document.getElementById('temporadaSelect');
const carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');
const usuario = JSON.parse(sessionStorage.getItem('usuario') || 'null');

document.getElementById('usuario').innerText = '👋 Hola, ' + usuario.nombre;

// Muestra un color de fondo según la temporada seleccionada.
function cambiarAmbiente(temporada) {
    if (temporada === 'primavera') {
        document.body.style.backgroundColor = '#e8f3df';
    } else if (temporada === 'verano') {
        document.body.style.backgroundColor = '#fff2cc';
    } else if (temporada === 'otono') {
        document.body.style.backgroundColor = '#f3dfc7';
    } else if (temporada === 'invierno') {
        document.body.style.backgroundColor = '#dce8f2';
    } else {
        document.body.style.backgroundColor = '#ffffff';
    }
}

// Carga las prendas que coinciden con los filtros.
function cargarProductos() {
    const texto = filtro.value.toLowerCase();
    const categoria = categoriaSelect.value;
    const temporada = temporadaSelect.value;

    cambiarAmbiente(temporada);
    contenedor.innerHTML = '';

    const productosFiltrados = productosTienda.filter(producto => {
        const coincideTexto = producto.title.toLowerCase().includes(texto);
        const coincideCategoria =
            categoria === 'todas' || producto.categoria === categoria;
        const coincideTemporada =
            temporada === 'todas' || producto.temporada === temporada;

        return coincideTexto && coincideCategoria && coincideTemporada;
    });

    if (productosFiltrados.length === 0) {
        contenedor.innerHTML =
            '<div class="text-center">No se encontraron prendas.</div>';
        return;
    }

    productosFiltrados.forEach(producto => {
        contenedor.innerHTML += `
            <div class="col-md-3">
                <div class="card shadow-sm h-100">
                    <img src="${producto.image}"
                         class="card-img-top p-3"
                         style="height:250px; object-fit:contain"
                         alt="${producto.title}">

                    <div class="card-body d-flex flex-column">
                        <h6 class="card-title">${producto.title}</h6>
                        <p class="card-text">Temporada: ${producto.temporada}</p>
                        <p class="card-text fw-bold">$${producto.price}</p>

                        <button class="btn btn-outline-dark mb-2 btnDetalle"
                                data-id="${producto.id}">
                            Ver prenda
                        </button>

                        <button class="btn btn-primary btnAgregar"
                                data-id="${producto.id}">
                            Agregar al carrito
                        </button>
                    </div>
                </div>
            </div>`;
    });

    // Abre el detalle de la prenda elegida.
    document.querySelectorAll('.btnDetalle').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const producto = productosTienda.find(p => p.id === id);

            sessionStorage.setItem('producto', JSON.stringify(producto));
            window.location.href = 'detalle.html';
        });
    });

    // Agrega la prenda al carrito.
    document.querySelectorAll('.btnAgregar').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const producto = productosTienda.find(p => p.id === id);
            agregarAlCarrito(producto);
        });
    });
}

// Guarda la prenda en sessionStorage.
function agregarAlCarrito(producto) {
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
    document.getElementById('carrito').innerText = carrito.length;
    alert('Prenda agregada al carrito');
}

// Actualiza el catálogo al escribir o cambiar los filtros.
filtro.addEventListener('keyup', cargarProductos);
categoriaSelect.addEventListener('change', cargarProductos);
temporadaSelect.addEventListener('change', cargarProductos);

// Muestra el número de artículos y carga el catálogo.
document.getElementById('carrito').innerText = carrito.length;
cargarProductos();