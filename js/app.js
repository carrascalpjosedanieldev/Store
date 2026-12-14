
/*
    STORE - Aplicación principal
*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("STORE iniciado correctamente.");

    console.log("Configuración:", window.STORE_CONFIG);

    console.log("Productos:", window.STORE_PRODUCTS);

    // Actualizar el título del navegador
    document.title = window.STORE_CONFIG.name;

});
