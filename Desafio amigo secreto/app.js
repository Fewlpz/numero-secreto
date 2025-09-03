//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
//Criando uma variável para armazenar os nomes
let nomes = [];
//Capturar o valor do campo de entrada
function adicionarAmigo(){
    const input = document.getElementById('amigo');
    const nomeAmigo = input.value.trim();
    //Validar a entrada
    if (nomeAmigo !== '') {
        //Atualizar o array de amigos
        nomes.push(nomeAmigo);
        //Limpar o campo de entrada
        input.value = '';
        atualizarListaAmigos();
        //Se estiver vazio, exiba um alerta com a mensagem de erro
    } else {
        alert('Por favor, insira um nome.');
    }
}
//exibe lista de amigos
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    for (let i = 0; i < nomes.length; i++) {
        const amigo = nomes[i];
        const item = document.createElement('li');
        item.textContent = amigo;
    lista.appendChild(item);
    }
}
function sortearAmigo() {
    if (nomes.length < 2) {
        alert('Adicione mais amigos para sortear.');
        return;
    }
    let sorteio = [...nomes];
    sorteio.sort(() => Math.random() - 0.5);

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';
    for (let i = 0; i < nomes.length; i++) {
        let amigo = sorteio[(i + 1) % nomes.length];
        const li = document.createElement('li');
        li.textContent = `${nomes[i]} tirou ${amigo}`;
        resultado.appendChild(li);
    }
}
    function LimparAmigoSecreto() { 
    const input = document.getElementById('listaAmigos');
    input.innerHTML = '';
}