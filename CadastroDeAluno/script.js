var nome = document.getElementById('Nome')
var idade = document.getElementById('Idade')
var curso = document.getElementById('Curso')
var alunos = []
var res = document.getElementById('res')
var totAlunos = 0
var pAlunos = document.getElementById('TotalDeAlunos')
var TabAlunos = document.getElementById('TabAlunos')
var NomeAluno = document.getElementById('NomeAluno')

function InfValida(n,i,c){
    if(n === '' || i === '' || Number(i) < 0 || c === ''){
        return false
    } else {
        return true
    }
}

function Proximo(){
    if(nome.value == ''){

    } else if(idade.value == ''){
        idade.focus()
    } else {
        curso.focus()
    }
}

function Cadastrar(){
    if(InfValida(nome.value, idade.value, curso.value)){
        var ObjAluno = {
            nome: nome.value, idade: Number(idade.value), curso: curso.value
        }
        alunos.push(ObjAluno)

        totAlunos += 1

        pAlunos.innerHTML = `Total de Alunos ${totAlunos}`

        var item = document.createElement('option')
        item.text = `${nome.value}`
        TabAlunos.appendChild(item)

        nome.value = ''
        idade.value = ''
        curso.value = ''
    } else {
        alert('[ERRO] Digite as informações do aluno antes de cadastrar')
    }
}

function Procurar(){
    if(totAlunos == 0){
        alert('[ERRO] Nenhum aluno cadastrado ainda')
    } else {
        if(alunos.find(aluno => aluno.nome === NomeAluno.value)){
            var posicao = alunos.findIndex(aluno => aluno.nome === NomeAluno.value)
            var pNome = alunos[posicao].nome
            var pIdade = alunos[posicao].idade
            var pCurso = alunos[posicao].curso
            
            NomeAluno.value = ''

            res.innerHTML = `<p>Nome:${pNome}</p>`
            res.innerHTML += `<p>Idade:${pIdade}</p>`
            res.innerHTML += `<p>Curso:${pCurso}</p>`
        } else {
            alert('Aluno não existe ou nome foi digitado incorretamente')
            NomeAluno.value = ''
            res.innerHTML = ''
        }
    }
}
