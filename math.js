let radius = 5;

let area = Math.PI * radius * radius;

let circumference = 2 * Math.PI * radius;

console.log("Laukums: " + area.toFixed(2));
console.log("Apkārtmērs: " + circumference.toFixed(2));


let age = 12;

if (age >= 18) {
    console.log("Tu vari balsot!");
} else {
    console.log("Tu neesi tiesīgs balsot.");
}


let numbers = [5, 10, 15, 20, 5];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

let average = sum / numbers.length;

console.log("Summa: " + sum);
console.log("Vidējā vērtība: " + average);

function findMax(num1, num2) {
    return num1 > num2 ? num1 : num2;
}

console.log(findMax(5, 7)); // Izvade: 7
console.log(findMax(10, 3)); // Izvade: 10

let inputString = "sveiki";

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log("Oriģināls: " + inputString);
console.log("Apgriezts: " + reverseString(inputString));
