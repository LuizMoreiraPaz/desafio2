let nomeHeroi = prompt ("Informe o nome do seu herói:");
let vitorias = parseInt(prompt("Informe quantas vitória esse herói já teve no último mês:"));
let derrotas = parseInt(prompt("Informe quantas derrotas esse herói teve no último mês:"));
let saldoVitorias = vitorias - derrotas;
let nivel = ""

if(saldoVitorias >= 10 && saldoVitorias <=10){
  nivel = "Ferro";
} else if (saldoVitorias >= 11 && saldoVitorias <= 20){
    nivel = "Bronze";
} else if (saldoVitorias >= 21 && saldoVitorias <= 50){
    nivel = "Prata";
} else if (saldoVitorias >= 51 && saldoVitorias <= 80){
    nivel = "Ouro";
} else if (saldoVitorias >= 81 && saldoVitorias <= 90){
    nivel = "Diamante";
} else if (saldoVitorias >= 91 && saldoVitorias <= 100){
    nivel = "Lendário";
} else if (saldoVitorias >= 101){
    nivel = "Imortal";
}
alert("O herói de nome " + nomeHeroi + " tem saldo de " + saldoVitorias + " vitórias e esta no nível de: " + nivel);  