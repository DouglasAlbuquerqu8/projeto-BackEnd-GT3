const express = require('express');
const categoriaRoutes = express.Router();
const categoriaController = require('../controllers/CategoriaController')
const authMiddleware = require('../middleware/auth');


//CRUD

categoriaRoutes.get('/v1/category/search', categoriaController.listar);

categoriaRoutes.get('/v1/category/:id', categoriaController.consultarPorId);

categoriaRoutes.post('/v1/category', authMiddleware, categoriaController.criar);

categoriaRoutes.put('/v1/category/:id', authMiddleware, categoriaController.atualizar);

categoriaRoutes.delete('/v1/category/:id', authMiddleware, categoriaController.deletar);

module.exports = categoriaRoutes;

