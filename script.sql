-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS loja;
USE loja;

-- Criar tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserir alguns dados de exemplo
INSERT INTO produtos (nome, preco) VALUES
('Notebook', 3500.00),
('Mouse', 50.00),
('Teclado', 120.00),
('Monitor', 800.00);