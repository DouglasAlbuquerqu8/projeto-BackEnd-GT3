class ProdutoModel {

    static lista = [];

    static listar() {
        return ProdutoModel.lista;
    }

    static consultaPorId(id) {
        const dados = ProdutoModel.lista.find(item => item.id == id);
        return dados;
    }

    static criar(data) {
        ProdutoModel.lista.push(data)
    }

    static atualizar(id, data) {
        const indice = ProdutoModel.lista.findIndex(item => item.id == id);
        ProdutoModel.lista[indice] = data;
    }

    static deletar(id) {
        const dados = ProdutoModel.lista.filter (item => item.id != id);
        ProdutoModel.lista = dados;
    }

}

module.exports = ProdutoModel;