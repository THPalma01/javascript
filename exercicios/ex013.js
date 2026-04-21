var agora = new Date
var hora = agora.getHours()
console.log(`Agora são exatamnete ${hora} hora`)
if (hora < 4){
    console.log('boa madrugada!')
}else if (hora < 12){
    console.log('bom dia!')
}else if (hora < 18){
    console.log('Boa tarde!')
}else {
    console.log('boa noite!')
}