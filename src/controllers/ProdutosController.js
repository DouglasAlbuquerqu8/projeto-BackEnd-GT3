// Aqui eu importo os modelos do banco de dados (Sequelize)
const ProdutoBancoModel = require('../models/ProdutoBancoModel');
const ProdutoBancoImagens = require('../models/ProdutoBancoImagens');
const ProdutoBancoOpcoes = require('../models/ProdutoBancoOpcoes');
const { Op } = require('sequelize');

class ProdutosController {
    
    // Aqui eu pego todos os produtos do banco, com filtros e página
    async listar(request, response) {
        let { limit = 12, page = 1, match } = request.query;

        limit = parseInt(limit);
        page = parseInt(page);

        // Aqui eu vejo se tem algum termo de busca para filtrar o nome
        let where = {};
        if (match) {
            where = { name: { [Op.like]: `%${match}%` } };
        }

        // Aqui eu busco no banco, trazendo junto as imagens e opções
        const { rows, count } = await ProdutoBancoModel.findAndCountAll({
            where,
            include: [ProdutoBancoImagens, ProdutoBancoOpcoes],
            limit: limit === -1 ? null : limit,
            offset: limit === -1 ? 0 : (page - 1) * limit
        });

        // Aqui eu devolvo o que achei
        return response.status(200).json({ data: rows, total: count, limit, page });
    }

    // Aqui eu busco um produto só, pelo ID que vem na URL
    async consultarPorId(request, response) {
        const id = request.params.id;
        
        // Aqui eu procuro no banco pelo ID
        const produto = await ProdutoBancoModel.findByPk(id, {
            include: [ProdutoBancoImagens, ProdutoBancoOpcoes]
        });

        // Se não achar nada, mando o erro 404
        if (!produto) {
            return response.status(404).json({ message: "Produto não encontrado" });
        }

        // Se achar, devolvo o produto
        return response.status(200).json(produto);
    }

    // Aqui eu crio um produto novo no banco
    async criar(request, response) {
        const body = request.body;

        // Validação básica se veio o básico
        if (!body.name || !body.slug || !body.price) {
            return response.status(400).json({ message: "Faltou dado obrigatório" });
        }

        // Aqui eu salvo no MySQL
        const produto = await ProdutoBancoModel.create(body);

        // Devolvo o produto salvo
        return response.status(201).json(produto);
    }
 
    // Aqui eu mudo os dados de um produto que já existe
    async atualizar(request, response) {
        const id = request.params.id;
        const body = request.body;

        // Aqui eu dou o update na tabela
        const [atualizou] = await ProdutoBancoModel.update(body, {
            where: { id: id }
        });

        // Se não mudar nada, é porque não achou o ID
        if (atualizou === 0) {
            return response.status(404).json({ message: "Produto não encontrado" });
        }

        // Retorno vazio conforme o combinado
        return response.status(204).send();
    }
    
    // Aqui eu apago o produto do banco
    async deletar(request, response) {
        const id = request.params.id;

        // Aqui eu dou o comando de apagar
        const deletou = await ProdutoBancoModel.destroy({
            where: { id: id }
        });

        // Se não deletou nada, não achou o produto
        if (deletou === 0) {
            return response.status(404).json({ message: "Produto não encontrado" });
        }

        // Retorno vazio
        return response.status(204).send();
    }
}

module.exports = new ProdutosController();