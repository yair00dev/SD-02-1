// Refer to Task 7 in your Instructions to complete this task

let buzzWords = [
    "Fizz",
    "Buzz",
    "Woof",
    "Bark",
    "Awoo",
    "Bang"
  ];
  
const prompt = require("prompt-sync")();
const limite = Number(prompt("¿Hasta qué número quieres generar? "));
let numeros = [];

for (let i = 1; i <= limite; i++) {

      if(i % 2 === 1){
        numeros.push(buzzWords[Math.floor(Math.random() * buzzWords.length)]);

      }else{
        numeros.push(i)
      }
  };

  console.log(numeros);