// Refer to Task 5 in your Instructions to complete this task

const prompt = require("prompt-sync")();
const limite = Number(prompt("¿Hasta qué número quieres generar? "));

for (let i = 1; i <= limite; i++) {
    console.log(i);
  };