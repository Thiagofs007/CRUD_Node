const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Configuração da conexão com MySQL
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root', // ALTERE para seu usuário do MySQL
    password: '', // ALTERE para sua senha do MySQL
    database: 'loja' // ALTERE para nome do seu banco
});

// Conectar ao banco
connection.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err);
        return;
    }
    console.log('✅ Conectado ao MySQL com sucesso!');
});

// ROTA 1: Listar todos os produtos (GET)
app.get('/produtos', async (req, res) => {
    try {
        const [rows] = await connection.promise().execute('SELECT * FROM produtos');
        res.json(rows);
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// ROTA 2: Criar novo produto (POST) com validação
app.post('/produtos', async (req, res) => {
    const { nome, preco } = req.body;

    // Validação de campos obrigatórios
    if (!nome || !preco) {
        return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
    }

    // Validação de preço negativo
    if (preco < 0) {
        return res.status(400).json({ erro: 'Preço não pode ser negativo' });
    }

    try {
        const [result] = await connection.promise().execute(
            'INSERT INTO produtos (nome, preco) VALUES (?, ?)',
            [nome, preco]
        );

        res.status(201).json({
            mensagem: 'Produto criado com sucesso',
            produto: {
                id: result.insertId,
                nome,
                preco
            }
        });
    } catch (error) {
        console.error('Erro ao criar produto:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// ROTA 3: Atualizar produto (PUT) com validação
app.put('/produtos/:id', async (req, res) => {
    const { id } = req.params;
    const { nome, preco } = req.body;

    // Validação de campos obrigatórios
    if (!nome || !preco) {
        return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
    }

    // Validação de preço negativo
    if (preco < 0) {
        return res.status(400).json({ erro: 'Preço não pode ser negativo' });
    }

    try {
        const [result] = await connection.promise().execute(
            'UPDATE produtos SET nome = ?, preco = ? WHERE id = ?',
            [nome, preco, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado' });
        }

        res.json({
            mensagem: 'Produto atualizado com sucesso',
            produto: { id, nome, preco }
        });
    } catch (error) {
        console.error('Erro ao atualizar produto:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// ROTA 4: Deletar produto (DELETE)
app.delete('/produtos/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await connection.promise().execute(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado' });
        }

        res.json({ mensagem: 'Produto removido com sucesso' });
    } catch (error) {
        console.error('Erro ao deletar produto:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// ROTA EXTRA: Buscar produto por ID (opcional)
app.get('/produtos/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [rows] = await connection.promise().execute(
            'SELECT * FROM produtos WHERE id = ?',
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado' });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error('Erro ao buscar produto:', error);
        res.status(500).json({ erro: 'Erro interno do servidor' });
    }
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`   Servidor rodando na porta ${PORT}`);
    console.log(`   Rotas disponíveis:`);
    console.log(`   GET    - http://localhost:${PORT}/produtos`);
    console.log(`   GET    - http://localhost:${PORT}/produtos/:id`);
    console.log(`   POST   - http://localhost:${PORT}/produtos`);
    console.log(`   PUT    - http://localhost:${PORT}/produtos/:id`);
    console.log(`   DELETE - http://localhost:${PORT}/produtos/:id`);
});