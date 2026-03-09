const connection = require('../config/Database');
const { DataTypes } = require('sequelize');

const UsuarioBancoModel = connection.define('UsuarioBancoModel', {
    // Aqui eu crio o ID como chave primária e auto incremento
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    firstname: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }, // 
    surname: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }, 
    email: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }, 
    password: {
        type: DataTypes.STRING,
        allowNull: false // Preenchimento Obrigatorio
    }
}, {
    // Aqui eu ativo as colunas created_at e updated_at (Requisito: timestamps: true)
    timestamps: true,
    // Aqui eu dou o nome oficial para a tabela no banco
    tableName: 'Usuarios'
});

module.exports = UsuarioBancoModel;