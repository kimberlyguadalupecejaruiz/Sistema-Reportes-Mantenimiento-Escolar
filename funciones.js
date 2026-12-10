
// ==========================================
// SISTEMA DE REPORTES Y MANTENIMIENTO ESCOLAR
// ==========================================

// Obtener reportes guardados
function obtenerReportes() {
    return JSON.parse(localStorage.getItem("reportesEscolares")) || [];
}

// Guardar reportes
function guardarReportes(reportes) {
    localStorage.setItem("reportesEscolares", JSON.stringify(reportes));
}


// ==========================================
// REGISTRAR UN NUEVO REPORTE
// ==========================================

function registrarReporte(event) {

    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const area = document.getElementById("area").value;
    const problema = document.getElementById("problema").value;
    const prioridad = document.getElementById("prioridad").value;
    const descripcion = document.getElementById("descripcion").value.trim();

    if (!nombre || !area || !problema || !prioridad || !descripcion) {
        alert("Por favor, completa todos los campos.");
        return;
    }

    let reportes = obtenerReportes();

    const nuevoReporte = {
        id: Date.now(),
        nombre: nombre,
        area: area,
        problema: problema,
        prioridad: prioridad,
        descripcion: descripcion,
        estado: "Pendiente",
        fecha: new Date().toLocaleDateString("es-MX")
    };

    reportes.push(nuevoReporte);

    guardarReportes(reportes);

    alert("¡Reporte registrado correctamente! 💙");

    event.target.reset();

    window.location.href = "reportes.html";
}


// ==========================================
// MOSTRAR REPORTES EN LA TABLA
// ==========================================

function mostrarReportes() {

    const tabla = document.getElementById("listaReportes");
    const mensaje = document.getElementById("sinReportes");

    if (!tabla) return;

    const reportes = obtenerReportes();

    tabla.innerHTML = "";

    if (reportes.length === 0) {

        if (mensaje) mensaje.style.display = "block";

        return;
    }

    if (mensaje) mensaje.style.display = "none";

    reportes.forEach((reporte) => {

        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${reporte.id}</td>
            <td>${reporte.nombre}</td>
            <td>${reporte.area}</td>
            <td>${reporte.problema}</td>
            <td>
                <span class="estado-prioridad">
                    ${reporte.prioridad}
                </span>
            </td>
            <td>
                <select onchange="cambiarEstado(${reporte.id}, this.value)">
                    <option value="Pendiente" ${reporte.estado === "Pendiente" ? "selected" : ""}>Pendiente</option>
                    <option value="En proceso" ${reporte.estado === "En proceso" ? "selected" : ""}>En proceso</option>
                    <option value="Terminado" ${reporte.estado === "Terminado" ? "selected" : ""}>Terminado</option>
                </select>
            </td>
            <td>
                <button onclick="eliminarReporte(${reporte.id})">
                    🗑️ Eliminar
                </button>
            </td>
        `;

        tabla.appendChild(fila);

    });

    cargarEstadisticas();
}


// ==========================================
// CAMBIAR ESTADO DEL REPORTE
// ==========================================

function cambiarEstado(id, nuevoEstado) {

    let reportes = obtenerReportes();

    reportes = reportes.map(reporte => {

        if (reporte.id === id) {
            reporte.estado = nuevoEstado;
        }

        return reporte;

    });

    guardarReportes(reportes);

    mostrarReportes();
}


// ==========================================
// ELIMINAR REPORTE
// ==========================================

function eliminarReporte(id) {

    if (!confirm("¿Estás seguro de eliminar este reporte?")) {
        return;
    }

    let reportes = obtenerReportes();

    reportes = reportes.filter(reporte => reporte.id !== id);

    guardarReportes(reportes);

    mostrarReportes();

    alert("Reporte eliminado correctamente.");
}


// ==========================================
// ESTADÍSTICAS
// ==========================================

function cargarEstadisticas() {

    const reportes = obtenerReportes();

    const total = document.getElementById("total");
    const pendientes = document.getElementById("pendientes");
    const proceso = document.getElementById("proceso");

    if (total) {
        total.textContent = reportes.length;
    }

    if (pendientes) {
        pendientes.textContent = reportes.filter(
            r => r.estado === "Pendiente"
        ).length;
    }

    if (proceso) {
        proceso.textContent = reportes.filter(
            r => r.estado === "En proceso"
        ).length;
    }
}


// ==========================================
// INICIAR SISTEMA
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    mostrarReportes();

    cargarEstadisticas();

});
