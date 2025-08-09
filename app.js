

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []; 
let numeroMaximo = 10;

//Funcion para generar numero Secreto, se llama a la funcion y se asigna a una variable global.
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
 // ya sorteamos todos los numeros?
  if (listaNumerosSorteados.length == numeroMaximo) {
     asignarTextoElemento('p', 'Ya se Sortearon todos los nueros posibles');
     } else {

      //si el numero Generado esta en la lista
      if (listaNumerosSorteados.includes(numeroGenerado)) {
         return generarNumeroSecreto();
         } else {
          listaNumerosSorteados.push(numeroGenerado);
          return numeroGenerado;
        }
    }
}

//asignacion de funcion para elementos del html.
function asignarTextoElemento(elemento, texto){
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;
}

//Verificamos que el valor del imput por medio del idvalorUsuario sea igual al numero secreto
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuaio').value);
   
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Asertaste el numero en ${intentos} ${(intentos === 1) ? 'Intento' : 'Intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','Numero Secreto es Menor!');
        }else {
            asignarTextoElemento('p','Numero Secreto es Mayor!');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

//limpia el la caja imput
function limpiarCaja() {
   document.querySelector('#valorUsuaio').value = '';   
}

//reinicia el los textos de H1 y P, asigna funcion generarNumeroSecreto a la variable numeroSecreto y 
// asigna valor de 1 a la variable itentos
function condicionesIniciales(){
asignarTextoElemento('h1','Juego del Numero Secreto');
asignarTextoElemento('p',`Indica un numero del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

condicionesIniciales();

function reniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de numeros
    //generar numero secreto
    //iniciar el numero de intentos
    condicionesIniciales();
    //desabilitar boton nuevo juego 
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}


