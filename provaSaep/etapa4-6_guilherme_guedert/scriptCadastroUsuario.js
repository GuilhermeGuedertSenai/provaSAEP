function validarEmail(email) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
}

function validarCadastro() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const feedback = document.getElementById('feedback');

    if (nome === '' || email === '') {
        alert('Todos os campos (Nome e Email) são de preenchimento obrigatório.');
        feedback.textContent = '';
        return false;
    }

    if (!validarEmail(email)) {
        alert('O formato do E-mail é inválido. Por favor, verifique.');
        feedback.textContent = '';
        return false;
    }

    feedback.textContent = 'cadastro concluído com sucesso';
    
    document.getElementById('formCadastroUsuario').reset();

    return false;
}