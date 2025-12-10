const prompt = require("prompt-sync")();

function calcularFactorial(numero) {
    let factorial = 1;

    for(let i = numero; i > 1; i--) {
        factorial = factorial * i;
    }

    console.log("El factorial de " + numero + " es: " + factorial)
}

let numero = Number(prompt("Ingrese el número a calacular su factorial: "));

calcularFactorial(numero);