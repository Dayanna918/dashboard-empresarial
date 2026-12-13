// ESPERAR A QUE CARGUE LA PAGINA
document.addEventListener("DOMContentLoaded", function () {

    // NAVEGACION ENTRE SECCIONES
    const botones = document.querySelectorAll(".menu-btn");
    const vistas = document.querySelectorAll(".vista");

    botones.forEach(function (boton) {

        boton.addEventListener("click", function () {

            const vistaSeleccionada = boton.dataset.vista;

            vistas.forEach(function (vista) {
                vista.style.display = "none";
            });

            document.getElementById(vistaSeleccionada).style.display = "block";

        });

    });

    // BUSCADOR DE PRODUCTOS
    const buscador = document.getElementById("buscarProducto");

    buscador.addEventListener("keyup", function () {

        const texto = buscador.value.toLowerCase();
        const productos = document.querySelectorAll("#tablaProductos tr");

        productos.forEach(function (producto) {

            const nombre = producto.cells[0].textContent.toLowerCase();

            if (nombre.includes(texto)) {
                producto.style.display = "";
            } else {
                producto.style.display = "none";
            }

        });

    });

    // EVENTO KEYDOWN
    buscador.addEventListener("keydown", function (evento) {

        if (evento.key === "Enter") {
            alert("Búsqueda realizada: " + buscador.value);
        }

    });

    // EVENTO MOUSE HOVER
    const tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(function (tarjeta) {

        tarjeta.addEventListener("mouseenter", function () {
            tarjeta.style.borderLeftColor = "#e6a23c";
        });

        tarjeta.addEventListener("mouseleave", function () {
            tarjeta.style.borderLeftColor = "#286090";
        });

    });

});