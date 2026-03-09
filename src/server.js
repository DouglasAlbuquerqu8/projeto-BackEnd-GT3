const express = require('express');
const usuariosRoutes = require('./routes/UsuarioRoutes');
const categoriaRoutes = require('./routes/CategoriaRoutes');
const produtoRoutes = require('./routes/ProdutoRoutes');

const host = 'localhost';
const port = 3000;

const app = express();

app.use(express.json());
app.use(usuariosRoutes);
app.use(categoriaRoutes);
app.use(produtoRoutes);

app.listen(port, host, () => {
    console.log(`Servidor rodando em http://${host}:${port}`);
});
