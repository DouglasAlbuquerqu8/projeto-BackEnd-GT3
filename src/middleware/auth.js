const jwt = require('jsonwebtoken');

// Aqui eu crio um middleware para proteger as rotas que precisam de autenticação
module.exports = function(request, response, next) {
    // Aqui eu pego o token do header da requisição
    const authHeader = request.headers.authorization;

    // Aqui eu verifico se o token existe
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return response.status(400).json({ message: "Não autorizado" });
    }

    // Aqui eu extraio o token do header
    const token = authHeader.split(' ')[1];

    // Aqui eu verifico se o token é válido
    try {
        // O verify do JWT decodifica o token e verifica a assinatura com a chave secreta
        const decoded = jwt.verify(token, process.env.JWT_CHAVE);
        // Aqui eu coloco o ID do usuário decodificado na requisição para usar nas rotas protegidas
        request.userId = decoded.id;
        //Se tudo estiver certo, segue para a próxima função da rota
        next();
    } catch (error) {
        // Se o token for inválido ou tiver expirado, vem pra ca
        return response.status(400).json({ message: "Não autorizado" });
    }
};