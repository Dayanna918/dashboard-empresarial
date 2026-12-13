// EFECTOS VISUALES CON JQUERY

$(document).ready(function () {

    // EFECTO FADE IN AL CARGAR LA PAGINA
    $("header").hide().fadeIn(1200);

    // EFECTO SLIDE TOGGLE EN LAS TARJETAS
    $(".tarjetas").before(
        '<button id="ocultarTarjetas">Mostrar / Ocultar indicadores</button>'
    );

    $("#ocultarTarjetas").css({
        "background": "#286090",
        "color": "white",
        "padding": "12px",
        "border": "none",
        "border-radius": "6px",
        "cursor": "pointer",
        "margin-bottom": "15px"
    });

    $("#ocultarTarjetas").click(function () {
        $(".tarjetas").slideToggle(500);
    });

    // EFECTO AL CAMBIAR DE SECCION
    $(".menu-btn").click(function () {

        let seccion = $(this).data("vista");

        $("#" + seccion).hide().fadeIn(500);

    });

});