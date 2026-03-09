const connection = require('../config/Database');
const { DataTypes } = require('sequelize');

const ProdutoBancoModel = connection.define('ProdutoBancoModel', {
    // Aqui eu crio o ID como chave primária e auto incremento
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: 0 // Valor padrão para o campo desabilitado
    },
    name: {
        type: DataTypes.STRING,
        allowNull: 0 // Preenchimento Obrigatorio
    }, 
    slug: {
        type: DataTypes.STRING,
        allowNull: 0 // Preenchimento Obrigatorio
    },
    use_in_menu: {
        type: DataTypes.BOOLEAN,
        defaultValue: 0 // Valor padrão para o campo use_in_menu
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0 // Valor padrão para o campo stock
    },
    description: {
        type: DataTypes.STRING,
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: 0 // Preenchimento Obrigatorio
    },
    price_with_discount: {
        type: DataTypes.FLOAT,
        allowNull: 0 // Preenchimento Obrigatorio
    }
    }, {
        timestamps: true,
        tableName: 'Produtos'
    }
);

module.exports = ProdutoBancoModel;