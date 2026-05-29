function validarNombre() {

    let nombre = document.getElementById("nombre").value;
    let error = document.getElementById("errorNombre");

    if(nombre.length < 3){
        error.innerHTML = "Debe tener al menos 3 caracteres";
        return false;
    }

    for(let i = 0; i < nombre.length; i++){

        if(nombre[i] >= "0" && nombre[i] <= "9"){
            error.innerHTML = "No debe contener números";
            return false;
        }

    }

    error.innerHTML = "";
    return true;
}

function validarDni(){

    let dni = document.getElementById("dni").value;
    let error = document.getElementById("errorDni");

    if(isNaN(dni)){
        error.innerHTML = "Solo numeros";
        return false;
    }

    if(dni.length != 8){
        error.innerHTML = "Debe tener 8 digitos";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarFecha(){

    let fecha = document.getElementById("fecha").value;
    let error = document.getElementById("errorFecha");

    let nacimiento = new Date(fecha);
    let hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if(edad < 18){
        error.innerHTML = "Debe ser mayor de 18 años";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarFormulario(){

    let nombreValido = validarNombre();
    let dniValido = validarDni();
    let fechaValida = validarFecha();

    let mensaje = document.getElementById("mensaje");

    if(nombreValido && dniValido && fechaValida){
        mensaje.innerHTML = "<p class='exito'>Formulario enviado</p>";
    }
    else{
        mensaje.innerHTML = "";
    }
}

function preguntas(){

    let p1 = prompt("¿Cual es tu nacionalidad?");
    let p2 = prompt("¿Cual es tu nivel de conocimiento en programación?(basico/intermedio/avanzado)");
    let p3 = prompt("¿Por que elegiste esta carrera?");

    if(p1 == null){
        p1 = "No respondio";
    }

    if(p2 == null){
        p2 = "No respondio";
    }

    if(p3 == null){
        p3 = "No respondio";
    }

    document.getElementById("respuestas").innerHTML =
    "<h3>Respuestas</h3>" +
    "<p>Pregunta 1: " + p1 + "</p>" +
    "<p>Pregunta 2: " + p2 + "</p>" +
    "<p>Pregunta 3: " + p3 + "</p>";
}