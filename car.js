let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2012
};

console.log(car.brand);      
console.log(car["model"]);   

let currentYear = new Date().getFullYear();
if (currentYear - car.year > 10) {
    console.log("Automašīna ir vecāka par 10 gadiem");
} else {
    console.log("Automašīna nav vecāka par 10 gadiem");
}

if (car.brand === "Toyota") {
    console.log("Šī ir Toyota automašīna");
}

car.owner = "nezināms";
console.log(car.owner);
