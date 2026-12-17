var num = window.document.getElementById('txtnota')
var res = window.document.getElementById('res')
var lista = window.document.getElementById('tabnota')
var notas = []


function Enumero(n){
    if(Number(n) > 100 || Number(n) < 0){
        return true
    } else {
        return false
    }
}

function Adicionar(){

    if (Enumero(num.value)){
        alert('[ERRO] valor invalido')
    } else {
        notas.push(Number(num.value))
        var item = document.createElement('option')
        item.text = `Nota: ${num.value}`
        lista.appendChild(item)

    }
    num.value = ''
    num.focus()
}

function Calcular(){
    if(notas.length == 3){
        var media = 0
        var soma = 0

        for (var pos in notas){
            soma += notas[pos]
        }

        media = soma / 3

        res.innerHTML = `<p>Média do aluno: ${media}</p>`

        if(media < 7){
            res.innerHTML += `Aluno reprovado`
        } else {
            res.innerHTML += `Aluno Aprovado`
        }

        num.value = ''
        
    } else {
        alert('[ERRO] Digite as notas primeiro')
    }
}