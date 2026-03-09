const connection = require('../config/Database');

require('../models/CategoriaBancoModel');
require('../models/UsuarioBancoModel');
require('../models/ProdutoBancoModel');
require('../models/ProdutoBancoModel');
require('../models/ProdutoBancoImagens');
require('../models/ProdutoBancoOpcoes');
require('../models/ProdutoseCategoriasBancoModel');

connection.sync();