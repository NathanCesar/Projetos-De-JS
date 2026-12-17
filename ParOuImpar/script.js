var num = document.getElementById('txtn')
var res = document.getElementById('res')

function NumeroValido(n){
    if(Number(n) < 0 || n == ''){
        return false
    } else {
        return true
    }
}

function ParOuImpar(n){
    if(Number(n) % 2 == 0){
        return true
    } else {
        return false
    }
}

function verificar(){
    if(NumeroValido(num.value)){
        if(ParOuImpar(num.value)){
            res.innerHTML = `Número par`
        } else {
            res.innerHTML = `Número impar`
        }
    } else {
        alert('[ERRO]')
    }
    num.value = ''
    num.focus()
}