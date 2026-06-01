const jwt = require('jsonwebtoken')

// Verifica se existe algum token 
function verificarAutenticacao(req, res, next) {

    const token = req.cookies?.token

    // Se nao tiver, já redireciona o usuario para a tela de login
    if(!token){
        return res.redirect('/login')
    }

    try{
        // Verifica se o token e valido ou nao
        const dados = jwt.verify(token, process.env.JWT_SECRET)
        // salva o usuario no backend para todos terem acesso
        req.usuario = dados
        // Variavel global para o EJS ter acesso as informações do usuario logado
        res.locals.usuario = dados
        // Deixa o usuario prosseguir
        next()
    }
    catch(erro){
        res.clearCookie('token') // apaga o token invalido
        return res.redirect('/login') //Vai para a tela de login
    }
}


// FILTROS POR PERFIL
// Apenas adm
function somenteAdmin(req, res, next){
        if(req.usuario.perfil !== "administrador"){
            return res.status(403).render('erro',
                { mensagem: "Acesso negado: Somente administradores"}
            )
        }
        next()
}

// Apenas ofertante
function somenteOfertante(req, res, next) {
    if(req.usuario.perfil !== "administrador" && req.usuario.perfil !== "ofertante"){
        return res.status(403).render('erro',
            {mensagem: "Acesso negado: Área para administradores e ofertantes"}
        )
    }
    next()
}

// Apenas interessados
function somenteInteressado(req, res, next){
    if(req.usuario.perfil !== "interessado"){
        return res.status(403).render('erro',
            {mensagem: "Acesso negado: Área exclusiva para interessados"}
        )
    }
    next()
}
//  Área para interessados e ofertantes

function usuariosComuns(req, res, next){
    if(req.usuario.perfil !== "interessado" && req.usuario.perfil !== "ofertante"){
        return res.status(403).render('erro',
            {mensagem: "Acesso negado: Acesso negado"}
        )
    }
    next()
}

module.exports = {
    verificarAutenticacao,
    somenteAdmin,
    somenteInteressado,
    somenteOfertante,
    usuariosComuns
}