document.getElementById('meuFormulario').addEventListener('submit', function(event) {
    event.preventDefault();

    // lê o nome da pessoa
    const nomeVisitante = document.getElementById('nome').value;

    // usa o nome da pessoa
    alert("Obrigado, " + nomeVisitante + "! Sua mensagem foi enviada com sucesso.");
    
    this.reset();
});