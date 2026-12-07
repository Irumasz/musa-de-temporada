// ADMINISTRACIÓN: muestra las prendas locales de Musa de Temporada.
const usuario = JSON.parse(sessionStorage.getItem('usuario') || 'null');
const contenedor = document.getElementById('productos');

// EDICIÓN: usa aquí las mismas prendas, precios y rutas del catálogo.
const productosTienda = [
    {
        title: 'Look de invierno con chamarra de borrega',
        price: 899,
        image: 'img/look-invierno-borrega.jpg',
        categoria: 'Abrigos',
        temporada: 'Invierno'
    },
    {
        title: 'Look urbano con chamarra de cuero',
        price: 799,
        image: 'img/look-otono-cuero.jpg',
        categoria: 'Conjuntos',
        temporada: 'Otoño'
    },
    {
        title: 'Look de invierno con suéter azul',
        price: 749,
        image: 'img/look-invierno-azul.jpg',
        categoria: 'Conjuntos',
        temporada: 'Invierno'
    },
    {
        title: 'Look de otoño con abrigo largo',
        price: 1099,
        image: 'img/look-otono-abrigo.jpg',
        categoria: 'Abrigos',
        temporada: 'Otoño'
    },
    {
        title: 'Look de invierno con chamarra acolchada',
        price: 999,
        image: 'img/look-invierno-acolchado.jpg',
        categoria: 'Abrigos',
        temporada: 'Invierno'
    },
    {
        title: 'Look de otoño con suéter color vino',
        price: 699,
        image: 'img/look-otono-burdeos.jpg',
        categoria: 'Conjuntos',
        temporada: 'Otoño'
    },
    {
        title: 'Vestido de cuadros',
        price: 849,
        image: 'img/vestido-cuadros.jpg',
        categoria: 'Vestidos',
        temporada: 'Primavera'
    },
    {
        title: 'Atuendo fresco con bolso grande',
        price: 1099,
        image: 'img/look-verano.png',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Atuendo sencillo para verano.'
    },
    {
        title: 'Vestido azul largo y fresco',
        price: 899,
        image: 'img/vestido-azul.png',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Atuendo sofisticado para el día.'
    },
    {
        title: 'Vestido verde largo y fresco',
        price: 1099,
        image: 'img/conjunto-primavera.png',
        categoria: 'conjuntos',
        temporada: 'primavera',
        description: 'Atuendo sofisticado para el día.'
    }
];

// Solo entra al panel el usuario administrador.
if (!usuario || usuario.rol !== 'administrador') {
    window.location.href = 'login.html';
} else {
    document.getElementById('usuario').innerText =
        '👋 Hola, ' + usuario.nombre;

    document.getElementById('cerrarSesion').addEventListener('click', () => {
        sessionStorage.removeItem('usuario');
        window.location.href = 'login.html';
    });

    cargarProductos();
}

// Muestra las prendas locales en el panel.
function cargarProductos() {
    contenedor.innerHTML = '';

    productosTienda.forEach(producto => {
        contenedor.innerHTML += `
            <div class="col-md-4 col-lg-3">
                <div class="card tarjeta-producto shadow-sm h-100">
                    <img src="${producto.image}"
                         class="card-img-top p-3"
                         alt="${producto.title}">

                    <div class="card-body">
                        <h2 class="h6">${producto.title}</h2>
                        <p class="mb-1">Categoría: ${producto.categoria}</p>
                        <p class="mb-1">Temporada: ${producto.temporada}</p>
                        <p class="fw-bold">$${producto.price}</p>
                    </div>
                </div>
            </div>`;
    });
}