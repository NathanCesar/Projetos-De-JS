var NumPlayer = document.getElementById('txtn')
var res = document.getElementById('res')
var NumComputador = Math.floor(Math.random()* 100) + 1
var tentativas = 0
var JogoFinalizado = false
var TabHistorico = document.getElementById('TabHis')
var historico = []

function NumValido(n){
    if(Number(n) > 100 || Number(n) < 1 || n === ''){
        return false
    } else {
        return true
    }
}

function NumeroIgual(p,c){
    if(Number(p) == Number(c)){
        return true
    } else {
        return false
    }
}

function MaiorOuMenor(p,c){
    if(Number(p) > Number(c)){
        return true
    } else {
        return false
    }
}

function Reiniciar(){
    tentativas = 0
    NumPlayer.value = ''
    res.innerHTML = ``
    NumComputador = Math.floor(Math.random() * 100) + 1
    JogoFinalizado = false
    historico = []
    TabHistorico.innerHTML = ''
}

function Palpite(){
    if(NumValido(NumPlayer.value)){
        if(JogoFinalizado == false && tentativas < 7){
            tentativas += 1
            historico.push(NumPlayer.value)
            var item = document.createElement('option')
            item.text = `Número ${NumPlayer.value}`
            TabHistorico.appendChild(item)
                if(NumeroIgual(NumPlayer.value, NumComputador)){
                res.innerHTML = `<p>Parabéns você acertou o número!!!</p>`
                res.innerHTML += `<p>Número de tentativas:${tentativas}</p>`
                JogoFinalizado = true
            } else if (MaiorOuMenor(NumPlayer.value, NumComputador)){
                res.innerHTML = `Número Menor`
            } else {
                res.innerHTML = `Número Maior`
            }
        } else if(tentativas == 7 && JogoFinalizado == false){
            alert(`Você perdeu, o número era: ${NumComputador}`)
            JogoFinalizado = true
        } else {
            alert('Jogo Finalizado')
        }
    } else {
        alert('[ERRO] Número inválido')
    }
    NumPlayer.value = ''
    NumPlayer.focus()
}

