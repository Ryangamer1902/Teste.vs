const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Dados simulados (em produção, use banco de dados)
let carros = [
    { id: 1, titulo: 'Modelo A - Esportivo', descricao: 'Potente motor V8, 0-100km/h em 4s. Perfeito para entusiastas.', preco: 50000, imagem: 'images/carro1.jpg' },
    // ... (adicionar todos os 35 carros aqui)
];

let pedidos = [];

// Rotas
app.get('/api/carros', (req, res) => {
    res.json(carros);
});

app.post('/api/pedidos', (req, res) => {
    const pedido = req.body;
    pedido.id = pedidos.length + 1;
    pedido.data = new Date();
    pedidos.push(pedido);
    res.json({ message: 'Pedido criado com sucesso', pedido });
});

app.get('/api/pedidos', (req, res) => {
    res.json(pedidos);
});

// Servir arquivos estáticos
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});