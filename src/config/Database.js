require('dotenv').config();
const { Sequelize } = require ('sequelize');

const connection = new Sequelize ({
    dialect: 'mysql',
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    port: process.env.DB_PORT
});

module.exports = connection;