let PalavraA = "";
let DicaA = "";
let LetrasC = [];
let Vidas = 6;
let Alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function AtualizarTela() {
    const DivP = document.getElementById("palavra-secreta");
    let display = PalavraA.split("").map(letra => {
        if (LetrasC.includes(letra)) {
            return letra;
        }
        else {
            return "_";
        }
    }).join(" ");
    DivP.innerText = display;
}

function GerarTeclado() {
    const Teclado = document.getElementById("teclado");
    Alfabeto.split("").forEach(letra => {
        const btn = document.createElement("button");
        btn.innerText = letra;
        btn.id = "bnt-" + letra;
        btn.classList.add('btn-teclado');
        btn.onclick = () => Chute(letra);
        Teclado.appendChild(btn);
    });
}

function Chute(letraClicada) {
    const botao = document.getElementById("bnt-" + letraClicada);
    botao.disabled = true;
    if (PalavraA.includes(letraClicada)) {
        LetrasC.push(letraClicada);
        botao.style.backgroundColor = "#20723e";
    }
    else {
        Vidas--;
        botao.style.backgroundColor = "#670909";
        document.getElementById("vidas-texto").innerText = "Vidas: " + Vidas;
    }
    AtualizarTela();
}

function NovoJogo() {
    const index = Math.floor(Math.random() * ListaP.length);
    PalavraA = ListaP[index].palavra;
    DicaA = ListaP[index].dica;
    console.log("A palavra escolhida foi:" + PalavraA);
    GerarTeclado();
    LetrasC = [];
    AtualizarTela();
}

NovoJogo();