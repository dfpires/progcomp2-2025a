var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split('\n');
// basta sair usando o vetor lines
let fixo = parseFloat(lines[1])
let vendas = parseFloat(lines[2])
let comissao = (vendas * 15 / 100)
let final = fixo + comissao

console.log(`TOTAL = R$ ${final.toFixed(2)}`)

// fazer os exercício do beecrowd: 1000 ao 1010 e o 1168 (LED)