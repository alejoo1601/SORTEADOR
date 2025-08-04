// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos=[];

function agregarAmigo() {
    let nombreAmigo = document.getElementById("amigo").value;

    if (nombreAmigo == "") {
        alert("Coloque un nombre válido");
    } else {
        amigos.push(nombreAmigo);
        mostrarAmigos(); 
    }

    document.getElementById('amigo').value = ''; // limpia la caja
}  

function asignarElementotexto(elemento, texto){
elemento= document.querySelector(elemento);
elemento.innerHTML=texto;
}

function sortearAmigo(){
let indice=Math.floor(Math.random()*amigos.length);
let amigoGanador= amigos[indice];
if (amigos.length==0){
    alert("no hay amigos para sortear");
}else{
asignarElementotexto('#resultado' ,`el amigo ganador es: ${amigoGanador}`);
 document.getElementById('listaAmigos').innerHTML = "";
    amigos = [];
}
}

function mostrarAmigos() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ""; // limpia la lista

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}
