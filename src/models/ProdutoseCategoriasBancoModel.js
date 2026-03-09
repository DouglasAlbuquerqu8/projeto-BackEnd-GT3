const connection = require('../config/Database');
const { DataTypes } = require('sequelize');

const ProdutoseCategoriasBancoModel = connection.define('ProdutoseCategoriasBancoModel', {
    // Aqui eu crio o ID como chave primária e auto incremento
    product_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'Produtos', // Aqui usamos o nome da TABELA de produtos
            key: 'id'
        }
    },
    category_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'Categorias', // Aqui usamos o nome da TABELA de categorias
            key: 'id'
        }
    }
}, {
    timestamps: true,
    tableName: 'Produtos_Categorias' // Nome da tabela no banco
});

module.exports = ProdutoseCategoriasBancoModel;
