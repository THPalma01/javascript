var idade = 22
console.log(`Voce tem ${idade} anos.`)
if (idade < 16) {
    console.log ('Mão vota')
} else if (idade < 18 || idade > 65) {
    console.log ('Voto opional')
} else {
    console.log ('Voto obrigatorio')
}