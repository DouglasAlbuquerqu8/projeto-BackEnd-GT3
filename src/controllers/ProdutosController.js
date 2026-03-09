//Aqui crio o controller de produtos
const ProdutoModel = require('../models/ProdutoModel');

class ProdutosController {
    
    listar(request, response) {
            //Aqui eu pego os filtros que o usuário mandou na URL (query params)
            let { limit = 12, page = 1, match, fields, category_ids, "price-range": priceRange } = request.query;

            //Aqui eu transformo o limite e a página em números inteiros
            limit = parseInt(limit);
            page = parseInt(page);

            //Aqui eu pego a lista original de produtos do meu Model (faço uma cópia para não mexer na original)
            let dados = [...ProdutoModel.lista];

            //Aqui eu verifico se o usuário quer filtrar por termo (nome ou descrição)
            if (match) {
                dados = dados.filter(produto => 
                    produto.name.toLowerCase().includes(match.toLowerCase()) || 
                    produto.description.toLowerCase().includes(match.toLowerCase())
                );
            }

            //Aqui eu verifico se o usuário quer filtrar por categorias específicas
            if (category_ids) {
                const cats = category_ids.split(",").map(Number);
                dados = dados.filter(p => p.category_ids.some(id => cats.includes(id)));
            }

            //Aqui eu verifico se o usuário definiu uma faixa de preço (ex: 100-200)
            if (priceRange) {
                const [min, max] = priceRange.split("-").map(Number);
                dados = dados.filter(p => p.price >= min && p.price <= max);
            }

            //Aqui eu guardo o total de itens encontrados antes de fazer a paginação
            const total = dados.length;

            //Aqui eu faço a lógica de paginação, se o limite não for -1 (que significa buscar tudo)
            if (limit !== -1) {
                const start = (page - 1) * limit;
                dados = dados.slice(start, start + limit);
            } else {
                page = 1;
            }

            //Aqui eu verifico se o usuário quer receber apenas alguns campos específicos do produto
            if (fields) {
                const f = fields.split(",");
                dados = dados.map(p => {
                    let novo = {};
                    f.forEach(c => novo[c] = p[c]);
                    return novo;
                });
            }

            //Aqui eu retorno os dados filtrados com o status 200 (OK)
            return response.status(200).json({ data: dados, total, limit, page });
        }
        consultarPorId(request, response) {
        // Aqui eu pego o ID que veio na URL da requisição (o ":id")
        const id = request.params.id;

        // Aqui eu peço para o Model buscar o produto que tem esse ID
        const produtoAchado = ProdutoModel.consultaPorId(id);

        // Aqui eu verifico se o produto não existe (o Model retornou vazio)
        if (!produtoAchado) {
            // Se não existir, eu mando o erro 404 Not Found conforme o requisito
            return response.status(404).json({ message: "Produto não encontrado" });
        }

        // Aqui, se ele achou, eu mando o produto completo com o status 200 OK
        // Esse objeto "produtoAchado" já terá o id, name, images, options, etc.
        return response.status(200).json(produtoAchado);
    }

    criar(request, response) {
        // Aqui eu pego todos os dados do produto que o usuário enviou no corpo da requisição
        const body = request.body;

        // Aqui eu verifico se os campos obrigatórios (nome, slug e preço) foram enviados
        if (!body.name || !body.slug || !body.price) {
            // Se estiver faltando algo, eu retorno o status 400 Bad Request
            return response.status(400).json({ message: "Dados obrigatórios não informados" });
        }

        // Aqui eu preparo as imagens, dando um ID para cada uma delas
        if (body.images) {
            body.images = body.images.map((img, index) => {
                return { id: index + 1, ...img };
            });
        }

        // Aqui eu preparo as opções, dando um ID para cada uma delas também
        if (body.options) {
            body.options = body.options.map((opt, index) => {
                return { id: index + 1, ...opt };
            });
        }

        // Aqui eu chamo o Model para salvar o produto e ele me devolve o produto já com o ID principal
        const produtoCriado = ProdutoModel.criar(body);

        // Aqui eu retorno o produto completo com o status 201 Created
        return response.status(201).json(produtoCriado);
    }
 
    atualizar(request, response) {
        //Aqui eu pego o ID da URL, ou seja, do produto que a pessoa quer atualizar
        const id = request.params.id;
        //Aqui eu pego o body da requisição, ou seja, os dados que a pessoa quer atualizar
        const body = request.body;
        //Aqui eu verifico se o produto existe, se não existir ele retorna 404
        const produtoExistente = ProdutoModel.consultaPorId(id);
        if (!produtoExistente) {
            return response.status(404).json({message: "Produto não encontrado"});
        }
        //Aqui se o produto existir ele atualiza o produto e retorna 204 (No Content)
        ProdutoModel.atualizar(id, body);
        return response.status(204).send();
    }
    

    deletar(request, response) {
        //Aqui eu pego o ID da URL, ou seja, do produto que a pessoa quer apagar
        const id = request.params.id;
        //Aqui eu verifico se o produto existe, se não existir ele retorna 404
        const produtoExistente = ProdutoModel.consultaPorId(id);

        if (!produtoExistente) {
            return response.status(404).json({message: "Produto não encontrado"});
        }
        //Aqui se o produto existir ele deleta o produto e retorna 204 (No Content)
        ProdutoModel.deletar(id);
        return response.status(204).send();
    }
}

module.exports = new ProdutosController();