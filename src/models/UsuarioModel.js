// Aqui eu importo o modelo do banco que realmente cria a tabela no MySQL
const UsuarioBancoModel = require('./UsuarioBancoModel');

class UsuarioModel {

    // Aqui eu busco todos os usuários no banco de dados
    static async listar() { 
        // O findAll é o comando do Sequelize para pegar tudo da tabela
        return await UsuarioBancoModel.findAll();
    }

    // Aqui eu busco um usuário específico pelo ID
    static async consultarPorId(id) {
        // O findByPk busca pela "Primary Key", que é o nosso ID
        const dados = await UsuarioBancoModel.findByPk(id);
        return dados;
    }

    // Aqui eu recebo os dados do Controller e mando o Sequelize criar no banco
    static async criar(data) {
        // O create salva os dados e o banco gera o ID sozinho
        return await UsuarioBancoModel.create(data);
    }

    //Aqui eu consulto o usuário pelo email, para usar na hora de gerar o token JWT
    static async consultarPorEmail(email) {
        // O findOne busca o primeiro resultado que bater com a condição do where
        const dados = await UsuarioBancoModel.findOne({
            where: { email: email }
        });
        return dados;
    }

    // Aqui eu atualizo os dados do usuário no banco
    static async atualizar(id, data) {
        // O update precisa saber o que mudar (data) e de quem mudar (where id)
        return await UsuarioBancoModel.update(data, {
            where: { id: id }
        });
    }

    // Aqui eu apago o usuário do banco de dados
    static async deletar(id) {
        // O destroy deleta a linha da tabela onde o ID for igual
        return await UsuarioBancoModel.destroy({
            where: { id: id }
        });
    }
}

module.exports = UsuarioModel;