const express = require('express');
const produtoRoutes = express.Router();
const produtosController = require('../controllers/ProdutosController')

//CRUD

produtoRoutes.get('/v1/product/search', produtosController.listar);

produtoRoutes.get('/v1/product/:id', produtosController.consultarPorId);

produtoRoutes.post('/v1/product', produtosController.criar);

produtoRoutes.put('/v1/product/:id', produtosController.atualizar);

produtoRoutes.delete('/v1/product/:id', produtosController.deletar);

module.exports = produtoRoutes;