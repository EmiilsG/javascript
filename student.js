let person = {
    name: "Emils",
    age: 18,
    isStudent: true
};


console.log(person.name);
console.log(person["name"]);

if (person.age >= 18) {
    console.log("ir pilngadīgs.");
} else {
    console.log("nav pilngadīgs.");
}


if (person.isStudent) {
    console.log("ir students.");
} else {
    console.log("nav students.");
}
course = "PT2024";

console.log(course);
