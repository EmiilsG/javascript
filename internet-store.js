// 1️⃣ Testa dati: preces saraksts
let products = [
    { name: "Telefons", category: "Elektronika", price: 500, quantity: 5 },
    { name: "Dators", category: "Elektronika", price: 1200, quantity: 3 },
    { name: "Krekls", category: "Apģērbi", price: 20, quantity: 10 },
    { name: "Bikses", category: "Apģērbi", price: 40, quantity: 7 }
];

console.log("Preces kategorijā Elektronika:");
for (let product of products) {
    if (product.category === "Elektronika") {
        console.log(product.name);
    }
}

let totalValue = 0;
for (let product of products) {
    totalValue += product.price * product.quantity;
}
console.log("Kopējā summa: " + totalValue + " EUR");
