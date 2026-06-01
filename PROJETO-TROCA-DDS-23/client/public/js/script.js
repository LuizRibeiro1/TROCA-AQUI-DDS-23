
// Função so e executada depois de o html ser todo carregado
document.addEventListener('DOMContentLoaded', () => {

    const inputFoto = document.getElementById('foto')
    const previewBox = document.getElementById('preview-box')
    const previewImg = document.getElementById('preview-img')


    // So executa o resto se houver a CAIXINHA DE FOTO E OS OUTROS ELEMENTOS
    if(inputFoto && previewBox && previewImg){


        // Se nao houver imagem carregada ou tiver vazio colocar uma imagem padrao
        if(!previewImg.getAttribute('src') || previewImg.getAttribute('src') === "..." || previewImg.getAttribute('src') === ""){
            previewImg.src = '/img/sem-foto.png'
            previewBox.style.display = 'block'
        }
        // se selecionar um imagem
        inputFoto.addEventListener('change', function(evento){
            // Guarda as informaçoes da imagem
            const arquivo = evento.target.files[0]

            // Se tiver um arquivo selecionado
            if(arquivo){
                // Usa o filereader para o navegador ler arquivos do PC
                const leitorDeArquivo = new FileReader()


                // Quando a imagem for carregada na memoria, substitui o sem foto para a imagem selecionada
                leitorDeArquivo.onload = function(e){
                    previewImg.src = e.target.result;
                    previewBox.style.display = 'block'
                }

                // Converte a imagem para Base64 para o html ler a imagem como texto
                leitorDeArquivo.readAsDataURL(arquivo)
            }
            // Se cancelar o envio volta a foto padrao
            else{
                previewImg.src = '/img/sem-foto.png'
                previewBox.style.display = 'block'
            }
        })
    }
})

