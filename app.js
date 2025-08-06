function sortear(){
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);
    if (de > ate){
        alert(`o numero ${de} é maior que ${ate} isso não pode acontecer, altere os valores`);
        return;
    }
    if (quantidade > (ate - de + 1)) {
    alert(`Campo ${quantidade} deve ser menor ou igual ao intervalo informado no campo ${de} até o campo ${ate}. Verifique!`);
    return;
  }

   let sorteados = []
   let numero;

   for (let i = 0; i < quantidade; i++){
   numero = numerosAleatorios (de, ate);

   while (sorteados.includes(numero)){
    numero = numerosAleatorios(de, ate);
   }

   sorteados.push(numero);
   }

   
   let resultado = document.getElementById('resultado');
   resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados} </label>`;
   alterarStatus();
}
function numerosAleatorios(min, max) {
   return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterarStatus() {
    let botao = document.getElementById(`btn-reiniciar`);
    if (botao.classList.contains("container__botao-desabilitado")) {
    botao.classList.remove("container__botao-desabilitado");
    botao.classList.add("container__botao");
    } else {
        botao.classList.remove("container__botao");
        botao.classList.add("container__botao-desabilitado");

    }
    
}
function reiniciar() {
    document.getElementById("quantidade").value = "";
    document.getElementById("de").value = "";
    document.getElementById("ate").value = "";
    document.getElementById("resultado").innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterarStatus();

}