/* 
Target Prevent Default

event.Target 
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarMensaje (event) {
    alert(event.target);
    // event,target es el elemento que disparo el evento, en este caso el boton.
}
boton.addEventListener("click", mostrarMensaje);
//El mensaje de alerta mostrara el elemento que disparo el evento, en este caso el boton.
//El mensaje mostrara algo como: [object HTMLButtonElement] que es el objeto del boton.

let div = document.getElementById("divBtn2");
function readMessage (event) { //recibe el evento como parametro
    alert(event.currentTarget);
    // event,currentTarget: Es el elemento que disparo el evento, en este caso el div.
}
div.addEventListener("click", readMessage);
//El mensaje de alerta mostrara el elemento al que se le asigno el evento, en este caso el div.
//El mensaje mostrara algo como: [object HTMLDivElement]

let enlace = document.getElementById("link");
function blockLink (event) {
    event.preventDefault();
//Evita que se ejecute la accion predeterminada del enlace, que es redirigir a Google.
    alert("El enlace ha sido bloqueado, no se redirigira a Google.");
}
enlace.addEventListener("click", blockLink);
//Al dar click al enlace, se mostrara un mensaje de alerta y no se redirigira a Google, ya que se ha bloqueado la accion predeterminada del enlace.