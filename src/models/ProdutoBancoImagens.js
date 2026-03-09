const connection = require('../config/Database');
const { DataTypes } = require("sequelize");

const ProdutoBancoImagens = connection.define('ProdutoBancoImagens', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    // Chave estrangeira ligando à tabela de produtos
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false, // Preenchimento Obrigatorio
        references: {
            model: 'Produtos',
            key: 'id'
        }
    },
    enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: 0 // Valor padrão: desabilitado (0)
    },
    // Caminho da imagem (ex: 'uploads/tenis-nike.jpg')
    path: {
        type: DataTypes.STRING,
        allowNull: false // Requisito: Preenchimento Obrigatório
    }
}, {
    timestamps: true, 
    tableName: 'Imagens_Produto' // Nome da tabela no banco
});

module.exports = ProdutoBancoImagens;