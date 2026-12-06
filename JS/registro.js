// EDICIÓN DEL REGISTRO: aquí se guardan las cuentas.
const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('resultado');

formulario.addEventListener('submit', (e) => registrar(e));

let registrar = function(e){
    e.preventDefault();

    let usuarios = JSON.parse(sessionStorage.getItem('usuarios') || '[]');

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const contrasenia = document.getElementById('contrasenia').value.trim();
    const rol = document.getElementById('rol').value;

    const existe = usuarios.find(
        usuario => usuario.acceso.usuario === correo
    );

    if(existe){
        mensaje.innerText = 'Ya existe una cuenta con ese correo.';
        return;
    }

    // EDICIÓN: datos que guardamos para cada usuario.
    let usuario = {
        nombre: nombre,
        acceso: {
            usuario: correo,
            contrasenia: sha256_digest(contrasenia)
        },
        rol: rol
    };

    usuarios.push(usuario);
    sessionStorage.setItem('usuarios', JSON.stringify(usuarios));

    mensaje.innerText = 'Registro correcto. Ahora puedes iniciar sesión.';

    document.querySelectorAll('input').forEach(
        entrada => entrada.value = ''
    );
};