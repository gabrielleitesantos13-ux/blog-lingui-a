// Seleciona todos os botões de curtir da página
const botoesCurtir = document.querySelectorAll('.btn-curtir');

// Adiciona o evento de clique para cada um dos botões
botoesCurtir.forEach(botao => {
    botao.addEventListener('click', function() {
        // Encontra o elemento de texto do contador dentro do botão clicado
        const contadorElemento = this.querySelector('.contador');
        
        // CORRIGIDO: Removido o espaço em branco do nome da variável
        let curtidasAtuais = parseInt(contadorElemento.textContent);
        curtidasAtuais++;
        
        // Atualiza o texto na tela
        contadorElemento.textContent = curtidasAtuais;
        
        // Feedback visual de que foi clicado
        this.style.backgroundColor = '#1b5e20';
    });
});