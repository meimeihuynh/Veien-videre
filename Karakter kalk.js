// Karakterkalkulator eksempel
const students = [
    ["Alice", 85],
    ["Bob", 72],
    ["Charlie", 90],
    ["Carlos", 50]
];

let total = 0;

for (let i = 0; i < students.length; i++) {
    total += students[i][1];
}

let avg = total / students.length;

console.log("Gjennomsnittskarakteren er: " + avg.toFixed(2));

if (avg < 60) {
    console.log("Karakter: F");
} else if (avg < 70) {
    console.log("Karakter: D");
} else if (avg < 80) {
    console.log("Karakter: C");
} else if (avg < 90) {
    console.log("Karakter: B");
} else {
    console.log("Karakter: A");
}

