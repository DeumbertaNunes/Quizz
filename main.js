function vperg1(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='c1'){
        var respCerta = document.getElementById('c1');
        respCerta.style.backgroundColor = "green";
        document.getElementById('resp1').innerHTML="✅Parabéns você acertou!"
    }else{
        var respCerta = document.getElementById('c1');
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp1').innerHTML = "❌ops Errou!"
    }
}

function vperg2(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='d2'){
        var respCerta = document.getElementById('d2');
        respCerta.style.backgroundColor = "green";
        document.getElementById('resp2').innerHTML="✅Parabéns você acertou!"
    }else{
        var respCerta = document.getElementById('d2');
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp2').innerHTML = "❌ops Errou!"
    }
}

function vperg3(botaoClicado, opcaoSelecionada){
    if(opcaoSelecionada =='b3'){
        var respCerta = document.getElementById('b3');
        respCerta.style.backgroundColor = "green";
        document.getElementById('resp3').innerHTML="✅Parabéns você acertou!"
    }else{
        var respCerta = document.getElementById('b3');
        respCerta.style.backgroundColor = "green";
        botaoClicado.style.backgroundColor = "red";
        document.getElementById('resp3').innerHTML = "❌ops Errou!"
    }
}

function resetPergunta3() {
    // IDs dos botões da pergunta 3
    const botoes = ['a3', 'b3', 'c3', 'd3'];

    // Reativar e limpar estilos dos botões
    botoes.forEach(id => {
        const btn = document.getElementById(id);
        btn.disabled = false;
        btn.style.backgroundColor = '';
        btn.style.color = '';
    });

    // Limpar a resposta
    document.getElementById('resp3').innerText = '';
}

function resetPergunta1() {
    // IDs dos botões da pergunta 1
    const botoes = ['a1', 'b1', 'c1', 'd1'];

    // Reativar e limpar estilos dos botões
    botoes.forEach(id => {
        const btn = document.getElementById(id);
        btn.disabled = false;
        btn.style.backgroundColor = '';
        btn.style.color = '';
    });

    // Limpar a resposta
    document.getElementById('resp1').innerText = '';
}

function resetPergunta2() {
    // IDs dos botões da pergunta 2
    const botoes = ['a2', 'b2', 'c2', 'd2'];

    // Reativar e limpar estilos dos botões
    botoes.forEach(id => {
        const btn = document.getElementById(id);
        btn.disabled = false;
        btn.style.backgroundColor = '';
        btn.style.color = '';
    });

    // Limpar a resposta
    document.getElementById('resp2').innerText = '';
}