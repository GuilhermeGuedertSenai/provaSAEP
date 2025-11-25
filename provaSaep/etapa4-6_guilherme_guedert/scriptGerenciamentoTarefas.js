function excluirTarefa(tarefaId) {
    if (confirm(`Ao clicar em 'OK', a tarefa #${tarefaId} será excluída. Deseja prosseguir?`)) {
        alert(`SUCESSO: Tarefa #${tarefaId} excluída da base de dados.`);
    } else {
        alert('Ação de exclusão cancelada.');
    }
}

function alterarStatus(tarefaId, novoStatus) {
    if (confirm(`Deseja atualizar o status da tarefa #${tarefaId} para "${novoStatus.toUpperCase()}"?`)) {
        alert(`SUCESSO: Status da Tarefa #${tarefaId} atualizado para "${novoStatus.toUpperCase()}" no banco de dados.
        A tarefa deveria ser movida para a coluna: "${novoStatus.toUpperCase()}".`);
    }
}

function redirecionarParaEdicao(tarefaId) {
    alert(`Simulação: Redirecionando para a Tela de Cadastro de Tarefas com os campos pré-preenchidos para a edição da Tarefa #${tarefaId}.`);
    
    window.location.href = `cadastro_tarefas.html?id=${tarefaId}&acao=editar`;
}