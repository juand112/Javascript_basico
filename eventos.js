/* Eventos
Los eventos mas comunes son: click, mouseover, mouseout, keydown, keyup, submit, change, focus, blur, load, unload, etc.

Los eventos son acciones que ocurren en el navegador, como hacer click en un clic en un botón, mover el mouse sobre un elemento, presiona una tecla, cambiar el valor de un campo de formulario, enviar un formulario, cargar una pagina, etc.
*/

//Agregar un evento escuchcar al presionar el boton con id boton1
let boton1 = document.getElementById("boton1");
boton1.addEventListener("click", function() {
    alert("Haz hecho click en el boton!");
});

//Agregar un evento escuchar al presionar el boton con id boton2
    let botonAzul = document.getElementById("boton2");
    function mostrarMensaje () {
        alert("¡Haz presionado el boton azul!");
}
    botonAzul.addEventListener("click", mostrarMensaje);

    //Agregar un evento escuchar al pasar el mouse sobre el titulo con id titulo
let pasarEncima = document.getElementById("titulo");
function mostrarEncima () {
    alert("¡Has pasado el mouse sobre el titulo!");
}
pasarEncima.addEventListener("mouseover", mostrarEncima);
