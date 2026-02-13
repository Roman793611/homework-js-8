let fruits = ["яблуко", "банан", "груша"];

let resultFor = "";

for (let i = 0; i < fruits.length; i++) {
    resultFor += fruits[i];
    if (i !== fruits.length - 1) {
        resultFor += ", ";
    }
}

console.log("Через for:", resultFor);

let resultJoin = fruits.join(", ");
console.log("Через join:", resultJoin);

fruits.splice(1, 1);
console.log("Після видалення:", fruits);

fruits.push("апельсин");
console.log("Після додавання:", fruits);

fruits[1] = "ківі";
console.log("Після оновлення:", fruits);
