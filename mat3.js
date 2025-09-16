// cria os vetores e adiciona os valores
let regioes = []
let dias = []
for(let i=0;i<5;i++){
    regioes.push(prompt(`Informe o nome da região ${i+1}`))
}
for(let i=0;i<5;i++){
    dias.push(Number(prompt(`Informe o dia ${i+1}`)))
}
// cria a matriz e adiciona os níveis de poluição
let poluicao = []
for(let i=0;i<5;i++){
    poluicao[i] = [] // cria vetor dentro do vetor
    for(let j=0;j<5;j++){
        poluicao[i][j] = parseInt(Math.random() * 501)
    }
}
// Exibir todos os valores da diagonal principal e calcular a sua média.
let somaDP = 0
for(let i=0;i<poluicao.length;i++){
    console.log(`Elemento da diagonal principal ${poluicao[i][i]}`)
    somaDP += poluicao[i][i]
}
console.log(`A média da DP é ${somaDP/poluicao.length}`)
// Exibir todos os valores da diagonal secundária e calcular a sua média.
let somaDS = 0
for(let i=0;i<poluicao.length;i++){
    console.log(`Elemento da diagonal secundária ${poluicao[i][4-i]}`)
    somaDS += poluicao[i][4-i]
}
console.log(`A média da DS é ${somaDS/poluicao.length}`)
// Exibir qual região (linha) teve o maior índice de poluição registrado e em qual dia (coluna) isso ocorreu.
let iMaior = 0; let jMaior = 0; let maior = poluicao[0][0]
for(let i=0;i<5;i++){
    for(let j=0;j<5;j++){
        if (poluicao[i][j] > maior){
            maior = poluicao[i][j]
            iMaior = i; jMaior = j
        }
    }
}
console.log(`O nível ${maior} ocorreu na região ${regioes[iMaior]} no dia ${dias[jMaior]}`)
// Calcular e exibir quantas vezes o índice foi superior a 300 (nível crítico).
let qtdeNivelCritico = 0
for(let i=0;i<5;i++){
    for(let j=0;j<5;j++){
        if (poluicao[i][j] > 300){
            qtdeNivelCritico++
        }
    }
}
console.log(`Qtde de níveis críticos ${qtdeNivelCritico}`)