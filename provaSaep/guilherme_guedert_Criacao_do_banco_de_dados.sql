CREATE TABLE USUARIO (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE TAREFA (
    id INT PRIMARY KEY AUTO_INCREMENT,
    descricao TEXT NOT NULL,
    nome_setor VARCHAR(50) NOT NULL,
    prioridade ENUM('baixa', 'média', 'alta') NOT NULL,
    data_cadastro DATETIME NOT NULL,
    status ENUM('a fazer', 'fazendo', 'pronto') NOT NULL,
    id_usuario INT NOT NULL,


    FOREIGN KEY (id_usuario) REFERENCES USUARIO(id)
);


INSERT INTO USUARIO (nome, email) VALUES
('João Silva', 'joao.silva@exemplo.com'),
('Maria Souza', 'maria.souza@exemplo.com');


INSERT INTO TAREFA (descricao, nome_setor, prioridade, data_cadastro, status, id_usuario) VALUES
('Implementar o layout da tela de cadastro de tarefas.', 'Desenvolvimento', 'alta', NOW(), 'fazendo', 1),
('Revisar documentação da API de autenticação.', 'Desenvolvimento', 'média', NOW(), 'a fazer', 1);


INSERT INTO TAREFA (descricao, nome_setor, prioridade, data_cadastro, status, id_usuario) VALUES
('Criar os textos de ajuda para a tela de gerenciamento.', 'Conteúdo', 'baixa', NOW(), 'a fazer', 2),
('Testar a funcionalidade de exclusão de usuários.', 'Testes', 'alta', NOW(), 'pronto', 2);

