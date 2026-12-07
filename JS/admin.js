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
    },
    {   
        title: 'Blazer verde militar',
        price: 750,
        image: 'img/a_otono.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Abrigo formal listo para esa ocasión especial.'
    },
    {
        title: 'Abrigo blanco tejido',
        price: 639,
        image: 'img/a_otonoA.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Para un estilo casual, sin pasar frio.'
    },
    {
        title: 'Blazer estilo gabardina',
        price: 799,
        image: 'img/a_otonoB.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Tono café para no perder estilo.'
    },
    {
        title: 'Abrigo con caida',
        price: 679,
        image: 'img/a_otonoH.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Sé casual, viste magnifica con este abrigo para el otoño.'
    },
    {
        title: 'Suéter con rayas',
        price: 420,
        image: 'img/a_otonoR.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Viste a la moda con este suéter de rayas.'
    },
    {
        title: 'Mezclilla con camisa y deportivos',
        price: 2033,
        image: 'img/c_verano.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Vive tu estilo con esos tonos verdes veraniegos.'
    },
    {
        title: 'Falda de mezclilla con blusa farol',
        price: 1650,
        image: 'img/c_veranoF.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Luce increíble y fresca con tonos rosáeceos.'
    },
    {
        title: 'Short claro con camisa casual',
        price: 1789,
        image: 'img/c_veranoS.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Disfruta cada paso y sientete libre.'
    },
    {
        title: 'Conjunto completo verde pistache',
        price: 3150,
        image: 'img/c_veranoZ.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'No te dificultes escogiendo, sientete libre de decidir.'
    },
    {
        title: 'Mezclilla con camisa oscura y fondo',
        price: 1650,
        image: 'img/conjunto_verano.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Inspira y respira con este conjunto que no podrás dejar de usar.'
    },
    {
        title: 'Vestido verde fresco',
        price: 560,
        image: 'img/v_verano.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Tu look de verano empieza aquí.'
    },
    {
        title: 'Vestido amarillo corto',
        price: 650,
        image: 'img/v_veranoA.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Sol, brisa y el vestido perfecto.'
    },
    {
        title: 'Vestido floreado desnivelado',
        price: 650,
        image: 'img/v_veranoF.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Estilo sin esfuerzo, todo el día.'
    },
    {
        title: 'Vestido largo - tirantes',
        price: 600,
        image: 'img/v_veranoL.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Menos complicaciones, más verano.'
    },
    {
        title: 'Vestido mezclilla corto',
        price: 700,
        image: 'img/v_veranoM.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Hechos para días de sol y planes sin prisa.'
    },
    {
        title: 'Vestido cafe acampanado',
        price: 850,
        image: 'img/v_otono.jpg',
        categoria: 'vestidos',
        temporada: 'otono',
        description: 'Mantén tu temperatura sin perder el estilo.'
    },
    {
        title: 'Vestido cafe cuello cuadrado',
        price: 800,
        image: 'img/v_otonoA.jpg',
        categoria: 'vestidos',
        temporada: 'otono',
        description: 'Vibra con los tonos de la temporada y disfruta.'
    },
    {
        title: 'Vestido suelto tono café',
        price: 879,
        image: 'img/v_otonoB.jpg',
        categoria: 'vestidos',
        temporada: 'otono',
        description: 'Siente la libertad de vestir bien.'
    },
    {
        title: 'Vestido blanco ajustado',
        price: 950,
        image: 'img/v_invierno.jpg',
        categoria: 'vestidos',
        temporada: 'invierno',
        description: 'Disfruta la comodidad y la temperatura.'
    },
    {
        title: 'Vestido blanco largo caida libre',
        price: 1205,
        image: 'img/v_inviernoA.jpg',
        categoria: 'vestidos',
        temporada: 'invierno',
        description: 'Viste a la moda y con mucha comodidad.'
    },
    {
        title: 'Vestido cafe largo',
        price: 1150,
        image: 'img/v_inviernoB.jpg',
        categoria: 'vestidos',
        temporada: 'invierno',
        description: 'Se libre al usar este vestido que te da libertad.'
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