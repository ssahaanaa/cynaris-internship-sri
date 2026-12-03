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

document.getElementById("passed").textContent = passed.map(s => s.name).join(", ");
const percentage = (passed.length / students.length) * 100;
document.querySelector(".progress-bar").style.width = percentage + "%";

document.getElementById("total").textContent = total;

document.getElementById("show").addEventListener("click", () => {
    document.getElementById("Info").innerHTML =
        students.map(s => `<p>${s.name}</p>`).join("");
});