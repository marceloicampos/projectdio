let nome = 'marcelo'
console.log(nome)

const a = 0.1
const b = 0.2
console.log(a + b)
console.log((Number(a) + Number(b)).toFixed(1))
console.log(a == b)
console.log(a === b)
console.log(a != b)
console.log(a !== b)
console.log(a > b)
console.log(a < b)
console.log(a <= b)
console.log(a >= b)
console.log(a == b && a === b)
console.log(a == b || a != b || a === b)
// exemplos de operadores aritméticos, de comparação e lógicos

const idade = 11
if (idade >= 18) {
    console.log('maior de idade')
} else if (idade < 18 && idade > 14) {
    console.log('adolescente')
} else {
    console.log('menor de idade')
}

const nota = 6
switch (nota) {
    case nota == 10:
        console.log('nota máxima')
        break
    case 9:
        console.log('nota muito boa')
        break
    case nota == 8:
        console.log('nota boa')
        break
    case nota <= 7:
        console.log('nota suficiente')
        break
    default:
        console.log('nota insuficiente REPROVADO')
}
const altura = 1.8
altura >= 1.8 ? console.log('alto') : console.log('baixo')
// exemplos de condicionais if, else if, else, switch e operador ternário

for (let h = 1; h <= 10; h++) {
    console.log(`${h}x5 = ${h * 5}`)
}
// exemplos de laço de repetição for tabuada do 5
for (let i = 1; i <= 10; i++) {
    console.log(i)
}
let j = 11
while (j <= 20) {
    console.log(j)
    j++
}
let k = 21
do {
    console.log(k)
    k++
} while (k <= 30)
// exemplos de laço de repetição for, while e do while
console.log('métodos de array================================')
const valores = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
valores.forEach((value) => {
    console.log(`${value}x10 = ${value * 10}`)
})
console.log('forEach================================')

const valores2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const valoresMap = valores2.map((value) => {
    return value * 9
})
console.log(valoresMap)
console.log('Map================================')

const valores3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const valoresFilter = valores3.filter((value) => {
    return value % 2 === 0
})
console.log(valoresFilter)
console.log('Filter================================')

const valores4 = [1, 2, 3, 4, 5]
const valoresReduce = valores4.reduce((accumulator, currentValue) => {
    return accumulator + currentValue
}, 0)
console.log(valoresReduce)
console.log('Reduce================================')
// exemplos de método de laços de repetição forEach, map, filter e reduce

function plus(a, b) {
    return a + b
}
console.log(plus(5, 10))

const minus = (a, b) => {
    return a - b
}
console.log(minus(10, 5))

const multiplication = (a, b) => a * b
console.log(multiplication(5, 10))

const division = (a, b) => a / b
console.log(division(10, 5))
// exemplos de função declarada, função anônima e arrow function

console.log('Resultado das operações================================')

const alunos = [
    { nome: 'marcelo', idade: 30 },
    { nome: 'joão', idade: 20 },
    { nome: 'maria', idade: 25 },
    { nome: 'ana', idade: 18 },
    { nome: 'pedro', idade: 15 }
]
const alunosFiltrados = alunos.filter((aluno) => aluno.idade >= 18)
console.table(alunosFiltrados)
console.log('Filter com array de objetos================================')

const alunosEncontrados = alunos.find((aluno) => aluno.nome === 'maria')
console.table(alunosEncontrados)
console.log('Find com array de objetos================================')

const alunosIndex = alunos.findIndex((aluno) => aluno.nome === 'maria')
console.log(alunosIndex)
console.log('FindIndex com array de objetos================================')

const alunosOrdenados = alunos.sort((a, b) => a.idade - b.idade)
console.table(alunosOrdenados)
console.log('Sort com array de objetos================================')

const alunosAlgum = alunos.some((aluno) => aluno.idade < 18)
console.log(alunosAlgum)
console.log('Some com array de objetos================================')

const alunosTodos = alunos.every((aluno) => aluno.idade >= 18)
console.log(alunosTodos)
console.log('Every com array de objetos================================')

const alunosMapeados = alunos.map((aluno) => {
    return aluno.nome
})
console.log(alunosMapeados)
console.log('Map com array de objetos================================')

const alunosReduzidos = alunos.reduce((accumulator, aluno) => {
    return accumulator + aluno.idade
}, 0)
console.log(alunosReduzidos)
console.log('Reduce com array de objetos================================')

console.log(alunos[1].nome)
console.log('Nome do Aluno na posição 1================================')

alunos.push({ nome: 'lucas', idade: 22 })
console.table(alunos)
alunos.pop()
console.table(alunos)
alunos.shift()
console.table(alunos)
alunos.unshift({ nome: 'joana', idade: 28 })
console.table(alunos)
console.log('Manipulação de Array================================')
// exemplos de manipulação de array
