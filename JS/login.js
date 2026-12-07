// EDICIÓN DEL LOGIN: aquí se valida el correo y la contraseña.
const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('resultado');
const usuarios = JSON.parse(sessionStorage.getItem('usuarios') || '[]');

formulario.addEventListener('submit', (e) => ingresar(e));

let ingresar = function(e){
    e.preventDefault();

    const correo = document.getElementById('correo').value.trim();
    const contrasenia = document.getElementById('contrasenia').value.trim();

    const usuario = usuarios.find(
        cuenta => cuenta.acceso.usuario === correo &&
                  cuenta.acceso.contrasenia === sha256_digest(contrasenia)
    );

    if(usuario){
        mensaje.innerText = 'Acceso correcto';
        sessionStorage.setItem('usuario', JSON.stringify(usuario));

        // EDICIÓN: define aquí a qué página llega cada rol.
        if(usuario.rol === 'administrador')
            window.location.href = 'admin.html';
        else if(usuario.rol == 'soporte')
            window.location.href = 'soporte.html';
        else
            window.location.href = 'tienda.html';
    }else{
        mensaje.innerText = 'Correo o contraseña incorrectos.';
    }
};