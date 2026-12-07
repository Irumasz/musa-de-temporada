const usuario = JSON.parse(sessionStorage.getItem('usuario') || 'null');
let tickets = JSON.parse(sessionStorage.getItem('tickets') || '[]');

if(!usuario){
    window.location.href = 'login.html';
}else{
    document.getElementById('usuario').innerText = '👋 Hola, ' + usuario.nombre;
    if(usuario.rol === 'cliente')
        document.getElementById('volver').href = 'tienda.html';
    else
        document.getElementById('volver').href = 'admin.html';
}

// Mostrar registros
function cargarTickets(){
    if(tickets.length === 0){
        document.getElementById('listaTickets').innerHTML =
            '<div class="alert alert-info mb-0">No hay tickets registrados.</div>';
        return;
    }
    let tabla = `<div class="table-responsive">
                    <table class="table table-striped table-bordered">
                        <thead class="table-dark">
                            <tr>
                                <th>Asunto</th>
                                <th>Descripción</th>
                                <th>Atendido por</th>
                            </tr>
                        </thead>
                        <tbody>`;
    tickets.forEach(t => {
        tabla += `<tr>
                    <td>${t.asunto}</td>
                    <td>${t.descripcion}</td>
                    <td>${t.atendidoPor}</td>
                </tr>`;
    });
    tabla += `</tbody>
            </table>
            </div>`;
    document.getElementById('listaTickets').innerHTML = tabla;
}

// Registrar ticket
document.getElementById('formularioSoporte').addEventListener('submit', (e) => {
    e.preventDefault();
    const asunto = document.getElementById('asunto').value;
    const mensaje = document.getElementById('mensaje').value;
    const ticket = {
        asunto: asunto,
        descripcion: mensaje,
        atendidoPor: usuario.nombre
    };
    tickets.push(ticket);
    sessionStorage.setItem('tickets', JSON.stringify(tickets));
    cargarTickets();
    document.getElementById('resultado').innerText = 'Registro hecho correctamente.';
    document.getElementById('asunto').value = '';
    document.getElementById('mensaje').value = '';
});

cargarTickets();

document.getElementById('volver').addEventListener('click', (e) => {
    e.preventDefault();
    sessionStorage.removeItem('usuario');
    window.location.href = 'login.html';
});
