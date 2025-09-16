var input = require('fs').readFileSync('/dev/stdin', 'utf8');
var lines = input.split(/\s+/);
let i = 0
while ( i < lines.length){
    let X = parseInt(lines[i++]) // largura da peça da empresa
    let Y = parseInt(lines[i++]) // altura da peça da empresa
    let p = parseInt(lines[i++]) // qtde de peças
    for(let j = 0; j < p; j++){
        let Xi = parseInt(lines[i++]) // largura da peça do cli
        let Yi = parseInt(lines[i++]) // altura da peça do cli
        if ((Xi <= X && Yi <= Y) || (Xi <= Y && Yi <= X)){
            console.log('Sim')
        }
        else {
            console.log('Nao')
        }
    }
}