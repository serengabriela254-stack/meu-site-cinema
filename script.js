// Função para a "Mágica" na vitrine
function revelarMensagem(nomeFilme) {
    alert("Você selecionou: " + nomeFilme + "! Ótima escolha de cinema.");
}

// Lógica simples para o formulário de contato
const formulario = document.getElementById('form-contato');

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede a página de recarregar
        const nome = document.getElementById('nome').value;
        alert("Obrigado pelo contato, " + nome + "! Sua mensagem foi 'enviada' com sucesso.");
        formulario.reset();
    });
}
