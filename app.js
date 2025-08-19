// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Agregamos el Array para guardar los nombres.
let amigos = [];

//Coloca el valor en el input 
function agregarAmigo() {
    let input = document.getElementById('amigo');
    let nombre = input.value;

//Si el usuario no coloca nada retorna un mensaje 
    if (nombre === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }

//Agrega el valor en el Array
    amigos.push(nombre);

//Coloca los nombres en los parrafos en lista
     document.getElementById('listaAmigos').innerHTML =
        amigos.map(amigo => `<li>${amigo}</li>`).join('');

//Limpia el campo una vez colocado el valor 
    input.value = '';
    input.focus();

}

//
function sortearAmigo() {
    if (amigos.length === 0) {
        alert('No hay amigos disponibles para sortear.');
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let seleccionado = amigos[indice];

    // Mostrar el resultado como <li> en el <ul id="resultado">
    document.getElementById('resultado').innerHTML =
        `<li>Amigo sorteado: <strong>${seleccionado}</strong></li>`;
}