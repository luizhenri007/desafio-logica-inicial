// Desafio: Classificador de nível de Herói

let nomeDoHeroi = "TeoRezende"
let XP = 0 
let nivel = ""

while(XP < 2000){
    XP += 1000// xp = xp + 1000
}

if(XP <= 1000){
    nivel = "Ferro"
} else if(XP > 1000 && XP <= 2000){
    nivel = "Bronze"
} else if (XP > 2000 && XP <= 5000){
    nivel = "Prata"
} else if(XP > 5000 && XP <= 7000){
    nivel = "Ouro"
} else if(XP > 7000 && XP <= 8000){
    nivel = "Platina"
} else if(XP > 8000 && XP <= 9000 ){
    nivel = "Ascendente"
} else if(XP > 9000 && XP <= 10000){
    nivel = "Imortal"
} else if(XP >= 10000){
    nivel = "Radiante"
}

console.log("O Herói de nome " + nomeDoHeroi + " está no nível de " + nivel )




