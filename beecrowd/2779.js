// var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var input = "10\n3\n5\n8\n3\n"
var lines = input.split('\n');

let capacidade = parseInt(lines[0])
let pacote = parseInt(lines[1])

let novas = new Set()
for(let i=2; i <= pacote+1; i++){
    novas.add(lines[i])
}

let faltam = capacidade - novas.size
console.log(faltam)