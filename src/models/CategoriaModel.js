// Aqui eu importo o model que fala com o MySQL
const CategoriaBancoModel = require('./CategoriaBancoModel');

//Aqui crio o categoria Model
class CategoriaModel {
   
    // Aqui eu trago a lista de categorias do banco, aceitando os filtros de paginação
    static async listar(opcoes = {}) { 
        // Aqui eu uso findAndCountAll para pegar os dados e o total ao mesmo tempo 
        return await CategoriaBancoModel.findAndCountAll(opcoes);
    }
    
    // Aqui procuro uma categoria por ID lá no MySQL
    static async consultarPorId(id) {
        // Aqui buscar pela chave primária
        const dados = await CategoriaBancoModel.findByPk(id);
        return dados;
    }

    // Aqui eu recebo os dados do Controller e mando o Sequelize salvar no banco
    static async criar(data) {
        // Aqui eu crio o registro no banco
        return await CategoriaBancoModel.create(data);
    }

    // Aqui eu atualizo os dados no banco usando o ID como referência
    static async atualizar(id, data) {
        // O update precisa saber quem atualizar através do "where"
        return await CategoriaBancoModel.update(data, {
            where: { id: id }
        });
    }

    // Aqui eu deleto a categoria permanentemente do MySQL
    static async deletar(id) {
        // O destroy apaga a linha da tabela
        return await CategoriaBancoModel.destroy({
            where: { id: id }
        });
    }
}

module.exports = CategoriaModel;