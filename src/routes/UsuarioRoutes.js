//Aqui estão as rotas para o recurso de usuários. Cada rota é associada a um método do controlador de usuários, que irá lidar com a lógica de cada operação (listar, consultar por ID, criar, atualizar e deletar).
const express = require ('express');
const usuariosRoutes = express.Router();
const usuariosController = require('../controllers/UsuariosController')
const authMiddleware = require('../middleware/auth');


//CRUD

usuariosRoutes.post('/v1/user/token', usuariosController.gerarToken);

usuariosRoutes.get('/v1/user/:id', usuariosController.consultarPorId);

usuariosRoutes.post('/v1/user', usuariosController.criar);

usuariosRoutes.put('/v1/user/:id', authMiddleware, usuariosController.atualizar);

usuariosRoutes.delete('/v1/user/:id', authMiddleware, usuariosController.deletar);


module.exports = usuariosRoutes;