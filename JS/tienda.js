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
    },
    {   
        id:11,
        title: 'Blazer verde militar',
        price: 750,
        image: 'img/a_otono.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Abrigo formal listo para esa ocasión especial.'
    },
    {
        id:12,
        title: 'Abrigo blanco tejido',
        price: 639,
        image: 'img/a_otonoA.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Para un estilo casual, sin pasar frio.'
    },
    {
        id:13,
        title: 'Blazer estilo gabardina',
        price: 799,
        image: 'img/a_otonoB.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Tono café para no perder estilo.'
    },
    {
        id:14,
        title: 'Abrigo con caida',
        price: 679,
        image: 'img/a_otonoH.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Sé casual, viste magnifica con este abrigo para el otoño.'
    },
    {
        id:15,
        title: 'Suéter con rayas',
        price: 420,
        image: 'img/a_otonoR.jpg',
        categoria: 'abrigos',
        temporada: 'otono',
        description: 'Viste a la moda con este suéter de rayas.'
    },
    {
        id:16,
        title: 'Mezclilla con camisa y deportivos',
        price: 2033,
        image: 'img/c_verano.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Vive tu estilo con esos tonos verdes veraniegos.'
    },
    {
        id:17,
        title: 'Falda de mezclilla con blusa farol',
        price: 1650,
        image: 'img/c_veranoF.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Luce increíble y fresca con tonos rosáeceos.'
    },
    {
        id:18,
        title: 'Short claro con camisa casual',
        price: 1789,
        image: 'img/c_veranoS.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Disfruta cada paso y sientete libre.'
    },
    {
        id:19,
        title: 'Conjunto completo verde pistache',
        price: 3150,
        image: 'img/c_veranoZ.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'No te dificultes escogiendo, sientete libre de decidir.'
    },
    {
        id:20,
        title: 'Mezclilla con camisa oscura y fondo',
        price: 1650,
        image: 'img/conjunto_verano.jpg',
        categoria: 'conjuntos',
        temporada: 'verano',
        description: 'Inspira y respira con este conjunto que no podrás dejar de usar.'
    },
    {
        id:21,
        title: 'Vestido verde fresco',
        price: 560,
        image: 'img/v_verano.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Tu look de verano empieza aquí.'
    },
    {
        id:22,
        title: 'Vestido amarillo corto',
        price: 650,
        image: 'img/v_veranoA.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Sol, brisa y el vestido perfecto.'
    },
    {
        id:23,
        title: 'Vestido floreado desnivelado',
        price: 650,
        image: 'img/v_veranoF.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Estilo sin esfuerzo, todo el día.'
    },
    {
        id:24,
        title: 'Vestido largo - tirantes',
        price: 600,
        image: 'img/v_veranoL.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Menos complicaciones, más verano.'
    },
    {
        id:25,
        title: 'Vestido mezclilla corto',
        price: 700,
        image: 'img/v_veranoM.jpg',
        categoria: 'vestidos',
        temporada: 'verano',
        description: 'Hechos para días de sol y planes sin prisa.'
    },
    {
        id:26,
        title: 'Vestido cafe acampanado',
        price: 850,
        image: 'img/v_otono.jpg',
        categoria: 'vestidos',
        temporada: 'otono',
        description: 'Mantén tu temperatura sin perder el estilo.'
    },
    {
        id:27,
        title: 'Vestido cafe cuello cuadrado',
        price: 800,
        image: 'img/v_otonoA.jpg',
        categoria: 'vestidos',
        temporada: 'otono',
        description: 'Vibra con los tonos de la temporada y disfruta.'
    },
    {
        id:28,
        title: 'Vestido suelto tono café',
        price: 879,
        image: 'img/v_otonoB.jpg',
        categoria: 'vestidos',
        temporada: 'otono',
        description: 'Siente la libertad de vestir bien.'
    },
    {
        id:29,
        title: 'Vestido blanco ajustado',
        price: 950,
        image: 'img/v_invierno.jpg',
        categoria: 'vestidos',
        temporada: 'invierno',
        description: 'Disfruta la comodidad y la temperatura.'
    },
    {
        id:30,
        title: 'Vestido blanco largo caida libre',
        price: 1205,
        image: 'img/v_inviernoA.jpg',
        categoria: 'vestidos',
        temporada: 'invierno',
        description: 'Viste a la moda y con mucha comodidad.'
    },
    {
        id:31,
        title: 'Vestido cafe largo',
        price: 1150,
        image: 'img/v_inviernoB.jpg',
        categoria: 'vestidos',
        temporada: 'invierno',
        description: 'Se libre al usar este vestido que te da libertad.'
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