// promisse
// then catch
// async await

const { promises } = require("dns")

function log(etapa) {
    return console.log(etapa + new Date().toLocaleTimeString())
}

function requisicaoSimulada(nome, tempoMs = 1500, deveFalhar = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (deveFalhar) {
                reject(new Error(`Falaha em ${nome}`))//Erro
            } else {
                resolve(`${nome} concluida em ${tempoMs}ms`)//Sucesso
            }
        }, tempoMs)
    })
}

function exemploThenCatch() {
    log("1. Inicio (sem await)");

    requisicaoSimulada("Buscar Usuario", 2000)//demora 2s
        .then((resultado) => { 
            log(`3. Then ${resultado}`) 
        })
        .catch((erro) => {
            console.log("Erro capturando com .cacth" + erro.message)
        })

    log("2. Continuou o fluxo sem esperar a promise")
}

//exemploThenCatch()

function exemploTryCatch(){
    log("1. Etapa com Async Await");
    try {
        const resultado = requisicaoSimulada("Buscar Usuário", 2000);
        log("2. Resultado obtido com await" + resultado)
    } catch (error) {
        console.error(error.massege)
    }
    log("3 So roda depois do Await")
}

exemploThenCatch()