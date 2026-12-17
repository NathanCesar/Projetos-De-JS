var num = document.getElementById('txtn')
var tabela = document.getElementById('TabNota')
var res = document.getElementById('res')
var Notas = []

function Enumero(n){
    if(Number(n) > 10 || Number(n) < 0 || n == ''){
        return false
    } else {
        return true
    }
}

function Maxnumero(l){
    if(l == 3){
        return false
    } else {
        return true
    }
}

function Adicionar(){
    if(Enumero(num.value) && Maxnumero(Notas.length)){
        Notas.push(Number(num.value))
        var item = document.createElement('option')
        item.text = `Nota ${num.value} Adicionada`
        tabela.appendChild(item)
    } else {
        alert('[ERRO] Valor invalido ou limite maximo de notas atingido')
    }
    num.value = ''
    num.focus()
}

function Calcular(){
    if(Notas.length == 3){
        var media = 0
        var soma = 0

        for(var i in Notas){
            soma += Notas[i]
        }

        media = soma / Notas.length

        if(media >= 7){
            res.innerHTML = `Aluno aprovado. Média: ${media.toFixed(2)}`
        } else {
            res.innerHTML = `Aluno reprovado. Média ${media.toFixed(2)}`
        }

    } else {
        alert('[ERRO] Coloque as 3 notas antes de continuar')
    }

}

function Reiniciar(){
    if(Notas.length == 0){
        alert('[ERRO] Nenhum número foi digitado para poder reiniciar')
    } else {
        Notas = []
        tabela.innerHTML = ''
        res.innerHTML = ''
    }
}