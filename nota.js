//pegando o click do botao
const botao = document.querySelector(".botao");

const input1 = document.querySelector("#PPD");
const input2 = document.querySelector("#N1");
const input3 = document.querySelector("#N2");

botao.addEventListener("click", function(event) {
    
    event.preventDefault();
    
    const valorInput1 = input1.value;
    const valorInput2 = input2.value;
    const valorInput3 = input3.value;
    
    if(valorInput1 === "" || valorInput2 === "" || valorInput3 === "") {
        alert("preencha todos campos antes de enviar!");
        return;
    }

//funcao para somar as notas e deixa-las proporcionias
function somaNotas (campo1, campo2, campo3) {
    const soma = (campo1 * 0.1) + (campo2 * 0.45) + (campo3 * 0.45);
    // console.log("nota final = " + soma.toFixed(2));
    return soma;
}

const notaPPD = parseFloat(valorInput1);
const notaN1 = parseFloat(valorInput2);
const notaN2 = parseFloat(valorInput3);

const notaFinal = somaNotas(notaPPD, notaN1, notaN2);
const aprovado = document.querySelector(".aprovado");
const reprovado = document.querySelector(".reprovado");
const invalido = document.querySelector(".invalido");

//fazer funcao de adicionar a nota na tela

    const divNota = document.querySelector(".hide");
    divNota.style.display = "block";
    
    const spanNota = document.querySelector("#notas");
    spanNota.textContent = "Nota final: " + notaFinal.toFixed(2);

    if (notaFinal >= 7){
        aprovado.style.display = "block";
        reprovado.style.display = "none";
        invalido.style.display = "none";
        if(notaFinal > 10){
            aprovado.style.display = "none";
            invalido.style.display = "block";
        }
    } else{
        reprovado.style.display = "block";
        aprovado.style.display = "none";
        invalido.style.display = "none";
    }
});

//limpar nota
const limparBtn = document.querySelector('#limpar-btn');
limparBtn.addEventListener("click", function(e){
    e.preventDefault();

    const divNota = document.querySelector(".hide");
    divNota.style.display = "none";
    input1.value = "";
    input2.value = "";
    input3.value = "";
});



