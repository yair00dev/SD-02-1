// Refer to Task 6 in your Instructions to complete this task

const prompt = require("prompt-sync")();
const limite = Number(prompt("¿Hasta qué número quieres generar? "));
let numeros = [];

for (let i = 1; i <= limite; i++) {
      numeros.push(i);
  };

  console.log(numeros);