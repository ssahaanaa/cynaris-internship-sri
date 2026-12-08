
const students = [
    { name: "Naruto", marks: 80 },
    { name: "Minato", marks: 40 },
    { name: "Hinata", marks: 75 }
];

const greet = (name = "Students") => `Welcome ${name}`;

const calculateAverage = (...marks) => {
    const total = marks.reduce((sum, mark) => sum + mark, 0);
    return total / marks.length;
};

const addStudent = (student, list = students) => {
    return [...list, student];
};

const getPassedStudents = (list = students) => {
    return list.filter(s => s.marks >= 50);
};

const getStudentNames = (list = students) => {
    return list.map(s => s.name);
};

const getTotalMarks = (list = students) => {
    return list.reduce((sum, s) => sum + s.marks, 0);
};

const displayStudents = (list = students) => {
    document.getElementById("details").innerHTML =
        list.map(s => `<p>${s.name} - ${s.marks}</p>`).join("");
};

const showStudentInfo = (...names) => {
    document.getElementById("Info").innerHTML =
        names.map(name => `<p>${name}</p>`).join("");
};

const updateStudentDetails = () => {
    const passed = getPassedStudents();
    const percentage = (passed.length / students.length) * 100;

    document.getElementById("passed").textContent =
        getStudentNames(passed).join(", ");

    document.getElementById("total").textContent =
        getTotalMarks();

    document.querySelector(".progress-bar").style.width =
        percentage + "%";
};

const fetchUsersWithPromise = () => {
    const status = document.getElementById("apiStatus");
    const results = document.getElementById("apiResults");

    status.textContent = "Loading users...";
    results.innerHTML = "";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            return response.json();
        })
        .then(users => {
            results.innerHTML = users.slice(0, 5).map(user =>
                `<p><strong>${user.name}</strong><br>Email: ${user.email}</p>`
            ).join("");

            status.textContent = "Users loaded successfully!";
        })
        .catch(error => {
            status.textContent = "Unable to load users. Please try again.";
            console.error(error);
        });
};

const fetchUsersWithAsync = async () => {
    const status = document.getElementById("apiStatus");
    const results = document.getElementById("apiResults");

    status.textContent = "Loading users...";
    results.innerHTML = "";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        results.innerHTML = users.slice(0, 5).map(user =>
            `<p><strong>${user.name}</strong><br>Email: ${user.email}</p>`
        ).join("");

        status.textContent = "Users loaded successfully!";
    } catch (error) {
        status.textContent = "Unable to load users. Please try again.";
        console.error(error);
    }
};

console.log(greet());
console.log("Average:", calculateAverage(80, 40, 75));

const newStudents = addStudent({ name: "Sakura", marks: 90 });
console.log(newStudents);

const { name, marks } = students[0];
console.log(name, marks);

const [first, second] = getStudentNames();
console.log(first, second);

displayStudents();
updateStudentDetails();

document.getElementById("show").addEventListener("click", () => {
    showStudentInfo(...getStudentNames());
});

document.getElementById("promiseBtn").addEventListener(
    "click",
    fetchUsersWithPromise
);

document.getElementById("asyncBtn").addEventListener(
    "click",
    fetchUsersWithAsync
);

const todoForm = document.querySelector("#todoForm");
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");

let todos = [];

try {
    todos = JSON.parse(localStorage.getItem("todos")) || [];
} catch (error) {
    todos = [];
}

const saveTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
};

const createTodo = (todo) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const completeBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    li.dataset.id = todo.id;

    span.textContent = todo.text;

    completeBtn.textContent = todo.completed ? "Undo" : "Complete";
    completeBtn.classList.add("complete-btn");

    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");

    if (todo.completed) {
        li.classList.add("completed");
    }

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
};

const displayTodos = () => {
    while (todoList.firstChild) {
        todoList.removeChild(todoList.firstChild);
    }

    todos.forEach(todo => createTodo(todo));
};

const addTodo = (task) => {
    const newTodo = {
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        text: task,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();
    createTodo(newTodo);
};

todoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = todoInput.value.trim();

    if (task === "") {
        return;
    }

    addTodo(task);
    todoInput.value = "";
});

todoList.addEventListener("click", (event) => {
    const li = event.target.closest("li");

    if (!li || !todoList.contains(li)) {
        return;
    }

    const todoId = li.dataset.id;

    if (event.target.classList.contains("complete-btn")) {
        const todo = todos.find(todo => todo.id === todoId);

        if (todo) {
            todo.completed = !todo.completed;

            li.classList.toggle("completed");

            event.target.textContent =
                todo.completed ? "Undo" : "Complete";

            saveTodos();
        }
    }

    if (event.target.classList.contains("delete-btn")) {
        todos = todos.filter(todo => todo.id !== todoId);

        todoList.removeChild(li);

        saveTodos();
    }
});

displayTodos();
