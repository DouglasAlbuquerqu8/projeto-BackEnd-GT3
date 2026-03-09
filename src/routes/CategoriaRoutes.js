const express = require('express');
const categoriaRoutes = express.Router();
const cgiategoriaController = require('../controllers/CategoriaController')

//CRUD

categoriaRoutes.get('/v1/category/search', categoriaController.listar);

categoriaRoutes.get('/v1/category/:id', categoriaController.consultarPorId);

categoriaRoutes.post('/v1/category', categoriaController.criar);

categoriaRoutes.put('/v1/category/:id', categoriaController.atualizar);  

categoriaRoutes.delete('/v1/category/:id', categoriaController.deletar);

module.exports = categoriaRoutes;
