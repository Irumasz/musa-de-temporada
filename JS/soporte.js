// SOPORTE: muestra los datos de la cuenta activa.
const usuario = JSON.parse(sessionStorage.getItem('usuario') || 'null');

if(!usuario){
    window.location.href = 'login.html';
}else{
    document.getElementById('usuario').innerText = 'Hola, ' + usuario.nombre;
    document.getElementById('nombreUsuario').innerText = usuario.nombre;

    if(usuario.rol === 'cliente')
        document.getElementById('volver').href = 'tienda.html';
    else
        document.getElementById('volver').href = 'admin.html';

    document.getElementById('cerrarSesion').addEventListener('click', () => {
        sessionStorage.removeItem('usuario');
        window.location.href = 'login.html';
    });
}

document.getElementById('formularioSoporte').addEventListener('submit', (e) => {
    e.preventDefault();

    document.getElementById('resultado').innerText =
        'Tu mensaje fue registrado. Gracias por contactarnos.';

    document.getElementById('asunto').value = '';
    document.getElementById('mensaje').value = '';
});