// Aqui eu importo o modelo do banco que realmente cria a tabela no MySQL
const ProdutoBancoModel = require('./ProdutoBancoModel');

class ProdutoModel {

    // Aqui eu busco todos os produtos no banco de dados
    static async listar() {
        return await ProdutoBancoModel.findAll();
    }

    // Aqui eu busco um produto específico pelo ID no banco
    static async consultaPorId(id) {
        return await ProdutoBancoModel.findByPk(id);
    }

    // Aqui eu mando o Sequelize criar um novo produto no banco
    static async criar(data) {
        return await ProdutoBancoModel.create(data);
    }

    // Aqui eu atualizo os dados do produto no banco
    static async atualizar(id, data) {
        return await ProdutoBancoModel.update(data, {
            where: { id: id }
        });
    }

    // Aqui eu apago o produto do banco de dados
    static async deletar(id) {
        return await ProdutoBancoModel.destroy({
            where: { id: id }
        });
    }
}

module.exports = ProdutoModel;