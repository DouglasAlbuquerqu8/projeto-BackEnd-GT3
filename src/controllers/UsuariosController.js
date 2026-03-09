const UsuarioModel = require('../models/UsuarioModel');
const bcrypt = require('bcrypt');

class UsuariosController {

    // Aqui obtem informações do usuário pelo ID
    async consultarPorId(request, response) {
        // Aqui eu pego o ID da URL
        const id = request.params.id;
        // Aqui eu busco no banco através do Model
        const usuario = await UsuarioModel.consultarPorId(id);

        // Aqui eu verifico se o usuário não existe
        if (!usuario) {
            // Requisito pede 404 se não existir
            return response.status(404).json({ message: "Not Found" });
        }

        // Aqui eu retorno os dados
        return response.status(200).json({
            id: usuario.id,
            firstname: usuario.firstname,
            surname: usuario.surname,
            email: usuario.email
        });
    }

    // Aqui o cadastro de usuário (POST)
    async criar(request, response) {
        const body = request.body;

        // Aqui eu valido se todos os campos obrigatórios chegaram
        if (!body.firstname || !body.surname || !body.email || !body.password || !body.confirmPassword) {
            // Requisito pede 400 se os dados estiverem incorretos
            return response.status(400).json({ message: "Dados incorretos" });
        }

        // Aqui eu verifico se as senhas batem 
        if (body.password !== body.confirmPassword) {
            return response.status(400).json({ message: "Senhas não coincidem" });
        }

        // Aqui eu transformo a senha em hash
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(body.password, salt);
        
        // Aqui eu preparo os dados para enviar ao banco
        const dadosParaBanco = {
            firstname: body.firstname,
            surname: body.surname,
            email: body.email,
            password: hash
        };

        // Aqui eu chamo o Model para criar
        await UsuarioModel.criar(dadosParaBanco);

        return response.status(201).send();
    }

    // Atualizar usuário
    async atualizar(request, response) {
        const id = request.params.id;
        const body = request.body;

        // Aqui eu valido os campos obrigatórios do PUT
        if (!body.firstname || !body.surname || !body.email) {
            return response.status(400).json({ message: "Dados incorretos" });
        }

        // Aqui eu verifico se o usuário existe antes de tentar atualizar
        const existe = await UsuarioModel.consultarPorId(id);
        if (!existe) {
            return response.status(404).json({ message: "Not Found" });
        }

        // Aqui eu mando atualizar
        await UsuarioModel.atualizar(id, body);

        return response.status(204).send();
    }

    // Deletar usuário
    async deletar(request, response) {
        const id = request.params.id;

        // Aqui eu verifico se o usuário existe
        const existe = await UsuarioModel.consultarPorId(id);
        if (!existe) {
            return response.status(404).json({ message: "Not Found" });
        }

        // Aqui eu apago do banco
        await UsuarioModel.deletar(id);

        // Requisito pede 204 No Content no sucesso
        return response.status(204).send();
    }
}

module.exports = new UsuariosController();