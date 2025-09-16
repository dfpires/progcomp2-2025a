let funcionarios = []
// leitura de dados
for(let i=0;i<6;i++){
    let objeto = {
        nome: prompt(`Informe nome do funcionário`),
        cargo: prompt(`Informe cargo do funcionário`).toLowerCase(),
        salario: Number(prompt(`Informe salário do funcionário`)),
        tempo: Number(prompt(`Informe tempo do funcionário`))
    }
    funcionarios.push(objeto)
}
// processamento e saída
let maior = funcionarios[0]
let soma = 0
let qtdeGerentes = 0
for(let i=0;i<funcionarios.length;i++){
    if (funcionarios[i].salario > 5000 && funcionarios[i].tempo > 5){
        console.log(funcionarios[i])
    }
    if (funcionarios[i].salario > maior.salario){
        maior = funcionarios[i]
    }
    soma += funcionarios[i].salario
    if (funcionarios[i].cargo == "gerente"){
        qtdeGerentes++
    }

}
console.log(`Nome do funcionario com maior salário ${maior.nome}`)
console.log(`Média salarial ${soma/funcionarios.length}`)
console.log(`A qtde de gerentes é ${qtdeGerentes}`)