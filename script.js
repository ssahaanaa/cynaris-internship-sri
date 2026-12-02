const students=[
    { name: "Naruto", marks: 80 },
    { name: "Minato", marks: 40 },
    { name: "Hinata", marks: 75 }
]

const greet = name => `Welcome ${name}`;
console.log(greet("Students"));


const passed = students.filter(s => s.marks >= 50);
const names = students.map(s => s.name)
const total = students.reduce((sum, s) => sum + s.marks, 0);
const { name, marks } = students[0];
console.log(name, marks);
const [first, second] = names;
console.log(first, second);

document.getElementById("details").innerHTML =
    students.map(s => `<p>${s.name} - ${s.marks}</p>`).join("");

document.getElementById("passed").textContent =
    passed.map(s => s.name).join(", ");

document.getElementById("names").textContent = names.join(", ");

document.getElementById("total").textContent = total;

let count = 0;
const display = document.getElementById("count");
document.getElementById("increase").addEventListener("click", () => {
    count++;
    display.textContent = count;
});

document.getElementById("decrease").addEventListener("click", () => {
    count--;
    display.textContent = count;
});

document.getElementById("reset").addEventListener("click", () => {
    count = 0;
    display.textContent = count;
});
