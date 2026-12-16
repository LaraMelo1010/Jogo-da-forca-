let PalavraA = "";
let DicaA = "";
let LetrasC = [];
let Vidas = 6;

function GerarTeclado() {
    const Teclado = document.getElementById("teclado");
    const Alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    Alfabeto.split("").forEach(letra => {
        const btn = document.createElement("button");
        btn.innerText = letra;
        btn.id = "bnt-" + letra;
        btn.classList.add('btn-teclado');
        Teclado.appendChild(btn);
    });
}

function NovoJogo() {
    const index = Math.floor(Math.random() * ListaP.length);
    PalavraA = ListaP[index].palavra;
    DicaA = ListaP[index].dica;
    console.log("A palavra escolhida foi:" + PalavraA);
    GerarTeclado();
}

NovoJogo();