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
    ChecarFim();
}

function NovoJogo() {
    Vidas = 6
    document.getElementById("vidas-texto").innerText = "Vidas: " + Vidas;
    document.getElementById("mensagem-final").innerText = " ";
    document.getElementById("dica").innerText = " ";
    document.getElementById("dica").style.display = 'none';
    document.getElementById("botao-dica").style.display = 'inline-block';
    document.getElementById("teclado").innerHTML = " ";
   const index = Math.floor(Math.random() * ListaP.length);
    PalavraA = ListaP[index].palavra;
    DicaA = ListaP[index].dica;
    console.log("A palavra escolhida foi:" + PalavraA);
    GerarTeclado();
    LetrasC = [];
    AtualizarTela();
}

function ChecarFim() {
    const display = document.getElementById("palavra-secreta").innerText;
    const sms = document.getElementById("mensagem-final");

    if (Vidas == 0) {
        sms.innerText = "Game Over. A palavra era:" + PalavraA;
        TravarTeclado();
    }
    else if (display.includes("_") == false) {
        sms.innerText = "Parabéns, a palavra está correta";
        TravarTeclado();
    }
}

function TravarTeclado() {
    const botoes = document.querySelectorAll(".bnt-teclado");
    botoes.forEach(botao => {
        botao.disabled = true;
    })
}

function MostrarDica() {
    const dica = document.getElementById('dica');
    const btnDica = document.getElementById("botao-dica");
    dica.innerText = "dica: " + DicaA;
    dica.style.display = 'block';
    btnDica.style.display = 'none';
}
document.getElementById("botao-dica").onclick = MostrarDica;
document.getElementById("btn-reiniciar").onclick = NovoJogo;

NovoJogo();