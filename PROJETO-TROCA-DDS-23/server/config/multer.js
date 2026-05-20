const multer = require("multer")
const path = require("path")
const fs = require('fs')

// Configuração do diskStorage, lugar onde as imagens serao armazenadas
const storage = multer.diskStorage({
    // Definição da pasta de destino
    destination: (req, file, cb) => {
        // Pasta reservada para caso de errado o local certo
        let pastaDestino = 'gerais'
        // Dependendo da rota que chamar, encaminha a imagem para a pasta correta
        if(req.originalUrl.includes('/usuarios')){
            pastaDestino = 'usuarios'
        }

        else if ( req.originalUrl.includes('/produtos')){
            pastaDestino = 'produtos'
        }
    // Variavel que guarda o caminho da pasta principal de uploads
    const uploadPath = path.join(__dirname, `../../client/public/uploads/${pastaDestino}`)
        // Se nao existir a pasta o node tenta criar o modulo fs
        if (!fs.existsSync(uploadPath)){
            fs.mkdirSync(uploadPath, { recursive: true})
        }

        // Função de callback null diz que nao houve erro nenhum e retorna o caminho para a imagem
        cb(null, uploadPath)

    },  

    // funcao para alterar o nome do arquivo
    filename: (req, file, cb) => {
        // Pega a data atual
        const timestamp = Date.now()
        // Gera um numero aleatorio
        const numeroAleatorio = Math.round(Math.random() * 1E9)
        // Pega a extensao do arquivo
        const extensaoDoArquivo = path. extname(file.originalname)

        // Variavel com o nome final do arquivo ja com as alteraçoes para evitar duplicatas
        const nomeFinalSeguro = `${timestamp}-${numeroAleatorio}${extensaoDoArquivo}`
        // Função de callback null diz que nao houve erro nenhum e retorna o nome para a imagem
        cb(null, nomeFinalSeguro)
    } 

})

const upload = multer ({ storage: storage})

module.exports = upload;