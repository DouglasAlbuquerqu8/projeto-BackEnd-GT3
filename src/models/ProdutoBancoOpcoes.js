const connection = require('../config/Database'); 
const { DataTypes } = require('sequelize');

const ProdutoBancoOpcoes = connection.define('ProdutoBancoOpcoes', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    // Aqui é a chave estrangeira que liga com a tabela de produtos
    product_id: {
        type: DataTypes.INTEGER,
        allowNull: false, // Preenchimento Obrigatorio
        references: {
            model: 'Produtos', // Aqui usamos o nome da TABELA de produtos
            key: 'id'
        }
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    },
    // O ENUM serve para aceitar apenas os valores da lista
    shape: {
        type: DataTypes.ENUM('square', 'circle'),
        defaultValue: 'square'
    },
    radius: {
        type: DataTypes.INTEGER,
        defaultValue: 0 // Valor padrão conforme requisito
    },
    type: {
        type: DataTypes.ENUM('text', 'color'),
        defaultValue: 'text'
    },
    // Aqui guardamos as opções separadas por vírgula (Ex: "P, M, G")
    values: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }
}, {
    timestamps: true,
    tableName: 'Produto_Opcoes'  // Nome da tabela no banco
});

module.exports = ProdutoBancoOpcoes;