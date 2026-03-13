const express = require('express');
const produtoRoutes = express.Router();
const produtosController = require('../controllers/ProdutosController')
const authMiddleware = require('../middleware/auth');

//CRUD

produtoRoutes.get('/v1/product/search', produtosController.listar);

produtoRoutes.get('/v1/product/:id', produtosController.consultarPorId);

produtoRoutes.post('/v1/product', authMiddleware, produtosController.criar);

produtoRoutes.put('/v1/product/:id', authMiddleware, produtosController.atualizar);

produtoRoutes.delete('/v1/product/:id', authMiddleware, produtosController.deletar);

module.exports = produtoRoutes;