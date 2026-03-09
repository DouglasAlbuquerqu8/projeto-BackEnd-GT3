const connection = require('../config/Database');
const { DataTypes } = require('sequelize');

const CategoriaBancoModel = connection.define('CategoriaBancoModel', {
    // Aqui eu crio o ID como chave primária e auto incremento
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }, // 
    slug: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }, 
    use_in_menu: {
        type: DataTypes.BOOLEAN,
        defaultValue: false // Valor padrão para o campo use_in_menu
        }, 
    }, {
    // Aqui eu ativo as colunas created_at e updated_at (Requisito: timestamps: true)
    timestamps: true,
    // Aqui eu dou o nome oficial para a tabela no banco
    tableName: 'Categorias'
});

module.exports = CategoriaBancoModel;