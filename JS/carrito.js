// CARRITO: lee la sesión y prepara el contenido.
const usuario = JSON.parse(sessionStorage.getItem('usuario') || 'null');
const contenido = document.getElementById('contenidoCarrito');
const vaciar = document.getElementById('vaciarBtn');
const estacion = sessionStorage.getItem('estacion');

if(!usuario || usuario.rol !== 'cliente'){
    window.location.href = 'login.html';
}else{
    if(estacion && estacion !== 'todas')
        document.body.classList.add('ambiente-' + estacion);

    document.getElementById('usuario').innerText = '👋 Hola, ' + usuario.nombre;

    document.getElementById('cerrarSesion').addEventListener('click', () => {
        sessionStorage.removeItem('usuario');
        window.location.href = 'login.html';
    });

    cargarCarrito();
}

function cargarCarrito(){
    const carrito = JSON.parse(sessionStorage.getItem('carrito') || '[]');

    document.getElementById('carrito').innerText =
        '(' + carrito.length + ' prendas)';

    if(carrito.length === 0){
        contenido.innerHTML =
            '<div class="alert alert-info">Tu bolsa está vacía.</div>';
        return;
    }

    let total = 0;
    let lista = '<div class="list-group">';

    carrito.forEach((producto, i) => {
        const subtotal = producto.price * producto.cantidad;
        total += subtotal;

        lista +=
            '<div class="list-group-item d-flex align-items-center flex-wrap">' +
                '<img src="' + producto.image + '" style="height:60px" class="me-3" alt="' + producto.title + '">' +
                '<div class="flex-grow-1">' +
                    '<h2 class="h6">' + producto.title + '</h2>' +
                    '<p class="mb-1">Precio: $' + producto.price + '</p>' +
                    '<p class="mb-1">Subtotal: $' + subtotal.toFixed(2) + '</p>' +
                '</div>' +
                '<div class="mt-2">' +
                    '<button class="btn btn-sm btn-outline-secondary disminuir" data-index="' + i + '">-</button>' +
                    '<span class="mx-2">' + producto.cantidad + '</span>' +
                    '<button class="btn btn-sm btn-outline-secondary aumentar" data-index="' + i + '">+</button>' +
                    '<button class="btn btn-sm btn-danger eliminar" data-index="' + i + '">Eliminar</button>' +
                '</div>' +
            '</div>';
    });

    lista +=
        '</div><div class="mt-3"><h2 class="h4">Total: $' +
        total.toFixed(2) + '</h2></div>';

    contenido.innerHTML = lista;

    document.querySelectorAll('.aumentar').forEach(boton => {
        boton.addEventListener('click', () => {
            cambiarCantidad(carrito, parseInt(boton.dataset.index), 1);
        });
    });

    document.querySelectorAll('.disminuir').forEach(boton => {
        boton.addEventListener('click', () => {
            cambiarCantidad(carrito, parseInt(boton.dataset.index), -1);
        });
    });

    document.querySelectorAll('.eliminar').forEach(boton => {
        boton.addEventListener('click', () => {
            eliminar(carrito, parseInt(boton.dataset.index));
        });
    });
}

// EDICIÓN: la cantidad mínima de una prenda es 1.
function cambiarCantidad(carrito, index, valor){
    carrito[index].cantidad += valor;

    if(carrito[index].cantidad <= 0)
        carrito[index].cantidad = 1;

    sessionStorage.setItem('carrito', JSON.stringify(carrito));
    cargarCarrito();
}

function eliminar(carrito, index){
    carrito.splice(index, 1);
    sessionStorage.setItem('carrito', JSON.stringify(carrito));
    cargarCarrito();
}

vaciar.addEventListener('click', () => {
    if(confirm('¿Deseas vaciar la bolsa?')){
        sessionStorage.setItem('carrito', JSON.stringify([]));
        cargarCarrito();
    }
});