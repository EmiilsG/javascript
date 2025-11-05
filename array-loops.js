for (let i = 11; i <= 20; i++) {
  console.log(i);
}

for (let i = 20; i >= 11; i--) {
  console.log(i);
}

let friends = ["Harijs", "Lauris", "Aleksis", "Dāvis", "Markuss"];

console.log("Pirmais draugs:", friends[0]);
console.log("Trešais draugs:", friends[2]);

let friendsCount = friends.length;
console.log("Draugu skaits:", friendsCount);

for (let i = 0; i < friendsCount; i++) {
  console.log((i + 1) + " " + friends[i]);
}