function validarCadastroTarefa() {
    const descricao = document.getElementById('descricao').value.trim();
    const setor = document.getElementById('setor').value.trim();
    const usuario = document.getElementById('usuario').value;
    const prioridade = document.getElementById('prioridade').value;
    const feedback = document.getElementById('feedbackTarefa');

    if (descricao === '' || setor === '' || usuario === '' || prioridade === '') {
        alert('Todos os campos da tarefa são de preenchimento obrigatório.');
        feedback.textContent = '';
        return false;
    }

    feedback.textContent = 'Tarefa cadastrada com sucesso!';
    
    document.getElementById('formCadastroTarefa').reset();

    return false;
}