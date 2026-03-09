// Aqui eu importo o Model que agora fala com o MySQL
const CategoriaModel = require('../models/CategoriaModel');

class CategoriaController {
    
    // Listar todas as categorias com filtros e paginação
    async listar(request, response) {
        // Pego os parâmetros da URL
        let { limit, page, use_in_menu, fields } = request.query;

        // Defino os padrões (12 e 1)
        limit = limit === undefined ? 12 : Number(limit);
        page = Number(page) || 1;

        // Aqui eu preparo as opções que vou mandar para o Sequelize
        let opcoes = {
            where: {},
            limit: limit === -1 ? undefined : limit, // Se for -1, traz tudo
            offset: limit === -1 ? 0 : (page - 1) * limit // Pulo de página
        };

        // Se o usuário mandou o filtro de menu
        if (use_in_menu !== undefined) {
            opcoes.where.use_in_menu = use_in_menu === 'true';
        }

        // Se o usuário pediu campos específicos (fields=name,slug)
        if (fields) {
            opcoes.attributes = fields.split(',');
        }

        // Busco no banco usando o Model e espero o resultado
        const resultado = await CategoriaModel.listar(opcoes);

        // MONTAGEM DA RESPOSTA 
        const resposta = {
            "data": resultado.rows, 
            "total": resultado.count,
            "limit": limit,
            "page": page
        };

        return response.status(200).json(resposta);
    }

    // Consultar por ID
    async consultarPorId(request, response) {
        const id = request.params.id; 
        // Uso await para esperar o banco buscar
        const dados = await CategoriaModel.consultarPorId(id);

        if (!dados) {
            return response.status(404).json({message: "not found"});
        }   
        return response.status(200).json(dados);    
    }

    // Criar nova categoria
    async criar(request, response) {
        const body = request.body;

        // Validação de campos obrigatórios
        if (!body.name || !body.slug) {
            return response.status(400).json({
                message: "Dados incorretos, verifique se você preencheu name e slug"
            });
        }

        // Mando o Model criar no MySQL
        await CategoriaModel.criar(body);
        
        return response.status(201).json({
            message: "Categoria criada com sucesso!"
        });
    }

    // Atualizar categoria
    async atualizar(request, response) {
        const id = request.params.id;
        const body = request.body;

        if (!body.name || !body.slug) {
            return response.status(400).json({
                message: "Dados incorretos"
            });
        }

        const categoriaExistente = await CategoriaModel.consultarPorId(id);
        if (!categoriaExistente) {
            return response.status(404).json({message: "Categoria não encontrada"});
        }

        await CategoriaModel.atualizar(id, body);
        
        return response.status(204).send();
    }

    // Deletar categoria
    async deletar(request, response) {
        const id = request.params.id;
        const categoriaExistente = await CategoriaModel.consultarPorId(id);

        if (!categoriaExistente) {
            return response.status(404).json({message: "Categoria não encontrada"});
        }

        await CategoriaModel.deletar(id);
        
        return response.status(204).send();
    }
}

module.exports = new CategoriaController();